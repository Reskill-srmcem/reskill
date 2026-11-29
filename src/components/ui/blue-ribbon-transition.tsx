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
  // Track whether we have ever been in view — video is NEVER unmounted after first view
  const hasBeenInViewRef = useRef(false);
  const [hasBeenInView, setHasBeenInView] = useState(false);
  const [reducedMotion] = useState(() => {
    if (typeof window === "undefined") return false;
    try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; }
  });
  const inViewRef = useRef(false);
  const asset = MEDIA_ASSETS.cobaltSculpture;

  // Stable IntersectionObserver — empty deps, created once
  useEffect(() => {
    const el = containerRef.current;
    if (!el || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          if (!hasBeenInViewRef.current) {
            // First time in view — mount the video
            hasBeenInViewRef.current = true;
            setHasBeenInView(true);
          } else {
            // Already mounted — just resume playback
            videoRef.current?.play().catch(() => {});
          }
        } else {
          // Out of view — pause without destroying
          if (videoRef.current && !videoRef.current.paused) {
            videoRef.current.pause();
          }
        }
      },
      { threshold: 0.1, rootMargin: "100px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (variant === "subtle") {
    return (
      <div
        ref={containerRef}
        className={cn(
          "relative overflow-hidden border-y border-[var(--border)] py-4 transition-colors",
          className
        )}
        style={{ background: "var(--surface-muted)" }}
      >
        <div className="flex items-center justify-between px-[var(--gutter)] text-xs mono">
          <div className="flex items-center gap-3">
            <span
              className="inline-block h-1.5 w-1.5 rounded-full"
              style={{ background: "var(--accent)" }}
            />
            <span style={{ color: "var(--muted-fg)" }}>{label}</span>
          </div>
          <span style={{ color: "var(--muted-fg)", opacity: 0.6 }}>1280×720 · 24FPS</span>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative overflow-hidden border-y border-[var(--border)] transition-colors",
        className
      )}
      style={{
        background: "var(--surface)",
        minHeight: "120px",
      }}
    >
      {/* Background Ribbon Video with soft edge feathering.
          ALWAYS render the picture/video — only the video is conditionally mounted
          after the first viewport entry (never unmounted after that). */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35 dark:opacity-25"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        {/* Static poster — always visible until video loads */}
        <img
          src={asset.poster.webp}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
          style={{
            opacity: hasBeenInView && !reducedMotion ? 0 : 1,
            transition: "opacity 0.6s ease",
          }}
        />

        {/* Video — mounted ONCE after first viewport entry, never unmounted */}
        {hasBeenInView && !reducedMotion && (
          <video
            ref={videoRef}
            muted
            playsInline
            loop
            preload="metadata"
            className="absolute inset-0 h-full w-full object-cover object-center"
            onLoadedData={() => {
              if (inViewRef.current) {
                videoRef.current?.play().catch(() => {});
              }
            }}
          >
            <source src={asset.sources.webm} type="video/webm" />
            <source src={asset.sources.mp4} type="video/mp4" />
          </video>
        )}
      </div>

      {/* Editorial Content Overlay */}
      <div className="relative z-10 flex flex-col justify-between px-[var(--gutter)] py-8 md:flex-row md:items-center">
        <div>
          <span className="mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Creative Technology &amp; Motion
          </span>
          <h3
            className="mt-1 font-serif text-2xl md:text-3xl"
            style={{ color: "var(--fg)" }}
          >
            Form follows curiosity.
          </h3>
        </div>

        <div className="mt-4 flex items-center gap-4 text-xs mono md:mt-0"
             style={{ color: "var(--muted-fg)" }}>
          <span className="hidden sm:inline">Google Flow Generative Motion</span>
          <span>·</span>
          <span>Reskilll 2026</span>
        </div>
      </div>
    </div>
  );
}

