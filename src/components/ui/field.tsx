import * as React from "react";
import * as L from "@radix-ui/react-label";
import { cn } from "@/lib/utils";
const base = "w-full border-[1.5px] border-ink bg-bg px-3 py-3 text-base rounded-none";
export const Label = ({ className, ...p }: React.ComponentProps<typeof L.Root>) => <L.Root className={cn("mt-5 mb-1.5 block text-sm font-extrabold", className)} {...p} />;
export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...p }, r) => <input ref={r} className={cn(base, className)} {...p} />);
export const Textarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...p }, r) => <textarea ref={r} className={cn(base, className)} {...p} />);
export const Select = React.forwardRef<HTMLSelectElement, React.SelectHTMLAttributes<HTMLSelectElement>>(({ className, ...p }, r) => <select ref={r} className={cn(base, className)} {...p} />);
export const FieldError = ({ id, msg }: { id: string; msg?: string }) => <p id={id} role={msg ? "alert" : undefined} className="min-h-5 text-sm text-red-700">{msg}</p>;
