import { motion, type Variants } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextRevealProps {
  children: string;
  className?: string;
  delay?: number;
  stagger?: number;
}

export function TextReveal({
  children,
  className,
  delay = 0,
  stagger = 0.05,
}: TextRevealProps) {
  const words = children.split(" ");

  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const word: Variants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
      className={cn("overflow-hidden", className)}
    >
      <span style={{ display: "flex", flexWrap: "wrap", gap: "0.25em" }}>
        {words.map((w, i) => (
          <span
            key={i}
            style={{ display: "inline-block", overflow: "hidden", lineHeight: "1.1" }}
          >
            <motion.span style={{ display: "inline-block" }} variants={word}>
              {w}
            </motion.span>
          </span>
        ))}
      </span>
    </motion.div>
  );
}

/**
 * LineReveal — reveals a single line of text from behind a clip mask.
 * Observes the un-transformed outer wrapper so IntersectionObserver never
 * misses a line due to initial y-offset. Set `immediate` for above-the-fold heroes.
 */
export function LineReveal({
  children,
  className,
  style,
  delay = 0,
  duration = 0.65,
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  delay?: number;
  duration?: number;
  immediate?: boolean;
}) {
  const innerVariants: Variants = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: { duration, delay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.span
      style={{ display: "block", overflow: "hidden" }}
      initial="hidden"
      {...(immediate
        ? { animate: "visible" }
        : { whileInView: "visible", viewport: { once: true, amount: 0.05 } })}
    >
      <motion.span className={cn("block", className)} style={style} variants={innerVariants}>
        {children}
      </motion.span>
    </motion.span>
  );
}

/**
 * FadeReveal — simple fade + translate reveal.
 * Set `immediate` for above-the-fold hero copy.
 */
export function FadeReveal({
  children,
  className,
  delay = 0,
  direction = "up",
  immediate = false,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: "up" | "left" | "right" | "fade";
  immediate?: boolean;
}) {
  const initial = {
    up: { opacity: 0, y: 18 },
    left: { opacity: 0, x: -20 },
    right: { opacity: 0, x: 20 },
    fade: { opacity: 0 },
  }[direction];

  const animate = {
    up: { opacity: 1, y: 0 },
    left: { opacity: 1, x: 0 },
    right: { opacity: 1, x: 0 },
    fade: { opacity: 1 },
  }[direction];

  return (
    <motion.div
      className={className}
      initial={initial}
      {...(immediate
        ? { animate }
        : { whileInView: animate, viewport: { once: true, amount: 0.05 } })}
      transition={{ duration: 0.5, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerReveal({
  children,
  className,
  stagger = 0.06,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  const container: Variants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, ease: [0.2, 0.7, 0.2, 1] },
    },
  };

  return (
    <motion.div
      className={className}
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.05 }}
    >
      {Array.isArray(children)
        ? children.map((child, i) => (
            <motion.div key={i} variants={item}>
              {child}
            </motion.div>
          ))
        : children}
    </motion.div>
  );
}
