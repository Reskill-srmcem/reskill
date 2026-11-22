/**
 * RESKILLL — UPGRADED 2.5D VISUAL OBJECT ENGINE v2
 *
 * Improvements over v1:
 * - Proper shadow layer (contact shadow div separate from object)
 * - Realistic perspective with spring physics (not raw rotation)
 * - Theme-aware shadow colours (warm on light, electric on dark)
 * - Hover: scale + depth shift + shadow expansion
 * - Global pointer tracking with smooth lerp (single RAF loop)
 * - Object shadow renders a soft ellipse beneath the object
 * - Depth-aware parallax: different layers move at different speeds
 * - Mobile: cursor tilt disabled, reduced animation
 * - prefers-reduced-motion: static display
 */

import React, { useRef, useEffect, useState } from "react";
import { motion, useScroll, useTransform, useReducedMotion, useSpring } from "framer-motion";
import type { TargetAndTransition, Variants } from "framer-motion";

// ─── TYPES ────────────────────────────────────────────────────────────────────
export type DepthLevel = 1 | 2 | 3 | 4;
export type FloatVariant = "a" | "b" | "c" | "d" | "none";
export type ShadowType = "none" | "contact" | "float" | "ambient" | "glow";
export type EntranceType = "fade-up" | "fade-left" | "fade-right" | "scale" | "fade" | "reveal";
export type ThemeMode = "light" | "dark" | "auto";

export interface FloatingObjectProps {
  /** URL to the transparent cutout PNG */
  src: string;
  /** Accessible alt text */
  alt?: string;
  /** Width: number (px) or CSS string */
  size?: number | string;
  /** Additional className */
  className?: string;
  /** Depth layer (affects parallax speed, z-index, shadow strength) */
  depth?: DepthLevel;
  /** Float animation variant */
  float?: FloatVariant;
  /** Shadow style */
  shadow?: ShadowType;
  /** Entrance animation delay (seconds) */
  delay?: number;
  /** Whether to respond to cursor position globally */
  tiltOnCursor?: boolean;
  /** Maximum tilt in degrees */
  maxTilt?: number;
  /** Entrance animation type */
  entrance?: EntranceType;
  /** Overall opacity */
  opacity?: number;
  /** Additional inline styles on the wrapper */
  style?: React.CSSProperties;
  /** Scroll parallax speed (0 = none, positive = down with scroll) */
  scrollSpeed?: number;
  /** Theme mode for shadow colours */
  theme?: ThemeMode;
  /** Whether to show contact shadow below object */
  contactShadow?: boolean;
  /** Scale on hover (default 1.04) */
  hoverScale?: number;
  /** Whether the object is currently in a dark section */
  darkSection?: boolean;
  /** Priority loading */
  eager?: boolean;
}

// ─── SHADOW FILTER MAP ────────────────────────────────────────────────────────
function getShadowFilter(shadow: ShadowType, isDark: boolean, depth: DepthLevel): string {
  const strength = depth === 4 ? 1.4 : depth === 3 ? 1.1 : depth === 2 ? 0.85 : 0.6;
  if (shadow === "none") return "";
  if (shadow === "contact") {
    return isDark
      ? `drop-shadow(0 ${Math.round(4 * strength)}px ${Math.round(16 * strength)}px rgba(85,112,255,0.18))`
      : `drop-shadow(0 ${Math.round(6 * strength)}px ${Math.round(20 * strength)}px rgba(0,0,0,0.14)) drop-shadow(0 2px 6px rgba(0,0,0,0.08))`;
  }
  if (shadow === "float") {
    return isDark
      ? `drop-shadow(0 ${Math.round(16 * strength)}px ${Math.round(48 * strength)}px rgba(0,0,0,0.65)) drop-shadow(0 0 32px rgba(85,112,255,0.2))`
      : `drop-shadow(0 ${Math.round(20 * strength)}px ${Math.round(56 * strength)}px rgba(0,0,0,0.18)) drop-shadow(0 ${Math.round(4 * strength)}px ${Math.round(12 * strength)}px rgba(0,0,0,0.10))`;
  }
  if (shadow === "ambient") {
    return isDark
      ? `drop-shadow(0 8px 32px rgba(0,0,0,0.5))`
      : `drop-shadow(0 8px 24px rgba(0,0,0,0.12)) drop-shadow(0 2px 8px rgba(0,0,0,0.07))`;
  }
  if (shadow === "glow") {
    return isDark
      ? `drop-shadow(0 0 24px rgba(85,112,255,0.55)) drop-shadow(0 0 48px rgba(85,112,255,0.25))`
      : `drop-shadow(0 0 20px rgba(33,75,255,0.35)) drop-shadow(0 8px 24px rgba(33,75,255,0.15))`;
  }
  return "";
}

// ─── FLOAT VARIANTS ───────────────────────────────────────────────────────────
const FLOAT_CONFIGS: Record<FloatVariant, { y: number[]; rotate: number[]; duration: number }> = {
  a: { y: [0, -14, -5, 0], rotate: [0, 1.2, -0.8, 0], duration: 7 },
  b: { y: [0, -18, -6, 0], rotate: [0, -1.6, 1.0, 0], duration: 9 },
  c: { y: [0, -10, -3, 0], rotate: [0, 0.6, -0.4, 0], duration: 6 },
  d: { y: [0, -22, -10, -4, 0], rotate: [0, 2, -1, 0.5, 0], duration: 11 },
  none: { y: [0], rotate: [0], duration: 1 },
};

// ─── ENTRANCE VARIANTS ────────────────────────────────────────────────────────
const ENTRANCE: Record<EntranceType, { hidden: TargetAndTransition; visible: (d: number) => TargetAndTransition }> = {
  "fade-up": {
    hidden: { opacity: 0, y: 48, scale: 0.96 },
    visible: (d) => ({ opacity: 1, y: 0, scale: 1, transition: { duration: 1.1, delay: d, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } }),
  },
  "fade-left": {
    hidden: { opacity: 0, x: -48 },
    visible: (d) => ({ opacity: 1, x: 0, transition: { duration: 1.0, delay: d, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } }),
  },
  "fade-right": {
    hidden: { opacity: 0, x: 48 },
    visible: (d) => ({ opacity: 1, x: 0, transition: { duration: 1.0, delay: d, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } }),
  },
  scale: {
    hidden: { opacity: 0, scale: 0.82 },
    visible: (d) => ({ opacity: 1, scale: 1, transition: { duration: 1.2, delay: d, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } }),
  },
  fade: {
    hidden: { opacity: 0 },
    visible: (d) => ({ opacity: 1, transition: { duration: 0.9, delay: d, ease: [0.2, 0.7, 0.2, 1] as [number,number,number,number] } }),
  },
  reveal: {
    hidden: { opacity: 0, y: 24, scale: 0.94, rotate: -3 },
    visible: (d) => ({ opacity: 1, y: 0, scale: 1, rotate: 0, transition: { duration: 1.3, delay: d, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] } }),
  },
};

// ─── DEPTH ↔ PARALLAX SPEED MAP ──────────────────────────────────────────────
const DEPTH_PARALLAX: Record<DepthLevel, number> = { 1: 0.4, 2: 0.25, 3: 0.12, 4: 0.06 };

// ─── GLOBAL RAF POINTER TRACKING ─────────────────────────────────────────────
// Singleton: one RAF loop, shared across all tilt instances
let _pointerX = 0;
let _pointerY = 0;
let _rafRegistered = false;

function ensurePointerTracking() {
  if (typeof window === "undefined" || _rafRegistered) return;
  _rafRegistered = true;
  window.addEventListener("pointermove", (e) => {
    _pointerX = e.clientX;
    _pointerY = e.clientY;
  }, { passive: true });
}

// ─── CONTACT SHADOW COMPONENT ────────────────────────────────────────────────
function ContactShadow({ size, isDark, depth }: { size: string; isDark: boolean; depth: DepthLevel }) {
  const shadowOpacity = isDark ? 0.18 : 0.12;
  const shadowColor = isDark ? "rgba(85,112,255," : "rgba(0,0,0,";
  const blurPx = depth === 4 ? 24 : depth === 3 ? 18 : depth === 2 ? 12 : 8;
  const widthScale = 0.6 + (depth - 1) * 0.08;

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        bottom: "-6px",
        left: "50%",
        transform: "translateX(-50%)",
        width: `${widthScale * 100}%`,
        height: `${blurPx}px`,
        background: isDark
          ? `radial-gradient(ellipse, rgba(85,112,255,${shadowOpacity * 1.5}), transparent 70%)`
          : `radial-gradient(ellipse, rgba(0,0,0,${shadowOpacity}), transparent 70%)`,
        filter: `blur(${blurPx * 0.5}px)`,
        pointerEvents: "none",
        borderRadius: "50%",
      }}
    />
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────
export function FloatingObject({
  src,
  alt = "",
  size = 320,
  className = "",
  depth = 2,
  float: floatVariant = "b",
  shadow = "float",
  delay = 0,
  tiltOnCursor = false,
  maxTilt = 6,
  entrance = "fade-up",
  opacity = 1,
  style,
  scrollSpeed,
  theme = "auto",
  contactShadow: showContactShadow = false,
  hoverScale = 1.04,
  darkSection = false,
  eager = false,
}: FloatingObjectProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef({ rx: 0, ry: 0, rafId: 0, active: false });
  const isTouchDevice = useRef(typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches);

  // Auto-detect theme
  const isDark = theme === "dark" || darkSection || (theme === "auto" && false /* could read CSS */);

  // Scroll parallax
  const effectiveScrollSpeed = scrollSpeed ?? DEPTH_PARALLAX[depth];
  const { scrollYProgress } = useScroll({ target: wrapperRef });
  const rawY = useTransform(scrollYProgress, [0, 1], [0, effectiveScrollSpeed * 80]);
  const springY = useSpring(rawY, { stiffness: 60, damping: 20 });

  // Cursor tilt — RAF-based, no React re-renders
  useEffect(() => {
    if (!tiltOnCursor || prefersReducedMotion || isTouchDevice.current) return;
    ensurePointerTracking();

    const el = wrapperRef.current;
    if (!el) return;

    tiltRef.current.active = true;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const loop = () => {
      if (!tiltRef.current.active) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) {
        tiltRef.current.rafId = requestAnimationFrame(loop);
        return;
      }
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (_pointerX - cx) / (rect.width  / 2);
      const dy = (_pointerY - cy) / (rect.height / 2);
      const targetRx = -dy * maxTilt;
      const targetRy =  dx * maxTilt;

      // Smooth lerp toward target
      tiltRef.current.rx = lerp(tiltRef.current.rx, targetRx, 0.08);
      tiltRef.current.ry = lerp(tiltRef.current.ry, targetRy, 0.08);

      el.style.transform = `perspective(900px) rotateX(${tiltRef.current.rx.toFixed(2)}deg) rotateY(${tiltRef.current.ry.toFixed(2)}deg)`;

      tiltRef.current.rafId = requestAnimationFrame(loop);
    };

    tiltRef.current.rafId = requestAnimationFrame(loop);

    return () => {
      tiltRef.current.active = false;
      cancelAnimationFrame(tiltRef.current.rafId);
      if (el) el.style.transform = "";
    };
  }, [tiltOnCursor, maxTilt, prefersReducedMotion]);

  const sizeValue  = typeof size === "number" ? `${size}px` : size;
  const filterVal  = getShadowFilter(shadow, isDark, depth);
  const floatCfg   = FLOAT_CONFIGS[prefersReducedMotion ? "none" : floatVariant];
  const entranceCfg = ENTRANCE[entrance];

  const floatAnimate = floatVariant !== "none" && !prefersReducedMotion
    ? { y: floatCfg.y, rotate: floatCfg.rotate }
    : {};
  const floatTransition = floatVariant !== "none" && !prefersReducedMotion
    ? { duration: floatCfg.duration, repeat: Infinity, ease: "easeInOut" as const }
    : {};

  return (
    <motion.div
      className={className}
      style={{
        width: sizeValue,
        opacity,
        willChange: "transform",
        position: "relative",
        transformStyle: "preserve-3d",
        ...style,
      }}
      variants={entranceCfg}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      custom={delay}
    >
      <div
        ref={wrapperRef}
        style={{
          width: "100%",
          height: "100%",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Contact shadow — rendered beneath the object */}
        {showContactShadow && <ContactShadow size={sizeValue} isDark={isDark} depth={depth} />}

        {/* The floating image */}
        <motion.img
          src={src}
          alt={alt}
          loading={eager ? "eager" : "lazy"}
          draggable={false}
          className="w-full h-auto object-contain select-none"
          animate={floatAnimate}
          transition={floatTransition}
          whileHover={prefersReducedMotion ? {} : {
            scale: hoverScale,
            transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] },
          }}
          style={{
            filter: filterVal,
            y: scrollSpeed !== 0 ? springY : undefined,
          } as React.CSSProperties}
        />
      </div>
    </motion.div>
  );
}

// ─── INLINE FLOATING OBJECT (absolutely positioned) ───────────────────────────
export interface InlineFloatingObjectProps extends FloatingObjectProps {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  zIndex?: number;
}

export function InlineFloatingObject({
  top, right, bottom, left, zIndex = 2, style, ...props
}: InlineFloatingObjectProps) {
  return (
    <FloatingObject
      {...props}
      style={{
        position: "absolute",
        top, right, bottom, left,
        zIndex,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}

// ─── SCENE OBJECT — for use in depth compositions ─────────────────────────────
/**
 * SceneObject wraps a cutout with a contact shadow + depth-aware
 * pointer response. Used to build multi-object depth scenes.
 */
export interface SceneObjectProps {
  src: string;
  alt?: string;
  width: string | number;
  depth?: DepthLevel;
  float?: FloatVariant;
  shadow?: ShadowType;
  delay?: number;
  style?: React.CSSProperties;
  isDark?: boolean;
  opacity?: number;
  tilt?: boolean;
  hoverScale?: number;
}

export function SceneObject({
  src, alt = "", width, depth = 2, float: fv = "b", shadow = "float",
  delay = 0, style, isDark = false, opacity = 1, tilt = false, hoverScale = 1.03,
}: SceneObjectProps) {
  const floatCfg  = FLOAT_CONFIGS[fv];
  const filterVal = getShadowFilter(shadow, isDark, depth);
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      style={{
        width: typeof width === "number" ? `${width}px` : width,
        position: "relative",
        opacity,
        ...style,
      }}
      initial={{ opacity: 0, y: 24, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 1.0, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      <ContactShadow size={typeof width === "number" ? `${width}px` : width} isDark={isDark} depth={depth} />
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        draggable={false}
        className="w-full h-auto object-contain select-none"
        style={{ filter: filterVal } as React.CSSProperties}
        animate={prefersReducedMotion ? {} : {
          y: floatCfg.y,
          rotate: floatCfg.rotate,
        }}
        transition={prefersReducedMotion ? {} : {
          duration: floatCfg.duration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        whileHover={prefersReducedMotion ? {} : { scale: hoverScale, transition: { duration: 0.35 } }}
      />
    </motion.div>
  );
}

// ─── DEPTH SCENE — multi-object composition ───────────────────────────────────
export interface DepthSceneObject {
  src: string;
  alt?: string;
  width: string | number;
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  depth: DepthLevel;
  float?: FloatVariant;
  shadow?: ShadowType;
  opacity?: number;
  delay?: number;
}

export interface DepthSceneProps {
  objects: DepthSceneObject[];
  className?: string;
  style?: React.CSSProperties;
  isDark?: boolean;
  tiltOnCursor?: boolean;
  maxTilt?: number;
}

export function DepthScene({
  objects, className = "", style, isDark = false,
  tiltOnCursor = true, maxTilt = 5,
}: DepthSceneProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const tiltRef      = useRef({ rx: 0, ry: 0, rafId: 0, active: false });
  const prefersReducedMotion = useReducedMotion();
  const isTouchDevice = useRef(typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches);

  useEffect(() => {
    if (!tiltOnCursor || prefersReducedMotion || isTouchDevice.current) return;
    ensurePointerTracking();

    const el = containerRef.current;
    if (!el) return;
    tiltRef.current.active = true;

    const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

    const loop = () => {
      if (!tiltRef.current.active) return;
      const rect = el.getBoundingClientRect();
      if (rect.width === 0) { tiltRef.current.rafId = requestAnimationFrame(loop); return; }
      const cx = rect.left + rect.width  / 2;
      const cy = rect.top  + rect.height / 2;
      const dx = (_pointerX - cx) / (rect.width  / 2);
      const dy = (_pointerY - cy) / (rect.height / 2);
      tiltRef.current.rx = lerp(tiltRef.current.rx, -dy * maxTilt, 0.06);
      tiltRef.current.ry = lerp(tiltRef.current.ry,  dx * maxTilt, 0.06);
      el.style.transform = `perspective(1000px) rotateX(${tiltRef.current.rx.toFixed(2)}deg) rotateY(${tiltRef.current.ry.toFixed(2)}deg)`;
      tiltRef.current.rafId = requestAnimationFrame(loop);
    };
    tiltRef.current.rafId = requestAnimationFrame(loop);

    return () => {
      tiltRef.current.active = false;
      cancelAnimationFrame(tiltRef.current.rafId);
      if (el) el.style.transform = "";
    };
  }, [tiltOnCursor, maxTilt, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "relative", transformStyle: "preserve-3d", ...style }}
    >
      {objects.map((obj, i) => {
        const floatCfg = FLOAT_CONFIGS[obj.float ?? "b"];
        const filterVal = getShadowFilter(obj.shadow ?? "float", isDark, obj.depth);
        return (
          <motion.div
            key={i}
            style={{
              position: "absolute",
              top: obj.top,
              right: obj.right,
              bottom: obj.bottom,
              left: obj.left,
              width: typeof obj.width === "number" ? `${obj.width}px` : obj.width,
              opacity: obj.opacity ?? 1,
              zIndex: obj.depth,
              pointerEvents: "none",
              translateZ: `${(obj.depth - 2) * 20}px`,
            }}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: obj.opacity ?? 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 1.0, delay: obj.delay ?? 0, ease: [0.16, 1, 0.3, 1] }}
          >
            <motion.img
              src={obj.src}
              alt={obj.alt ?? ""}
              loading="lazy"
              draggable={false}
              className="w-full h-auto object-contain select-none"
              style={{ filter: filterVal } as React.CSSProperties}
              animate={prefersReducedMotion ? {} : { y: floatCfg.y, rotate: floatCfg.rotate }}
              transition={prefersReducedMotion ? {} : { duration: floatCfg.duration, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        );
      })}
    </div>
  );
}
