import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { EventRow, EventTags, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { formatEventDate } from "@/lib/date";
import { useEvent, useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import type { EventItem } from "@/types";

/* ─── DetailList ──────────────────────────────────────────────── */
const DetailList = ({ title, items }: { title: string; items?: string[] }) =>
  items?.length ? (
    <RevealOnScroll>
      <h2
        className="mt-10 mb-3"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(22px, 2.6vw, 36px)",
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
          lineHeight: 1.75,
        }}
      >
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </RevealOnScroll>
  ) : null;

/* ─── Page ────────────────────────────────────────────────────── */
export default function EventDetailPage() {
  const { slug = "" } = useParams();
  const { data: e, isLoading, error } = useEvent(slug);
  const { data: all } = useEvents();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  usePageMeta(
    e ? `${e.title} — Reskilll Student Chapter` : "Event — Reskilll Student Chapter",
    e?.summary ?? "Event details from the Reskilll Student Chapter community."
  );
  const heroConfig = isDark ? VIDEO_CONFIG.events.hero.dark : VIDEO_CONFIG.events.hero.light;

  /* ── Loading / error ── */
  if (isLoading || error) {
    return (
      <section className="section" style={{ background: "var(--bg)" }}>
        <QueryState loading={isLoading} error={error} />
      </section>
    );
  }

  /* ── Not found ── */
  if (!e) {
    return (
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", minHeight: "70vh" }}
      >
        {/* Decorative sculpture */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.04]"
          aria-hidden="true"
        >
          <img
            src="/assests/Futuristic Neon Orbital Assembly.png"
            alt=""
            className="h-full w-full object-contain object-right"
            loading="eager"
          />
        </div>

        <p className="accent-bar label" style={{ color: "var(--muted-fg)" }}>
          404 · Event not found
        </p>
        <LineReveal
          className="display mt-5"
          style={{ color: "var(--fg)" }}
        >
          Event not found.
        </LineReveal>
        <FadeReveal delay={0.18}>
          <p className="lead mt-4">
            No event matches that address. It may have been removed or the URL
            may be incorrect.
          </p>
        </FadeReveal>
        <FadeReveal delay={0.28}>
          <Button asChild className="mt-8">
            <Link to="/events">Browse all events</Link>
          </Button>
        </FadeReveal>
      </section>
    );
  }

  /* ── Related events ── */
  const related: EventItem[] = (all ?? [])
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => +(b.category === e.category) - +(a.category === e.category))
    .slice(0, 2);

  return (
    <>
      {/* ── CINEMATIC EVENT HEADER ─────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        style={{ minHeight: "50vh" }}
        className="px-[var(--gutter)] py-20 flex items-end"
        as="section"
      >
        {/* Category / tags */}
        <div className="relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <EventTags e={e} />
          </motion.div>

          {/* Title */}
          <div className="mt-5">
            <LineReveal
              className="display"
              style={{
                fontSize: "clamp(44px, 10vw, 140px)",
                color: "var(--fg)",
              }}
              delay={0.08}
            >
              {e.title}
            </LineReveal>
          </div>

          {/* Summary + meta */}
          <FadeReveal delay={0.22}>
            <p className="lead mt-6">{e.summary}</p>
            <p
              className="label mt-4"
              style={{ color: "var(--muted-fg)" }}
            >
              {formatEventDate(e, true)} · {e.location ?? "Location to be announced"}
              {e.demo && " · Demonstration content, not a confirmed event"}
            </p>
          </FadeReveal>
        </div>
      </VideoBackground>

      {/* ── Thin accent line ──────────────────────────────────── */}
      <div
        style={{
          height: "1px",
          background: "var(--border)",
          margin: "0 var(--gutter)",
        }}
        aria-hidden="true"
      />

      {/* ── EVENT BODY ─────────────────────────────────────────── */}
      <div
        className="grid gap-[var(--gutter)] px-[var(--gutter)] py-16 lg:grid-cols-[5fr_3fr]"
        style={{ background: "var(--bg)" }}
      >
        {/* Main content column */}
        <div>
          <RevealOnScroll>
            <h2
              className="mb-4 accent-bar"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(24px, 3vw, 40px)",
                color: "var(--fg)",
              }}
            >
              Overview
            </h2>
            <p style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
              {e.description ?? e.summary}
            </p>
          </RevealOnScroll>

          <DetailList title="What you'll learn" items={e.learn} />
          <DetailList title="Prerequisites" items={e.eligibility} />

          {/* Schedule */}
          {e.schedule?.length ? (
            <RevealOnScroll>
              <h2
                className="mt-12 mb-4 accent-bar"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(24px, 3vw, 40px)",
                  color: "var(--fg)",
                }}
              >
                Schedule
              </h2>
              <ul style={{ listStyle: "none", padding: 0, fontSize: "15px" }}>
                {e.schedule.map((s, i) => (
                  <motion.li
                    key={s.time}
                    className="py-3 rule"
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: i * 0.06,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    style={{ color: "var(--muted-fg)" }}
                  >
                    <b
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "12px",
                        color: "var(--accent)",
                        display: "inline-block",
                        minWidth: "72px",
                        marginRight: "12px",
                      }}
                    >
                      {s.time}
                    </b>
                    {s.title}
                  </motion.li>
                ))}
              </ul>
            </RevealOnScroll>
          ) : null}

          {/* Speakers */}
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
        <aside className="self-start">
          {/* Decorative sculpture in sidebar */}
          <div
            className="pointer-events-none mb-6 overflow-hidden"
            aria-hidden="true"
            style={{
              borderRadius: "2px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              padding: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "180px",
            }}
          >
            <img
              src="/assests/Futuristic Neon Orbital Assembly.png"
              alt=""
              className="h-full w-auto object-contain opacity-60"
              loading="lazy"
            />
          </div>

          {/* Registration box */}
          <motion.div
            className="p-7"
            style={{
              background: "var(--surface-muted)",
              border: "1px solid var(--border)",
            }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(26px, 3vw, 38px)",
                color: "var(--fg)",
                lineHeight: 1.05,
              }}
            >
              Registration
            </h2>

            {e.registrationUrl ? (
              <Button asChild className="mt-5 w-full">
                <a
                  href={e.registrationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Register now
                </a>
              </Button>
            ) : (
              <>
                <p
                  className="my-4"
                  style={{ color: "var(--muted-fg)", fontSize: "15px" }}
                >
                  Registration opening soon. Nothing can be submitted from this
                  page yet.
                </p>
                <Button disabled className="w-full">
                  Registration opening soon
                </Button>
              </>
            )}

            <div
              className="mt-6 space-y-2"
              style={{ fontSize: "13px", color: "var(--muted-fg)" }}
            >
              <p>
                <span style={{ fontFamily: "var(--font-mono)" }}>Format:</span>{" "}
                {e.format}
              </p>
              <p>
                <span style={{ fontFamily: "var(--font-mono)" }}>Status:</span>{" "}
                {e.status}
              </p>
            </div>
          </motion.div>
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
          <RevealOnScroll>
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 60px)",
                color: "var(--fg)",
                lineHeight: 1.0,
              }}
            >
              Related{" "}
              <em style={{ fontStyle: "italic" }}>events</em>
            </h2>
          </RevealOnScroll>
          <div className="mt-8">
            {related.map((r, i) => (
              <RevealOnScroll key={r.id} delay={i * 0.1}>
                <EventRow e={r} />
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
