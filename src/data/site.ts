import { COMMUNITY_PLATFORMS } from "@/data/community";
import { isSafeHttpUrl } from "@/lib/utils";

function readConfiguredSiteUrl(): string | undefined {
  const raw = import.meta.env.VITE_SITE_URL?.trim().replace(/\/+$/, "");
  return isSafeHttpUrl(raw) ? raw : undefined;
}

function readConfiguredEmail(): string | undefined {
  const raw = import.meta.env.VITE_CONTACT_EMAIL?.trim();
  if (!raw || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(raw)) return undefined;
  return raw;
}

// Only publish details that have been confirmed by the chapter.
export const site = {
  name: "Reskilll Student Chapter",
  shortName: "Reskilll",
  description: "A student-led technology community at SRMCEM that learns by doing — cybersecurity, hackathons, CTFs, and more.",
  baseUrl: readConfiguredSiteUrl(), // optional VITE_SITE_URL when production domain exists
  contactEmail: readConfiguredEmail(), // optional VITE_CONTACT_EMAIL when official email is set
  social: COMMUNITY_PLATFORMS.map((p) => ({
    id: p.id,
    label: p.footerLabel,
    url: p.url,
    ariaLabel: p.ariaLabel,
  })),
  affiliation: "Reskilll Student Chapter · Shri Ramswaroop Memorial College of Engineering & Management, Lucknow. Affiliation details to be confirmed before launch.",
  college: "Shri Ramswaroop Memorial College of Engineering & Management",
  collegeShort: "SRMCEM",
  city: "Lucknow",
};

export const COORDINATOR_FORM_URL = "https://forms.gle/jHbJmSNTBuVUk3x77";

export interface PartnerItem {
  id: "unstop" | "xyz" | "osen";
  name: string;
  src: string;
  webp?: string;
  alt: string;
  width: number;
  height: number;
}

export const trustedPartners: PartnerItem[] = [
  {
    id: "unstop",
    name: "Unstop",
    src: "/media/images/partners/unstop.jpg",
    webp: "/media/images/partners/unstop.webp",
    alt: "Unstop logo",
    width: 900,
    height: 358,
  },
  {
    id: "xyz",
    name: "XYZ",
    src: "/media/images/partners/xyz.png",
    alt: "XYZ logo",
    width: 384,
    height: 270,
  },
  {
    id: "osen",
    name: "OSEN",
    src: "/media/images/partners/osen.png",
    alt: "OSEN logo",
    width: 250,
    height: 105,
  },
];

// Faculty Coordinator removed from navigation.
// nav only contains pages that exist in the router.
export const nav = [
  { to: "/about",    label: "About" },
  { to: "/team",     label: "Team" },
  { to: "/events",   label: "Events" },
  { to: "/programs", label: "Programs" },
];
