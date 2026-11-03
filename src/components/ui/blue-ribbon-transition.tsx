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
  const [inView, setInView] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const asset = MEDIA_ASSETS.cobaltSculpture;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);

        const video = videoRef.current;
        if (!video) return;

        if (entry.isIntersecting && !reducedMotion) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.1, rootMargin: "100px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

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
      {/* Background Ribbon Video with soft edge feathering */}
      <div
        className="pointer-events-none absolute inset-0 z-0 overflow-hidden opacity-35 dark:opacity-25"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 15%, black 85%, transparent)",
        }}
      >
        {!reducedMotion && inView ? (
          <video
            ref={videoRef}
            muted
            playsInline
            loop
            preload="none"
            className="h-full w-full object-cover object-center"
            poster={asset.poster.webp}
          >
            <source src={asset.sources.webm} type="video/webm" />
            <source src={asset.sources.mp4} type="video/mp4" />
          </video>
        ) : (
          <img
            src={asset.poster.webp}
            alt="Cobalt ribbon decorative transition"
            className="h-full w-full object-cover object-center"
          />
        )}
      </div>

      {/* Editorial Content Overlay */}
      <div className="relative z-10 flex flex-col justify-between px-[var(--gutter)] py-8 md:flex-row md:items-center">
        <div>
          <span className="mono text-xs font-semibold tracking-wider text-[var(--accent)] uppercase">
            Creative Technology & Motion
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

