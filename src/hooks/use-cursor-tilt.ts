/**
 * useCursorTilt — pointer-relative 3D tilt for image cards
 *
 * Usage:
 *   const tiltRef = useCursorTilt({ maxAngle: 8 });
 *   <div ref={tiltRef} style={{ transformStyle: "preserve-3d" }}>...</div>
 *
 * On touch devices the ref does nothing (no event listeners).
 * Respects prefers-reduced-motion — does not register listeners.
 */

import { useRef, useCallback } from "react";

interface TiltOptions {
  /** Max rotation in degrees (default 8) */
  maxAngle?: number;
  /** Spring-like ease factor 0–1 (default 0.12) */
  ease?: number;
  /** Scale on hover (default 1.02) */
  hoverScale?: number;
}

export function useCursorTilt<T extends HTMLElement = HTMLDivElement>({
  maxAngle = 8,
  ease = 0.12,
  hoverScale = 1.02,
}: TiltOptions = {}) {
  const ref = useRef<T>(null);
  const rafId = useRef<number>(0);
  const current = useRef({ rx: 0, ry: 0 });
  const target = useRef({ rx: 0, ry: 0 });

  const animate = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const dx = target.current.rx - current.current.rx;
    const dy = target.current.ry - current.current.ry;
    if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) return;
    current.current.rx += dx * ease;
    current.current.ry += dy * ease;
    el.style.transform = `perspective(900px) rotateX(${current.current.rx}deg) rotateY(${current.current.ry}deg) scale(${hoverScale})`;
    rafId.current = requestAnimationFrame(animate);
  }, [ease, hoverScale]);

  const handleMouseMove = useCallback(
    (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const nx = (e.clientX - cx) / (rect.width / 2); // -1 → 1
      const ny = (e.clientY - cy) / (rect.height / 2); // -1 → 1
      target.current.rx = -ny * maxAngle;
      target.current.ry = nx * maxAngle;
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(animate);
    },
    [animate, maxAngle]
  );

  const handleMouseLeave = useCallback(() => {
    target.current.rx = 0;
    target.current.ry = 0;
    cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(animate);
  }, [animate]);

  const setRef = useCallback(
    (node: T | null) => {
      // Cleanup previous
      const prev = ref.current;
      if (prev) {
        prev.removeEventListener("mousemove", handleMouseMove);
        prev.removeEventListener("mouseleave", handleMouseLeave);
      }

      // @ts-ignore — assign to ref.current
      ref.current = node;

      if (!node) return;

      // Skip on touch-primary devices or reduced-motion
      const isTouch = !window.matchMedia("(pointer: fine)").matches;
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (isTouch || reducedMotion) return;

      node.addEventListener("mousemove", handleMouseMove, { passive: true });
      node.addEventListener("mouseleave", handleMouseLeave, { passive: true });
      node.style.willChange = "transform";
      node.style.transition = "transform 0.08s linear";
    },
    [handleMouseMove, handleMouseLeave]
  );

  return setRef;
}
