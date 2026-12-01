import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

const variants = cva(
  "inline-flex items-center justify-center font-extrabold text-[14px] tracking-[0.02em] px-5 py-3.5 no-underline transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none cursor-pointer btn-sweep relative overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg)]",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent)] text-white hover:opacity-95 active:scale-[0.98]",
        pink: "bg-[var(--accent-sec)] text-[#0B0C10] hover:opacity-90 active:scale-[0.98]",
        outline: "ring-1.5 ring-inset ring-[var(--border)] bg-[var(--surface)]/50 text-[var(--fg)] hover:border-[var(--accent)] hover:bg-[var(--surface-muted)] active:scale-[0.98]",
        ghost: "text-[var(--fg)] hover:bg-[var(--surface-muted)] active:scale-[0.98]",
      },
    },
    defaultVariants: { variant: "default" },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof variants> {
  asChild?: boolean;
  magnetic?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild, magnetic = false, ...p }, ref) => {
    const C = asChild ? Slot : "button";

    // Magnetic effect — desktop only
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const springX = useSpring(x, { stiffness: 300, damping: 30 });
    const springY = useSpring(y, { stiffness: 300, damping: 30 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
      if (!magnetic) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      x.set((e.clientX - cx) * 0.35);
      y.set((e.clientY - cy) * 0.35);
    };

    const handleMouseLeave = () => {
      x.set(0);
      y.set(0);
    };

    return (
      <motion.div
        className="btn-magnetic inline-flex"
        style={magnetic ? { x: springX, y: springY } : {}}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        <C
          ref={ref}
          className={cn(variants({ variant }), className)}
          data-cursor="button"
          {...p}
        />
      </motion.div>
    );
  }
);
Button.displayName = "Button";
