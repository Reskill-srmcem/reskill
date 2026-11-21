/**
 * RESKILLL — FLOATING OBJECT SYSTEM
 * 2.5D depth-aware floating visual component.
 * Supports: entrance animation, idle float, cursor tilt, scroll parallax.
 * Performance: RAF-based, no React state for pointer tracking.
 */

import { useRef, useEffect, useCallback } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

export interface FloatingObjectProps {
  src: string;
  alt?: string;
  /** Width in px or CSS string */
  size?: number | string;
  /** CSS class additions */
  className?: string;
  /** Depth layer: 1=back, 2=mid, 3=fore, 4=top */
  depth?: 1 | 2 | 3 | 4;
  /** Float animation variant */
  float?: "a" | "b" | "c" | "none";
  /** Drop shadow intensity */
  shadow?: "none" | "sm" | "md" | "lg";
  /** Delay entrance animation */
  delay?: number;
  /** Whether to respond to cursor tilt */
  tiltOnCursor?: boolean;
  /** Maximum tilt in degrees */
  maxTilt?: number;
  /** Entrance animation: fade-up or scale */
  entrance?: "fade-up" | "scale" | "fade";
  /** Opacity */
  opacity?: number;
  /** Additional inline styles */
  style?: React.CSSProperties;
  /** Scroll speed multiplier for parallax (0 = no parallax) */
  scrollSpeed?: number;
}

const shadowMap = {
  none: "",
  sm: "drop-shadow(0 8px 24px rgba(0,0,0,0.22))",
  md: "drop-shadow(0 16px 48px rgba(0,0,0,0.3))",
  lg: "drop-shadow(0 32px 80px rgba(0,0,0,0.42))",
};

const floatVariants = {
  a: { animate: { y: [0, -16, -6, 0], rotate: [0, 1.5, -1, 0] }, transition: { duration: 7, repeat: Infinity, ease: "easeInOut" } },
  b: { animate: { y: [0, -20, -8, 0], rotate: [0, -2, 1.2, 0] }, transition: { duration: 9, repeat: Infinity, ease: "easeInOut" } },
  c: { animate: { y: [0, -12, 0], scale: [1, 1.02, 1] }, transition: { duration: 6, repeat: Infinity, ease: "easeInOut" } },
  none: { animate: {}, transition: {} },
};

const entranceVariants = {
  "fade-up": {
    hidden: { opacity: 0, y: 40 },
    visible: (delay: number) => ({ opacity: 1, y: 0, transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }),
  },
  "scale": {
    hidden: { opacity: 0, scale: 0.85 },
    visible: (delay: number) => ({ opacity: 1, scale: 1, transition: { duration: 1.1, delay, ease: [0.16, 1, 0.3, 1] as [number, number, number, number] } }),
  },
  "fade": {
    hidden: { opacity: 0 },
    visible: (delay: number) => ({ opacity: 1, transition: { duration: 0.9, delay, ease: [0.2, 0.7, 0.2, 1] as [number, number, number, number] } }),
  },
};

export function FloatingObject({
  src,
  alt = "",
  size = 320,
  className = "",
  depth = 2,
  float = "b",
  shadow = "md",
  delay = 0,
  tiltOnCursor = false,
  maxTilt = 8,
  entrance = "fade-up",
  opacity = 1,
  style,
  scrollSpeed = 0,
}: FloatingObjectProps) {
  const prefersReducedMotion = useReducedMotion();
  const imgRef = useRef<HTMLDivElement>(null);
  const tiltRef = useRef({ x: 0, y: 0, rafId: 0 });
  const isTouchDevice = typeof window !== "undefined" && !window.matchMedia("(pointer: fine)").matches;

  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({ target: containerRef });
  const scrollY = useTransform(scrollYProgress, [0, 1], [0, scrollSpeed * 120]);

  // Cursor tilt using RAF — no React state re-renders
  useEffect(() => {
    if (!tiltOnCursor || prefersReducedMotion || isTouchDevice) return;

    const el = imgRef.current;
    if (!el) return;

    const onPointerMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      tiltRef.current.x = dy * maxTilt;
      tiltRef.current.y = -dx * maxTilt;
    };

    const animate = () => {
      if (el) {
        el.style.transform = `perspective(800px) rotateX(${tiltRef.current.x}deg) rotateY(${tiltRef.current.y}deg)`;
      }
      tiltRef.current.rafId = requestAnimationFrame(animate);
    };

    const onLeave = () => {
      tiltRef.current.x *= 0.9;
      tiltRef.current.y *= 0.9;
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);
    tiltRef.current.rafId = requestAnimationFrame(animate);

    return () => {
      document.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerleave", onLeave);
      cancelAnimationFrame(tiltRef.current.rafId);
    };
  }, [tiltOnCursor, maxTilt, prefersReducedMotion, isTouchDevice]);

  const sizeValue = typeof size === "number" ? `${size}px` : size;
  const filterValue = shadowMap[shadow];
  const floatConfig = prefersReducedMotion ? floatVariants.none : floatVariants[float];
  const entranceConfig = entranceVariants[entrance];

  return (
    <motion.div
      ref={imgRef}
      className={className}
      style={{
        width: sizeValue,
        opacity,
        filter: filterValue,
        willChange: "transform",
        transformStyle: "preserve-3d",
        ...style,
      }}
      variants={entranceConfig}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-60px" }}
      custom={delay}
    >
      <motion.img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-auto object-contain select-none"
        draggable={false}
        {...(prefersReducedMotion ? {} : {
          animate: floatConfig.animate,
          transition: floatConfig.transition,
        })}
        style={{ y: scrollSpeed ? scrollY : undefined } as React.CSSProperties}
      />
    </motion.div>
  );
}

/**
 * InlineFloatingObject — absolutely positioned, for use in depth compositions
 */
export interface InlineFloatingObjectProps extends FloatingObjectProps {
  top?: string;
  right?: string;
  bottom?: string;
  left?: string;
  zIndex?: number;
}

export function InlineFloatingObject({
  top,
  right,
  bottom,
  left,
  zIndex = 2,
  style,
  ...props
}: InlineFloatingObjectProps) {
  return (
    <FloatingObject
      {...props}
      style={{
        position: "absolute",
        top,
        right,
        bottom,
        left,
        zIndex,
        pointerEvents: "none",
        ...style,
      }}
    />
  );
}
