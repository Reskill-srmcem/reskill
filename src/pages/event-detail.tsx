import { Link, useParams } from "react-router-dom";
import { EventRow, EventTags, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { formatEventDate } from "@/lib/date";
import { useEvent, useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import type { EventItem } from "@/types";

const DetailList = ({ title, items }: { title: string; items?: string[] }) =>
  items?.length ? (
    <>
      <h2
        className="mt-10 mb-3"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(24px, 3vw, 40px)",
          lineHeight: 1.05,
          color: "var(--fg)",
        }}
      >
        {title}
      </h2>
      <ul
        style={{
          listStyle: "disc",
          paddingLeft: "20px",
          color: "var(--muted-fg)",
          fontSize: "15px",
          lineHeight: 1.7,
        }}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  ) : null;

export default function EventDetailPage() {
  const { slug = "" } = useParams();
  const { data: e, isLoading, error } = useEvent(slug);
  const { data: all } = useEvents();

  usePageMeta(
    e ? `${e.title} — Reskilll` : "Event — Reskilll",
    e?.summary ?? "Event details from the Reskilll community."
  );

  if (isLoading || error) {
    return (
      <section className="section" style={{ background: "var(--bg)" }}>
        <QueryState loading={isLoading} error={error} />
      </section>
    );
  }

  if (!e) {
    return (
      <section className="section" style={{ background: "var(--bg)" }}>
        <h1
          className="display"
          style={{ color: "var(--fg)" }}
        >
          Event not
          <br />
          <em>found.</em>
        </h1>
        <p className="lead">
          No event matches that address. It may have been removed or the URL may be incorrect.
        </p>
        <Button asChild className="mt-8">
          <Link to="/events">Browse all events</Link>
        </Button>
      </section>
    );
  }

  const related: EventItem[] = (all ?? [])
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => +(b.category === e.category) - +(a.category === e.category))
    .slice(0, 2);

  return (
    <>
      {/* ── EVENT HEADER ─────────────────────────────────────── */}
      <section className="section" style={{ background: "var(--bg)" }}>
        <Reveal>
          <EventTags e={e} />
        </Reveal>

        <Reveal delay={0.05}>
          <h1
            className="display mt-4"
            style={{
              fontSize: "clamp(44px, 10vw, 144px)",
              color: "var(--fg)",
            }}
          >
            {e.title}
          </h1>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="lead">{e.summary}</p>
          <p
            className="label mt-5"
            style={{ color: "var(--muted-fg)" }}
          >
            {formatEventDate(e, true)} · {e.location ?? "Location to be announced"}
            {e.demo && " · Demonstration content, not a confirmed event"}
          </p>
        </Reveal>
      </section>

      {/* ── EVENT BODY ─────────────────────────────────────────── */}
      <div
        className="grid gap-[var(--gutter)] px-[var(--gutter)] pb-24 lg:grid-cols-[5fr_3fr]"
        style={{ background: "var(--bg)" }}
      >
        {/* Main content */}
        <div>
          <h2
            className="mb-3"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(24px, 3vw, 40px)",
              color: "var(--fg)",
            }}
          >
            Overview
          </h2>
          <p style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
            {e.description ?? e.summary}
          </p>

          <DetailList title="What you'll learn" items={e.learn} />
          <DetailList title="Prerequisites" items={e.eligibility} />

          {e.schedule?.length ? (
            <>
              <h2
                className="mt-10 mb-3"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(24px, 3vw, 40px)",
                  color: "var(--fg)",
                }}
              >
                Schedule
              </h2>
              <ul
                style={{
                  listStyle: "none",
                  padding: 0,
                  color: "var(--muted-fg)",
                  fontSize: "15px",
                }}
              >
                {e.schedule.map((s) => (
                  <li key={s.time} className="py-2 rule">
                    <b
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "13px",
                        color: "var(--accent)",
                      }}
                    >
                      {s.time}
                    </b>{" "}
                    {s.title}
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {e.speakers?.length ? (
            <DetailList
              title="Speakers"
              items={e.speakers.map(
                (s) => s.name + (s.role ? `, ${s.role}` : "")
              )}
            />
          ) : null}
        </div>

        {/* Sidebar */}
        <aside
          className="self-start p-7"
          style={{
            background: "var(--surface-muted)",
            border: "1px solid var(--border)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(28px, 3.5vw, 42px)",
              color: "var(--fg)",
              lineHeight: 1.0,
            }}
          >
            Registration
          </h2>

          {e.registrationUrl ? (
            <Button asChild className="mt-5 w-full">
              <a href={e.registrationUrl}>Register now</a>
            </Button>
          ) : (
            <>
              <p
                className="my-4"
                style={{ color: "var(--muted-fg)", fontSize: "15px" }}
              >
                Registration opening soon. Nothing can be submitted from this page yet.
              </p>
              <Button disabled className="w-full">
                Registration opening soon
              </Button>
            </>
          )}

          <div className="mt-6 space-y-2" style={{ fontSize: "13px", color: "var(--muted-fg)" }}>
            <p>
              <span style={{ fontFamily: "var(--font-mono)" }}>Format:</span>{" "}
              {e.format}
            </p>
            <p>
              <span style={{ fontFamily: "var(--font-mono)" }}>Status:</span>{" "}
              {e.status}
            </p>
          </div>
        </aside>
      </div>

      {/* ── RELATED EVENTS ─────────────────────────────────────── */}
      {related.length > 0 && (
        <section
          className="section"
          style={{
            background: "var(--surface-muted)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <h2
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(32px, 5vw, 60px)",
              color: "var(--fg)",
              lineHeight: 1.0,
            }}
          >
            Related events
          </h2>
          {related.map((r) => (
            <EventRow key={r.id} e={r} />
          ))}
        </section>
      )}
    </>
  );
}
