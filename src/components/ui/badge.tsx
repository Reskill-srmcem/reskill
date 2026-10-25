import { cn } from "@/lib/utils";
export const Badge = ({ className, ...p }: React.HTMLAttributes<HTMLSpanElement>) => <span className={cn("mr-1.5 mb-1.5 inline-block border-[1.5px] border-current px-2 py-1 text-[11px] font-extrabold uppercase", className)} {...p} />;
