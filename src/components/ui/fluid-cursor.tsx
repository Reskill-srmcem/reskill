/**
 * RESKILLL — GLOBAL FLUID CURSOR SYSTEM
 *
 * A WebGL-powered fluid cursor that tracks pointer movement with
 * spring physics and organic vertex deformation.
 *
 * Architecture:
 *  - Single <canvas> mounted at app root (via FluidCursorProvider)
 *  - Raw WebGL2 / WebGL1 fallback — no Three.js dependency
 *  - Shared cursor state via module-level store (no React re-renders)
 *  - 5 interaction states: default, link, button, image, interactive
 *  - Respects prefers-reduced-motion
 *  - Disabled on touch devices
 *  - Theme-aware (cobalt blue / electric blue)
 */

import { useEffect, useRef, useCallback } from "react";

/* ─── Cursor State Store (no React state = zero re-renders) ─── */
interface CursorState {
  x: number; y: number;
  vx: number; vy: number;
  targetX: number; targetY: number;
  mode: "default" | "link" | "button" | "image" | "interactive";
  intensity: number; // 0-1 hover energy
  hidden: boolean;
}

const store: CursorState = {
  x: -200, y: -200,
  vx: 0, vy: 0,
  targetX: -200, targetY: -200,
  mode: "default",
  intensity: 0,
  hidden: true,
};

/** Classify hovered element into cursor mode */
function classifyElement(el: Element | null): CursorState["mode"] {
  if (!el) return "default";
  const tag = el.tagName.toLowerCase();
  const cursor = el.getAttribute("data-cursor");
  if (cursor) return cursor as CursorState["mode"];
  if (tag === "button" || el.closest("button") || el.getAttribute("type") === "submit") return "button";
  if (tag === "a" || el.closest("a")) return "link";
  if (tag === "img" || tag === "video" || el.closest("[data-cursor='image']")) return "image";
  if (el.closest("[data-cursor='interactive']")) return "interactive";
  return "default";
}

/* ─── WebGL Shader Sources ──────────────────────────────────── */
const VERT_SRC = `
  attribute vec2 a_pos;
  varying vec2 v_uv;
  void main() {
    v_uv = a_pos * 0.5 + 0.5;
    gl_Position = vec4(a_pos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  varying vec2 v_uv;

  uniform vec2  u_res;         // canvas resolution
  uniform vec2  u_pos;         // cursor position (px)
  uniform vec2  u_vel;         // cursor velocity (px/frame)
  uniform float u_time;        // elapsed seconds
  uniform float u_intensity;   // hover intensity 0-1
  uniform float u_mode;        // 0=default 1=link 2=button 3=image 4=interactive
  uniform float u_dark;        // 0=light 1=dark theme
  uniform float u_dpr;         // device pixel ratio

  // Smooth noise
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
    for(int i=0;i<4;i++) { v+=a*noise(p); p*=2.0; a*=0.5; }
    return v;
  }

  void main() {
    vec2 fragCoord = v_uv * u_res;
    vec2 center = u_pos;

    // Radius varies by mode
    float baseR = 28.0;
    if (u_mode > 0.5) baseR = 36.0;    // link
    if (u_mode > 1.5) baseR = 44.0;    // button
    if (u_mode > 2.5) baseR = 32.0;    // image
    if (u_mode > 3.5) baseR = 38.0;    // interactive
    float R = baseR + u_intensity * 16.0;

    vec2 delta = fragCoord - center;
    float speed = length(u_vel);

    // Stretch along velocity direction
    if (speed > 0.5) {
      vec2 dir = normalize(u_vel);
      float along = dot(delta, dir);
      float perp  = dot(delta, vec2(-dir.y, dir.x));
      float stretch = 1.0 + clamp(speed * 0.018, 0.0, 0.55);
      float compress = 1.0 / stretch;
      delta = dir * along * compress + vec2(-dir.y, dir.x) * perp * stretch;
    }

    float dist = length(delta);

    // Organic deformation
    float t = u_time * 0.7;
    vec2 noiseUV = fragCoord / u_res * 3.0;
    float n = fbm(noiseUV + vec2(t * 0.4, t * 0.3));
    float deform = n * R * (0.25 + u_intensity * 0.2);

    // Angle-based deformation for button mode
    float angle = atan(delta.y, delta.x);
    float angularDeform = sin(angle * 3.0 + t * 1.5) * R * 0.1 * u_intensity;

    float effectiveR = R + deform + angularDeform;

    // Signed distance from fluid blob edge
    float sdf = dist - effectiveR;

    if (sdf > 2.0) { gl_FragColor = vec4(0.0); return; }

    // Colour: cobalt blue light / electric blue dark
    vec3 coreColor   = u_dark > 0.5 ? vec3(0.333, 0.439, 1.0) : vec3(0.129, 0.294, 1.0);
    vec3 accentColor = u_dark > 0.5 ? vec3(0.839, 1.0, 0.396) : vec3(0.753, 0.878, 1.0);

    // Chrome-like rim highlight
    float rimAngle = dot(normalize(delta + 0.001), normalize(vec2(0.6, -0.8)));
    float rim = smoothstep(0.4, 0.9, rimAngle);

    // Surface normal approximation for subtle lighting
    float inner = smoothstep(effectiveR, effectiveR * 0.5, dist);
    vec3 color = mix(coreColor, accentColor * 1.3, rim * 0.5 + inner * 0.2);

    // Animated inner glow
    float pulse = 0.5 + 0.5 * sin(u_time * 2.2 + u_intensity * 3.14159);
    color += coreColor * pulse * 0.12 * inner;

    // Alpha: smooth edge, never fully opaque
    float alpha = smoothstep(2.0, -effectiveR * 0.6, sdf);
    alpha *= 0.72 + u_intensity * 0.18;

    // Translucent at center for glass effect
    float glassCenter = smoothstep(0.0, effectiveR * 0.4, dist);
    alpha *= mix(0.55, 1.0, glassCenter);

    gl_FragColor = vec4(color, alpha);
  }
`;

/* ─── Component ─────────────────────────────────────────────── */
export function FluidCursor({ isDark }: { isDark: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef    = useRef<number>(0);
  const glRef     = useRef<WebGLRenderingContext | null>(null);
  const programRef= useRef<WebGLProgram | null>(null);
  const uniforms  = useRef<Record<string, WebGLUniformLocation | null>>({});
  const startTime = useRef(Date.now());
  const isDarkRef = useRef(isDark);

  // Keep ref in sync without re-creating WebGL
  useEffect(() => { isDarkRef.current = isDark; }, [isDark]);

  /* ── Init WebGL ── */
  const initGL = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl") ?? canvas.getContext("experimental-webgl") as WebGLRenderingContext | null;
    if (!gl) return;
    glRef.current = gl;

    // Compile shaders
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

    // Full-screen quad
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(prog, "a_pos");
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    for (const name of ["u_res","u_pos","u_vel","u_time","u_intensity","u_mode","u_dark","u_dpr"]) {
      uniforms.current[name] = gl.getUniformLocation(prog, name);
    }

    // Alpha blending
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    resize();
  }, []);

  /* ── Resize handler ── */
  const resize = useCallback(() => {
    const canvas = canvasRef.current;
    const gl = glRef.current;
    if (!canvas || !gl) return;
    const dpr = Math.min(devicePixelRatio, 2);
    canvas.width  = innerWidth  * dpr;
    canvas.height = innerHeight * dpr;
    gl.viewport(0, 0, canvas.width, canvas.height);
  }, []);

  /* ── Render loop ── */
  const render = useCallback(() => {
    const gl = glRef.current;
    if (!gl || !programRef.current) {
      rafRef.current = requestAnimationFrame(render);
      return;
    }

    // Spring physics
    const K = 0.12, D = 0.78;
    const dx = store.targetX - store.x;
    const dy = store.targetY - store.y;
    store.vx = store.vx * D + dx * K;
    store.vy = store.vy * D + dy * K;
    store.x += store.vx;
    store.y += store.vy;

    // Intensity spring
    const targetIntensity = store.mode === "default" ? 0 : 1;
    store.intensity += (targetIntensity - store.intensity) * 0.1;

    if (store.hidden) {
      rafRef.current = requestAnimationFrame(render);
      return;
    }

    const dpr = Math.min(devicePixelRatio, 2);
    const t   = (Date.now() - startTime.current) / 1000;

    gl.clear(gl.COLOR_BUFFER_BIT);

    const u = uniforms.current;
    gl.uniform2f(u.u_res!, innerWidth * dpr, innerHeight * dpr);
    gl.uniform2f(u.u_pos!, store.x * dpr, (innerHeight - store.y) * dpr);
    gl.uniform2f(u.u_vel!, store.vx * dpr, -store.vy * dpr);
    gl.uniform1f(u.u_time!, t);
    gl.uniform1f(u.u_intensity!, store.intensity);
    gl.uniform1f(u.u_mode!, ["default","link","button","image","interactive"].indexOf(store.mode));
    gl.uniform1f(u.u_dark!, isDarkRef.current ? 1 : 0);
    gl.uniform1f(u.u_dpr!, dpr);

    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    rafRef.current = requestAnimationFrame(render);
  }, []);

  /* ── Pointer events ── */
  useEffect(() => {
    // Detect touch-primary devices — disable custom cursor
    if (!window.matchMedia("(pointer: fine)").matches) return;
    // Detect reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const onMove = (e: PointerEvent) => {
      store.targetX = e.clientX;
      store.targetY = e.clientY;
      store.hidden  = false;
      store.mode    = classifyElement(document.elementFromPoint(e.clientX, e.clientY));
    };
    const onLeave = () => { store.hidden = true; };
    const onOver  = (e: MouseEvent) => {
      store.mode = classifyElement(e.target as Element);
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
  }, []);

  /* ── Page visibility pause ── */
  useEffect(() => {
    const onVis = () => {
      if (document.hidden) cancelAnimationFrame(rafRef.current);
      else { rafRef.current = requestAnimationFrame(render); }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [render]);

  /* ── Resize ── */
  useEffect(() => {
    window.addEventListener("resize", resize, { passive: true });
    return () => window.removeEventListener("resize", resize);
  }, [resize]);

  /* ── Mount ── */
  useEffect(() => {
    initGL();
    rafRef.current = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(rafRef.current);
      glRef.current = null;
    };
  }, [initGL, render]);

  // Don't render on touch devices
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
