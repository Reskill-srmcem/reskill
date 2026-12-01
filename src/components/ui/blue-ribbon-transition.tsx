import { useRef, useEffect, useState } from "react";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { cn } from "@/lib/utils";

interface BlueRibbonTransitionProps {
  className?: string;
  variant?: "divider" | "banner" | "subtle";
  label?: string;
}

export function BlueRibbonTransition({
  className,
  variant = "divider",
  label = "CONTINUUM · RESKILLL MOTION",
}: BlueRibbonTransitionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const hasBeenInViewRef = useRef(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
  });
  const inViewRef = useRef(false);
  const asset = MEDIA_ASSETS.cobaltSculpture;

  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          if (!hasBeenInViewRef.current) {
            hasBeenInViewRef.current = true;
            setHasBeenInView(true);
          } else {
            const v = videoRef.current;
            if (v && v.paused) v.play().catch(() => {});
          }
        } else {
          const v = videoRef.current;
          if (v && !v.paused) v.pause();
        }
      },
      { threshold: 0.08, rootMargin: "120px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

  if (variant === "subtle") {
    return (
      <div
        ref={containerRef}
        className={cn("relative overflow-hidden border-y border-[var(--border)] py-4 transition-colors", className)}
        style={{ background: "var(--surface-muted)" }}
      >
        <div className="flex items-center justify-between px-[var(--gutter)] text-xs mono">
          <div className="flex items-center gap-3">
            <span className="inline-block h-1.5 w-1.5 rounded-full" style={{ background: "var(--accent)" }} />
            <span style={{ color: "var(--muted-fg)" }}>{label}</span>
          </div>
          <span style={{ color: "var(--muted-fg)", opacity: 0.6 }}>SRMCEM · 2026</span>
        </div>
      </div>
    );
  }

  const showVideo = isReady && !hasError && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className={cn("relative overflow-hidden border-y border-[var(--border)] transition-colors", className)}
      style={{ background: "var(--surface)", minHeight: "108px" }}
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35 dark:opacity-25"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        <picture className="absolute inset-0 h-full w-full">
          <source srcSet={asset.poster.webp} type="image/webp" />
          <img
            src={asset.poster.jpg}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ opacity: showVideo ? 0 : 1, transition: "opacity 0.6s ease" }}
          />
        </picture>

        {hasBeenInView && !reducedMotion && !hasError && (
          <video
            ref={videoRef}
            src={asset.sources.mp4}
            muted
            playsInline
            loop
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-center"
            style={{ opacity: showVideo ? 1 : 0, transition: "opacity 0.6s ease" }}
            onCanPlay={() => {
              setIsReady(true);
              if (inViewRef.current) videoRef.current?.play().catch(() => {});
            }}
            onPlaying={() => setIsReady(true)}
            onError={() => setHasError(true)}
          />
        )}
      </div>

      <div className="relative z-10 flex flex-col justify-between px-[var(--gutter)] py-6 md:flex-row md:items-center">
        <div>
          <span className="mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Creative Technology &amp; Motion
          </span>
          <h3 className="mt-1 font-serif text-2xl md:text-3xl" style={{ color: "var(--fg)" }}>
            Form follows curiosity.
          </h3>
        </div>

        <div className="mt-3 flex items-center gap-4 text-xs mono md:mt-0" style={{ color: "var(--muted-fg)" }}>
          <span>SRMCEM Lucknow</span>
          <span>·</span>
          <span>Reskilll 2026</span>
        </div>
      </div>
    </div>
  );
}
