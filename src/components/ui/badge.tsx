import { cn } from "@/lib/utils";

export const Badge = ({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn("mr-1.5 mb-1.5 inline-block px-2 py-1 text-[10.5px] font-extrabold uppercase tracking-[0.06em]", className)}
    style={{
      border: "1.5px solid var(--border)",
      color: "var(--muted-fg)",
      background: "transparent",
    }}
    {...p}
  />
);
