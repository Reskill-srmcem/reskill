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
  workshop: "Cybersecurity Workshops",
  hackathon: "Hackathons",
  ctf: "CTF Competitions",
  webinar: "Webinars",
  aptitude: "Aptitude Challenges",
  community: "Community Activities",
};

export const statusLabels: Record<EventStatus, string> = {
  upcoming: "Upcoming",
  open: "Registration Open",
  closed: "Registration Closed",
  live: "In Progress",
  done: "Completed",
  cancelled: "Cancelled",
};

export interface EventFilters {
  q: string;
  category: string;
  status: string;
  sort: "asc" | "desc";
}

function eventSortTimestamp(e: EventItem): number {
  if (e.startDate) {
    const ms = new Date(e.startDate).getTime();
    if (!isNaN(ms)) return ms;
  }
  // Keep expected-month upcoming events ordered ahead of fully unannounced dates
  if (e.expectedMonth) {
    const ms = new Date(`1 ${e.expectedMonth}`).getTime();
    if (!isNaN(ms)) return ms;
  }
  return Infinity;
}

export function filterEvents(list: EventItem[], f: EventFilters): EventItem[] {
  const q = f.q.trim().toLowerCase();
  const out = list.filter(
    (e) =>
      (!f.category || e.category === f.category) &&
      (!f.status || e.status === f.status) &&
      (!q ||
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        (e.categoryLabel?.toLowerCase().includes(q) ?? false))
  );
  out.sort((a, b) =>
    f.sort === "desc"
      ? eventSortTimestamp(b) - eventSortTimestamp(a)
      : eventSortTimestamp(a) - eventSortTimestamp(b)
  );
  return out;
}
