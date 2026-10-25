import type { EventItem } from "@/types";
const TBA = "Date to be announced";
export function formatEventDate(e: Pick<EventItem, "startDate" | "timezone">, withTime = false): string {
  if (!e.startDate) return TBA;
  const d = new Date(e.startDate);
  if (isNaN(d.getTime())) return TBA;
  const o: Intl.DateTimeFormatOptions = withTime
    ? { weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: e.timezone, timeZoneName: "short" }
    : { day: "numeric", month: "short", year: "numeric", timeZone: e.timezone };
  return new Intl.DateTimeFormat("en-IN", o).format(d);
}
export function dateParts(e: Pick<EventItem, "startDate" | "timezone">) {
  if (!e.startDate || isNaN(new Date(e.startDate).getTime())) return null;
  const d = new Date(e.startDate);
  const f = (o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { ...o, timeZone: e.timezone }).format(d);
  return { day: f({ day: "numeric" }), month: f({ month: "short", year: "numeric" }) };
}
