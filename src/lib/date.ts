import type { EventItem } from "@/types";

const TBA = "Date To Be Announced";

type EventDateInput = Pick<
  EventItem,
  "startDate" | "timezone" | "expectedMonth" | "displayDate" | "displayDateSub" | "displayTime"
>;

export function formatEventDate(e: EventDateInput, withTime = false): string {
  if (!e.startDate) {
    if (e.expectedMonth) {
      return `${e.expectedMonth} · ${e.displayDateSub ?? "Exact Date To Be Announced"}`;
    }
    return e.displayDate ?? TBA;
  }

  const d = new Date(e.startDate);
  if (isNaN(d.getTime())) return e.displayDate ?? TBA;

  const formattedDate = new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: withTime ? "long" : "short",
    year: "numeric",
    timeZone: e.timezone,
  }).format(d);

  if (withTime) {
    return e.displayTime ? `${formattedDate} · ${e.displayTime}` : formattedDate;
  }
  return formattedDate;
}

export function dateParts(e: Pick<EventItem, "startDate" | "timezone">) {
  if (!e.startDate || isNaN(new Date(e.startDate).getTime())) return null;
  const d = new Date(e.startDate);
  const f = (o: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-IN", { ...o, timeZone: e.timezone }).format(d);
  return { day: f({ day: "numeric" }), month: f({ month: "short", year: "numeric" }) };
}
