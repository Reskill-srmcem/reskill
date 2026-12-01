import { Link } from "react-router-dom";
import type { EventItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { dateParts, formatEventDate } from "@/lib/date";
import { categoryLabels, statusLabels } from "@/lib/events";

export const EventTags = ({ e, onAccent = false }: { e: EventItem; onAccent?: boolean }) => (
  <div className="flex flex-wrap gap-1.5">
    <Badge
      style={{
        borderColor: onAccent ? "rgba(255,255,255,0.38)" : "rgba(124,146,255,0.55)",
        color: onAccent ? "#FFFFFF" : "var(--accent-text, var(--accent))",
        background: onAccent ? "rgba(11,12,16,0.28)" : "rgba(85,112,255,0.08)",
      }}
    >
      {categoryLabels[e.category]}
    </Badge>
    <Badge
      style={{
        borderColor: e.status === "open" ? "var(--accent-sec)" : onAccent ? "rgba(255,255,255,0.28)" : "var(--border)",
        color: e.status === "open" ? "#0B0C10" : onAccent ? "rgba(243,242,239,0.88)" : "var(--muted-fg)",
        background: e.status === "open" ? "var(--accent-sec)" : "transparent",
      }}
    >
      {statusLabels[e.status]}
    </Badge>
    {e.demo && (
      <Badge
        style={{
          borderStyle: "dashed",
          borderColor: onAccent ? "rgba(255,255,255,0.32)" : "var(--border)",
          color: onAccent ? "rgba(243,242,239,0.82)" : "var(--muted-fg)",
        }}
      >
        Demo
      </Badge>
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
    className="group mb-4 block no-underline border transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7C92FF]"
    style={{
      background:
        "linear-gradient(135deg, #273BD6 0%, #192466 56%, #121523 100%)",
      borderColor: "rgba(124,146,255,0.4)",
      color: "#F3F2EF",
      padding: "var(--gutter)",
      position: "relative",
      overflow: "hidden",
      boxShadow: "0 20px 52px rgba(0,0,0,0.45)",
    }}
  >
    {/* Background texture */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.07]"
      style={{
        backgroundImage:
          "repeating-linear-gradient(45deg, #fff 0 1px, transparent 1px 24px)",
      }}
      aria-hidden="true"
    />
    {/* Subtle radial highlight */}
    <div
      className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full opacity-25 blur-3xl"
      style={{ background: "radial-gradient(circle, #7C92FF 0%, transparent 70%)" }}
      aria-hidden="true"
    />
    <div className="relative z-10">
      <EventTags e={e} onAccent />
      <h3
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(38px, 6.5vw, 88px)",
          lineHeight: 0.94,
          letterSpacing: "-0.02em",
          margin: "16px 0",
          color: "#FFFFFF",
        }}
      >
        {e.title}
      </h3>
      <p style={{ color: "rgba(243,242,239,0.88)" }}>
        {formatEventDate(e)} · {e.location ?? "Location to be announced"}
      </p>
      <p
        className="mt-2.5 text-sm inline-flex items-center gap-2 transition-transform duration-200 group-hover:translate-x-1"
        style={{ color: "#D6FF65", fontFamily: "var(--font-mono)" }}
      >
        Featured event →
      </p>
    </div>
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
