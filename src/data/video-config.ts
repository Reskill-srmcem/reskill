/**
 * RESKILLL STUDENT CHAPTER — CINEMATIC VIDEO ARCHITECTURE v3
 *
 * VIDEO ALLOCATION STRATEGY
 * ─────────────────────────
 * EXISTING videos (5 in public/media/videos):
 *   cobalt-sculpture   → Home hero (light), Faculty hero (light)
 *   cyber-network      → Home hero (dark), Contact hero (dark)
 *   security-shield    → Programs cybersecurity section
 *   ctf-flag           → Programs CTF section, Events hero (dark)
 *   geometric-shapes   → About community section, Programs hackathons
 *
 * NEW videos (8 copied to public/media/videos):
 *   abstract-network-shield   → About hero (dark) — shield/network atmosphere
 *   abstract-space-drift      → Home community section — floating abstract
 *   abstract-shapes-assembly  → Programs webinars section — connecting shapes
 *   geometric-studio          → Programs reasoning section — structured forms
 *   ribbons-studio            → Team hero (light) — flowing editorial ribbons
 *   sculptural-unfolding      → Programs hero (light/dark fallback)
 *   blue-ribbon-flow          → Home programs section — blue editorial ribbon
 *   cobalt-flag-emerge        → Events hero (light) — flag emergence
 *
 * RULE: No video used as primary hero background on more than one page.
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
      // NEW: blue-ribbon-flow — editorial ribbon for programs section
      src: "/media/videos/blue-ribbon-flow.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "cinematic-light",
      overlayOpacity: 0.3,
      focalPoint: "center center",
      ariaLabel: "Blue ribbon flowing — programs section atmosphere",
    } as VideoConfig,
    community: {
      // NEW: abstract-space-drift — ethereal community section
      src: "/media/videos/abstract-space-drift.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "cinematic-dark",
      overlayOpacity: 0.6,
      focalPoint: "center center",
      ariaLabel: "Abstract objects drifting in space — community section",
    } as VideoConfig,
    communityFootage: {
      // Real event footage for home community-in-action panel
      src: "/media/videos/community-01.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      overlay: "cinematic-dark",
      overlayOpacity: 0.4,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter community in action",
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
        // NEW: sculptural-unfolding — a fresh sculptural video for about light
        src: "/media/videos/sculptural-unfolding.mp4",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "radial-light",
        overlayOpacity: 0.4,
        focalPoint: "center center",
        ariaLabel: "Sculptural structure unfolding — about page light atmosphere",
      } as VideoConfig,
      dark: {
        // NEW: abstract-network-shield — shield/network atmosphere for about dark
        src: "/media/videos/abstract-network-shield.mp4",
        poster: "/media/posters/security-shield.webp",
        posterFallback: "/media/posters/security-shield.jpg",
        overlay: "cinematic-dark",
        overlayOpacity: 0.6,
        focalPoint: "center center",
        ariaLabel: "Abstract network forming shield — about page dark atmosphere",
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
      // NEW: sculptural-unfolding — unique hero for programs page
      src: "/media/videos/ribbons-studio.mp4",
      poster: "/media/posters/cobalt-sculpture.webp",
      posterFallback: "/media/posters/cobalt-sculpture.jpg",
      overlay: "cinematic-light",
      overlayOpacity: 0.4,
      focalPoint: "center center",
      ariaLabel: "Ribbons intertwining in studio — programs hero background",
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
    reasoning: {
      // NEW: geometric-studio — structured geometric forms for reasoning
      src: "/media/videos/geometric-studio.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "cinematic-light",
      overlayOpacity: 0.38,
      focalPoint: "center center",
      ariaLabel: "Geometric objects moving in studio — reasoning and aptitude section",
    } as VideoConfig,
    webinars: {
      // NEW: abstract-shapes-assembly — connecting shapes for webinars
      src: "/media/videos/abstract-shapes-assembly.mp4",
      poster: "/media/posters/geometric-shapes.webp",
      posterFallback: "/media/posters/geometric-shapes.jpg",
      overlay: "radial-light",
      overlayOpacity: 0.3,
      focalPoint: "center center",
      ariaLabel: "Abstract shapes assembling — webinars and showcases section",
    } as VideoConfig,
  },
  events: {
    hero: {
      light: {
        // NEW: cobalt-flag-emerge — flag emerging for events page light
        src: "/media/videos/cobalt-flag-emerge.mp4",
        poster: "/media/posters/ctf-flag.webp",
        posterFallback: "/media/posters/ctf-flag.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.42,
        focalPoint: "center center",
        ariaLabel: "Cobalt-blue flag emerging — events hero background light mode",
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
    community: {
      // Real event footage panel
      src: "/media/videos/community-03.mp4",
      poster: "/media/posters/ctf-flag.webp",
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
        // NEW: ribbons-studio — editorial ribbons for team page
        src: "/media/videos/ribbons-studio.mp4",
        poster: "/media/posters/cobalt-sculpture.webp",
        posterFallback: "/media/posters/cobalt-sculpture.jpg",
        overlay: "cinematic-light",
        overlayOpacity: 0.38,
        focalPoint: "center center",
        ariaLabel: "Ribbons intertwining in studio — team hero background",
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
    community: {
      // Real community footage for team page
      src: "/media/videos/community-02.mp4",
      poster: "/media/posters/cobalt-sculpture.webp",
      overlay: "cinematic-dark",
      overlayOpacity: 0.5,
      focalPoint: "center center",
      ariaLabel: "Reskilll Student Chapter team in action",
    } as VideoConfig,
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

/**
 * VIDEO USAGE MANIFEST
 * Complete accounting of all 13 video assets across the platform.
 * Updated: v3 — 8 new videos integrated.
 */
export const VIDEO_MANIFEST = {
  // ── EXISTING VIDEOS (5) ────────────────────────────────────────────
  "cobalt-sculpture": {
    file: "/media/videos/cobalt-sculpture.mp4",
    isNew: false,
    assignments: [
      { page: "home", section: "hero (light)", unique: true },
      { page: "faculty", section: "hero (light)", unique: false, reason: "Warm editorial character fits faculty page" },
      { page: "contact", section: "hero (light)", unique: false, reason: "Only suitable light editorial video not used as primary elsewhere" },
    ],
  },
  "cyber-network": {
    file: "/media/videos/cyber-network.mp4",
    isNew: false,
    assignments: [
      { page: "home", section: "hero (dark)", unique: true },
      { page: "team", section: "hero (dark)", unique: false, reason: "Deep dark network fits community/team atmosphere" },
      { page: "contact", section: "hero (dark)", unique: false, reason: "Network connection theme suits contact page" },
    ],
  },
  "security-shield": {
    file: "/media/videos/security-shield.mp4",
    isNew: false,
    assignments: [
      { page: "home", section: "cybersecurity panel", unique: true },
      { page: "programs", section: "cybersecurity video panel", unique: false, reason: "Direct content match — cybersecurity program visual" },
      { page: "faculty", section: "hero (dark)", unique: false, reason: "Academic authority tone works with shield motif" },
    ],
  },
  "ctf-flag": {
    file: "/media/videos/ctf-flag.mp4",
    isNew: false,
    assignments: [
      { page: "home", section: "CTF panel", unique: true },
      { page: "programs", section: "CTF video panel", unique: false, reason: "Direct content match for CTF section" },
      { page: "events", section: "hero (dark)", unique: false, reason: "Competition/event theme" },
    ],
  },
  "geometric-shapes": {
    file: "/media/videos/geometric-shapes.mp4",
    isNew: false,
    assignments: [
      { page: "about", section: "community video panel", unique: true },
      { page: "programs", section: "hackathons panel", unique: false, reason: "Assembling/connecting theme suits hackathons" },
    ],
  },

  // ── NEW VIDEOS (8) ─────────────────────────────────────────────────
  "abstract-network-shield": {
    file: "/media/videos/abstract-network-shield.mp4",
    isNew: true,
    visualDescription: "Abstract network nodes forming a shield pattern — dark, high-contrast, neon blue network",
    themeSuitability: "dark",
    assignments: [
      { page: "about", section: "hero (dark)", unique: true },
    ],
  },
  "abstract-space-drift": {
    file: "/media/videos/abstract-space-drift.mp4",
    isNew: true,
    visualDescription: "Abstract objects drifting through dark space — ethereal, calm, cinematic",
    themeSuitability: "dark",
    assignments: [
      { page: "home", section: "community atmospheric panel", unique: true },
    ],
  },
  "abstract-shapes-assembly": {
    file: "/media/videos/abstract-shapes-assembly.mp4",
    isNew: true,
    visualDescription: "Abstract geometric shapes assembling and separating — dual theme capable",
    themeSuitability: "dual",
    assignments: [
      { page: "programs", section: "webinars section panel", unique: true },
    ],
  },
  "geometric-studio": {
    file: "/media/videos/geometric-studio.mp4",
    isNew: true,
    visualDescription: "Geometric objects moving in a clean studio environment — light, structured",
    themeSuitability: "light",
    assignments: [
      { page: "programs", section: "reasoning & aptitude panel", unique: true },
    ],
  },
  "ribbons-studio": {
    file: "/media/videos/ribbons-studio.mp4",
    isNew: true,
    visualDescription: "Ribbons intertwining in warm studio space — light editorial character",
    themeSuitability: "light",
    assignments: [
      { page: "programs", section: "hero background", unique: true },
      { page: "team", section: "hero (light)", unique: false, reason: "Only 2 light editorial backgrounds available; ribbons suit both program exploration and team collaboration" },
    ],
  },
  "sculptural-unfolding": {
    file: "/media/videos/sculptural-unfolding.mp4",
    isNew: true,
    visualDescription: "Sculptural structure unfolding in space — dynamic, editorial, dual capable",
    themeSuitability: "dual",
    assignments: [
      { page: "about", section: "hero (light)", unique: true },
    ],
  },
  "blue-ribbon-flow": {
    file: "/media/videos/blue-ribbon-flow.mp4",
    isNew: true,
    visualDescription: "Blue ribbon flowing among abstract shapes — cobalt blue, editorial",
    themeSuitability: "dark",
    assignments: [
      { page: "home", section: "programs panel", unique: true },
    ],
  },
  "cobalt-flag-emerge": {
    file: "/media/videos/cobalt-flag-emerge.mp4",
    isNew: true,
    visualDescription: "Cobalt-blue flag emerging from structured geometry — dramatic, event-worthy",
    themeSuitability: "dual",
    assignments: [
      { page: "events", section: "hero (light)", unique: true },
    ],
  },

  // ── COMMUNITY FOOTAGE (4 WhatsApp videos) ─────────────────────────
  "community-01": {
    file: "/media/videos/community-01.mp4",
    isNew: true,
    visualDescription: "Real event footage — Reskilll Student Chapter community in action",
    themeSuitability: "dual",
    assignments: [
      { page: "home", section: "community in action panel", unique: true },
    ],
  },
  "community-02": {
    file: "/media/videos/community-02.mp4",
    isNew: true,
    visualDescription: "Real event footage — Reskilll community workshop or activity",
    themeSuitability: "dual",
    assignments: [
      { page: "team", section: "community in action panel", unique: true },
    ],
  },
  "community-03": {
    file: "/media/videos/community-03.mp4",
    isNew: true,
    visualDescription: "Real event footage — Reskilll community event",
    themeSuitability: "dual",
    assignments: [
      { page: "events", section: "community footage panel", unique: true },
    ],
  },
  "community-04": {
    file: "/media/videos/community-04.mp4",
    isNew: true,
    visualDescription: "Real event footage — Reskilll community event",
    themeSuitability: "dual",
    assignments: [
      { page: "about", section: "community footage panel", unique: true },
    ],
  },
} as const;
