// Only publish details that have been confirmed by the chapter.
export const site = {
  name: "Reskilll",
  description: "A student-led technology community that learns by doing.",
  baseUrl: undefined as string | undefined, // set when a production domain exists
  contactEmail: undefined as string | undefined, // e.g. "hello@example.org"
  social: [] as { label: string; url: string }[],
  affiliation: "Affiliation statement to be confirmed by the chapter before launch.",
};
export const nav = [
  { to: "/about", label: "About" },
  { to: "/faculty-coordinator", label: "Faculty" },
  { to: "/team", label: "Team" },
  { to: "/events", label: "Events" },
  { to: "/programs", label: "Programs" },
];
