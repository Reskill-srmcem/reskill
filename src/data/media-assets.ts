/**
 * RESKILLL — CINEMATIC VIDEO & MOTION ASSET CATALOG
 */

export interface MediaAsset {
  id: string;
  title: string;
  originalFilename: string;
  sources: {
    mp4: string;
    mobileMp4?: string;
  };
  poster: {
    webp: string;
    jpg: string;
  };
  dimensions: {
    width: number;
    height: number;
    aspectRatio: string;
  };
  themeSuitability: "light" | "dark" | "dual";
  loopSuitable: boolean;
  subject: string;
  recommendedPlacement: string;
  ariaLabel: string;
  caption?: string;
}

export const MEDIA_ASSETS: Record<string, MediaAsset> = {
  cobaltSculpture: {
    id: "cobalt-sculpture",
    title: "Cinematic Cobalt Ribbon Sculpture",
    originalFilename: "Cobalt_ribbon_sculpture_rotates_fa5da1d0.mp4",
    sources: {
      mp4: "/media/videos/cobalt-sculpture.mp4",
    },
    poster: {
      webp: "/media/posters/cobalt-sculpture.webp",
      jpg: "/media/posters/cobalt-sculpture.jpg",
    },
    dimensions: { width: 1280, height: 720, aspectRatio: "16 / 9" },
    themeSuitability: "light",
    loopSuitable: true,
    subject: "Monolithic architectural cobalt-blue sculpture rotating in warm studio lighting.",
    recommendedPlacement: "Homepage Hero (Light Theme) and decorative ribbon transitions.",
    ariaLabel: "Rotating architectural cobalt-blue sculpture reflecting light against an editorial canvas.",
    caption: "Reskilll Creative Motion — Light Mode Hero",
  },
  cyberNetwork: {
    id: "cyber-network",
    title: "Digital Cybersecurity Network",
    originalFilename: "Cybersecurity_network_motion_des_9cb659e6.mp4",
    sources: {
      mp4: "/media/videos/cyber-network.mp4",
    },
    poster: {
      webp: "/media/posters/cyber-network.webp",
      jpg: "/media/posters/cyber-network.jpg",
    },
    dimensions: { width: 1280, height: 720, aspectRatio: "16 / 9" },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Pulsing network mesh of interconnected nodes and cybersecurity defense matrix.",
    recommendedPlacement: "Homepage Hero (Dark Theme).",
    ariaLabel: "Constellation of interconnected cybersecurity network nodes pulsing with glowing electric data trails.",
    caption: "Reskilll Defense Mesh — Dark Mode Hero",
  },
  securityShield: {
    id: "security-shield",
    title: "Animated Cybersecurity Shield",
    originalFilename: "Animated_cybersecurity_shield_il_76b09470.mp4",
    sources: {
      mp4: "/media/videos/security-shield.mp4",
    },
    poster: {
      webp: "/media/posters/security-shield.webp",
      jpg: "/media/posters/security-shield.jpg",
    },
    dimensions: { width: 1280, height: 720, aspectRatio: "16 / 9" },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Neon hand-drawn cybersecurity crest and defense perimeter.",
    recommendedPlacement: "Programs — Cybersecurity Fundamentals (#cybersecurity-fundamentals).",
    ariaLabel: "Glowing hand-drawn cyber shield tracing defense perimeters with cybernetic pulses.",
    caption: "Defensive Security Fundamentals",
  },
  ctfFlag: {
    id: "ctf-flag",
    title: "Electric Blue CTF Flag",
    originalFilename: "Electric_blue_flag_rotating_1f8727b9.mp4",
    sources: {
      mp4: "/media/videos/ctf-flag.mp4",
    },
    poster: {
      webp: "/media/posters/ctf-flag.webp",
      jpg: "/media/posters/ctf-flag.jpg",
    },
    dimensions: { width: 1280, height: 720, aspectRatio: "16 / 9" },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Floating 3D holographic electric-blue Capture The Flag pennant.",
    recommendedPlacement: "Programs — Capture The Flag (#capture-the-flag).",
    ariaLabel: "Holographic electric-blue CTF banner rotating in a dark digital space.",
    caption: "Capture The Flag Competitions",
  },
  geometricShapes: {
    id: "geometric-shapes",
    title: "Geometric Shapes Connecting & Assembling",
    originalFilename: "Geometric_shapes_connecting_and_0fe51bc4.mp4",
    sources: {
      mp4: "/media/videos/geometric-shapes.mp4",
    },
    poster: {
      webp: "/media/posters/geometric-shapes.webp",
      jpg: "/media/posters/geometric-shapes.jpg",
    },
    dimensions: { width: 1280, height: 720, aspectRatio: "16 / 9" },
    themeSuitability: "dual",
    loopSuitable: true,
    subject: "Vibrant architectural geometric modular forms assembling on a tactile studio surface.",
    recommendedPlacement: "Programs — Hackathons & Build Challenges & About Section.",
    ariaLabel: "Colorful modular geometric forms locking together in an architectural choreography.",
    caption: "Collaborative Engineering & Hackathons",
  },
};
