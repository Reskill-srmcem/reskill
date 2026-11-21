import { useState } from "react";
import { cn } from "@/lib/utils";
import { useCursorTilt } from "@/hooks/use-cursor-tilt";

/**
 * Image with fixed ratio, lazy loading, and an intentional fallback panel.
 * The fallback uses a diagonal stripe pattern with the member's initial.
 * Includes cursor-responsive 3D tilt effect on desktop.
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
  const tiltRef = useCursorTilt<HTMLDivElement>({ maxAngle: 6, hoverScale: 1.03 });

  if (!src || bad) {
    return (
      <div
        ref={tiltRef}
        role="img"
        aria-label={`${alt} (photo not yet supplied)`}
        data-cursor="image"
        className={cn(ratio, "relative flex items-end overflow-hidden p-5", className)}
        style={{
          background: "var(--surface-muted)",
          backgroundImage:
            "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
          transformStyle: "preserve-3d",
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
    <div
      ref={tiltRef}
      data-cursor="image"
      className={cn(ratio, "overflow-hidden", className)}
      style={{ transformStyle: "preserve-3d" }}
    >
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
