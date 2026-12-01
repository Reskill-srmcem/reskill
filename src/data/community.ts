export const COMMUNITY_ROUTE = "/community" as const;

export type CommunityPlatformId = "whatsapp" | "linkedin" | "instagram";

export interface CommunityPlatform {
  id: CommunityPlatformId;
  name: string;
  eyebrow: string;
  heading: string;
  description: string;
  ctaLabel: string;
  footerLabel: string;
  ariaLabel: string;
  url: string;
  accentHex: string;
  accentSoft: string;
  accentBorder: string;
  externalHint: string;
  highlights: readonly string[];
  target: "_blank";
  rel: "noopener noreferrer";
  primary?: boolean;
}

export const COMMUNITY_PLATFORMS: readonly CommunityPlatform[] = [
  {
    id: "whatsapp",
    name: "WhatsApp Community",
    eyebrow: "THE COMMUNITY",
    heading: "Join the conversation.",
    description:
      "Stay connected with the community, receive updates, and be part of what we're building together.",
    ctaLabel: "Join WhatsApp Community",
    footerLabel: "WhatsApp Community",
    ariaLabel: "Join WhatsApp Community (opens WhatsApp in a new tab)",
    url: "https://chat.whatsapp.com/CkMGQf4WuMg84bzavuqisH",
    accentHex: "#25D366",
    accentSoft: "rgba(37, 211, 102, 0.12)",
    accentBorder: "rgba(37, 211, 102, 0.36)",
    externalHint: "Opens WhatsApp · Direct chapter channel",
    highlights: [
      "Workshop & session announcements",
      "Peer discussions & project collaboration",
      "Hackathon & CTF team coordination",
    ],
    target: "_blank",
    rel: "noopener noreferrer",
    primary: true,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    eyebrow: "PROFESSIONAL NETWORK",
    heading: "Follow our journey.",
    description:
      "Discover chapter announcements, professional updates, events, opportunities, achievements, and the work happening within our community.",
    ctaLabel: "Follow on LinkedIn",
    footerLabel: "LinkedIn",
    ariaLabel: "Follow Reskilll Student Chapter on LinkedIn (opens LinkedIn in a new tab)",
    url: "https://www.linkedin.com/company/reskilll-student-chapter-%E2%80%93-srmcem/posts/?feedView=all",
    accentHex: "#3B82F6",
    accentSoft: "rgba(59, 130, 246, 0.12)",
    accentBorder: "rgba(59, 130, 246, 0.34)",
    externalHint: "Opens LinkedIn · Company updates",
    highlights: [
      "Chapter announcements & recaps",
      "Speaker sessions & opportunities",
      "Community milestones & initiatives",
    ],
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    id: "instagram",
    name: "Instagram",
    eyebrow: "BEHIND THE SCENES",
    heading: "See what we're creating.",
    description:
      "Explore event moments, campus experiences, team activities, creative work, behind-the-scenes content, and highlights from our community.",
    ctaLabel: "Follow on Instagram",
    footerLabel: "Instagram",
    ariaLabel: "Follow Reskilll Student Chapter on Instagram (opens Instagram in a new tab)",
    url: "https://www.instagram.com/srmcem_reskilll?utm_source=ig_web_button_share_sheet&gwpx=ZDNlZDc0MzIxNw==",
    accentHex: "#F472B6",
    accentSoft: "rgba(244, 114, 182, 0.12)",
    accentBorder: "rgba(244, 114, 182, 0.34)",
    externalHint: "Opens Instagram · @srmcem_reskilll",
    highlights: [
      "Event moments & campus stories",
      "Team activities & creative craft",
      "Behind-the-scenes chapter culture",
    ],
    target: "_blank",
    rel: "noopener noreferrer",
  },
] as const;

export const WHATSAPP_PLATFORM = COMMUNITY_PLATFORMS[0];
export const LINKEDIN_PLATFORM = COMMUNITY_PLATFORMS[1];
export const INSTAGRAM_PLATFORM = COMMUNITY_PLATFORMS[2];
