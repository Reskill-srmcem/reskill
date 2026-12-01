/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO ARCHITECTURE v4
 *
 * - Responsive desktop/mobile source selection (1080p desktop, 720p mobile)
 * - Full-bitrate +faststart MP4 streams
 * - Matching WebP + JPG posters for every single video
 * - Route-theme aligned overlays (dark routes use dark overlays; light routes use light overlays)
 */

export interface VideoConfig {
  src: string;
  srcMobile?: string;
  srcWebm?: string;
  poster: string;
  posterFallback?: string;
  overlay: "cinematic-dark" | "cinematic-light" | "radial-dark" | "radial-light" | "vignette" | "none";
  overlayOpacity?: number;
  focalPoint?: string;
  ariaLabel: string;
  brightness?: string;
}

export const VIDEO_CONFIG = {
  home: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.35,
        focalPoint: "center center",
        ariaLabel: "Rotating cobalt-blue architectural sculpture — cinematic hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        poster: "/media/posters/cyber-network.webp",
        posterFallback: "/media/posters/cyber-network.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.58,
        focalPoint: "center center",
        ariaLabel: "Pulsing cybersecurity network mesh — dark mode hero background",
      } as VideoConfig,
    },
    cybersecurityBg: {
      src: "/media/videos/abstract-network-shield.mp4",
      srcMobile: "/media/videos/abstract-network-shield-mobile.mp4",
      poster: "/media/posters/abstract-network-shield.webp",
      posterFallback: "/media/posters/abstract-network-shield.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.68,
      focalPoint: "center center",
      ariaLabel: "Abstract cybersecurity network background",
    } as VideoConfig,
    cybersecurity: {
      src: "/media/videos/security-shield.mp4",
      poster: "/media/posters/security-shield.webp",
      posterFallback: "/media/posters/security-shield.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.45,
      focalPoint: "center center",
      ariaLabel: "Animated cybersecurity shield — section panel",
    } as VideoConfig,
    programs: {
      src: "/media/videos/blue-ribbon-flow.mp4",
      poster: "/media/posters/blue-ribbon-flow.webp",
      posterFallback: "/media/posters/blue-ribbon-flow.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.35,
      focalPoint: "center center",
      ariaLabel: "Blue ribbon flowing — programs section atmosphere",
    } as VideoConfig,
    community: {
      src: "/media/videos/abstract-space-drift.mp4",
      poster: "/media/posters/abstract-space-drift.webp",
      posterFallback: "/media/posters/abstract-space-drift.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.62,
      focalPoint: "center center",
      ariaLabel: "Abstract objects drifting in space — community section",
    } as VideoConfig,
    communityFootage: {
      src: "/media/videos/community-01.mp4",
      srcMobile: "/media/videos/community-01-mobile.mp4",
      poster: "/media/posters/community-01.webp",
      posterFallback: "/media/posters/community-01.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.55,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter community in action",
    } as VideoConfig,
    ctf: {
      src: "/media/videos/ctf-flag.mp4",
      poster: "/media/posters/ctf-flag.webp",
      posterFallback: "/media/posters/ctf-flag.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.45,
      focalPoint: "center center",
      ariaLabel: "Electric blue CTF flag — competitions section atmosphere",
    } as VideoConfig,
  },
  about: {
    hero: {
      light: {
        src: "/media/videos/sculptural-unfolding.mp4",
        srcMobile: "/media/videos/sculptural-unfolding-mobile.mp4",
        poster: "/media/posters/sculptural-unfolding.webp",
        posterFallback: "/media/posters/sculptural-unfolding.jpg",
        overlay: "radial-light",
        overlayOpacity: 0.52,
        focalPoint: "center center",
        ariaLabel: "Sculptural structure unfolding — about page light atmosphere",
      } as VideoConfig,
      dark: {
        src: "/media/videos/abstract-network-shield.mp4",
        srcMobile: "/media/videos/abstract-network-shield-mobile.mp4",
        poster: "/media/posters/abstract-network-shield.webp",
        posterFallback: "/media/posters/abstract-network-shield.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Abstract network forming shield — about page dark atmosphere",
      } as VideoConfig,
    },
    community: {
      src: "/media/videos/geometric-shapes.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "radial-dark",
      overlayOpacity: 0.44,
      focalPoint: "center center",
      ariaLabel: "Modular geometric assembly — community section",
    } as VideoConfig,
    communityFootage: {
      src: "/media/videos/community-04.mp4",
      srcMobile: "/media/videos/community-04-mobile.mp4",
      poster: "/media/posters/community-04.webp",
      posterFallback: "/media/posters/community-04.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.52,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter community in motion",
    } as VideoConfig,
  },
  programs: {
    hero: {
      src: "/media/videos/abstract-network-shield.mp4",
      srcMobile: "/media/videos/abstract-network-shield-mobile.mp4",
      poster: "/media/posters/abstract-network-shield.webp",
      posterFallback: "/media/posters/abstract-network-shield.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.65,
      focalPoint: "center center",
      ariaLabel: "Abstract network shield — programs hero background",
    } as VideoConfig,
    cybersecurity: {
      src: "/media/videos/security-shield.mp4",
      poster: "/media/posters/security-shield.webp",
      posterFallback: "/media/posters/security-shield.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.45,
      focalPoint: "center center",
      ariaLabel: "Cybersecurity shield animation — program section",
    } as VideoConfig,
    hackathons: {
      src: "/media/videos/geometric-shapes.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.35,
      focalPoint: "center center",
      ariaLabel: "Geometric modular assembly — hackathons section",
    } as VideoConfig,
    ctf: {
      src: "/media/videos/ctf-flag.mp4",
      poster: "/media/posters/ctf-flag.webp",
      posterFallback: "/media/posters/ctf-flag.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.45,
      focalPoint: "center center",
      ariaLabel: "Electric CTF flag — capture the flag section",
    } as VideoConfig,
    cyber_network: {
      src: "/media/videos/cyber-network.mp4",
      poster: "/media/posters/cyber-network.webp",
      posterFallback: "/media/posters/cyber-network.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Cyber network mesh — cybersecurity program section",
    } as VideoConfig,
    reasoning: {
      src: "/media/videos/geometric-studio.mp4",
      srcMobile: "/media/videos/geometric-studio-mobile.mp4",
      poster: "/media/posters/geometric-studio.webp",
      posterFallback: "/media/posters/geometric-studio.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.38,
      focalPoint: "center center",
      ariaLabel: "Geometric objects moving in studio — reasoning and aptitude section",
    } as VideoConfig,
    webinars: {
      src: "/media/videos/abstract-shapes-assembly.mp4",
      poster: "/media/posters/abstract-shapes-assembly.webp",
      posterFallback: "/media/posters/abstract-shapes-assembly.jpg",
      overlay: "radial-dark",
      overlayOpacity: 0.35,
      focalPoint: "center center",
      ariaLabel: "Abstract shapes assembling — webinars and showcases section",
    } as VideoConfig,
  },
  events: {
    hero: {
      light: {
        src: "/media/videos/cobalt-flag-emerge.mp4",
        poster: "/media/posters/cobalt-flag-emerge.webp",
        posterFallback: "/media/posters/cobalt-flag-emerge.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.58,
        focalPoint: "center center",
        ariaLabel: "Cobalt-blue flag emerging — events hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/ctf-flag.mp4",
        poster: "/media/posters/ctf-flag.webp",
        posterFallback: "/media/posters/ctf-flag.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Electric flag — events hero dark mode",
      } as VideoConfig,
    },
    community: {
      src: "/media/videos/community-03.mp4",
      srcMobile: "/media/videos/community-03-mobile.mp4",
      poster: "/media/posters/community-03.webp",
      posterFallback: "/media/posters/community-03.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter community in action",
    } as VideoConfig,
  },
  contact: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "radial-light",
        overlayOpacity: 0.52,
        focalPoint: "right center",
        ariaLabel: "Cobalt sculpture — contact page background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        poster: "/media/posters/cyber-network.webp",
        posterFallback: "/media/posters/cyber-network.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.65,
        focalPoint: "center center",
        ariaLabel: "Network mesh — contact page dark background",
      } as VideoConfig,
    },
  },
  team: {
    hero: {
      light: {
        src: "/media/videos/ribbons-studio.mp4",
        srcMobile: "/media/videos/ribbons-studio-mobile.mp4",
        poster: "/media/posters/ribbons-studio.webp",
        posterFallback: "/media/posters/ribbons-studio.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.56,
        focalPoint: "center center",
        ariaLabel: "Ribbons intertwining in studio — team hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        poster: "/media/posters/cyber-network.webp",
        posterFallback: "/media/posters/cyber-network.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Cyber network — team hero dark background",
      } as VideoConfig,
    },
    community: {
      src: "/media/videos/community-02.mp4",
      srcMobile: "/media/videos/community-02-mobile.mp4",
      poster: "/media/posters/community-02.webp",
      posterFallback: "/media/posters/community-02.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter team in action",
    } as VideoConfig,
  },
  community: {
    hero: {
      src: "/media/videos/abstract-space-drift.mp4",
      poster: "/media/posters/abstract-space-drift.webp",
      posterFallback: "/media/posters/abstract-space-drift.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.68,
      focalPoint: "center center",
      ariaLabel: "Abstract geometric forms drifting in space — community page hero background",
    } as VideoConfig,
    campusMoments: {
      src: "/media/videos/community-01.mp4",
      srcMobile: "/media/videos/community-01-mobile.mp4",
      poster: "/media/posters/community-01.webp",
      posterFallback: "/media/posters/community-01.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.42,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter members collaborating on campus",
    } as VideoConfig,
  },
} as const;
