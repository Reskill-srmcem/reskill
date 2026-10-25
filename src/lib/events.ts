import { seedEvents } from "@/data/events";
import type { EventCategory, EventItem, EventStatus } from "@/types";
// Data-access layer. Replace the bodies with fetch() calls when a backend exists.
export async function fetchEvents(): Promise<EventItem[]> {
  return seedEvents.filter((e) => e.publicationStatus === "published");
}
export async function fetchEvent(slug: string): Promise<EventItem | null> {
  return (await fetchEvents()).find((e) => e.slug === slug) ?? null;
}
export const categoryLabels: Record<EventCategory, string> = {
  workshop: "Cybersecurity Workshops", hackathon: "Hackathons", ctf: "CTF Competitions",
  webinar: "Webinars", aptitude: "Aptitude Challenges", community: "Community Activities",
};
export const statusLabels: Record<EventStatus, string> = {
  upcoming: "Upcoming", open: "Registration Open", closed: "Registration Closed",
  live: "In Progress", done: "Completed", cancelled: "Cancelled",
};
export interface EventFilters { q: string; category: string; status: string; sort: "asc" | "desc" }
export function filterEvents(list: EventItem[], f: EventFilters): EventItem[] {
  const q = f.q.trim().toLowerCase();
  const t = (e: EventItem) => (e.startDate ? new Date(e.startDate).getTime() : Infinity);
  const out = list.filter((e) => (!f.category || e.category === f.category) && (!f.status || e.status === f.status) && (!q || e.title.toLowerCase().includes(q)));
  out.sort((a, b) => (f.sort === "desc" ? t(b) - t(a) : t(a) - t(b)));
  return out;
}
