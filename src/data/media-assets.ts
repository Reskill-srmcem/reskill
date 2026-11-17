/**
 * RESKILLL — CINEMATIC VIDEO & MOTION ASSET CATALOG
 * 
 * Original generated assets created with Google Flow,
 * mapped to their editorial purpose, theme compatibility, and performance profiles.
 */

export interface MediaAsset {
  id: string;
  title: string;
  originalFilename: string;
  sources: {
    webm: string;
    mp4: string;
    originalMp4: string;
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
  // 1. Homepage Hero (Light Mode) / Blue Ribbon Sculpture
  cobaltSculpture: {
    id: "cobalt-sculpture",
    title: "Cinematic Cobalt Ribbon Sculpture",
    originalFilename: "Cobalt_ribbon_sculpture_rotates_fa5da1d0.mp4",
    sources: {
      webm: "/media/videos/cobalt-sculpture.webm",
      mp4: "/media/videos/cobalt-sculpture.mp4",
      originalMp4: "/assests/Cobalt_ribbon_sculpture_rotates_fa5da1d0.mp4",
    },
    poster: {
      webp: "/media/posters/cobalt-sculpture.webp",
      jpg: "/media/posters/cobalt-sculpture.jpg",
    },
    dimensions: {
      width: 1280,
      height: 720,
      aspectRatio: "16 / 9",
    },
    themeSuitability: "light",
    loopSuitable: true,
    subject: "Monolithic architectural cobalt-blue sculpture rotating in warm studio lighting, embodying creative engineering and design craft.",
    recommendedPlacement: "Homepage Hero (Light Theme) and decorative ribbon transitions.",
    ariaLabel: "Rotating architectural cobalt-blue sculpture reflecting light against an editorial canvas.",
    caption: "Reskilll Creative Motion — Light Mode Hero",
  },

  // 2. Homepage Hero (Dark Mode) / Cybersecurity Network
  cyberNetwork: {
    id: "cyber-network",
    title: "Digital Cybersecurity Network",
    originalFilename: "Cybersecurity_network_motion_des…_9cb659e6.mp4",
    sources: {
      webm: "/media/videos/cyber-network.webm",
      mp4: "/media/videos/cyber-network.mp4",
      originalMp4: "/assests/Cybersecurity_network_motion_des._9cb659e6.mp4",
    },
    poster: {
      webp: "/media/posters/cyber-network.webp",
      jpg: "/media/posters/cyber-network.jpg",
    },
    dimensions: {
      width: 1280,
      height: 720,
      aspectRatio: "16 / 9",
    },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Pulsing network mesh of interconnected nodes, glowing packet traces, and cybersecurity defense matrix on obsidian black.",
    recommendedPlacement: "Homepage Hero (Dark Theme).",
    ariaLabel: "Constellation of interconnected cybersecurity network nodes pulsing with glowing electric data trails.",
    caption: "Reskilll Defense Mesh — Dark Mode Hero",
  },

  // 3. Cybersecurity Fundamentals / Hand-Drawn Shield
  securityShield: {
    id: "security-shield",
    title: "Animated Cybersecurity Shield",
    originalFilename: "Animated_cybersecurity_shield_il…_76b09470.mp4",
    sources: {
      webm: "/media/videos/security-shield.webm",
      mp4: "/media/videos/security-shield.mp4",
      originalMp4: "/assests/Animated_cybersecurity_shield_il._76b09470.mp4",
    },
    poster: {
      webp: "/media/posters/security-shield.webp",
      jpg: "/media/posters/security-shield.jpg",
    },
    dimensions: {
      width: 1280,
      height: 720,
      aspectRatio: "16 / 9",
    },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Neon hand-drawn cybersecurity crest and defense perimeter pulsing with cyber surveillance and defensive geometry.",
    recommendedPlacement: "Programs — Cybersecurity Fundamentals (#cybersecurity-fundamentals).",
    ariaLabel: "Glowing hand-drawn cyber shield tracing defense perimeters with cybernetic pulses.",
    caption: "Defensive Security Fundamentals",
  },

  // 4. Capture the Flag / Floating CTF Flag
  ctfFlag: {
    id: "ctf-flag",
    title: "Electric Blue CTF Flag",
    originalFilename: "Electric_blue_flag_rotating_1f8727b9.mp4",
    sources: {
      webm: "/media/videos/ctf-flag.webm",
      mp4: "/media/videos/ctf-flag.mp4",
      originalMp4: "/assests/Electric_blue_flag_rotating_1f8727b9.mp4",
    },
    poster: {
      webp: "/media/posters/ctf-flag.webp",
      jpg: "/media/posters/ctf-flag.jpg",
    },
    dimensions: {
      width: 1280,
      height: 720,
      aspectRatio: "16 / 9",
    },
    themeSuitability: "dark",
    loopSuitable: true,
    subject: "Floating 3D holographic electric-blue Capture The Flag pennant rotating smoothly on a dark particle horizon.",
    recommendedPlacement: "Programs — Capture The Flag (#capture-the-flag).",
    ariaLabel: "Holographic electric-blue CTF banner rotating in a dark digital space.",
    caption: "Capture The Flag Competitions",
  },

  // 5. Hackathons & Connected Objects / Geometric Shapes
  geometricShapes: {
    id: "geometric-shapes",
    title: "Geometric Shapes Connecting & Assembling",
    originalFilename: "Geometric_shapes_connecting_and_…_0fe51bc4.mp4",
    sources: {
      webm: "/media/videos/geometric-shapes.webm",
      mp4: "/media/videos/geometric-shapes.mp4",
      originalMp4: "/assests/Geometric_shapes_connecting_and_._0fe51bc4.mp4",
    },
    poster: {
      webp: "/media/posters/geometric-shapes.webp",
      jpg: "/media/posters/geometric-shapes.jpg",
    },
    dimensions: {
      width: 1280,
      height: 720,
      aspectRatio: "16 / 9",
    },
    themeSuitability: "dual",
    loopSuitable: true,
    subject: "Vibrant architectural geometric modular forms assembling, docking, and interacting on a tactile warm studio surface.",
    recommendedPlacement: "Programs — Hackathons & Build Challenges (#hackathons-builds) & About / Community Section.",
    ariaLabel: "Colorful modular geometric forms locking together in an architectural choreography.",
    caption: "Collaborative Engineering & Hackathons",
  },
};

/**
 * Team member image paths — placeholders until photographs are supplied.
 * Replace each path with the actual file once approved photos are provided.
 */
export const TEAM_IMAGE_PATHS = {
  saumya: "/media/images/team/saumya.jpg",
  harsh: "/media/images/team/harsh.jpg",
  arpit: "/media/images/team/arpit.jpg",
  chitransh: "/media/images/team/chitransh.jpg",
  aryan: "/media/images/team/aryan.jpg",
  somya: "/media/images/team/somya.jpg",
  shreya: "/media/images/team/shreya.jpg",
  gaurav: "/media/images/team/gaurav.jpg",
} as const;

/**
 * Faculty image paths — placeholders until verified photographs are supplied.
 */
export const FACULTY_IMAGE_PATHS = {
  portrait: "/media/images/faculty/dr-shiv-charan.jpg",
} as const;

