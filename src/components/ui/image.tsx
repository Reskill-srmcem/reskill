import { useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Image with fixed ratio, lazy loading, and an intentional fallback panel.
 * The fallback uses a diagonal stripe pattern with the member's initial.
 */
export function ResponsiveImage({
  src,
  alt,
  ratio,
  label,
  className,
}: {
  src?: string;
  alt: string;
  ratio: string;
  label: string;
  className?: string;
}) {
  const [bad, setBad] = useState(false);

  if (!src || bad) {
    return (
      <div
        role="img"
        aria-label={`${alt} (photo not yet supplied)`}
        className={cn(ratio, "relative flex items-end overflow-hidden p-5", className)}
        style={{
          background: "var(--surface-muted)",
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(52px, 8vw, 108px)",
            lineHeight: 0.9,
            color: "var(--accent)",
            opacity: 0.5,
            userSelect: "none",
          }}
          aria-hidden="true"
        >
          {label}
        </span>
      </div>
    );
  }

  return (
    <div className={cn(ratio, "overflow-hidden", className)}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        onError={() => setBad(true)}
        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
      />
    </div>
  );
}
