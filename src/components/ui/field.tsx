import * as React from "react";
import * as L from "@radix-ui/react-label";
import { cn } from "@/lib/utils";

const fieldClass =
  "block w-full border-[1.5px] border-[var(--border)] bg-[var(--surface)] text-[var(--fg)] placeholder:text-[var(--muted-fg)]/65 px-3 py-2.5 text-[15px] font-sans rounded-none outline-none transition-colors duration-150 focus:border-[var(--accent)] focus-visible:ring-1 focus-visible:ring-[var(--accent)] hover:border-[var(--border-strong,rgba(255,255,255,0.22))]";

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
      className={cn(fieldClass, className)}
      style={style}
      {...p}
    />
  )
);
Input.displayName = "Input";

export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(
  ({ className, style, ...p }, r) => (
    <textarea
      ref={r}
      className={cn(fieldClass, "resize-y", className)}
      style={style}
      {...p}
    />
  )
);
Textarea.displayName = "Textarea";

export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(
  ({ className, style, ...p }, r) => (
    <select
      ref={r}
      className={cn(fieldClass, "cursor-pointer", className)}
      style={style}
      {...p}
    />
  )
);
Select.displayName = "Select";

export const FieldError = ({ id, msg }: { id: string; msg?: string }) => (
  <p
    id={id}
    role={msg ? "alert" : undefined}
    className="min-h-5 mt-1 text-sm"
    style={{ color: "#F87171" }}
  >
    {msg}
  </p>
);
