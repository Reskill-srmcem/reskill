/**
 * RESKILLL — GLOBAL FLUID CURSOR SYSTEM (Optimized)
 *
 * Improvements:
 * - Zero `document.elementFromPoint` synchronous reflows on pointermove (uses `e.target`)
 * - Caps DPR at 1.5 to cut fragment shader pixel load by ~44–75% on Retina displays
 * - Sleeps WebGL draw loop when cursor is hidden or stationary in default mode; wakes instantly on pointermove
 */
import { useEffect, useRef, useCallback } from "react";

interface CursorState {
  x: number; y: number;
  vx: number; vy: number;
  targetX: number; targetY: number;
  mode: "default" | "link" | "button" | "image" | "interactive";
  intensity: number;
  hidden: boolean;
  lastMoveAt: number;
}

const store: CursorState = {
  x: -200, y: -200,
  vx: 0, vy: 0,
  targetX: -200, targetY: -200,
  mode: "default",
  intensity: 0,
  hidden: true,
  lastMoveAt: 0,
};

function classifyElement(el: Element | null): CursorState["mode"] {
  if (!el || typeof el.closest !== "function") return "default";
  const tagged = el.closest("[data-cursor]");
  if (tagged) {
    const val = tagged.getAttribute("data-cursor");
    if (val === "link" || val === "button" || val === "image" || val === "interactive") return val;
  }
  const tag = el.tagName.toLowerCase();
  if (tag === "button" || el.closest("button") || el.getAttribute("type") === "submit") return "button";
  if (tag === "a" || el.closest("a")) return "link";
  if (tag === "img" || tag === "video") return "image";
  return "default";
}

const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision mediump float;
  varying vec2 v_uv;

  uniform vec2  u_res;
  uniform vec2  u_pos;
  uniform vec2  u_vel;
  uniform float u_time;
  uniform float u_intensity;
  uniform float u_mode;
  uniform float u_dark;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }
  float noise(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    float a = hash(i), b = hash(i+vec2(1,0)), c = hash(i+vec2(0,1)), d = hash(i+vec2(1,1));
    return mix(mix(a,b,f.x), mix(c,d,f.x), f.y);
  }
  float fbm(vec2 p) {
    float v=0.0, a=0.5;
    for(int i=0;i<3;i++) { v+=a*noise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main() {
    vec2 fragCoord = v_uv * u_res;
    vec2 center = u_pos;

    float baseR = 26.0;
    if (u_mode > 0.5) baseR = 34.0;
    if (u_mode > 1.5) baseR = 42.0;
    if (u_mode > 2.5) baseR = 30.0;
    if (u_mode > 3.5) baseR = 36.0;
    float R = baseR + u_intensity * 14.0;

    vec2 delta = fragCoord - center;
    // Fast bounding box early exit — skips FBM math on 98% of screen pixels
    if (abs(delta.x) > R * 1.8 || abs(delta.y) > R * 1.8) {
      gl_FragColor = vec4(0.0);
      return;
    }

    float speed = length(u_vel);
    if (speed > 0.5) {
      vec2 dir = normalize(u_vel);
      float along = dot(delta, dir);
      float perp  = dot(delta, vec2(-dir.y, dir.x));
      float stretch = 1.0 + clamp(speed * 0.018, 0.0, 0.55);
      delta = dir * along * (1.0 / stretch) + vec2(-dir.y, dir.x) * perp * stretch;
    }

    float dist = length(delta);
    float t = u_time * 0.7;
    vec2 noiseUV = fragCoord / u_res * 3.0;
    float n = fbm(noiseUV + vec2(t * 0.4, t * 0.3));
    float deform = n * R * (0.25 + u_intensity * 0.2);

    float angle = atan(delta.y, delta.x);
    float angularDeform = sin(angle * 3.0 + t * 1.5) * R * 0.1 * u_intensity;
    float effectiveR = R + deform + angularDeform;

    float sdf = dist - effectiveR;
    if (sdf > 2.0) { gl_FragColor = vec4(0.0); return; }

    vec3 coreColor   = u_dark > 0.5 ? vec3(0.333, 0.439, 1.0) : vec3(0.129, 0.294, 1.0);
    vec3 accentColor = u_dark > 0.5 ? vec3(0.839, 1.0, 0.396) : vec3(0.753, 0.878, 1.0);

    float rimAngle = dot(normalize(delta + 0.001), normalize(vec2(0.6, -0.8)));
    float rim = smoothstep(0.4, 0.9, rimAngle);
    float inner = smoothstep(effectiveR, effectiveR * 0.5, dist);
    vec3 color = mix(coreColor, accentColor * 1.3, rim * 0.5 + inner * 0.2);

    float pulse = 0.5 + 0.5 * sin(u_time * 2.2 + u_intensity * 3.14159);
    color += coreColor * pulse * 0.12 * inner;

    float alpha = smoothstep(2.0, -effectiveR * 0.6, sdf);
    alpha *= 0.72 + u_intensity * 0.18;
    float glassCenter = smoothstep(0.0, effectiveR * 0.4, dist);
    alpha *= mix(0.55, 1.0, glassCenter);

    gl_FragColor = vec4(color, alpha);
  }
`;

export function FluidCursor({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);
  const glRef = useRef<WebGLRenderingContext | null>(null);
  const programRef = useRef<WebGLProgram | null>(null);
  const uniforms = useRef<Record<string, WebGLUniformLocation | null>>({});
  const startTime = useRef(Date.now());
  const isDarkRef = useRef(isDark);
  const clearedRef = useRef(true);
  const runningRef = useRef(false);

  useEffect(() => {
    isDarkRef.current = isDark;
  }, [isDark]);

  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const gl = glRef.current;
    if (!canvas || !gl) return;
    const dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = innerWidth * dpr;
    canvas.height = innerHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }, []);

  const initGL = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const gl = (canvas.getContext("webgl", { alpha: true, antialias: false, depth: false }) ??
      canvas.getContext("experimental-webgl")) as WebGLRenderingContext | null;
    if (!gl) return;
    glRef.current = gl;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      return s;
    };

    const prog = gl.createProgram()!;
    gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT_SRC));
    gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG_SRC));
    gl.linkProgram(prog);
    gl.useProgram(prog);
    programRef.current = prog;

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    for (const name of ["u_res", "u_pos", "u_vel", "u_time", "u_intensity", "u_mode", "u_dark"]) {
      uniforms.current[name] = gl.getUniformLocation(prog, name);
    }

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    resize();
  }, [resize]);

  const render = useCallback(() => {
    const gl = glRef.current;
    if (!gl || !programRef.current || document.hidden) {
      runningRef.current = false;
      return;
    }

    if (store.hidden) {
      if (!clearedRef.current) {
        gl.clear(gl.COLOR_BUFFER_BIT);
        clearedRef.current = true;
      }
      runningRef.current = false;
      return;
    }

    const K = 0.14, D = 0.76;
    const dx = store.targetX - store.x;
    const dy = store.targetY - store.y;
    store.vx = store.vx * D + dx * K;
    store.vy = store.vy * D + dy * K;
    store.x += store.vx;
    store.y += store.vy;

    const targetIntensity = store.mode === "default" ? 0 : 1;
    store.intensity += (targetIntensity - store.intensity) * 0.12;

    const dpr = Math.min(devicePixelRatio, 1.5);
    const t = (Date.now() - startTime.current) / 1000;

    gl.clear(gl.COLOR_BUFFER_BIT);
    clearedRef.current = false;

    const u = uniforms.current;
    gl.uniform2f(u.u_res!, innerWidth * dpr, innerHeight * dpr);
    gl.uniform2f(u.u_pos!, store.x * dpr, (innerHeight - store.y) * dpr);
    gl.uniform2f(u.u_vel!, store.vx * dpr, -store.vy * dpr);
    gl.uniform1f(u.u_time!, t);
    gl.uniform1f(u.u_intensity!, store.intensity);
    gl.uniform1f(u.u_mode!, ["default", "link", "button", "image", "interactive"].indexOf(store.mode));
    gl.uniform1f(u.u_dark!, isDarkRef.current ? 1 : 0);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    // Keep animating smoothly while moving, settling, or hovering interactive targets
    const settled =
      Math.abs(dx) < 0.25 &&
      Math.abs(dy) < 0.25 &&
      Math.abs(store.vx) < 0.08 &&
      Math.abs(store.vy) < 0.08 &&
      Date.now() - store.lastMoveAt > 1800;

    if (settled) {
      runningRef.current = false;
      return;
    }

    rafRef.current = requestAnimationFrame(render);
  }, []);

  const wake = useCallback(() => {
    if (!runningRef.current && !document.hidden) {
      runningRef.current = true;
      rafRef.current = requestAnimationFrame(render);
    }
  }, [render]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      store.targetX = e.clientX;
      store.targetY = e.clientY;
      store.hidden = false;
      store.lastMoveAt = Date.now();
      store.mode = classifyElement(e.target as Element);
      wake();
    };
    const onLeave = () => {
      store.hidden = true;
      wake();
    };
    const onOver = (e: MouseEvent) => {
      store.mode = classifyElement(e.target as Element);
      store.lastMoveAt = Date.now();
      wake();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("mouseover", onOver, { passive: true });
    document.documentElement.classList.add("fluid-cursor-active");

    return () => {
      document.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("mouseover", onOver);
      document.documentElement.classList.remove("fluid-cursor-active");
    };
  }, [wake]);

  useEffect(() => {
    const onVis = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafRef.current);
        runningRef.current = false;
      } else if (!store.hidden) {
        wake();
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [wake]);

  useEffect(() => {
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [resize]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    initGL();
    return () => {
      cancelAnimationFrame(rafRef.current);
      runningRef.current = false;
      glRef.current = null;
    };
  }, [initGL]);

  if (typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches) return null;

  return (
    <canvas
      ref={canvasRef}
      id="fluid-cursor-canvas"
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: "none",
        zIndex: 9999,
      }}
    />
  );
}
