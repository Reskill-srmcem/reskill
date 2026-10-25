import { Link, useParams } from "react-router-dom";
import { EventRow, EventTags, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { formatEventDate } from "@/lib/date";
import { useEvent, useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import type { EventItem } from "@/types";
const List = ({ title, items }: { title: string; items?: string[] }) => items?.length ? <><h2 className="mt-9 mb-2.5 font-serif text-4xl">{title}</h2><ul className="list-disc pl-5">{items.map((i) => <li key={i}>{i}</li>)}</ul></> : null;
export default function EventDetailPage() {
  const { slug = "" } = useParams();
  const { data: e, isLoading, error } = useEvent(slug);
  const { data: all } = useEvents();
  usePageMeta(e?.title ?? "Event", e?.summary ?? "Event details from the Reskill Campus community.");
  if (isLoading || error) return <section className="section"><QueryState loading={isLoading} error={error} /></section>;
  if (!e) return <section className="section"><h1 className="display">Event not<br />found.</h1><p className="lead">No event matches that address. It may have been removed.</p><Button asChild className="mt-8"><Link to="/events">Browse all events</Link></Button></section>;
  const related: EventItem[] = (all ?? []).filter((x) => x.slug !== e.slug).sort((a, b) => +(b.category === e.category) - +(a.category === e.category)).slice(0, 2);
  return (
    <>
      <section className="section">
        <EventTags e={e} />
        <h1 className="display mt-3.5 !text-[clamp(48px,10vw,150px)]">{e.title}</h1>
        <p className="lead">{e.summary}</p>
        <p className="label mt-5">{formatEventDate(e, true)} · {e.location ?? "Location to be announced"}{e.demo && " · Demonstration content, not a confirmed event"}</p>
      </section>
      <div className="grid gap-[var(--gutter)] px-[var(--gutter)] pb-24 lg:grid-cols-[5fr_4fr]">
        <div>
          <h2 className="mb-2.5 font-serif text-4xl">Overview</h2><p>{e.description ?? e.summary}</p>
          <List title="What you'll learn" items={e.learn} /><List title="Prerequisites" items={e.eligibility} />
          {e.schedule?.length ? <><h2 className="mt-9 mb-2.5 font-serif text-4xl">Schedule</h2><ul>{e.schedule.map((s) => <li key={s.time}><b>{s.time}</b> {s.title}</li>)}</ul></> : null}
          {e.speakers?.length ? <List title="Speakers" items={e.speakers.map((s) => s.name + (s.role ? `, ${s.role}` : ""))} /> : null}
        </div>
        <aside className="self-start bg-muted p-7">
          <h2 className="font-serif text-4xl">Registration</h2>
          {e.registrationUrl ? <Button asChild className="mt-4"><a href={e.registrationUrl}>Register</a></Button>
            : <><p className="my-3">Registration opening soon. Nothing can be submitted from this page yet.</p><Button disabled>Registration opening soon</Button></>}
        </aside>
      </div>
      {related.length > 0 && <section className="section bg-muted"><h2 className="font-serif text-5xl">Related events</h2>{related.map((r) => <EventRow key={r.id} e={r} />)}</section>}
    </>
  );
}
