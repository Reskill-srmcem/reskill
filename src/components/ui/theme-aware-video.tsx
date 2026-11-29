import { useEffect, useRef, useState } from "react";
import { useTheme } from "@/lib/theme";
import type { MediaAsset } from "@/data/media-assets";
import { cn } from "@/lib/utils";

export interface ThemeAwareVideoProps {
  /** Dual-theme asset pair or single asset */
  lightAsset?: MediaAsset;
  darkAsset?: MediaAsset;
  asset?: MediaAsset;
  /** Custom aspect ratio string or class, defaults to "16/9" */
  aspectRatio?: string;
  className?: string;
  /** Whether to play automatically when in viewport (defaults to true) */
  autoPlay?: boolean;
  /** Whether to loop the video (defaults to true) */
  loop?: boolean;
  /** Additional styling applied to the media frame */
  frameClassName?: string;
  /** Optional caption or editorial label beneath the video */
  caption?: string;
  /** Optional decorative corner accent / stroke */
  withAccentCorner?: boolean;
  /** Priority loading for above-the-fold heroes (loads poster eagerly) */
  priority?: boolean;
  /** Custom object-fit mode */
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
  // Note: theme is now fixed per route — no toggle possible

  // Determine current active asset based on theme
  const activeAsset = isDark ? (darkAsset ?? asset ?? lightAsset) : (lightAsset ?? asset ?? darkAsset);

  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  // Tracks the last loaded src to avoid spurious video.load() calls
  const loadedSrcRef = useRef("");

  // 1. Detect reduced motion preference
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Ref mirrors for use inside callbacks without being deps
  const inViewRef = useRef(false);
  const autoPlayRef = useRef(autoPlay);
  const reducedMotionRef = useRef(reducedMotion);
  const manualPauseRef = useRef(manualPause);
  autoPlayRef.current = autoPlay;
  reducedMotionRef.current = reducedMotion;
  manualPauseRef.current = manualPause;

  // 2. IntersectionObserver: play/pause only — never loads video
  //    Fixed: removed reducedMotion/manualPause from deps (use refs instead)
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = entry.isIntersecting;
        setInView(entry.isIntersecting);

        const video = videoRef.current;
        if (!video) return;

        if (entry.isIntersecting) {
          if (autoPlayRef.current && !reducedMotionRef.current && !manualPauseRef.current) {
            video.play().catch(() => setIsPlaying(false));
          }
        } else {
          if (!video.paused) {
            video.pause();
            setIsPlaying(false);
          }
        }
      },
      {
        rootMargin: priority ? "300px 0px" : "150px 0px",
        threshold: 0.15,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [priority]);

  // 3. Src-change guard: ONLY reload when video file actually changes.
  //    Critical fix: inView removed from deps — previously caused video.load()
  //    on EVERY scroll-in, restarting playback with a full network fetch.
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !activeAsset) return;

    const newSrc = activeAsset.sources.webm || activeAsset.sources.mp4 || "";
    if (loadedSrcRef.current === newSrc) return; // Same file — do NOTHING

    loadedSrcRef.current = newSrc;
    setHasError(false);
    setIsLoaded(false);
    video.load(); // only fires when file genuinely changes

    if (inViewRef.current && autoPlayRef.current && !reducedMotionRef.current && !manualPauseRef.current) {
      video.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeAsset?.id]); // ONLY depends on asset identity — NOT inView

  // Play/Pause manual toggle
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

  return (
    <div
      ref={containerRef}
      className={cn("group/video relative flex flex-col", className)}
      style={{ isolation: "isolate" }}
    >
      {/* Aspect Ratio Container (Zero Layout Shift) */}
      <div
        className={cn(
          "relative w-full overflow-hidden rounded-md border transition-colors duration-300",
          "border-[var(--border)] bg-[var(--surface-muted)]",
          frameClassName
        )}
        style={{ aspectRatio }}
      >
        {/* Static Poster Image Fallback (WebP with JPG fallback) */}
        <picture
          className={cn(
            "pointer-events-none absolute inset-0 z-0 h-full w-full transition-opacity duration-700",
            isLoaded && isPlaying ? "opacity-0" : "opacity-100"
          )}
        >
          <source srcSet={activeAsset.poster.webp} type="image/webp" />
          <img
            src={activeAsset.poster.jpg}
            alt={activeAsset.ariaLabel}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            className={cn(
              "h-full w-full",
              objectFit === "cover" ? "object-cover" : "object-contain"
            )}
          />
        </picture>

        {/* Cinematic Video Element — always mounted once in view, never unmounted on scroll-out */}
        {!reducedMotion && !hasError && (
          <video
            ref={videoRef}
            aria-label={activeAsset.ariaLabel}
            muted
            playsInline
            loop={loop}
            preload={priority ? "auto" : "metadata"}
            onLoadedData={() => setIsLoaded(true)}
            onPlaying={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onError={() => {
              setHasError(true);
              setIsPlaying(false);
            }}
            className={cn(
              "absolute inset-0 h-full w-full transition-opacity duration-700",
              isLoaded ? "opacity-100" : "opacity-0",
              objectFit === "cover" ? "object-cover" : "object-contain"
            )}
          >
            <source src={activeAsset.sources.webm} type="video/webm" />
            <source src={activeAsset.sources.mp4} type="video/mp4" />
            {/* Fallback to original asset if present */}
            <source src={activeAsset.sources.originalMp4} type="video/mp4" />
          </video>
        )}

        {/* Editorial Film Grain & Vignette Overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-10 opacity-30 mix-blend-overlay transition-opacity duration-300 group-hover/video:opacity-20"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.4) 100%)",
          }}
          aria-hidden="true"
        />

        {/* Decorative corner accents if enabled */}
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

        {/* Minimalist Accessible Play/Pause Toggle */}
        <div className="absolute right-3 bottom-3 z-30 opacity-0 transition-opacity duration-200 group-hover/video:opacity-100 focus-within:opacity-100">
          <button
            type="button"
            onClick={togglePlay}
            aria-label={isPlaying ? `Pause ${activeAsset.title}` : `Play ${activeAsset.title}`}
            className="flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 text-[11px] font-mono tracking-wider text-white backdrop-blur-md transition-all hover:bg-black/80 hover:border-white/40 focus:outline-none focus:ring-2 focus:ring-[var(--focus-ring)]"
          >
            <span
              className="inline-block h-2 w-2 rounded-full"
              style={{ background: isPlaying ? "var(--accent-sec)" : "#ffffff" }}
            />
            <span>{isPlaying ? "PAUSE" : "PLAY"}</span>
          </button>
        </div>

        {/* Reduced Motion badge if active */}
        {reducedMotion && (
          <div className="absolute left-3 bottom-3 z-20 rounded border border-white/20 bg-black/60 px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider text-white/90 backdrop-blur-sm">
            Still Frame · Reduced Motion
          </div>
        )}
      </div>

      {/* Editorial Caption / Micro-Label */}
      {(caption || activeAsset.caption) && (
        <div className="mt-2.5 flex items-center justify-between text-xs">
          <span
            className="mono tracking-tight"
            style={{ color: "var(--muted-fg)", opacity: 0.85 }}
          >
            {caption || activeAsset.caption}
          </span>
          <span
            className="mono text-[10px] uppercase tracking-wider"
            style={{ color: "var(--muted-fg)", opacity: 0.6 }}
          >
            Flow Motion
          </span>
        </div>
      )}
    </div>
  );
}

