import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { EventRow, EventTags, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { formatEventDate } from "@/lib/date";
import { statusLabels } from "@/lib/events";
import { useEvent, useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { isSafeHttpUrl } from "@/lib/utils";
import type { EventItem } from "@/types";

const DetailList = ({ title, items }: { title: string; items?: string[] }) =>
  items?.length ? (
    <RevealOnScroll>
      <h2
        className="mt-8 mb-2.5"
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(22px, 2.5vw, 32px)",
          lineHeight: 1.08,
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
    </RevealOnScroll>
  ) : null;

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

  if (isLoading || error) {
    return (
      <section className="section" style={{ background: "var(--bg)" }}>
        <div className="section-inner">
          <QueryState loading={isLoading} error={error} />
        </div>
      </section>
    );
  }

  if (!e) {
    return (
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", minHeight: "65vh" }}
      >
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.05]"
          aria-hidden="true"
        >
          <img
            src="/assets/processed/cutouts/Futuristic Neon Orbital Assembly.png"
            alt=""
            className="h-full w-full object-contain object-right"
            loading="eager"
          />
        </div>

        <div className="section-inner relative z-10">
          <p className="accent-bar label" style={{ color: "var(--muted-fg)" }}>
            404 · Event not found
          </p>
          <h1 className="mt-3">
            <LineReveal immediate className="display" style={{ color: "var(--fg)" }}>
              Event not found.
            </LineReveal>
          </h1>
          <FadeReveal delay={0.14}>
            <p className="lead">
              No event matches that address. It may have been removed or the URL may be incorrect.
            </p>
          </FadeReveal>
          <FadeReveal delay={0.22}>
            <Button asChild className="mt-6">
              <Link to="/events">Browse all events</Link>
            </Button>
          </FadeReveal>
        </div>
      </section>
    );
  }

  const related: EventItem[] = (all ?? [])
    .filter((x) => x.slug !== e.slug)
    .sort((a, b) => +(b.category === e.category) - +(a.category === e.category))
    .slice(0, 2);

  return (
    <>
      <VideoBackground
        config={heroConfig}
        priority
        className="section-hero flex items-center"
        as="section"
      >
        <div className="section-inner relative z-20 w-full">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <EventTags e={e} />
          </motion.div>

          <h1 className="mt-3">
            <LineReveal immediate className="display" style={{ color: "var(--fg)" }} delay={0.04}>
              {e.title}
            </LineReveal>
          </h1>

          <FadeReveal immediate delay={0.1}>
            <p className="lead">{e.summary}</p>
            <p className="label mt-3.5 flex flex-wrap gap-x-3 gap-y-1" style={{ color: "var(--muted-fg)" }}>
              {e.startDate ? (
                <>
                  <span>{e.endDate && e.displayDate ? `${e.displayDate} · ${e.displayTime ?? ""}` : formatEventDate(e, true)}</span>
                  <span aria-hidden="true">·</span>
                  <span>{e.displayMode ?? e.location ?? "Online"}</span>
                </>
              ) : (
                <>
                  <span>{formatEventDate(e)}</span>
                  <span aria-hidden="true">·</span>
                  <span>Time: {e.displayTime ?? "To Be Announced"}</span>
                  <span aria-hidden="true">·</span>
                  <span>Mode: {e.displayMode ?? e.location ?? "To Be Announced"}</span>
                </>
              )}
              {e.demo && <span>· Demonstration content, not a confirmed event</span>}
            </p>
            {isSafeHttpUrl(e.externalUrl) && (
              <div className="mt-5">
                <Button asChild>
                  <a href={e.externalUrl} target="_blank" rel="noopener noreferrer">
                    {e.externalCtaLabel ?? "Explore Official Event"} ↗
                  </a>
                </Button>
              </div>
            )}
          </FadeReveal>
        </div>
      </VideoBackground>

      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="section-inner grid gap-10 lg:grid-cols-[5fr_3fr]">
          <div>
            <RevealOnScroll>
              <h2
                className="mb-3 accent-bar"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(24px, 3vw, 36px)",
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
            <DetailList title="Tracks" items={e.tracks} />

            {e.schedule?.length ? (
              <RevealOnScroll>
                <h2
                  className="mt-10 mb-3 accent-bar"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(24px, 3vw, 36px)",
                    color: "var(--fg)",
                  }}
                >
                  Schedule
                </h2>
                <ul style={{ listStyle: "none", padding: 0, fontSize: "15px" }}>
                  {e.schedule.map((s) => (
                    <li key={s.time} className="py-3 rule" style={{ color: "var(--muted-fg)" }}>
                      <b
                        style={{
                          fontFamily: "var(--font-mono)",
                          fontSize: "12px",
                          color: "var(--accent-text, var(--accent))",
                          display: "inline-block",
                          minWidth: "72px",
                          marginRight: "12px",
                        }}
                      >
                        {s.time}
                      </b>
                      {s.title}
                    </li>
                  ))}
                </ul>
              </RevealOnScroll>
            ) : null}

            {e.speakers?.length ? (
              <DetailList
                title="Speakers"
                items={e.speakers.map((s) => s.name + (s.role ? `, ${s.role}` : ""))}
              />
            ) : null}
          </div>

          <aside className="self-start">
            <div
              className="pointer-events-none relative mb-5 overflow-hidden hidden sm:flex items-center justify-center"
              aria-hidden="true"
              style={{
                border: "1px solid var(--border)",
                background:
                  "radial-gradient(circle at 50% 50%, rgba(85,112,255,0.16) 0%, var(--surface) 75%)",
                padding: "20px",
                height: "156px",
              }}
            >
              <img
                src="/assets/processed/cutouts/Futuristic Neon Orbital Assembly.png"
                alt=""
                className="h-full w-auto object-contain opacity-80"
                style={{
                  filter: "drop-shadow(0 0 24px rgba(85,112,255,0.35)) drop-shadow(0 12px 28px rgba(0,0,0,0.65))",
                }}
                loading="lazy"
              />
            </div>

            <div
              className="p-6"
              style={{
                background: "var(--surface)",
                border: "1px solid var(--border)",
                borderTop: "2px solid var(--accent)",
              }}
            >
              <h2
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(26px, 2.8vw, 34px)",
                  color: "var(--fg)",
                  lineHeight: 1.05,
                }}
              >
                {e.status === "done" ? "Session Details" : "Registration"}
              </h2>

              <dl className="mt-4 space-y-2.5 pb-4 border-b border-[var(--border)]" style={{ fontSize: "13px", color: "var(--muted-fg)" }}>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                    Date
                  </dt>
                  <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                    {e.displayDate ?? formatEventDate(e)}
                    {e.displayDateSub ? ` · ${e.displayDateSub}` : ""}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                    Time
                  </dt>
                  <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                    {e.displayTime ?? "To Be Announced"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                    Mode
                  </dt>
                  <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                    {e.displayMode ?? e.location ?? "To Be Announced"}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                    Status
                  </dt>
                  <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                    {e.resolvedLifecycle?.stageLabel ?? statusLabels[e.status]}
                  </dd>
                </div>
                {e.teamSize && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                      Team Size
                    </dt>
                    <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                      {e.teamSize}
                    </dd>
                  </div>
                )}
                {e.prizePool && (
                  <div>
                    <dt className="font-mono text-[11px] uppercase tracking-wider" style={{ color: "var(--muted-fg)" }}>
                      Prize Pool
                    </dt>
                    <dd className="mt-0.5" style={{ color: "var(--fg)" }}>
                      {e.prizePool}
                    </dd>
                  </div>
                )}
              </dl>

              {e.status === "done" ? (
                isSafeHttpUrl(e.externalUrl) ? (
                  <Button asChild className="mt-4 w-full">
                    <a href={e.externalUrl} target="_blank" rel="noopener noreferrer">
                      {e.externalCtaLabel ?? "Explore Official Event"} ↗
                    </a>
                  </Button>
                ) : (
                  <p className="mt-4" style={{ color: "var(--muted-fg)", fontSize: "14px", lineHeight: 1.6 }}>
                    This session concluded on {e.displayDate ?? formatEventDate(e)}.
                  </p>
                )
              ) : isSafeHttpUrl(e.externalUrl ?? e.registrationUrl) ? (
                <Button asChild className="mt-4 w-full">
                  <a href={e.externalUrl ?? e.registrationUrl} target="_blank" rel="noopener noreferrer">
                    {e.externalCtaLabel ? `${e.externalCtaLabel} ↗` : "Register now"}
                  </a>
                </Button>
              ) : (
                <>
                  <p className="my-3.5" style={{ color: "var(--muted-fg)", fontSize: "14px", lineHeight: 1.6 }}>
                    Registration details will be announced once the schedule is confirmed.
                  </p>
                  <Button disabled className="w-full">
                    To Be Announced
                  </Button>
                </>
              )}
            </div>
          </aside>
        </div>
      </section>

      {related.length > 0 && (
        <section
          className="section"
          style={{
            background: "var(--surface-elevated, #181B22)",
            borderTop: "1px solid var(--border)",
          }}
        >
          <div className="section-inner">
            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(30px, 4.2vw, 52px)",
                color: "var(--fg)",
                lineHeight: 1.02,
              }}
            >
              Related <em style={{ fontStyle: "italic" }}>events</em>
            </h2>
            <div className="mt-6">
              {related.map((r) => (
                <EventRow key={r.id} e={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
