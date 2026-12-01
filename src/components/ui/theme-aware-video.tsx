import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import type { MediaAsset } from "@/data/media-assets";
import { cn } from "@/lib/utils";

export interface ThemeAwareVideoProps {
  lightAsset?: MediaAsset;
  darkAsset?: MediaAsset;
  asset?: MediaAsset;
  aspectRatio?: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  frameClassName?: string;
  caption?: string;
  withAccentCorner?: boolean;
  priority?: boolean;
  objectFit?: "cover" | "contain";
}

export function ThemeAwareVideo({
  lightAsset,
  darkAsset,
  asset,
  aspectRatio = "16/9",
  className,
  frameClassName,
  autoPlay = true,
  loop = true,
  caption,
  withAccentCorner = false,
  priority = false,
  objectFit = "cover",
}: ThemeAwareVideoProps) {
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const activeAsset = isDark ? (darkAsset ?? asset ?? lightAsset) : (lightAsset ?? asset ?? darkAsset);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isReady, setIsReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(prefers-reduced-motion: reduce)").matches : false
  );
  const [manualPause, setManualPause] = useState(false);

  const loadedSrcRef = useRef("");
  const inViewRef = useRef(priority);
  const autoPlayRef = useRef(autoPlay);
  const reducedMotionRef = useRef(reducedMotion);
  const manualPauseRef = useRef(manualPause);
  autoPlayRef.current = autoPlay;
  reducedMotionRef.current = reducedMotion;
  manualPauseRef.current = manualPause;

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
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
        inViewRef.current = entry.isIntersecting;
        const video = videoRef.current;
        if (!video) return;

        if (entry.isIntersecting) {
          if (autoPlayRef.current && !reducedMotionRef.current && !manualPauseRef.current && video.paused) {
            video.play().catch(() => setIsPlaying(false));
          }
        } else if (!video.paused) {
          video.pause();
          setIsPlaying(false);
        }
      },
      { rootMargin: priority ? "300px 0px" : "150px 0px", threshold: 0.1 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [priority]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeAsset || reducedMotion) return;

    const newSrc = activeAsset.sources.mp4;
    if (loadedSrcRef.current === newSrc) return;

    loadedSrcRef.current = newSrc;
    setHasError(false);
    setIsReady(false);
    video.src = newSrc;
    video.load();

    if (inViewRef.current && autoPlayRef.current && !manualPauseRef.current) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [activeAsset, reducedMotion]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
      setManualPause(true);
    } else {
      video.play().then(() => {
        setIsPlaying(true);
        setManualPause(false);
      }).catch(() => {});
    }
  };

  if (!activeAsset) return null;

  const showVideo = isReady && !hasError && !reducedMotion;

  return (
    <div
      ref={containerRef}
      className={cn("group/video relative flex flex-col", className)}
      style={{ isolation: "isolate" }}
    >
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-sm border transition-colors duration-300",
          "border-[var(--border)] bg-[var(--surface-muted)]",
          frameClassName
        )}
        style={{ aspectRatio }}
      >
        <picture
          className={cn(
            "pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-600",
            showVideo ? "opacity-0" : "opacity-100"
          )}
        >
          <source srcSet={activeAsset.poster.webp} type="image/webp" />
          <img
            src={activeAsset.poster.jpg}
            alt={activeAsset.ariaLabel}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={cn("h-full w-full", objectFit === "cover" ? "object-cover" : "object-contain")}
          />
        </picture>

        {!reducedMotion && !hasError && (
          <video
            ref={videoRef}
            aria-label={activeAsset.ariaLabel}
            muted
            playsInline
            loop={loop}
            preload={priority ? "auto" : "metadata"}
            onCanPlay={() => setIsReady(true)}
            onPlaying={() => {
              setIsReady(true);
              setIsPlaying(true);
            }}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
            }}
            className={cn(
              "pointer-events-none absolute inset-0 h-full w-full transition-opacity duration-600",
              showVideo ? "opacity-100" : "opacity-0",
              objectFit === "cover" ? "object-cover" : "object-contain"
            )}
          />
        )}

        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background: "radial-gradient(ellipse at center, transparent 45%, rgba(0, 0, 0, 0.25) 100%)",
          }}
          aria-hidden="true"
        />

        {withAccentCorner && (
          <>
            <div
              className="pointer-events-none absolute top-2 left-2 z-20 h-2.5 w-2.5 border-t-2 border-l-2"
              style={{ borderColor: "var(--accent)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-2 right-2 z-20 h-2.5 w-2.5 border-b-2 border-r-2"
              style={{ borderColor: "var(--accent)" }}
              aria-hidden="true"
            />
          </>
        )}

        {!reducedMotion && !hasError && (
          <div className="absolute right-3 bottom-3 z-30 opacity-90 sm:opacity-0 sm:transition-opacity sm:duration-200 sm:group-hover/video:opacity-100 focus-within:opacity-100">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? `Pause ${activeAsset.title}` : `Play ${activeAsset.title}`}
              className="flex min-h-[36px] items-center gap-1.5 rounded-full border border-white/25 bg-black/65 px-3 py-1 text-[11px] font-mono tracking-wider text-white backdrop-blur-md transition-all hover:bg-black/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
            >
              <span
                className="inline-block h-2 w-2 rounded-full"
                style={{ background: isPlaying ? "var(--accent-sec)" : "#ffffff" }}
              />
              <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
            </button>
          </div>
        )}
      </div>

      {(caption || activeAsset.caption) && (
        <div className="mt-2 flex items-center justify-between text-xs">
          <span className="mono tracking-tight" style={{ color: "var(--muted-fg)", opacity: 0.85 }}>
            {caption || activeAsset.caption}
          </span>
        </div>
      )}
    </div>
  );
}
