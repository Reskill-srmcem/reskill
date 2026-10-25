import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const variants = cva("inline-flex items-center justify-center font-extrabold text-[15px] px-5 py-3.5 no-underline transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer", {
  variants: { variant: {
    default: "bg-accent text-white hover:bg-ink", pink: "bg-pink text-ink hover:bg-white",
    outline: "ring-2 ring-inset ring-current hover:bg-ink hover:text-paper" } },
  defaultVariants: { variant: "default" },
});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof variants> { asChild?: boolean }
export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(({ className, variant, asChild, ...p }, ref) => {
  const C = asChild ? Slot : "button";
  return <C ref={ref} className={cn(variants({ variant }), className)} {...p} />;
});
Button.displayName = "Button";
