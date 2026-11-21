/**
 * RESKILLL — DEPTH COMPOSITION SYSTEM
 * Creates layered 2.5D scenes from transparent cutout images.
 */

import { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

export interface DepthLayer {
  src: string;
  alt?: string;
  /** Width as CSS string or px number */
  size: number | string;
  /** Position from parent container edges */
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  /** z-index */
  z?: number;
  /** Float animation: a/b/c/spin/none */
  animation?: "a" | "b" | "c" | "spin" | "drift" | "none";
  /** Animation delay in seconds */
  delay?: number;
  /** Opacity 0-1 */
  opacity?: number;
  /** Drop shadow */
  shadow?: "sm" | "md" | "lg" | "none" | "blue" | "lime";
  /** Entrance animation delay */
  entranceDelay?: number;
}

const shadowFilters = {
  none:  "none",
  sm:    "drop-shadow(0 8px 24px rgba(0,0,0,0.22))",
  md:    "drop-shadow(0 16px 48px rgba(0,0,0,0.3))",
  lg:    "drop-shadow(0 32px 80px rgba(0,0,0,0.42))",
  blue:  "drop-shadow(0 0 40px rgba(33,75,255,0.38)) drop-shadow(0 20px 60px rgba(0,0,0,0.3))",
  lime:  "drop-shadow(0 0 40px rgba(214,255,101,0.42)) drop-shadow(0 16px 48px rgba(0,0,0,0.5))",
};

const animMap = {
  a:    { y: [0, -16, -6, 0], rotate: [0, 1.5, -1, 0] },
  b:    { y: [0, -20, -8, 0], rotate: [0, -2, 1.2, 0] },
  c:    { y: [0, -12, 0],     scale: [1, 1.025, 1] },
  spin: { rotate: [0, 360] },
  drift:{ x: [0, 12, -8, 0], y: [0, -8, -14, 0] },
  none: {},
};

const durationMap = { a: 7, b: 9, c: 6, spin: 24, drift: 11, none: 0 };
const easeMap = { a: "easeInOut", b: "easeInOut", c: "easeInOut", spin: "linear", drift: "easeInOut", none: "linear" };

interface DepthCompositionProps {
  layers: DepthLayer[];
  /** Container aspect ratio, e.g. "3/2" */
  ratio?: string;
  className?: string;
  style?: React.CSSProperties;
  /** Enable group cursor tilt */
  tiltOnCursor?: boolean;
}

export function DepthComposition({
  layers,
  ratio,
  className = "",
  style,
  tiltOnCursor = false,
}: DepthCompositionProps) {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltState = useRef({ x: 0, y: 0, rafId: 0 });
  const isTouchDevice = typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches;

  useEffect(() => {
    if (!tiltOnCursor || prefersReducedMotion || isTouchDevice) return;
    const el = containerRef.current;
    if (!el) return;

    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      tiltState.current.x = ((e.clientY - cy) / (rect.height / 2)) * 4;
      tiltState.current.y = -((e.clientX - cx) / (rect.width / 2)) * 4;
    };

    const rafLoop = () => {
      if (el) {
        el.style.transform = `perspective(1000px) rotateX(${tiltState.current.x}deg) rotateY(${tiltState.current.y}deg)`;
        tiltState.current.x *= 0.92;
        tiltState.current.y *= 0.92;
      }
      tiltState.current.rafId = requestAnimationFrame(rafLoop);
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    tiltState.current.rafId = requestAnimationFrame(rafLoop);
    return () => {
      document.removeEventListener("pointermove", onMove);
      cancelAnimationFrame(tiltState.current.rafId);
    };
  }, [tiltOnCursor, prefersReducedMotion, isTouchDevice]);

  return (
    <div
      ref={containerRef}
      className={`relative ${className}`}
      style={{
        aspectRatio: ratio,
        transformStyle: "preserve-3d",
        willChange: tiltOnCursor ? "transform" : undefined,
        overflow: "visible",
        ...style,
      }}
    >
      {layers.map((layer, i) => {
        const anim = prefersReducedMotion ? animMap.none : animMap[layer.animation ?? "none"];
        const dur = durationMap[layer.animation ?? "none"];
        const ease = easeMap[layer.animation ?? "none"];
        const sizeValue = typeof layer.size === "number" ? `${layer.size}px` : layer.size;

        return (
          <motion.img
            key={i}
            src={layer.src}
            alt={layer.alt ?? ""}
            loading="lazy"
            draggable={false}
            className="absolute object-contain select-none"
            style={{
              width: sizeValue,
              top: layer.top,
              right: layer.right,
              bottom: layer.bottom,
              left: layer.left,
              zIndex: layer.z ?? i,
              opacity: layer.opacity ?? 1,
              filter: shadowFilters[layer.shadow ?? "none"],
              pointerEvents: "none",
            }}
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            whileInView={{
              opacity: layer.opacity ?? 1,
              scale: 1,
              y: 0,
            }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{
              duration: 1,
              delay: layer.entranceDelay ?? i * 0.12,
              ease: [0.16, 1, 0.3, 1],
            }}
            animate={
              prefersReducedMotion || layer.animation === "none"
                ? undefined
                : {
                    ...anim,
                    transition: {
                      duration: dur,
                      repeat: Infinity,
                      ease,
                      delay: layer.delay ?? 0,
                    } as never,
                  }
            }
          />
        );
      })}
    </div>
  );
}
