import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * SectionTransition — creates a smooth visual bridge between sections.
 * Type "wave" creates a curved SVG wave divider.
 * Type "diagonal" creates an angled cut.
 * Type "fade" creates a gradient fade.
 */

interface SectionTransitionProps {
  type?: "wave" | "diagonal" | "fade" | "line";
  fromColor?: string;
  toColor?: string;
  className?: string;
  flip?: boolean;
}

export function SectionTransition({
  type = "fade",
  fromColor = "var(--surface)",
  toColor = "var(--bg)",
  className,
  flip = false,
}: SectionTransitionProps) {
  if (type === "wave") {
    return (
      <div
        className={cn("relative overflow-hidden h-16 md:h-24", className)}
        style={{ background: toColor }}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          style={{ transform: flip ? "scaleY(-1)" : undefined }}
        >
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,0 L0,0 Z"
            fill={fromColor}
          />
        </svg>
      </div>
    );
  }

  if (type === "diagonal") {
    return (
      <div
        className={cn("relative overflow-hidden h-16 md:h-28", className)}
        style={{ background: toColor }}
        aria-hidden="true"
      >
        <div
          className="absolute inset-0"
          style={{
            background: fromColor,
            clipPath: flip
              ? "polygon(0 0, 100% 0, 100% 100%, 0 0)"
              : "polygon(0 0, 100% 0, 0 100%)",
          }}
        />
      </div>
    );
  }

  if (type === "line") {
    return (
      <div
        className={cn("overflow-hidden", className)}
        aria-hidden="true"
      >
        <motion.div
          className="h-px w-full origin-left"
          style={{ background: "var(--border)" }}
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    );
  }

  // Default: gradient fade
  return (
    <div
      className={cn("h-24 md:h-32 pointer-events-none", className)}
      style={{
        background: `linear-gradient(to bottom, ${fromColor}, ${toColor})`,
      }}
      aria-hidden="true"
    />
  );
}

/**
 * ScrollProgressBar — fixed thin progress bar at the top of the viewport.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 z-50 h-[2px] origin-left"
      style={{
        scaleX,
        background: "var(--accent)",
        transformOrigin: "left",
      }}
      aria-hidden="true"
    />
  );
}

/**
 * SectionConnector — a vertical line with animated draw that connects sections.
 */
export function SectionConnector({ className }: { className?: string }) {
  return (
    <div className={cn("flex justify-center py-8 md:py-12", className)} aria-hidden="true">
      <motion.div
        className="w-px"
        style={{ background: "var(--border)", originY: 0 }}
        initial={{ height: 0 }}
        whileInView={{ height: 60 }}
        viewport={{ once: true, margin: "-20px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      />
    </div>
  );
}

/**
 * MarqueeStrip — a horizontally scrolling text ticker.
 */
export function MarqueeStrip({
  items,
  className,
  speed = 32,
}: {
  items: string[];
  className?: string;
  speed?: number;
}) {
  const doubled = [...items, ...items];

  return (
    <div
      className={cn(
        "overflow-hidden py-4 border-y select-none",
        className
      )}
      style={{ borderColor: "var(--border)" }}
      aria-hidden="true"
      data-cursor="interactive"
    >
      <motion.div
        className="flex gap-12 whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{
          duration: speed,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="shrink-0"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(16px, 2vw, 24px)",
              color: "var(--muted-fg)",
              letterSpacing: "-0.01em",
            }}
          >
            {item}
            <span
              className="mx-6 inline-block"
              style={{ color: "var(--accent)" }}
            >
              ◆
            </span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}

/**
 * ScrollTriggeredScale — wraps children in a scale reveal tied to scroll.
 */
export function ScrollTriggeredScale({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * RevealOnScroll — animated section reveal wrapper.
 * Cleaner variant of Reveal for use in new sections.
 */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  y = 20,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/**
 * HorizontalScrollTrack — a wrapper enabling smooth horizontal scrolling
 * on a section with mouse wheel support.
 */
export function HorizontalScrollTrack({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    // Only hijack if predominantly horizontal delta
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    // Scroll horizontally with vertical wheel
    ref.current.scrollLeft += e.deltaY;
  };

  return (
    <div
      ref={ref}
      className={cn(
        "flex overflow-x-auto overflow-y-hidden gap-6 pb-4 scroll-smooth snap-x snap-mandatory",
        "scrollbar-thin",
        className
      )}
      onWheel={handleWheel}
      style={{ WebkitOverflowScrolling: "touch" }}
    >
      {children}
    </div>
  );
}
