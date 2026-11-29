/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO BACKGROUND SYSTEM v2
 *
 * Key fixes over v1:
 * 1. Video element NEVER unmounts after first view (hasBeenInView pattern)
 * 2. Parallax via direct DOM refs — no setState, zero scroll-driven rerenders
 * 3. Src-change guard — only calls video.load() when file actually changes
 * 4. Stable IntersectionObserver (no recreation from changing state deps)
 * 5. reducedMotion/isMobile from useState lazy initializer (correct on first render)
 * 6. Page-visibility pause/resume with no React state
 */
import React, { useEffect, useRef, useState, memo } from "react";
import type { VideoConfig } from "@/data/video-config";
import { cn } from "@/lib/utils";

type OverlayStyle = VideoConfig["overlay"];

function getOverlayStyles(
  overlay: OverlayStyle,
  opacity = 0.5
): React.CSSProperties {
  const base: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    zIndex: 1,
  };
  switch (overlay) {
    case "cinematic-dark":
      return {
        ...base,
        background: `linear-gradient(135deg,
          rgba(12,13,16,${opacity * 0.9}) 0%,
          rgba(12,13,16,${opacity * 0.6}) 50%,
          rgba(12,13,16,${opacity * 0.75}) 100%)`,
      };
    case "cinematic-light":
      return {
        ...base,
        background: `linear-gradient(135deg,
          rgba(244,242,236,${opacity * 0.88}) 0%,
          rgba(244,242,236,${opacity * 0.55}) 50%,
          rgba(244,242,236,${opacity * 0.72}) 100%)`,
      };
    case "radial-dark":
      return {
        ...base,
        background: `radial-gradient(ellipse at center,
          rgba(12,13,16,${opacity * 0.4}) 0%,
          rgba(12,13,16,${opacity * 0.9}) 100%)`,
      };
    case "radial-light":
      return {
        ...base,
        background: `radial-gradient(ellipse at center,
          rgba(244,242,236,${opacity * 0.35}) 0%,
          rgba(244,242,236,${opacity * 0.88}) 100%)`,
      };
    case "vignette":
      return {
        ...base,
        background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${opacity}) 100%)`,
      };
    default:
      return { ...base, background: "none" };
  }
}

function mqMatches(query: string, fallback = false): boolean {
  if (typeof window === "undefined") return fallback;
  try {
    return window.matchMedia(query).matches;
  } catch {
    return fallback;
  }
}

const GRAIN_SVG =
  "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")";

// ---------------------------------------------------------------------------
// VideoBackground
// ---------------------------------------------------------------------------

export interface VideoBackgroundProps {
  config: VideoConfig;
  className?: string;
  priority?: boolean;
  children?: React.ReactNode;
  contentZIndex?: number;
  extraOverlay?: React.ReactNode;
  disableOnMobile?: boolean;
  parallaxFactor?: number;
  style?: React.CSSProperties;
  as?: string;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

export const VideoBackground = memo(function VideoBackground({
  config,
  className,
  priority = false,
  children,
  contentZIndex = 10,
  extraOverlay,
  disableOnMobile = false,
  parallaxFactor = 0,
  style,
  as = "div",
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  // Prefs: initialized directly from matchMedia (no flash, no extra effect needed)
  const [reducedMotion] = useState(() =>
    mqMatches("(prefers-reduced-motion: reduce)", false)
  );
  const [isMobile] = useState(() => mqMatches("(max-width: 768px)", false));
  const shouldPlay = !reducedMotion && !(isMobile && disableOnMobile);

  // Minimal render-driving state
  const [hasBeenInView, setHasBeenInView] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  // Refs: used in event callbacks without triggering rerenders
  const inViewRef = useRef(false);
  const loadedSrcRef = useRef("");
  const hasBeenInViewRef = useRef(priority);
  const shouldPlayRef = useRef(shouldPlay);
  shouldPlayRef.current = shouldPlay;

  // ── 1. Stable IntersectionObserver (empty deps — created once) ─────────────
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        inViewRef.current = entry.isIntersecting;

        if (entry.isIntersecting) {
          if (!hasBeenInViewRef.current) {
            // First time in view — mount the video element
            hasBeenInViewRef.current = true;
            setHasBeenInView(true);
          } else {
            // Already mounted — just resume playback
            const v = videoRef.current;
            if (v && shouldPlayRef.current) v.play().catch(() => {});
          }
        } else {
          // Out of view — pause (don't destroy)
          const v = videoRef.current;
          if (v && !v.paused) v.pause();
        }
      },
      {
        rootMargin: priority ? "500px 0px" : "200px 0px",
        threshold: 0.05,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── 2. Src-change guard — only reload when the video FILE actually changes ──
  useEffect(() => {
    if (!hasBeenInView) return;
    const video = videoRef.current;
    if (!video) return;

    const newSrc = config.src;

    if (!loadedSrcRef.current) {
      // First mount — browser is handling the initial load; just track src
      loadedSrcRef.current = newSrc;
      setHasError(false);
      if (inViewRef.current && shouldPlayRef.current)
        video.play().catch(() => {});
      return;
    }

    if (loadedSrcRef.current === newSrc) return; // Same file — do NOTHING

    // Genuine src change (e.g. switching to a theme-specific video)
    loadedSrcRef.current = newSrc;
    setIsLoaded(false);
    setHasError(false);
    video.load();
    if (inViewRef.current && shouldPlayRef.current)
      video.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.src, hasBeenInView]);

  // ── 3. Page-visibility: pause when tab is hidden, resume when shown ─────────
  useEffect(() => {
    if (!shouldPlay) return;
    const onVis = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden) {
        v.pause();
      } else if (inViewRef.current) {
        v.play().catch(() => {});
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── 4. Parallax: direct DOM mutation — ZERO React rerenders per scroll ──────
  useEffect(() => {
    if (!parallaxFactor || reducedMotion) return;
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const y = -el.getBoundingClientRect().top * parallaxFactor;
      if (imgRef.current)
        imgRef.current.style.transform = `translateY(${y * 0.6}px)`;
      if (videoRef.current)
        videoRef.current.style.transform = `translateY(${y * 0.5}px)`;
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [parallaxFactor, reducedMotion]);

  // ── Render ──────────────────────────────────────────────────────────────────
  const overlayStyle = getOverlayStyles(
    config.overlay,
    config.overlayOpacity ?? 0.5
  );

  const containerProps: Record<string, unknown> = {
    ref: containerRef,
    className: cn("relative overflow-hidden", className),
    style,
  };
  if (ariaLabel) containerProps["aria-label"] = ariaLabel;
  if (ariaLabelledBy) containerProps["aria-labelledby"] = ariaLabelledBy;

  const inner = (
    <>
      {/* Poster image — always rendered, fades out when video is loaded */}
      <picture
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      >
        {config.poster && (
          <source srcSet={config.poster} type="image/webp" />
        )}
        <img
          ref={imgRef}
          src={config.posterFallback ?? config.poster}
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="absolute inset-0 w-full h-full select-none"
          style={{
            objectFit: "cover",
            objectPosition: config.focalPoint ?? "center center",
            transition: "opacity 0.6s ease",
            opacity: isLoaded && !hasError && !reducedMotion ? 0 : 1,
          }}
        />
      </picture>

      {/* VIDEO — mounted ONCE after first viewport entry, never unmounted.
          This is the core fix: previously the video was destroyed on scroll-out. */}
      {hasBeenInView && !reducedMotion && (
        <video
          ref={videoRef}
          aria-label={config.ariaLabel}
          muted
          playsInline
          loop
          preload={priority ? "auto" : "metadata"}
          onLoadedData={() => {
            setIsLoaded(true);
            if (inViewRef.current && shouldPlayRef.current)
              videoRef.current?.play().catch(() => {});
          }}
          onError={() => setHasError(true)}
          onStalled={() => {
            // On stall, attempt a gentle recovery if we're in view
            if (inViewRef.current && shouldPlayRef.current && videoRef.current) {
              const v = videoRef.current;
              if (v.paused) v.play().catch(() => {});
            }
          }}
          onWaiting={() => {
            // Buffer underrun — resume as soon as possible
            const v = videoRef.current;
            if (v && inViewRef.current && shouldPlayRef.current) {
              v.play().catch(() => {});
            }
          }}
          className="absolute inset-0 w-full h-full select-none"
          style={{
            objectFit: "cover",
            objectPosition: config.focalPoint ?? "center center",
            opacity: isLoaded && !hasError ? 1 : 0,
            transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1)",
            zIndex: 0,
          }}
        >
          {config.srcWebm && (
            <source src={config.srcWebm} type="video/webm" />
          )}
          <source src={config.src} type="video/mp4" />
        </video>
      )}

      {/* Cinematic overlay */}
      <div aria-hidden="true" style={overlayStyle} />

      {/* Film grain texture */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          backgroundImage: GRAIN_SVG,
          opacity: 0.4,
          mixBlendMode: "overlay",
        }}
      />

      {extraOverlay}

      {children && (
        <div className="relative w-full h-full" style={{ zIndex: contentZIndex }}>
          {children}
        </div>
      )}
    </>
  );

  return React.createElement(as, containerProps, inner);
});

// ---------------------------------------------------------------------------
// VideoHero
// ---------------------------------------------------------------------------

export interface VideoHeroProps extends Omit<VideoBackgroundProps, "as"> {
  minHeight?: string;
}

export function VideoHero({
  minHeight = "calc(100svh - 64px)",
  ...props
}: VideoHeroProps) {
  return (
    <VideoBackground
      {...props}
      as="section"
      className={cn("flex items-center", props.className)}
      style={{ minHeight, ...props.style }}
    />
  );
}

// ---------------------------------------------------------------------------
// VideoSection
// ---------------------------------------------------------------------------

export function VideoSection(props: VideoBackgroundProps) {
  return <VideoBackground {...props} as="section" />;
}

// ---------------------------------------------------------------------------
// VideoPanel
// ---------------------------------------------------------------------------

export interface VideoPanelProps {
  config: VideoConfig;
  aspectRatio?: string;
  className?: string;
  withCornerAccents?: boolean;
  caption?: string;
  priority?: boolean;
}

export const VideoPanel = memo(function VideoPanel({
  config,
  aspectRatio = "16/9",
  className,
  withCornerAccents = true,
  caption,
  priority = false,
}: VideoPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [reducedMotion] = useState(() =>
    mqMatches("(prefers-reduced-motion: reduce)", false)
  );
  const shouldPlay = !reducedMotion;

  const [hasBeenInView, setHasBeenInView] = useState(priority);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const inViewRef = useRef(false);
  const loadedSrcRef = useRef("");
  const hasBeenInViewRef = useRef(priority);
  const shouldPlayRef = useRef(shouldPlay);
  shouldPlayRef.current = shouldPlay;

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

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
            if (v && shouldPlayRef.current) v.play().catch(() => {});
          }
        } else {
          const v = videoRef.current;
          if (v && !v.paused) v.pause();
        }
      },
      {
        rootMargin: priority ? "300px 0px" : "150px 0px",
        threshold: 0.1,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hasBeenInView) return;
    const video = videoRef.current;
    if (!video) return;

    const newSrc = config.src;
    if (!loadedSrcRef.current) {
      loadedSrcRef.current = newSrc;
      setHasError(false);
      if (inViewRef.current && shouldPlayRef.current)
        video.play().catch(() => {});
      return;
    }
    if (loadedSrcRef.current === newSrc) return;

    loadedSrcRef.current = newSrc;
    setIsLoaded(false);
    setHasError(false);
    video.load();
    if (inViewRef.current && shouldPlayRef.current)
      video.play().catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [config.src, hasBeenInView]);

  return (
    <figure className={cn("group/vidpanel relative", className)}>
      <div
        ref={containerRef}
        className="relative w-full overflow-hidden"
        style={{
          aspectRatio,
          background: "var(--surface-muted)",
          border: "1px solid var(--border)",
        }}
      >
        {/* Poster */}
        <picture className="absolute inset-0 w-full h-full">
          {config.poster && (
            <source srcSet={config.poster} type="image/webp" />
          )}
          <img
            src={config.posterFallback ?? config.poster}
            alt=""
            loading={priority ? "eager" : "lazy"}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: isLoaded && !hasError && !reducedMotion ? 0 : 1,
              transition: "opacity 0.7s",
            }}
          />
        </picture>

        {/* Video — never unmounted after first view */}
        {hasBeenInView && !reducedMotion && (
          <video
            ref={videoRef}
            aria-label={config.ariaLabel}
            muted
            playsInline
            loop
            preload={priority ? "auto" : "metadata"}
            onLoadedData={() => {
              setIsLoaded(true);
              if (inViewRef.current && shouldPlayRef.current)
                videoRef.current?.play().catch(() => {});
            }}
            onError={() => setHasError(true)}
            onStalled={() => {
              if (inViewRef.current && shouldPlayRef.current && videoRef.current) {
                const v = videoRef.current;
                if (v.paused) v.play().catch(() => {});
              }
            }}
            onWaiting={() => {
              const v = videoRef.current;
              if (v && inViewRef.current && shouldPlayRef.current) {
                v.play().catch(() => {});
              }
            }}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: isLoaded && !hasError ? 1 : 0,
              transition: "opacity 0.8s",
            }}
          >
            {config.srcWebm && (
              <source src={config.srcWebm} type="video/webm" />
            )}
            <source src={config.src} type="video/mp4" />
          </video>
        )}

        {/* Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
            zIndex: 3,
          }}
        />

        {/* Corner accents */}
        {withCornerAccents && (
          <>
            <div
              className="pointer-events-none absolute top-2 left-2 h-3 w-3 border-t-2 border-l-2"
              style={{ borderColor: "var(--accent)", zIndex: 4 }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2"
              style={{ borderColor: "var(--accent)", zIndex: 4 }}
              aria-hidden="true"
            />
          </>
        )}
      </div>

      {caption && (
        <figcaption
          className="mt-2 font-mono text-[11px] tracking-tight"
          style={{ color: "var(--muted-fg)", opacity: 0.8 }}
        >
          {caption}
        </figcaption>
      )}
    </figure>
  );
});
