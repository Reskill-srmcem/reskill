/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO BACKGROUND SYSTEM v3
 *
 * Stability & Performance Architecture:
 * 1. Video element never unmounts after first view (zero reload on scroll/click)
 * 2. Responsive desktop/mobile source selection (1080p desktop, 720p mobile)
 * 3. Poster stays visible until `playing` / `canplay` so battery-saver or blocked autoplay never shows a blank frame
 * 4. Debounced stall recovery (max 2 retries with backoff — no tight retry loops)
 * 5. No SVG feTurbulence / mix-blend-mode over hardware video layers (preserves GPU zero-copy decode)
 * 6. rAF-throttled scroll parallax via direct DOM refs (zero React rerenders)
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
          rgba(12,13,16,${opacity * 0.92}) 0%,
          rgba(12,13,16,${opacity * 0.62}) 50%,
          rgba(12,13,16,${opacity * 0.78}) 100%)`,
      };
    case "cinematic-light":
      return {
        ...base,
        background: `linear-gradient(135deg,
          rgba(244,242,236,${opacity * 0.92}) 0%,
          rgba(244,242,236,${opacity * 0.65}) 50%,
          rgba(244,242,236,${opacity * 0.80}) 100%)`,
      };
    case "radial-dark":
      return {
        ...base,
        background: `radial-gradient(ellipse at center,
          rgba(12,13,16,${opacity * 0.42}) 0%,
          rgba(12,13,16,${opacity * 0.92}) 100%)`,
      };
    case "radial-light":
      return {
        ...base,
        background: `radial-gradient(ellipse at center,
          rgba(244,242,236,${opacity * 0.48}) 0%,
          rgba(244,242,236,${opacity * 0.90}) 100%)`,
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

function useMediaPrefs() {
  const [reducedMotion, setReducedMotion] = useState(() =>
    mqMatches("(prefers-reduced-motion: reduce)", false)
  );
  const [isMobile, setIsMobile] = useState(() =>
    mqMatches("(max-width: 768px)", false)
  );

  useEffect(() => {
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mob = window.matchMedia("(max-width: 768px)");
    const onRm = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMob = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    rm.addEventListener("change", onRm);
    mob.addEventListener("change", onMob);
    return () => {
      rm.removeEventListener("change", onRm);
      mob.removeEventListener("change", onMob);
    };
  }, []);

  return { reducedMotion, isMobile };
}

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
  id?: string;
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
  id,
  "aria-label": ariaLabel,
  "aria-labelledby": ariaLabelledBy,
}: VideoBackgroundProps) {
  const containerRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const { reducedMotion, isMobile } = useMediaPrefs();
  const shouldPlay = !reducedMotion && !(isMobile && disableOnMobile);
  const effectiveSrc = isMobile && config.srcMobile ? config.srcMobile : config.src;

  const [hasBeenInView, setHasBeenInView] = useState(priority);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const inViewRef = useRef(priority);
  const loadedSrcRef = useRef("");
  const hasBeenInViewRef = useRef(priority);
  const shouldPlayRef = useRef(shouldPlay);
  shouldPlayRef.current = shouldPlay;
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);

  const safePlay = (v: HTMLVideoElement | null) => {
    if (!v || !shouldPlayRef.current || !inViewRef.current || document.hidden) return;
    if (!v.paused) return;
    const p = v.play();
    if (p && typeof p.catch === "function") {
      p.catch(() => {
        // Autoplay may be blocked by browser power-saving mode; poster remains visible.
      });
    }
  };

  // 1. Stable IntersectionObserver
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
            safePlay(videoRef.current);
          }
        } else {
          const v = videoRef.current;
          if (v && !v.paused) v.pause();
        }
      },
      {
        rootMargin: priority ? "400px 0px" : "200px 0px",
        threshold: 0.02,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 2. Src-change guard — only reload when file actually changes
  useEffect(() => {
    if (!hasBeenInView || !shouldPlay) return;
    const video = videoRef.current;
    if (!video) return;

    if (loadedSrcRef.current === effectiveSrc) {
      safePlay(video);
      return;
    }

    loadedSrcRef.current = effectiveSrc;
    retryCountRef.current = 0;
    setIsReady(false);
    setHasError(false);
    video.src = effectiveSrc;
    video.load();
    safePlay(video);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveSrc, hasBeenInView, shouldPlay]);

  // 3. Page-visibility pause/resume
  useEffect(() => {
    const onVis = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden) {
        if (!v.paused) v.pause();
      } else {
        safePlay(v);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (retryTimerRef.current) window.clearTimeout(retryTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // 4. rAF-throttled parallax without React rerenders
  useEffect(() => {
    if (!parallaxFactor || reducedMotion || isMobile) return;
    let rafId = 0;
    const update = () => {
      rafId = 0;
      const el = containerRef.current;
      if (!el) return;
      const y = -el.getBoundingClientRect().top * parallaxFactor;
      if (imgRef.current) imgRef.current.style.transform = `translate3d(0, ${y * 0.55}px, 0)`;
      if (videoRef.current) videoRef.current.style.transform = `translate3d(0, ${y * 0.45}px, 0)`;
    };
    const onScroll = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [parallaxFactor, reducedMotion, isMobile]);

  const scheduleRecovery = () => {
    if (retryCountRef.current >= 2 || !inViewRef.current || !shouldPlayRef.current) return;
    if (retryTimerRef.current) return;
    retryCountRef.current += 1;
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      safePlay(videoRef.current);
    }, 1000 * retryCountRef.current);
  };

  const overlayStyle = getOverlayStyles(config.overlay, config.overlayOpacity ?? 0.5);

  const containerProps: Record<string, unknown> = {
    ref: containerRef,
    id,
    className: cn("relative overflow-hidden", className),
    style,
  };
  if (ariaLabel) containerProps["aria-label"] = ariaLabel;
  if (ariaLabelledBy) containerProps["aria-labelledby"] = ariaLabelledBy;

  const showVideo = isReady && !hasError && shouldPlay;

  const inner = (
    <>
      <picture
        className="absolute inset-0 w-full h-full pointer-events-none"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      >
        {config.poster && <source srcSet={config.poster} type="image/webp" />}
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
            opacity: showVideo ? 0 : 1,
          }}
        />
      </picture>

      {hasBeenInView && shouldPlay && (
        <video
          ref={videoRef}
          aria-label={config.ariaLabel}
          muted
          playsInline
          loop
          preload={priority ? "auto" : "metadata"}
          onCanPlay={() => {
            setIsReady(true);
            safePlay(videoRef.current);
          }}
          onPlaying={() => {
            setIsReady(true);
            retryCountRef.current = 0;
          }}
          onError={() => {
            setHasError(true);
            setIsReady(false);
          }}
          onStalled={scheduleRecovery}
          className="absolute inset-0 w-full h-full select-none pointer-events-none"
          style={{
            objectFit: "cover",
            objectPosition: config.focalPoint ?? "center center",
            opacity: showVideo ? 1 : 0,
            transition: "opacity 0.75s cubic-bezier(0.16,1,0.3,1)",
            zIndex: 0,
          }}
        />
      )}

      <div aria-hidden="true" style={overlayStyle} />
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
// VideoHero & VideoSection
// ---------------------------------------------------------------------------

export interface VideoHeroProps extends Omit<VideoBackgroundProps, "as"> {
  minHeight?: string;
}

export function VideoHero({
  minHeight = "clamp(460px, 64svh, 720px)",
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

  const { reducedMotion, isMobile } = useMediaPrefs();
  const shouldPlay = !reducedMotion;
  const effectiveSrc = isMobile && config.srcMobile ? config.srcMobile : config.src;

  const [hasBeenInView, setHasBeenInView] = useState(priority);
  const [isReady, setIsReady] = useState(false);
  const [hasError, setHasError] = useState(false);

  const inViewRef = useRef(priority);
  const loadedSrcRef = useRef("");
  const hasBeenInViewRef = useRef(priority);
  const shouldPlayRef = useRef(shouldPlay);
  shouldPlayRef.current = shouldPlay;
  const retryCountRef = useRef(0);
  const retryTimerRef = useRef<number | null>(null);

  const safePlay = (v: HTMLVideoElement | null) => {
    if (!v || !shouldPlayRef.current || !inViewRef.current || document.hidden) return;
    if (!v.paused) return;
    const p = v.play();
    if (p && typeof p.catch === "function") p.catch(() => {});
  };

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
            safePlay(videoRef.current);
          }
        } else {
          const v = videoRef.current;
          if (v && !v.paused) v.pause();
        }
      },
      {
        rootMargin: priority ? "300px 0px" : "150px 0px",
        threshold: 0.08,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!hasBeenInView || !shouldPlay) return;
    const video = videoRef.current;
    if (!video) return;

    if (loadedSrcRef.current === effectiveSrc) {
      safePlay(video);
      return;
    }

    loadedSrcRef.current = effectiveSrc;
    retryCountRef.current = 0;
    setIsReady(false);
    setHasError(false);
    video.src = effectiveSrc;
    video.load();
    safePlay(video);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [effectiveSrc, hasBeenInView, shouldPlay]);

  useEffect(() => {
    const onVis = () => {
      const v = videoRef.current;
      if (!v) return;
      if (document.hidden) {
        if (!v.paused) v.pause();
      } else {
        safePlay(v);
      }
    };
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      if (retryTimerRef.current) window.clearTimeout(retryTimerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const scheduleRecovery = () => {
    if (retryCountRef.current >= 2 || !inViewRef.current || !shouldPlayRef.current) return;
    if (retryTimerRef.current) return;
    retryCountRef.current += 1;
    retryTimerRef.current = window.setTimeout(() => {
      retryTimerRef.current = null;
      safePlay(videoRef.current);
    }, 1000 * retryCountRef.current);
  };

  const showVideo = isReady && !hasError && shouldPlay;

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
        <picture className="absolute inset-0 w-full h-full pointer-events-none">
          {config.poster && <source srcSet={config.poster} type="image/webp" />}
          <img
            src={config.posterFallback ?? config.poster}
            alt=""
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: showVideo ? 0 : 1,
              transition: "opacity 0.6s ease",
            }}
          />
        </picture>

        {hasBeenInView && shouldPlay && (
          <video
            ref={videoRef}
            aria-label={config.ariaLabel}
            muted
            playsInline
            loop
            preload={priority ? "auto" : "metadata"}
            onCanPlay={() => {
              setIsReady(true);
              safePlay(videoRef.current);
            }}
            onPlaying={() => {
              setIsReady(true);
              retryCountRef.current = 0;
            }}
            onError={() => {
              setHasError(true);
              setIsReady(false);
            }}
            onStalled={scheduleRecovery}
            className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: showVideo ? 1 : 0,
              transition: "opacity 0.75s",
            }}
          />
        )}

        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
            zIndex: 3,
          }}
        />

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
