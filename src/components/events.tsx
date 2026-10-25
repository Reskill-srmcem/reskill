import { Link } from "react-router-dom";
import type { EventItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { dateParts, formatEventDate } from "@/lib/date";
import { categoryLabels, statusLabels } from "@/lib/events";
export const EventTags = ({ e }: { e: EventItem }) => (
  <div><Badge>{categoryLabels[e.category]}</Badge><Badge className="border-pink bg-pink text-ink">{statusLabels[e.status]}</Badge>{e.demo && <Badge className="border-dashed">Demo content</Badge>}</div>
);
export function EventRow({ e }: { e: EventItem }) {
  const p = dateParts(e);
  return (
    <Reveal>
      <Link to={`/events/${e.slug}`} className="group grid gap-3 rule py-6 no-underline md:grid-cols-[130px_1fr_auto] md:gap-12">
        <time dateTime={e.startDate} className="font-serif text-5xl leading-[.9] text-accent">{p ? p.day : "TBA"}<small className="label block">{p ? p.month : "Date pending"}</small></time>
        <div><h3 className="font-serif text-[clamp(28px,3.4vw,48px)] leading-none group-hover:text-accent">{e.title}</h3><p className="mt-1.5 max-w-[56ch] text-sec">{e.summary}</p></div>
        <div className="md:text-right"><EventTags e={e} /><p className="text-sm text-sec">{e.location ?? "Location to be announced"}</p></div>
      </Link>
    </Reveal>
  );
}
export const EventFeature = ({ e }: { e: EventItem }) => (
  <Link to={`/events/${e.slug}`} className="mb-3 block bg-accent p-[var(--gutter)] text-white no-underline">
    <EventTags e={e} /><h3 className="my-3.5 font-serif text-[clamp(44px,7vw,100px)] leading-[.92]">{e.title}</h3><p>{formatEventDate(e)} · {e.location ?? "Location to be announced"}</p>
  </Link>
);
export const QueryState = ({ loading, error }: { loading: boolean; error: unknown }) =>
  loading ? <p role="status" className="py-8">Loading events…</p> : error ? <p role="alert" className="py-8">Events could not be loaded. Refresh the page to try again.</p> : null;
