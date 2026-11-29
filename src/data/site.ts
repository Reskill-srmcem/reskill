// Only publish details that have been confirmed by the chapter.
export const site = {
  name: "Reskilll Student Chapter",
  shortName: "Reskilll",
  description: "A student-led technology community at SRMCEM that learns by doing — cybersecurity, hackathons, CTFs, and more.",
  baseUrl: undefined as string | undefined, // set when a production domain exists
  contactEmail: undefined as string | undefined, // e.g. "hello@example.org"
  social: [] as { label: string; url: string }[],
  affiliation: "Reskilll Student Chapter · Shri Ramswaroop Memorial College of Engineering & Management, Lucknow. Affiliation details to be confirmed before launch.",
  college: "Shri Ramswaroop Memorial College of Engineering & Management",
  collegeShort: "SRMCEM",
  city: "Lucknow",
};

// Faculty Coordinator removed from navigation.
// nav only contains pages that exist in the router.
export const nav = [
  { to: "/about",    label: "About" },
  { to: "/team",     label: "Team" },
  { to: "/events",   label: "Events" },
  { to: "/programs", label: "Programs" },
];
