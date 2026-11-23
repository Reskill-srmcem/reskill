/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO BACKGROUND SYSTEM
 *
 * Full-bleed, parallax-aware, theme-sensitive video backgrounds.
 * Handles: lazy loading, poster fallback, reduced motion,
 * viewport-aware playback, overlay system, mobile optimization.
 */
import React, { useEffect, useRef, useState, useCallback } from "react";
import type { VideoConfig } from "@/data/video-config";
import { cn } from "@/lib/utils";

type OverlayStyle = VideoConfig["overlay"];

function getOverlayStyles(overlay: OverlayStyle, opacity = 0.5): React.CSSProperties {
  const baseStyle: React.CSSProperties = {
    position: "absolute",
    inset: 0,
    pointerEvents: "none",
    zIndex: 1,
  };
  switch (overlay) {
    case "cinematic-dark":
      return {
        ...baseStyle,
        background: `linear-gradient(
          135deg,
          rgba(12,13,16,${opacity * 0.9}) 0%,
          rgba(12,13,16,${opacity * 0.6}) 50%,
          rgba(12,13,16,${opacity * 0.75}) 100%
        )`,
      };
    case "cinematic-light":
      return {
        ...baseStyle,
        background: `linear-gradient(
          135deg,
          rgba(244,242,236,${opacity * 0.88}) 0%,
          rgba(244,242,236,${opacity * 0.55}) 50%,
          rgba(244,242,236,${opacity * 0.72}) 100%
        )`,
      };
    case "radial-dark":
      return {
        ...baseStyle,
        background: `radial-gradient(ellipse at center, rgba(12,13,16,${opacity * 0.4}) 0%, rgba(12,13,16,${opacity * 0.9}) 100%)`,
      };
    case "radial-light":
      return {
        ...baseStyle,
        background: `radial-gradient(ellipse at center, rgba(244,242,236,${opacity * 0.35}) 0%, rgba(244,242,236,${opacity * 0.88}) 100%)`,
      };
    case "vignette":
      return {
        ...baseStyle,
        background: `radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,${opacity}) 100%)`,
      };
    case "none":
    default:
      return { ...baseStyle, background: "none" };
  }
}

export interface VideoBackgroundProps {
  config: VideoConfig;
  className?: string;
  priority?: boolean;
  /** Children render on top of the video + overlay */
  children?: React.ReactNode;
  /** Extra z-index for children container */
  contentZIndex?: number;
  /** Additional overlay element */
  extraOverlay?: React.ReactNode;
  /** Disable on mobile to save bandwidth */
  disableOnMobile?: boolean;
  /** Parallax factor 0–1 (0 = none) */
  parallaxFactor?: number;
  style?: React.CSSProperties;
  /** HTML tag to use as the container — rendered via React.createElement */
  as?: string;
  /** aria-label forwarded to container */
  "aria-label"?: string;
  /** aria-labelledby forwarded to container */
  "aria-labelledby"?: string;
}

export function VideoBackground({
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

  const [inView, setInView] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [parallaxY, setParallaxY] = useState(0);

  // Detect reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Detect mobile
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    setIsMobile(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  // Intersection Observer for lazy loading + playback
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);
        const video = videoRef.current;
        if (!video) return;
        if (entry.isIntersecting) {
          if (!reducedMotion && !(isMobile && disableOnMobile)) {
            video.play().catch(() => {});
          }
        } else {
          if (!video.paused) video.pause();
        }
      },
      { rootMargin: priority ? "400px 0px" : "200px 0px", threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion, isMobile, disableOnMobile, priority]);

  // Parallax scroll handler
  const handleScroll = useCallback(() => {
    if (!parallaxFactor || reducedMotion) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const scrolled = -rect.top;
    setParallaxY(scrolled * parallaxFactor);
  }, [parallaxFactor, reducedMotion]);

  useEffect(() => {
    if (!parallaxFactor) return;
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [parallaxFactor, handleScroll]);

  const shouldPlayVideo = !reducedMotion && !(isMobile && disableOnMobile);
  const overlayStyle = getOverlayStyles(config.overlay, config.overlayOpacity ?? 0.5);

  const containerProps: Record<string, unknown> = {
    ref: containerRef,
    className: cn("relative overflow-hidden", className),
    style,
  };
  if (ariaLabel) containerProps["aria-label"] = ariaLabel;
  if (ariaLabelledBy) containerProps["aria-labelledby"] = ariaLabelledBy;

  const inner = (
    <>
      {/* Poster image — always visible until video loads */}
      <picture
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
        style={{ zIndex: 0 }}
      >
        {config.poster && <source srcSet={config.poster} type="image/webp" />}
        <img
          src={config.posterFallback ?? config.poster}
          alt=""
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          draggable={false}
          className="absolute inset-0 w-full h-full select-none"
          style={{
            objectFit: "cover",
            objectPosition: config.focalPoint ?? "center center",
            transform: parallaxFactor ? `translateY(${parallaxY * 0.6}px)` : undefined,
            transition: "opacity 0.6s",
            opacity: isLoaded && !hasError && inView && shouldPlayVideo ? 0 : 1,
          }}
        />
      </picture>

      {/* Video element */}
      {shouldPlayVideo && inView && !hasError && (
        <video
          ref={videoRef}
          aria-label={config.ariaLabel}
          muted
          playsInline
          loop
          preload={priority ? "auto" : "metadata"}
          onLoadedData={() => setIsLoaded(true)}
          onError={() => { setHasError(true); }}
          className="absolute inset-0 w-full h-full select-none"
          style={{
            objectFit: "cover",
            objectPosition: config.focalPoint ?? "center center",
            transform: parallaxFactor ? `translateY(${parallaxY * 0.5}px)` : undefined,
            opacity: isLoaded ? 1 : 0,
            transition: "opacity 0.8s cubic-bezier(0.16,1,0.3,1)",
            zIndex: 0,
          }}
        >
          {config.srcWebm && <source src={config.srcWebm} type="video/webm" />}
          <source src={config.src} type="video/mp4" />
        </video>
      )}

      {/* Overlay */}
      <div aria-hidden="true" style={overlayStyle} />

      {/* Extra grain/vignette overlay for cinematic feel */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 2,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.03'/%3E%3C/svg%3E\")",
          opacity: 0.4,
          mixBlendMode: "overlay",
        }}
      />

      {/* Extra overlay slot */}
      {extraOverlay}

      {/* Content */}
      {children && (
        <div
          className="relative w-full h-full"
          style={{ zIndex: contentZIndex }}
        >
          {children}
        </div>
      )}
    </>
  );

  // Use React.createElement with the string tag to avoid JSX type constraints on dynamic tags
  return React.createElement(as, containerProps, inner);
}

/**
 * VideoHero — Full-viewport cinematic hero with video background.
 */
export interface VideoHeroProps extends Omit<VideoBackgroundProps, "as"> {
  minHeight?: string;
}

export function VideoHero({ minHeight = "calc(100svh - 64px)", ...props }: VideoHeroProps) {
  return (
    <VideoBackground
      {...props}
      as="section"
      className={cn("flex items-center", props.className)}
      style={{ minHeight, ...props.style }}
    />
  );
}

/**
 * VideoSection — Section-sized video background, not full viewport.
 */
export function VideoSection(props: VideoBackgroundProps) {
  return (
    <VideoBackground
      {...props}
      as="section"
    />
  );
}

/**
 * VideoPanel — Smaller editorial video panel with border treatment.
 * Suitable for split layouts.
 */
export interface VideoPanelProps {
  config: VideoConfig;
  aspectRatio?: string;
  className?: string;
  withCornerAccents?: boolean;
  caption?: string;
  priority?: boolean;
}

export function VideoPanel({
  config,
  aspectRatio = "16/9",
  className,
  withCornerAccents = true,
  caption,
  priority = false,
}: VideoPanelProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [inView, setInView] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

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
          if (!video.paused) video.pause();
        }
      },
      { rootMargin: "150px 0px", threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [reducedMotion]);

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
          {config.poster && <source srcSet={config.poster} type="image/webp" />}
          <img
            src={config.posterFallback ?? config.poster}
            alt=""
            loading={priority ? "eager" : "lazy"}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: isLoaded && !hasError && inView && !reducedMotion ? 0 : 1,
              transition: "opacity 0.7s",
            }}
          />
        </picture>

        {/* Video */}
        {!reducedMotion && inView && !hasError && (
          <video
            ref={videoRef}
            aria-label={config.ariaLabel}
            muted
            playsInline
            loop
            preload={priority ? "auto" : "metadata"}
            onLoadedData={() => setIsLoaded(true)}
            onError={() => setHasError(true)}
            className="absolute inset-0 w-full h-full object-cover select-none"
            style={{
              objectPosition: config.focalPoint ?? "center",
              opacity: isLoaded ? 1 : 0,
              transition: "opacity 0.8s",
            }}
          >
            {config.srcWebm && <source src={config.srcWebm} type="video/webm" />}
            <source src={config.src} type="video/mp4" />
          </video>
        )}

        {/* Overlay */}
        <div aria-hidden="true" style={getOverlayStyles(config.overlay, (config.overlayOpacity ?? 0.5) * 0.6)} />

        {/* Vignette */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(0,0,0,0.3) 100%)",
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
}
