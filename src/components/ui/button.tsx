import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva(
  "inline-flex items-center justify-center font-extrabold text-[14px] tracking-[0.02em] px-5 py-3.5 no-underline transition-all duration-200 disabled:opacity-40 disabled:pointer-events-none cursor-pointer",
  {
    variants: {
      variant: {
        default: "bg-[var(--accent)] text-white hover:opacity-90 active:scale-[0.98]",
        pink: "bg-[var(--accent-sec)] text-[var(--fg)] hover:opacity-85 active:scale-[0.98]",
        outline: "ring-2 ring-inset ring-[var(--border)] text-[var(--fg)] hover:bg-[var(--surface-muted)] active:scale-[0.98]",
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
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, asChild, ...p }, ref) => {
    const C = asChild ? Slot : "button";
    return <C ref={ref} className={cn(variants({ variant }), className)} {...p} />;
  }
);
Button.displayName = "Button";
