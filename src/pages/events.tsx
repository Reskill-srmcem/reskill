import { useSearchParams } from "react-router-dom";
import { EventFeature, EventRow, OngoingEventCard, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import {
  categoryLabels,
  filterEvents,
  getEventActionTarget,
  isCompletedStatus,
  isOngoingStatus,
  isUpcomingStatus,
  statusLabels,
  type EventFilters,
} from "@/lib/events";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import { useTheme } from "@/lib/theme";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const eventTypes = [
  {
    label: "Workshops",
    icon: "⬡",
    description:
      "Hands-on sessions guided by practitioners and senior members. You build something real during the session — from network analysis to system design.",
    tags: ["Practical", "Skill-building", "Collaborative"],
  },
  {
    label: "Capture The Flag",
    icon: "⚑",
    description:
      "Competitive cybersecurity challenges across web exploitation, reverse engineering, forensics, and cryptography in authorized environments.",
    tags: ["Competitive", "Team-based", "Cybersecurity"],
  },
  {
    label: "Hackathons",
    icon: "◈",
    description:
      "Prototype and ship in compressed timeframes. Scope a problem, assemble a solution, and communicate it clearly across domains.",
    tags: ["Building", "Prototyping", "Cross-domain"],
  },
  {
    label: "Webinars & Showcases",
    icon: "◎",
    description:
      "Knowledge sessions hosted by members, alumni, and invited practitioners — deep dives, project showcases, and open Q&A.",
    tags: ["Learning", "Networking", "Knowledge-sharing"],
  },
];

export default function EventsPage() {
  usePageMeta(
    "Events — Reskilll Student Chapter",
    "Workshops, competitions, conversations and projects from the Reskilll Student Chapter community."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.events.hero.dark : VIDEO_CONFIG.events.hero.light;

  const [sp, setSp] = useSearchParams();
  const { data, isLoading, error } = useEvents();

  const f: EventFilters = {
    q: sp.get("q") ?? "",
    category: sp.get("category") ?? "",
    status: sp.get("status") ?? "",
    sort: sp.get("sort") === "desc" ? "desc" : "asc",
  };

  const set = (k: string, v: string) =>
    setSp(
      (p) => {
        const n = new URLSearchParams(p);
        v ? n.set(k, v) : n.delete(k);
        return n;
      },
      { replace: true }
    );

  const list = filterEvents(data ?? [], f);
  const filtered = !!(f.q || f.category || f.status);
  const ongoingList = list.filter((e) => isOngoingStatus(e.status));
  const upcomingList = list.filter((e) => isUpcomingStatus(e.status));
  const completedList = list.filter((e) => isCompletedStatus(e.status));
  const heroOngoing = (data ?? []).find((e) => isOngoingStatus(e.status));
  const heroOngoingTarget = heroOngoing ? getEventActionTarget(heroOngoing) : null;

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        className="section-hero flex items-center"
        as="section"
        aria-label="Events"
      >
        <div
          className="pointer-events-none absolute top-5 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.85 }}>
            Community Calendar
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.7 }}>
            Workshops · Competitions · Showcases
          </span>
        </div>

        <img
          src={cut(isDark ? "Futuristic Neon Orbital Assembly.png" : "Orbiting Forms in Blue and Orange.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          draggable={false}
          className="pointer-events-none select-none object-contain hidden lg:block animate-float-a"
          style={{
            position: "absolute",
            right: "-3%",
            top: "14%",
            width: "clamp(260px, 30vw, 440px)",
            opacity: isDark ? 0.22 : 0.18,
            zIndex: 5,
          }}
        />

        <div className="section-inner relative z-20">
          <div className="max-w-3xl">
            <FadeReveal immediate>
              <p className="label accent-bar">The community calendar</p>
            </FadeReveal>
            <h1 className="mt-2.5" aria-label="Things happen here.">
              <LineReveal immediate className="display-xl" delay={0}>Things</LineReveal>
              <LineReveal immediate className="display-xl" style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }} delay={0.06}>
                happen here.
              </LineReveal>
            </h1>
            <FadeReveal immediate delay={0.12}>
              <p className="lead" style={{ maxWidth: "54ch" }}>
                Workshops, competitions, conversations, and projects worth showing up for.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "52ch" }}>
                Some sessions are structured and assessment-driven. Others are open explorations,
                member showcases, or community exchanges — all designed around participation.
              </p>
              {heroOngoing && heroOngoingTarget && (
                <div className="mt-6">
                  <a
                    href={heroOngoingTarget.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="link"
                    className="group inline-flex flex-wrap items-center gap-2.5 border px-4 py-2.5 no-underline transition-colors duration-200 hover:border-[#D6FF65]"
                    style={{
                      background: "rgba(16, 20, 36, 0.85)",
                      borderColor: "rgba(124, 146, 255, 0.45)",
                      color: "#FFFFFF",
                    }}
                  >
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em]" style={{ color: "#D6FF65" }}>
                      Ongoing Event
                    </span>
                    <span aria-hidden="true" style={{ color: "rgba(255,255,255,0.35)" }}>·</span>
                    <span className="text-sm font-semibold">{heroOngoing.title}</span>
                    <span className="font-mono text-xs transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" style={{ color: "#D6FF65" }}>
                      ↗
                    </span>
                  </a>
                </div>
              )}
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>

      {/* ── WHAT TO EXPECT ───────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="What to expect"
      >
        <div className="section-inner relative z-10">
          <FadeReveal>
            <p className="label accent-bar">What to expect</p>
            <h2 className="headline mt-2.5">
              Four formats. <em style={{ color: "var(--accent-text, var(--accent))" }}>One purpose.</em>
            </h2>
            <p className="lead" style={{ maxWidth: "56ch" }}>
              Every event at Reskilll is designed around active learning. Whether competing, building,
              or presenting — you leave with something concrete.
            </p>
          </FadeReveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eventTypes.map((type, i) => (
              <RevealOnScroll key={type.label} delay={i * 0.06}>
                <article
                  className="group flex flex-col h-full border border-[var(--border)] bg-[var(--bg)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--accent)]"
                  style={{ padding: "clamp(18px, 2.5vw, 28px)" }}
                >
                  <span className="text-2xl mb-3 block" style={{ color: "var(--accent-text, var(--accent))", lineHeight: 1 }} aria-hidden="true">
                    {type.icon}
                  </span>
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px, 2vw, 26px)", lineHeight: 1.1, color: "var(--fg)" }}>
                    {type.label}
                  </h3>
                  <p className="mt-2.5 text-sm flex-1" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {type.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {type.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          display: "inline-block",
                          padding: "2px 9px",
                          border: "1px solid var(--border)",
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          color: "var(--muted-fg)",
                          letterSpacing: "0.06em",
                          textTransform: "uppercase",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY IN ACTION (VideoBackground) ────────────────── */}
      <VideoBackground
        config={VIDEO_CONFIG.events.community}
        as="section"
        className="relative"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(280px, 36vw, 440px)",
        }}
        aria-label="Community in action"
      >
        <div
          className="section-inner flex flex-col justify-end px-[var(--gutter)] py-12 sm:py-16"
          style={{ minHeight: "clamp(280px, 36vw, 440px)" }}
        >
          <FadeReveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.7)" }}>Community in action</p>
            <h2
              className="mt-2.5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(30px, 4.5vw, 56px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Real people. <em style={{ color: "#7C92FF" }}>Real sessions.</em>
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: "rgba(255,255,255,0.78)", maxWidth: "46ch", lineHeight: 1.65 }}>
              Reskilll events are student-run from planning to execution. Every session is built
              around participation — not passive attendance.
            </p>
          </FadeReveal>
        </div>
      </VideoBackground>

      {/* ── HOW EVENTS WORK ──────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="How events work"
      >
        <div className="section-inner grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 items-start">
          <div>
            <FadeReveal>
              <p className="label accent-bar">How events work</p>
              <h2 className="headline mt-2.5">
                Announced to community.{" "}
                <em style={{ color: "var(--accent-text, var(--accent))" }}>Open to SRMCEM.</em>
              </h2>
            </FadeReveal>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {[
              {
                step: "01",
                title: "Announcements",
                body: "Events are announced through the chapter's channels. Keep an eye on the calendar for upcoming workshop formats.",
              },
              {
                step: "02",
                title: "Preparation",
                body: "Pre-reading or setup instructions are shared ahead of time when needed. First-time participants are always welcome.",
              },
              {
                step: "03",
                title: "Participation",
                body: "Sessions are run by members for members, with alumni and practitioners contributing when available.",
              },
              {
                step: "04",
                title: "After the event",
                body: "Resources and writeups are shared with participants. Notable builds can be presented at future showcases.",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.step} delay={i * 0.05}>
                <div className="rule pt-4">
                  <span className="font-mono text-[11px]" style={{ color: "var(--accent-text, var(--accent))" }}>{item.step}</span>
                  <h3 className="mt-1.5" style={{ fontFamily: "var(--font-serif)", fontSize: "20px", lineHeight: 1.15, color: "var(--fg)" }}>
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {item.body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── FILTER + LISTING ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Browse all events"
      >
        <div className="section-inner">
          <div>
            <p className="label accent-bar" style={{ color: "var(--muted-fg)" }}>Events listing</p>
            <h2 className="headline mt-2.5">Browse all events</h2>
            <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)" }}>
              Ongoing, upcoming, and completed events from the Reskilll Student Chapter and featured national competitions. Exact schedules and registration details are shared as sessions are confirmed.
            </p>
          </div>

          <form
            role="search"
            onSubmit={(e) => e.preventDefault()}
            className="mt-6 mb-4 grid grid-cols-1 sm:flex sm:flex-wrap gap-2.5"
            aria-label="Filter events"
          >
            <label htmlFor="q" className="sr-only">Search events by title</label>
            <Input
              id="q"
              type="search"
              placeholder="Search by title"
              value={f.q}
              onChange={(e) => set("q", e.target.value)}
              className="sm:flex-1 sm:min-w-[200px] min-h-[44px]"
              aria-label="Search events by title"
            />
            <Select
              aria-label="Filter by category"
              value={f.category}
              onChange={(e) => set("category", e.target.value)}
              className="w-full sm:w-auto min-h-[44px]"
            >
              <option value="">All events</option>
              {Object.entries(categoryLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </Select>
            <Select
              aria-label="Filter by status"
              value={f.status}
              onChange={(e) => set("status", e.target.value)}
              className="w-full sm:w-auto min-h-[44px]"
            >
              <option value="">Any status</option>
              {Object.entries(statusLabels).map(([k, v]) => (
                <option key={k} value={k}>{v}</option>
              ))}
            </Select>
            <Select
              aria-label="Sort order"
              value={f.sort}
              onChange={(e) => set("sort", e.target.value === "desc" ? "desc" : "")}
              className="w-full sm:w-auto min-h-[44px]"
            >
              <option value="asc">Soonest first</option>
              <option value="desc">Latest first</option>
            </Select>
            <Button
              type="button"
              variant="outline"
              onClick={() => setSp({}, { replace: true })}
              className="w-full sm:w-auto min-h-[44px]"
            >
              Clear filters
            </Button>
          </form>

          <p className="label mb-3" aria-live="polite" style={{ color: "var(--muted-fg)" }}>
            {data ? `${list.length} event${list.length === 1 ? "" : "s"}` : ""}
          </p>

          <QueryState loading={isLoading} error={error} />
          {data &&
            (list.length ? (
              <div className="space-y-10">
                {ongoingList.length > 0 && (
                  <div id="ongoing-events">
                    <p className="label accent-bar mb-4" style={{ color: "var(--accent-text, var(--accent))" }}>
                      Ongoing Events
                    </p>
                    <div className="space-y-5">
                      {ongoingList.map((e) =>
                        e.featured ? (
                          <OngoingEventCard key={e.id} event={e} />
                        ) : (
                          <EventRow key={e.id} e={e} />
                        )
                      )}
                    </div>
                  </div>
                )}

                {upcomingList.length > 0 && (
                  <div>
                    <p className="label accent-bar mb-4" style={{ color: "var(--muted-fg)" }}>
                      Upcoming Events
                    </p>
                    {upcomingList.map((e, i) =>
                      i === 0 && e.featured && !filtered ? (
                        <EventFeature key={e.id} e={e} />
                      ) : (
                        <EventRow key={e.id} e={e} />
                      )
                    )}
                  </div>
                )}

                {completedList.length > 0 && (
                  <div>
                    <p className="label accent-bar mb-4" style={{ color: "var(--muted-fg)" }}>
                      Completed Events
                    </p>
                    {completedList.map((e) => (
                      <EventRow key={e.id} e={e} />
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <div
                className="mt-6 border p-10 flex flex-col items-center gap-4 text-center"
                style={{ borderColor: "var(--border)", background: "var(--bg)" }}
              >
                <img
                  src={cut(isDark ? "Futuristic Neon Orbital Assembly.png" : "Glossy Orbital Blue Sphere Sculpture.png")}
                  alt=""
                  aria-hidden="true"
                  loading="lazy"
                  className="select-none object-contain"
                  style={{ width: "clamp(90px, 12vw, 140px)", opacity: 0.55 }}
                  draggable={false}
                />
                <p className="lead" style={{ color: "var(--muted-fg)", marginTop: 0 }}>
                  No events match. Try a different search or clear the filters.
                </p>
              </div>
            ))}
        </div>
      </section>
    </>
  );
}
