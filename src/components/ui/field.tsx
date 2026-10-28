import * as React from "react";
import * as L from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

const base: React.CSSProperties = {
  width: "100%",
  border: "1.5px solid var(--border)",
  background: "var(--surface)",
  color: "var(--fg)",
  padding: "10px 12px",
  fontSize: "15px",
  fontFamily: "var(--font-sans)",
  borderRadius: 0,
  transition: "border-color 0.15s",
  outline: "none",
};

export const Label = ({ className, ...p }: React.ComponentProps<typeof L.Root>) => (
  <L.Root
    className={cn("mt-5 mb-1.5 block text-sm font-extrabold", className)}
    style={{ color: "var(--fg)" }}
    {...p}
  />
);

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, style, ...p }, r) => (
    <input
      ref={r}
      className={cn("block", className)}
      style={{ ...base, ...style }}
      onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
      {...p}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, style, ...p }, r) => (
    <textarea
      ref={r}
      className={cn("block resize-y", className)}
      style={{ ...base, ...style }}
      onFocus={(e) => { e.currentTarget.style.borderColor = "var(--accent)"; }}
      onBlur={(e) => { e.currentTarget.style.borderColor = "var(--border)"; }}
      {...p}
    />
  )
);
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, style, ...p }, r) => (
    <select
      ref={r}
      className={cn("block", className)}
      style={{ ...base, ...style, cursor: "pointer" }}
      {...p}
    />
  )
);
Select.displayName = "Select";

export const FieldError = ({ id, msg }: { id: string; msg?: string }) => (
  <p
    id={id}
    role={msg ? "alert" : undefined}
    className="min-h-5 text-sm"
    style={{ color: "#dc2626" }}
  >
    {msg}
  </p>
);
