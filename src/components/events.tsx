import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import type { EventItem } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/ui/reveal";
import { dateParts, formatEventDate } from "@/lib/date";
import { categoryLabels, getEventActionTarget, statusLabels } from "@/lib/events";
import { useTheme } from "@/lib/theme";

function EventActionLink({
  event,
  className,
  style,
  ariaLabel,
  children,
}: {
  event: EventItem;
  className?: string;
  style?: React.CSSProperties;
  ariaLabel?: string;
  children: React.ReactNode;
}) {
  const target = getEventActionTarget(event);
  if (target.external) {
    return (
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="link"
        className={className}
        style={style}
        aria-label={ariaLabel ?? `${event.title} — opens official event website in a new tab`}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      to={target.href}
      data-cursor="link"
      className={className}
      style={style}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}

function getStatusBadgeStyle(status: EventItem["status"], onAccent: boolean, isDark: boolean) {
  if (status === "open") {
    return {
      borderColor: "var(--accent-sec)",
      color: "#0B0C10",
      background: "var(--accent-sec)",
    };
  }
  if (status === "live") {
    return {
      borderColor: "rgba(124, 146, 255, 0.72)",
      color: "#FFFFFF",
      background: "rgba(85, 112, 255, 0.28)",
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
  const lifecycle = e.resolvedLifecycle;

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
      {lifecycle?.isOngoing && (
        <Badge
          style={{
            borderColor: "rgba(124, 146, 255, 0.72)",
            color: "#FFFFFF",
            background: "rgba(85, 112, 255, 0.28)",
          }}
        >
          Ongoing
        </Badge>
      )}
      {(!lifecycle?.isOngoing || e.status === "open" || (lifecycle.stageLabel && lifecycle.stageLabel !== "Ongoing")) && (
        <Badge style={getStatusBadgeStyle(e.status, onAccent, isDark)}>
          {lifecycle?.stageLabel ?? statusLabels[e.status]}
        </Badge>
      )}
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
  const target = getEventActionTarget(e);
  const timeText = e.displayTime
    ? e.startDate || e.status === "done"
      ? e.displayTime
      : `Time: ${e.displayTime}`
    : null;
  const modeValue = e.displayMode ?? e.location ?? "To Be Announced";
  const modeText = e.format === "tbd" ? `Mode: ${modeValue}` : modeValue;

  return (
    <Reveal>
      <EventActionLink
        event={e}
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
            {target.external && (
              <span
                className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-xs transition-transform duration-200 group-hover:translate-x-1"
                style={{ color: "var(--accent-sec)" }}
              >
                {e.externalCtaLabel ?? "Explore Official Event"} <span aria-hidden="true">↗</span>
              </span>
            )}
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
      </EventActionLink>
    </Reveal>
  );
}

export const EventFeature = ({ e }: { e: EventItem }) => {
  const target = getEventActionTarget(e);
  const timeText = e.displayTime
    ? e.startDate || e.status === "done"
      ? e.displayTime
      : `Time: ${e.displayTime}`
    : null;
  const modeValue = e.displayMode ?? e.location ?? "To Be Announced";
  const modeText = e.format === "tbd" ? `Mode: ${modeValue}` : modeValue;

  return (
    <EventActionLink
      event={e}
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
          {target.external ? `${e.externalCtaLabel ?? "Explore Official Event"} ↗` : "View event details →"}
        </p>
      </div>
    </EventActionLink>
  );
};

/**
 * Compact editorial announcement strip for the homepage's initial viewport.
 * Renders only while an event's lifecycle is actively ongoing.
 */
export function OngoingEventAnnouncementStrip({ event }: { event: EventItem }) {
  const prefersReducedMotion = useReducedMotion();
  const lifecycle = event.resolvedLifecycle;

  if (!lifecycle?.isOngoing) return null;

  const target = getEventActionTarget(event);
  const stageIndicator = lifecycle.isRegistrationOpen
    ? "Registration Open"
    : lifecycle.stageLabel;

  return (
    <section
      aria-label={`Ongoing event announcement: ${event.title}`}
      className="relative z-20 gutter"
      style={{
        background:
          "linear-gradient(90deg, rgba(16, 20, 36, 0.98) 0%, rgba(21, 28, 54, 0.96) 50%, rgba(11, 12, 16, 0.98) 100%)",
        borderBottom: "1px solid rgba(124, 146, 255, 0.28)",
      }}
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 50% 120% at 15% 50%, rgba(85, 112, 255, 0.14) 0%, transparent 70%)",
        }}
      />

      <motion.div
        className="section-inner relative z-10 py-2.5 sm:py-3"
        initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      >
        <a
          href={target.href}
          target="_blank"
          rel="noopener noreferrer"
          data-cursor="link"
          aria-label={`${event.title} — ${stageIndicator}. Opens official event website in a new tab.`}
          className="group flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] rounded-none"
        >
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span
                className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em]"
                style={{ color: "#D6FF65" }}
              >
                <span
                  aria-hidden="true"
                  className={prefersReducedMotion ? "inline-block h-1.5 w-1.5 rounded-full" : "inline-block h-1.5 w-1.5 rounded-full animate-pulse-glow"}
                  style={{ background: "#D6FF65", "--glow-opacity": "0.65" } as React.CSSProperties}
                />
                Ongoing Event
              </span>

              <span
                className="inline-flex items-center px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-[0.07em]"
                style={{
                  background: lifecycle.isRegistrationOpen
                    ? "rgba(214, 255, 101, 0.14)"
                    : "rgba(85, 112, 255, 0.22)",
                  border: `1px solid ${
                    lifecycle.isRegistrationOpen
                      ? "rgba(214, 255, 101, 0.45)"
                      : "rgba(124, 146, 255, 0.48)"
                  }`,
                  color: lifecycle.isRegistrationOpen ? "#D6FF65" : "#E5EAFF",
                }}
              >
                {stageIndicator}
              </span>

              {lifecycle.stageDetail && (
                <span
                  className="hidden md:inline font-mono text-[11px]"
                  style={{ color: "rgba(243, 242, 239, 0.72)" }}
                >
                  {lifecycle.stageDetail}
                </span>
              )}
            </div>

            <div className="mt-1 flex flex-col lg:flex-row lg:items-baseline lg:gap-3 min-w-0">
              <p
                className="truncate transition-colors duration-200 group-hover:text-[#D6FF65]"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(19px, 2vw, 24px)",
                  lineHeight: 1.12,
                  color: "#FFFFFF",
                }}
              >
                {event.title}
              </p>
              <p
                className="text-xs sm:text-[13px] truncate"
                style={{ color: "rgba(243, 242, 239, 0.76)" }}
              >
                {event.announcementTagline ?? event.summary}
              </p>
            </div>

            {lifecycle.stageDetail && (
              <p
                className="mt-0.5 md:hidden font-mono text-[10.5px]"
                style={{ color: "rgba(243, 242, 239, 0.7)" }}
              >
                {lifecycle.stageDetail}
              </p>
            )}
          </div>

          <div className="shrink-0 flex items-center">
            <span
              className="inline-flex min-h-[38px] items-center gap-2 px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.07em] transition-all duration-200 group-hover:border-[#D6FF65] group-hover:bg-[#D6FF65] group-hover:text-[#0B0C10]"
              style={{
                border: "1px solid rgba(124, 146, 255, 0.55)",
                background: "rgba(85, 112, 255, 0.18)",
                color: "#FFFFFF",
              }}
            >
              <span>Explore the Event</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </span>
          </div>
        </a>
      </motion.div>
    </section>
  );
}

/**
 * Featured Ongoing Event card for the Events page and Homepage spotlight.
 * Uses a typography-led architectural layout (no fabricated logos) and opens
 * the official external event website in a new tab.
 */
export function OngoingEventCard({ event }: { event: EventItem }) {
  const prefersReducedMotion = useReducedMotion();
  const target = getEventActionTarget(event);
  const lifecycle = event.resolvedLifecycle;
  const activeStageId = lifecycle?.stageId;
  const stageBadgeLabel = lifecycle?.isRegistrationOpen
    ? "Registration Open"
    : lifecycle?.stageLabel ?? statusLabels[event.status];

  const milestones = [
    { id: "registration", date: "Dec 9–15", title: "Registration" },
    { id: "shortlisting", date: "Dec 16", title: "Shortlisting" },
    { id: "prototype", date: "Dec 16–20", title: "Prototype Round" },
    { id: "top15", date: "Dec 22", title: "Top 15 Teams" },
    { id: "finale", date: "Dec 26–27", title: "Grand Finale · Bengaluru" },
  ];

  const metaFacts = [
    { label: "Registration", value: event.registrationPeriod ?? "December 9–15, 2026" },
    { label: "Finale", value: event.finaleDates ? `${event.finaleDates} · Bengaluru` : "December 26–27, 2026 · Bengaluru" },
    { label: "Team Size", value: event.teamSize ?? "1–3 members" },
    { label: "Prize Pool", value: event.prizePool ?? "INR 30 lakh" },
  ];

  return (
    <Reveal>
      <a
        href={target.href}
        target="_blank"
        rel="noopener noreferrer"
        data-cursor="link"
        aria-label={`${event.title} — ${event.categoryLabel ?? "AI + Mobile Hackathon"}. ${stageBadgeLabel}. Opens official website in a new tab.`}
        className="group relative block overflow-hidden border no-underline transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7C92FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
        style={{
          background:
            "linear-gradient(135deg, #101424 0%, #151C36 52%, #0B0C10 100%)",
          borderColor: "rgba(124, 146, 255, 0.42)",
          color: "#F3F2EF",
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.5)",
        }}
      >
        {/* Subtle technical grid & radial ambient glow */}
        <div
          className="pointer-events-none absolute inset-0 tech-grid-fine"
          aria-hidden="true"
          style={{ opacity: 0.14 }}
        />
        <div
          className="pointer-events-none absolute -top-28 -right-24 h-80 w-80 rounded-full opacity-25 blur-3xl"
          style={{ background: "radial-gradient(circle, #5570FF 0%, transparent 70%)" }}
          aria-hidden="true"
        />

        <div className="relative z-10 grid lg:grid-cols-[1.28fr_0.92fr]">
          {/* Primary editorial details column */}
          <div className="min-w-0 p-5 sm:p-7 lg:p-9 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.08em]"
                  style={{
                    background: "rgba(85, 112, 255, 0.24)",
                    border: "1px solid rgba(124, 146, 255, 0.65)",
                    color: "#FFFFFF",
                  }}
                >
                  <span
                    aria-hidden="true"
                    className={prefersReducedMotion ? "h-1.5 w-1.5 rounded-full" : "h-1.5 w-1.5 rounded-full animate-pulse-glow"}
                    style={{ background: "#D6FF65", "--glow-opacity": "0.65" } as React.CSSProperties}
                  />
                  Ongoing Event
                </span>

                <span
                  className="inline-flex items-center px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.07em]"
                  style={
                    lifecycle?.isRegistrationOpen
                      ? {
                          background: "#D6FF65",
                          border: "1px solid #D6FF65",
                          color: "#0B0C10",
                        }
                      : {
                          background: "rgba(255, 255, 255, 0.08)",
                          border: "1px solid rgba(255, 255, 255, 0.28)",
                          color: "#F3F2EF",
                        }
                  }
                >
                  {stageBadgeLabel}
                </span>

                <span
                  className="inline-flex items-center px-2.5 py-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.07em]"
                  style={{
                    background: "rgba(11, 12, 16, 0.45)",
                    border: "1px solid rgba(255, 255, 255, 0.22)",
                    color: "rgba(243, 242, 239, 0.92)",
                  }}
                >
                  {event.categoryLabel ?? categoryLabels[event.category]}
                </span>
              </div>

              <h3
                className="mt-4 break-words transition-colors duration-200 group-hover:text-[#D6FF65]"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(30px, 4.4vw, 56px)",
                  lineHeight: 0.98,
                  letterSpacing: "-0.025em",
                  color: "#FFFFFF",
                }}
              >
                {event.title}
              </h3>

              <p
                className="mt-3 max-w-[58ch] text-sm sm:text-base"
                style={{ color: "rgba(243, 242, 239, 0.84)", lineHeight: 1.65 }}
              >
                {event.summary}
              </p>

              {/* Key facts grid */}
              <dl className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 border-t border-white/15 pt-5">
                {metaFacts.map((fact) => (
                  <div
                    key={fact.label}
                    className="border border-white/10 bg-black/25 px-3.5 py-2.5"
                  >
                    <dt
                      className="font-mono text-[10px] uppercase tracking-[0.09em]"
                      style={{ color: "rgba(182, 192, 224, 0.78)" }}
                    >
                      {fact.label}
                    </dt>
                    <dd
                      className="mt-1 text-sm font-semibold"
                      style={{ color: "#FFFFFF" }}
                    >
                      {fact.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Official CTA row */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-white/15">
              <span
                className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em] transition-all duration-200 group-hover:bg-[#D6FF65] group-hover:text-[#0B0C10]"
                style={{
                  background: "#5570FF",
                  color: "#FFFFFF",
                }}
              >
                <span>{event.externalCtaLabel ?? "Explore Official Event"}</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </span>

              <span
                className="font-mono text-[11px] tracking-wide break-all"
                style={{ color: "rgba(243, 242, 239, 0.65)" }}
              >
                iqoobuilderscup.reskilll.com
              </span>
            </div>
          </div>

          {/* Right column: typography-led Tracks + Live Lifecycle Timeline panel */}
          <div
            className="min-w-0 border-t lg:border-t-0 lg:border-l border-white/15 p-5 sm:p-7 flex flex-col justify-between gap-6"
            style={{ background: "rgba(9, 11, 18, 0.62)" }}
          >
            {event.tracks && event.tracks.length > 0 && (
              <div>
                <p
                  className="font-mono text-[10.5px] uppercase tracking-[0.1em]"
                  style={{ color: "#7C92FF" }}
                >
                  Six Innovation Tracks
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {event.tracks.map((track, idx) => (
                    <span
                      key={track}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs"
                      style={{
                        border: "1px solid rgba(255, 255, 255, 0.14)",
                        background: "rgba(255, 255, 255, 0.03)",
                        color: "rgba(243, 242, 239, 0.92)",
                      }}
                    >
                      <span className="font-mono text-[10px]" style={{ color: "#7C92FF" }}>
                        0{idx + 1}
                      </span>
                      <span>{track}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div>
              <p
                className="font-mono text-[10.5px] uppercase tracking-[0.1em]"
                style={{ color: "#7C92FF" }}
              >
                Official Schedule · IST
              </p>
              <ol className="mt-3 space-y-2" style={{ listStyle: "none", padding: 0, margin: 0 }}>
                {milestones.map((m) => {
                  const isCurrent =
                    activeStageId === m.id ||
                    (m.id === "prototype" && activeStageId === "shortlisting") ||
                    (m.id === "top15" && activeStageId === "evaluation") ||
                    (m.id === "finale" && activeStageId === "finale-prep");
                  return (
                    <li
                      key={m.id}
                      className="flex items-center justify-between gap-3 px-2.5 py-1.5 text-xs"
                      style={{
                        borderLeft: `2px solid ${isCurrent ? "#D6FF65" : "rgba(255,255,255,0.14)"}`,
                        background: isCurrent ? "rgba(214, 255, 101, 0.08)" : "transparent",
                      }}
                    >
                      <span
                        className="font-medium"
                        style={{ color: isCurrent ? "#D6FF65" : "rgba(243, 242, 239, 0.88)" }}
                      >
                        {m.title}
                      </span>
                      <span
                        className="font-mono text-[11px] shrink-0"
                        style={{ color: isCurrent ? "#D6FF65" : "rgba(243, 242, 239, 0.6)" }}
                      >
                        {m.date}
                      </span>
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </a>
    </Reveal>
  );
}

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
