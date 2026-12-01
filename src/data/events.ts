import type { EventItem } from "@/types";

/**
 * RESKILLL — CENTRALIZED CHAPTER EVENTS DATA
 * Single source of truth consumed by Home, Events listing, and Event Detail pages.
 */
export const seedEvents: EventItem[] = [
  {
    id: "hackers-playbook",
    slug: "hackers-playbook",
    title: "THE HACKER'S PLAYBOOK",
    summary: "A beginner-friendly dive into Linux + Cybersecurity Fundamentals.",
    description:
      "THE HACKER'S PLAYBOOK was a beginner-friendly dive into Linux and Cybersecurity Fundamentals, designed to introduce participants to essential concepts and help them begin exploring the world of cybersecurity.",
    category: "workshop",
    categoryLabel: "Linux + Cybersecurity Fundamentals",
    status: "done",
    startDate: "2026-10-29T19:00:00+05:30",
    endDate: "2026-10-29T21:00:00+05:30",
    timezone: "Asia/Kolkata",
    displayDate: "29 October 2026",
    displayTime: "7:00 PM – 9:00 PM",
    format: "online",
    location: "Online",
    displayMode: "ONLINE",
    publicationStatus: "published",
  },
  {
    id: "intro-to-web-security",
    slug: "intro-to-web-security",
    title: "INTRO TO WEB SECURITY",
    summary:
      "An introductory session exploring the fundamentals of web security, common web application vulnerabilities, and the importance of building safer digital experiences.",
    description:
      "An introductory session exploring the fundamentals of web security, common web application vulnerabilities, and the importance of building safer digital experiences.",
    category: "workshop",
    categoryLabel: "Cybersecurity / Web Security",
    status: "upcoming",
    timezone: "Asia/Kolkata",
    expectedMonth: "February 2027",
    displayDate: "February 2027",
    displayDateSub: "Exact Date To Be Announced",
    displayTime: "To Be Announced",
    format: "tbd",
    location: "To Be Announced",
    displayMode: "To Be Announced",
    featured: true,
    publicationStatus: "published",
  },
  {
    id: "campus-ctf-warmup",
    slug: "campus-ctf-warmup",
    title: "CAMPUS CTF WARMUP",
    summary:
      "A campus-focused warmup experience designed to introduce students to Capture The Flag challenges and encourage exploration of practical cybersecurity problem-solving.",
    description:
      "A campus-focused warmup experience designed to introduce students to Capture The Flag challenges and encourage exploration of practical cybersecurity problem-solving.",
    category: "ctf",
    categoryLabel: "Cybersecurity / Capture The Flag",
    status: "upcoming",
    timezone: "Asia/Kolkata",
    displayDate: "Date To Be Announced",
    displayTime: "To Be Announced",
    format: "tbd",
    location: "To Be Announced",
    displayMode: "To Be Announced",
    publicationStatus: "published",
  },
];
