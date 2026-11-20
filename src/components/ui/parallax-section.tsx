import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

interface ParallaxLayerProps {
  children: React.ReactNode;
  speed?: number; // multiplier: positive = slower, negative = faster than scroll
  className?: string;
  offset?: readonly [string, string]; // scroll offset range
}

/**
 * ParallaxLayer — applies a smooth, spring-based vertical parallax to children.
 * Uses useSpring for extra buttery motion, works within MotionConfig reducedMotion.
 */
export function ParallaxLayer({
  children,
  speed = 0.3,
  className,
  offset = ["start end", "end start"] as const,
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as ["start end", "end start"],
  });

  const rawY = useTransform(scrollYProgress, [0, 1], [speed * -80, speed * 80]);
  const y = useSpring(rawY, { stiffness: 80, damping: 25, restDelta: 0.001 });

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.div style={{ y }}>{children}</motion.div>
    </div>
  );
}

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

/** Alias kept for backward compatibility */
export function ParallaxSection({ children, speed = 0.3, className }: ParallaxSectionProps) {
  return (
    <ParallaxLayer speed={speed} className={className}>
      {children}
    </ParallaxLayer>
  );
}

/**
 * ParallaxImage — parallax image container that maintains aspect ratio
 * and extends the image slightly to prevent edge gaps.
 */
export function ParallaxImage({
  src,
  alt,
  speed = 0.25,
  className,
  imgClassName,
}: {
  src: string;
  alt: string;
  speed?: number;
  className?: string;
  imgClassName?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const rawY = useTransform(scrollYProgress, [0, 1], [speed * -60, speed * 60]);
  const y = useSpring(rawY, { stiffness: 80, damping: 25 });

  return (
    <div ref={ref} className={cn("overflow-hidden", className)}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.12 }}
        loading="lazy"
        className={cn("w-full h-full object-cover will-change-transform", imgClassName)}
      />
    </div>
  );
}
