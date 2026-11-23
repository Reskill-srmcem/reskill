/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO ARCHITECTURE
 *
 * Central video configuration mapping assets to pages/sections.
 * All video paths route through /media/videos/ (processed) or /assests/ (original).
 */

export interface VideoConfig {
  src: string;
  srcWebm?: string;
  poster: string;
  posterFallback?: string;
  overlay: "cinematic-dark" | "cinematic-light" | "radial-dark" | "radial-light" | "vignette" | "none";
  overlayOpacity?: number; // 0–1
  focalPoint?: string; // e.g. "center center", "right center"
  ariaLabel: string;
  brightness?: string; // css filter brightness
}

export const VIDEO_CONFIG = {
  home: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        srcWebm: "/media/videos/cobalt-sculpture.webm",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.35,
        focalPoint: "center center",
        ariaLabel: "Rotating cobalt-blue architectural sculpture — cinematic hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        srcWebm: "/media/videos/cyber-network.webm",
        poster: "/media/posters/cyber-network.webp",
        posterFallback: "/media/posters/cyber-network.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.55,
        focalPoint: "center center",
        ariaLabel: "Pulsing cybersecurity network mesh — dark mode hero background",
      } as VideoConfig,
    },
    cybersecurity: {
      src: "/media/videos/security-shield.mp4",
      srcWebm: "/media/videos/security-shield.webm",
      poster: "/media/posters/security-shield.webp",
      posterFallback: "/media/posters/security-shield.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Animated cybersecurity shield — section atmosphere",
    } as VideoConfig,
    programs: {
      src: "/media/videos/geometric-shapes.mp4",
      srcWebm: "/media/videos/geometric-shapes.webm",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "cinematic-light",
      overlayOpacity: 0.3,
      focalPoint: "center center",
      ariaLabel: "Geometric shapes assembling — programs section atmosphere",
    } as VideoConfig,
    ctf: {
      src: "/media/videos/ctf-flag.mp4",
      srcWebm: "/media/videos/ctf-flag.webm",
      poster: "/media/posters/ctf-flag.webp",
      posterFallback: "/media/posters/ctf-flag.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Electric blue CTF flag — competitions section atmosphere",
    } as VideoConfig,
  },
  about: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        srcWebm: "/media/videos/cobalt-sculpture.webm",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "radial-light",
        overlayOpacity: 0.4,
        focalPoint: "right center",
        ariaLabel: "Cobalt sculpture background — about page atmosphere",
      } as VideoConfig,
      dark: {
        src: "/media/videos/geometric-shapes.mp4",
        srcWebm: "/media/videos/geometric-shapes.webm",
        poster: "/media/posters/geometric-shapes.webp",
        posterFallback: "/media/posters/geometric-shapes.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Geometric shapes forming — about page dark atmosphere",
      } as VideoConfig,
    },
    community: {
      src: "/media/videos/geometric-shapes.mp4",
      srcWebm: "/media/videos/geometric-shapes.webm",
      poster: "/media/posters/geometric-shapes.webp",
      overlay: "radial-light",
      overlayOpacity: 0.35,
      focalPoint: "center center",
      ariaLabel: "Modular geometric assembly — community section",
    } as VideoConfig,
  },
  programs: {
    hero: {
      src: "/media/videos/cobalt-sculpture.mp4",
      srcWebm: "/media/videos/cobalt-sculpture.webm",
      poster: "/media/posters/cobalt-sculpture.webp",
      overlay: "cinematic-light",
      overlayOpacity: 0.4,
      focalPoint: "center center",
      ariaLabel: "Cobalt sculpture — programs hero background",
    } as VideoConfig,
    cybersecurity: {
      src: "/media/videos/security-shield.mp4",
      srcWebm: "/media/videos/security-shield.webm",
      poster: "/media/posters/security-shield.webp",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Cybersecurity shield animation — program section",
    } as VideoConfig,
    hackathons: {
      src: "/media/videos/geometric-shapes.mp4",
      srcWebm: "/media/videos/geometric-shapes.webm",
      poster: "/media/posters/geometric-shapes.webp",
      overlay: "cinematic-light",
      overlayOpacity: 0.35,
      focalPoint: "center center",
      ariaLabel: "Geometric modular assembly — hackathons section",
    } as VideoConfig,
    ctf: {
      src: "/media/videos/ctf-flag.mp4",
      srcWebm: "/media/videos/ctf-flag.webm",
      poster: "/media/posters/ctf-flag.webp",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Electric CTF flag — capture the flag section",
    } as VideoConfig,
    cyber_network: {
      src: "/media/videos/cyber-network.mp4",
      srcWebm: "/media/videos/cyber-network.webm",
      poster: "/media/posters/cyber-network.webp",
      overlay: "cinematic-dark",
      overlayOpacity: 0.55,
      focalPoint: "center center",
      ariaLabel: "Cyber network mesh — cybersecurity program section",
    } as VideoConfig,
  },
  events: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        srcWebm: "/media/videos/cobalt-sculpture.webm",
        poster: "/media/posters/cobalt-sculpture.webp",
        overlay: "cinematic-light",
        overlayOpacity: 0.4,
        focalPoint: "center center",
        ariaLabel: "Cobalt sculpture — events hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/ctf-flag.mp4",
        srcWebm: "/media/videos/ctf-flag.webm",
        poster: "/media/posters/ctf-flag.webp",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Electric flag — events hero dark mode",
      } as VideoConfig,
    },
  },
  contact: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        srcWebm: "/media/videos/cobalt-sculpture.webm",
        poster: "/media/posters/cobalt-sculpture.webp",
        overlay: "radial-light",
        overlayOpacity: 0.42,
        focalPoint: "right center",
        ariaLabel: "Cobalt sculpture — contact page background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        srcWebm: "/media/videos/cyber-network.webm",
        poster: "/media/posters/cyber-network.webp",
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
        src: "/media/videos/geometric-shapes.mp4",
        srcWebm: "/media/videos/geometric-shapes.webm",
        poster: "/media/posters/geometric-shapes.webp",
        overlay: "cinematic-light",
        overlayOpacity: 0.38,
        focalPoint: "center center",
        ariaLabel: "Geometric modular forms — team hero background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/cyber-network.mp4",
        srcWebm: "/media/videos/cyber-network.webm",
        poster: "/media/posters/cyber-network.webp",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Cyber network — team hero dark background",
      } as VideoConfig,
    },
  },
  faculty: {
    hero: {
      light: {
        src: "/media/videos/cobalt-sculpture.mp4",
        srcWebm: "/media/videos/cobalt-sculpture.webm",
        poster: "/media/posters/cobalt-sculpture.webp",
        overlay: "cinematic-light",
        overlayOpacity: 0.42,
        focalPoint: "center center",
        ariaLabel: "Cobalt sculpture — faculty page background",
      } as VideoConfig,
      dark: {
        src: "/media/videos/security-shield.mp4",
        srcWebm: "/media/videos/security-shield.webm",
        poster: "/media/posters/security-shield.webp",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Security shield — faculty page dark background",
      } as VideoConfig,
    },
  },
} as const;
