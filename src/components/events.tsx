import { Link } from "react-router-dom";
import type { EventItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { dateParts, formatEventDate } from "@/lib/date";
import { categoryLabels, statusLabels } from "@/lib/events";

export const EventTags = ({ e }: { e: EventItem }) => (
  <div className="flex flex-wrap gap-1">
    <Badge style={{ borderColor: "var(--accent)", color: "var(--accent)" }}>
      {categoryLabels[e.category]}
    </Badge>
    <Badge
      style={{
        borderColor: e.status === "open" ? "var(--accent-sec)" : "var(--border)",
        color: e.status === "open" ? "var(--fg)" : "var(--muted-fg)",
        background: e.status === "open" ? "var(--accent-sec)" : "transparent",
      }}
    >
      {statusLabels[e.status]}
    </Badge>
    {e.demo && (
      <Badge style={{ borderStyle: "dashed" }}>Demo</Badge>
    )}
  </div>
);

export function EventRow({ e }: { e: EventItem }) {
  const p = dateParts(e);
  return (
    <Reveal>
      <Link
        to={`/events/${e.slug}`}
        data-cursor="link"
        className="group rule block no-underline py-6"
        style={{ color: "var(--fg)" }}
      >
        <div className="grid gap-4 md:grid-cols-[110px_1fr_auto] md:gap-10 md:items-start">
          {/* Date column */}
          <div style={{ flexShrink: 0 }}>
            <time
              dateTime={e.startDate}
              aria-label={p ? `${p.day} ${p.month}` : "Date to be announced"}
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(40px, 6vw, 60px)",
                lineHeight: 0.9,
                color: "var(--accent)",
                display: "block",
              }}
            >
              {p ? p.day : "TBA"}
            </time>
            <small className="label mt-1 block">{p ? p.month : "Date pending"}</small>
          </div>

          {/* Content column */}
          <div>
            <h3
              className="transition-colors duration-200 group-hover:text-[var(--accent)]"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(24px, 3vw, 40px)",
                lineHeight: 1.0,
                color: "var(--fg)",
              }}
            >
              {e.title}
            </h3>
            <p
              className="mt-1.5 max-w-[55ch]"
              style={{ color: "var(--muted-fg)", fontSize: "15px" }}
            >
              {e.summary}
            </p>
          </div>

          {/* Meta column */}
          <div className="md:text-right">
            <EventTags e={e} />
            <p className="mt-1 text-sm" style={{ color: "var(--muted-fg)" }}>
              {e.location ?? "Location to be announced"}
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export const EventFeature = ({ e }: { e: EventItem }) => (
  <Link
    to={`/events/${e.slug}`}
    data-cursor="link"
    className="group mb-4 block no-underline"
    style={{
      background: "var(--accent)",
      color: "#fff",
      padding: "var(--gutter)",
      position: "relative",
      overflow: "hidden",
    }}
  >
    {/* Background texture */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.06]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 24px)",
      }}
      aria-hidden="true"
    />
    <EventTags e={e} />
    <h3
      style={{
        fontFamily: "var(--font-serif)",
        fontSize: "clamp(40px, 7vw, 96px)",
        lineHeight: 0.92,
        letterSpacing: "-0.02em",
        margin: "16px 0",
        color: "#fff",
      }}
    >
      {e.title}
    </h3>
    <p style={{ opacity: 0.85 }}>
      {formatEventDate(e)} · {e.location ?? "Location to be announced"}
    </p>
    <p
      className="mt-2 text-sm"
      style={{ opacity: 0.7, fontFamily: "var(--font-mono)" }}
    >
      Featured event →
    </p>
  </Link>
);

export const QueryState = ({
  loading,
  error,
}: {
  loading: boolean;
  error: unknown;
}) =>
  loading ? (
    <p role="status" className="py-8" style={{ color: "var(--muted-fg)" }}>
      Loading events…
    </p>
  ) : error ? (
    <p role="alert" className="py-8" style={{ color: "var(--muted-fg)" }}>
      Events could not be loaded. Refresh the page to try again.
    </p>
  ) : null;
