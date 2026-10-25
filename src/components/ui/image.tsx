import { useState } from "react";
import { cn } from "@/lib/utils";
// Image with fixed ratio, lazy loading and an intentional fallback panel.
export function ResponsiveImage({ src, alt, ratio, label, className }: { src?: string; alt: string; ratio: string; label: string; className?: string }) {
  const [bad, setBad] = useState(false);
  if (!src || bad)
    return <div role="img" aria-label={`${alt} (photo not yet supplied)`} className={cn(ratio, "flex items-end overflow-hidden bg-muted p-4 font-serif text-[clamp(44px,6vw,92px)] leading-[.9] text-accent [background-image:repeating-linear-gradient(135deg,rgba(0,0,0,.05)_0_14px,transparent_14px_28px)]", className)}>{label}</div>;
  return <div className={cn(ratio, "overflow-hidden", className)}><img src={src} alt={alt} loading="lazy" onError={() => setBad(true)} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]" /></div>;
}
