import { Link } from "react-router-dom";
import type { EventItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { dateParts, formatEventDate } from "@/lib/date";
import { categoryLabels, statusLabels } from "@/lib/events";
import { useTheme } from "@/lib/theme";

function getStatusBadgeStyle(status: EventItem["status"], onAccent: boolean, isDark: boolean) {
  if (status === "open") {
    return {
      borderColor: "var(--accent-sec)",
      color: "#0B0C10",
      background: "var(--accent-sec)",
    };
  }
  if (status === "done") {
    if (onAccent) {
      return {
        borderColor: "rgba(110, 231, 183, 0.55)",
        color: "#A7F3D0",
        background: "rgba(16, 185, 129, 0.16)",
      };
    }
    return isDark
      ? {
          borderColor: "rgba(110, 231, 183, 0.45)",
          color: "#6EE7B7",
          background: "rgba(16, 185, 129, 0.12)",
        }
      : {
          borderColor: "rgba(5, 150, 105, 0.45)",
          color: "#047857",
          background: "rgba(16, 185, 129, 0.10)",
        };
  }
  if (status === "upcoming") {
    if (onAccent) {
      return {
        borderColor: "rgba(214, 255, 101, 0.65)",
        color: "#D6FF65",
        background: "rgba(214, 255, 101, 0.12)",
      };
    }
    return isDark
      ? {
          borderColor: "rgba(214, 255, 101, 0.5)",
          color: "#D6FF65",
          background: "rgba(214, 255, 101, 0.10)",
        }
      : {
          borderColor: "rgba(33, 75, 255, 0.45)",
          color: "#214BFF",
          background: "rgba(33, 75, 255, 0.08)",
        };
  }
  return {
    borderColor: onAccent ? "rgba(255,255,255,0.28)" : "var(--border)",
    color: onAccent ? "rgba(243,242,239,0.88)" : "var(--muted-fg)",
    background: "transparent",
  };
}

export const EventTags = ({
  e,
  onAccent = false,
  alignRight = false,
}: {
  e: EventItem;
  onAccent?: boolean;
  alignRight?: boolean;
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div className={`flex flex-wrap gap-1.5 ${alignRight ? "md:justify-end" : ""}`}>
      <Badge
        style={{
          borderColor: onAccent ? "rgba(255,255,255,0.38)" : "rgba(124,146,255,0.55)",
          color: onAccent ? "#FFFFFF" : "var(--accent-text, var(--accent))",
          background: onAccent ? "rgba(11,12,16,0.28)" : "rgba(85,112,255,0.08)",
        }}
      >
        {e.categoryLabel ?? categoryLabels[e.category]}
      </Badge>
      <Badge style={getStatusBadgeStyle(e.status, onAccent, isDark)}>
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
};

export function EventRow({ e }: { e: EventItem }) {
  const p = dateParts(e);
  const timeText = e.displayTime
    ? e.startDate || e.status === "done"
      ? e.displayTime
      : `Time: ${e.displayTime}`
    : null;
  const modeValue = e.displayMode ?? e.location ?? "To Be Announced";
  const modeText = e.format === "tbd" ? `Mode: ${modeValue}` : modeValue;

  return (
    <Reveal>
      <Link
        to={`/events/${e.slug}`}
        data-cursor="link"
        className="group rule block no-underline py-6"
        style={{ color: "var(--fg)" }}
      >
        <div className="grid gap-4 md:grid-cols-[175px_1fr_auto] md:gap-8 lg:gap-10 md:items-start">
          {/* Date column */}
          <div className="min-w-0">
            {p ? (
              <>
                <time
                  dateTime={e.startDate}
                  aria-label={`${p.day} ${p.month}`}
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(40px, 6vw, 60px)",
                    lineHeight: 0.9,
                    color: e.status === "done" ? "var(--fg)" : "var(--accent)",
                    display: "block",
                  }}
                >
                  {p.day}
                </time>
                <small className="label mt-1.5 block" style={{ color: "var(--muted-fg)" }}>
                  {p.month}
                </small>
              </>
            ) : e.expectedMonth ? (
              <>
                <span
                  className="block"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(22px, 2.4vw, 28px)",
                    lineHeight: 1.05,
                    color: "var(--accent)",
                  }}
                >
                  {e.expectedMonth.toUpperCase()}
                </span>
                <small className="label mt-1.5 block" style={{ color: "var(--muted-fg)" }}>
                  {e.displayDateSub ?? "Exact Date To Be Announced"}
                </small>
              </>
            ) : (
              <>
                <span
                  className="block"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(34px, 5vw, 50px)",
                    lineHeight: 0.9,
                    color: "var(--accent)",
                  }}
                >
                  TBA
                </span>
                <small className="label mt-1.5 block" style={{ color: "var(--muted-fg)" }}>
                  {e.displayDate ?? "Date To Be Announced"}
                </small>
              </>
            )}
          </div>

          {/* Content column */}
          <div className="min-w-0">
            <h3
              className="transition-colors duration-200 group-hover:text-[var(--accent)] break-words"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(24px, 3vw, 40px)",
                lineHeight: 1.05,
                color: "var(--fg)",
              }}
            >
              {e.title}
            </h3>
            <p
              className="mt-2 max-w-[56ch]"
              style={{ color: "var(--muted-fg)", fontSize: "15px", lineHeight: 1.6 }}
            >
              {e.summary}
            </p>
          </div>

          {/* Meta column */}
          <div className="md:text-right md:max-w-[260px]">
            <EventTags e={e} alignRight />
            {timeText && (
              <p className="mt-2 font-mono text-xs" style={{ color: "var(--fg)" }}>
                {timeText}
              </p>
            )}
            <p
              className="mt-1 font-mono text-xs uppercase tracking-wider"
              style={{ color: "var(--muted-fg)" }}
            >
              {modeText}
            </p>
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export const EventFeature = ({ e }: { e: EventItem }) => {
  const timeText = e.displayTime
    ? e.startDate || e.status === "done"
      ? e.displayTime
      : `Time: ${e.displayTime}`
    : null;
  const modeValue = e.displayMode ?? e.location ?? "To Be Announced";
  const modeText = e.format === "tbd" ? `Mode: ${modeValue}` : modeValue;

  return (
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
      <div className="relative z-10 min-w-0">
        <EventTags e={e} onAccent />
        <h3
          className="break-words"
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(32px, 5.8vw, 80px)",
            lineHeight: 0.96,
            letterSpacing: "-0.02em",
            margin: "16px 0",
            color: "#FFFFFF",
          }}
        >
          {e.title}
        </h3>
        <p className="max-w-[62ch] text-sm sm:text-base" style={{ color: "rgba(243,242,239,0.88)", lineHeight: 1.6 }}>
          {e.summary}
        </p>
        <p
          className="mt-3 font-mono text-xs uppercase tracking-wider flex flex-wrap gap-x-3 gap-y-1"
          style={{ color: "rgba(243,242,239,0.82)" }}
        >
          <span>{formatEventDate(e)}</span>
          {timeText && (
            <>
              <span aria-hidden="true">·</span>
              <span>{timeText}</span>
            </>
          )}
          <span aria-hidden="true">·</span>
          <span>{modeText}</span>
        </p>
        <p
          className="mt-3 text-sm inline-flex items-center gap-2 transition-transform duration-200 group-hover:translate-x-1"
          style={{ color: "#D6FF65", fontFamily: "var(--font-mono)" }}
        >
          View event details →
        </p>
      </div>
    </Link>
  );
};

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
