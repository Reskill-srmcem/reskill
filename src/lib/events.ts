import { seedEvents } from "@/data/events";
import { isSafeHttpUrl } from "@/lib/utils";
import type { EventCategory, EventItem, EventStatus, ResolvedEventLifecycle } from "@/types";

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
  live: "Ongoing",
  done: "Completed",
  cancelled: "Cancelled",
};

export function isOngoingStatus(status: EventStatus): boolean {
  return status === "open" || status === "live";
}

export function isUpcomingStatus(status: EventStatus): boolean {
  return status === "upcoming" || status === "closed";
}

export function isCompletedStatus(status: EventStatus): boolean {
  return status === "done" || status === "cancelled";
}

/**
 * Centralized lifecycle resolver using Asia/Kolkata-offset stage boundaries.
 * Supports manual `statusOverride` for official schedule extensions or overrides.
 */
export function resolveEventLifecycle(
  event: EventItem,
  now: Date = new Date()
): ResolvedEventLifecycle {
  if (event.statusOverride) {
    const status = event.statusOverride;
    const isOngoing = isOngoingStatus(status);
    const isRegistrationOpen = status === "open";
    const nowMs = now.getTime();
    const matchingStage = event.lifecycleStages?.find((s) => {
      const start = new Date(s.startDate).getTime();
      const end = new Date(s.endDate).getTime();
      return !isNaN(start) && !isNaN(end) && nowMs >= start && nowMs <= end && s.status === status;
    });
    return {
      status,
      isOngoing,
      isRegistrationOpen,
      stageId: matchingStage?.id,
      stageLabel: matchingStage?.label ?? statusLabels[status],
      stageDetail: matchingStage?.detail,
    };
  }

  const stages = event.lifecycleStages;
  if (stages && stages.length > 0) {
    const nowMs = now.getTime();
    const sorted = [...stages].sort(
      (a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime()
    );

    const active = sorted.find((s) => {
      const start = new Date(s.startDate).getTime();
      const end = new Date(s.endDate).getTime();
      return !isNaN(start) && !isNaN(end) && nowMs >= start && nowMs <= end;
    });

    if (active) {
      return {
        status: active.status,
        isOngoing: isOngoingStatus(active.status),
        isRegistrationOpen: Boolean(active.isRegistrationOpen ?? active.status === "open"),
        stageId: active.id,
        stageLabel: active.label,
        stageDetail: active.detail,
      };
    }

    const firstStart = new Date(sorted[0].startDate).getTime();
    const lastEnd = new Date(sorted[sorted.length - 1].endDate).getTime();

    if (!isNaN(firstStart) && nowMs < firstStart) {
      return {
        status: "upcoming",
        isOngoing: false,
        isRegistrationOpen: false,
        stageLabel: statusLabels.upcoming,
        stageDetail: sorted[0].detail,
      };
    }

    if (!isNaN(lastEnd) && nowMs > lastEnd) {
      return {
        status: "done",
        isOngoing: false,
        isRegistrationOpen: false,
        stageLabel: statusLabels.done,
        stageDetail: event.finaleDates ? `Concluded ${event.finaleDates}` : undefined,
      };
    }

    const nextStage = sorted.find((s) => new Date(s.startDate).getTime() > nowMs);
    return {
      status: "live",
      isOngoing: true,
      isRegistrationOpen: false,
      stageLabel: statusLabels.live,
      stageDetail: nextStage?.detail,
    };
  }

  return {
    status: event.status,
    isOngoing: isOngoingStatus(event.status),
    isRegistrationOpen: event.status === "open",
    stageLabel: statusLabels[event.status],
  };
}

export function resolveEvent(event: EventItem, now: Date = new Date()): EventItem {
  const lifecycle = resolveEventLifecycle(event, now);
  return {
    ...event,
    status: lifecycle.status,
    resolvedLifecycle: lifecycle,
  };
}

export function getEventActionTarget(event: EventItem): { href: string; external: boolean } {
  if (isSafeHttpUrl(event.externalUrl)) {
    return { href: event.externalUrl, external: true };
  }
  return { href: `/events/${event.slug}`, external: false };
}

// Data-access layer. Replace the bodies with fetch() calls when a backend exists.
export async function fetchEvents(): Promise<EventItem[]> {
  const now = new Date();
  return seedEvents
    .filter((e) => e.publicationStatus === "published")
    .map((e) => resolveEvent(e, now));
}

export async function fetchEvent(slug: string): Promise<EventItem | null> {
  return (await fetchEvents()).find((e) => e.slug === slug) ?? null;
}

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
      (!f.status ||
        e.status === f.status ||
        (f.status === "live" && isOngoingStatus(e.status))) &&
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
