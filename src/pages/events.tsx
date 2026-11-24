import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import {
  categoryLabels,
  filterEvents,
  statusLabels,
  type EventFilters,
} from "@/lib/events";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import { Reveal } from "@/components/ui/reveal";
import { useTheme } from "@/lib/theme";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const eventTypes = [
  {
    label: "Workshops",
    icon: "⬡",
    description:
      "Hands-on sessions guided by practitioners and senior members. You build something real during the session — not just follow along on a slide deck. Topics run from network analysis and malware basics to competitive programming and system design.",
    tags: ["Practical", "Skill-building", "Collaborative"],
  },
  {
    label: "Capture The Flag",
    icon: "⚑",
    description:
      "Competitive cybersecurity challenges across web exploitation, reverse engineering, forensics, cryptography, and binary exploitation. Teams compete under time pressure to solve challenges of increasing difficulty. CTFs are the fastest way to develop applied security intuition.",
    tags: ["Competitive", "Team-based", "Cybersecurity"],
  },
  {
    label: "Hackathons",
    icon: "◈",
    description:
      "Prototype and ship in compressed timeframes. Hackathons test your ability to scope a problem, assemble a solution, and communicate it clearly. All domains are welcome — web, mobile, security tools, and analytical applications.",
    tags: ["Building", "Prototyping", "Cross-domain"],
  },
  {
    label: "Webinars & Showcases",
    icon: "◎",
    description:
      "Knowledge sessions hosted by members, alumni, and invited practitioners. Format varies: deep dives into a single concept, career panels, project showcases, or open Q&A sessions. Showcases give members a platform to present their independent work.",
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

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.1}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="flex items-center px-[var(--gutter)] py-24 overflow-hidden"
        as="section"
        aria-label="Events"
      >
        {/* Annotation top-right */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>Community Calendar</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Workshops · Competitions · Showcases</span>
        </div>

        {/* Large floating sculptural object — right side */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Neon Orbital Assembly.png"
            : "Orbiting Forms in Blue and Orange.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "-4%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(320px, 36vw, 560px)",
            opacity: isDark ? 0.22 : 0.18,
            zIndex: 15,
          }}
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.22 : 0.18,
            x: 0,
            scale: 1,
            y: ["-50%", "calc(-50% - 18px)", "-50%"],
            rotate: [0, 2, 0],
          }}
          transition={{
            opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
            rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
          }}
          draggable={false}
        />

        {/* Small accent floating top-right corner */}
        <motion.img
          src={cut(isDark
            ? "Neon Geometric Sci-Fi Sculpture.png"
            : "Glossy Blue Ring with Chrome Sphere.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden xl:block"
          style={{
            position: "absolute",
            right: "5%",
            top: "8%",
            width: "clamp(80px, 8vw, 120px)",
            opacity: isDark ? 0.4 : 0.28,
            zIndex: 15,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: isDark ? 0.4 : 0.28,
            scale: 1,
            y: [0, -10, 0],
            rotate: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.6 },
            scale: { duration: 0.8, delay: 0.6 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
            rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
          }}
          draggable={false}
        />

        <div className="relative max-w-3xl" style={{ zIndex: 20 }}>
          <FadeReveal>
            <p className="label accent-bar">The community calendar</p>
          </FadeReveal>
          <div className="mt-6">
            <LineReveal className="display" delay={0}>
              Things
            </LineReveal>
            <LineReveal
              className="display"
              style={{ color: "var(--accent)", fontStyle: "italic" }}
              delay={0.1}
            >
              happen here.
            </LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              Workshops, competitions, conversations, and projects worth showing up for.
            </p>
          </FadeReveal>
          <FadeReveal delay={0.45}>
            <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
              The Reskilll calendar runs year-round. Some sessions are structured and assessment-driven.
              Others are informal — open explorations, member showcases, or community knowledge exchanges.
              All of them are designed around participation, not passive attendance.
            </p>
          </FadeReveal>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 32, background: "var(--accent)", opacity: 0.5 }}
          />
        </div>
      </VideoBackground>

      {/* ── WHAT TO EXPECT ───────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="What to expect"
      >
        {/* Floating accent */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Cobalt and Lime Glass Vortex.png"
            : "Glossy Blue Abstract Sculpture Landscape.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "2%",
            top: "10%",
            width: "clamp(90px, 10vw, 140px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10">
          <Reveal>
            <p className="label accent-bar">What to expect</p>
            <h2
              className="mt-5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 5vw, 64px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: "var(--fg)",
              }}
            >
              Four formats.
              <br />
              <em style={{ color: "var(--accent)" }}>One purpose.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead mt-5" style={{ maxWidth: "58ch" }}>
              Every event at Reskilll is designed around active learning. Whether you are
              competing, building, or listening — you leave with something concrete.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {eventTypes.map((type, i) => (
              <RevealOnScroll key={type.label} delay={i * 0.08}>
                <article
                  className="group flex flex-col h-full"
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    padding: "clamp(20px, 3vw, 32px)",
                    transition: "border-color 0.25s",
                  }}
                  onMouseEnter={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")
                  }
                  onMouseLeave={(e) =>
                    ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
                  }
                >
                  <span
                    className="text-3xl mb-4 block"
                    style={{ color: "var(--accent)", lineHeight: 1 }}
                    aria-hidden="true"
                  >
                    {type.icon}
                  </span>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2vw, 28px)",
                      lineHeight: 1.1,
                      color: "var(--fg)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {type.label}
                  </h3>
                  <p
                    className="mt-3 text-sm flex-1"
                    style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}
                  >
                    {type.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {type.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          display: "inline-block",
                          padding: "2px 10px",
                          border: "1px solid var(--border)",
                          fontFamily: "var(--font-mono)",
                          fontSize: "10px",
                          color: "var(--muted-fg)",
                          letterSpacing: "0.08em",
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

      {/* ── COMMUNITY IN ACTION — real event footage ──────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(300px, 40vw, 540px)",
        }}
        aria-label="Community in action"
      >
        <VideoPanel
          config={VIDEO_CONFIG.events.community}
          className="absolute inset-0 w-full h-full"
        />
        <div
          className="relative z-10 flex flex-col justify-end px-[var(--gutter)] pb-16 pt-24"
          style={{ minHeight: "clamp(300px, 40vw, 540px)" }}
        >
          <Reveal>
            <p
              className="label"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              Community in action
            </p>
            <h2
              className="mt-3"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 60px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Real people.
              <br />
              <em style={{ color: "var(--accent)" }}>Real sessions.</em>
            </h2>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.65)", maxWidth: "46ch", lineHeight: 1.75 }}
            >
              Reskilll events are student-run from planning to execution.
              Every session is built around participation — not passive attendance.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── HOW EVENTS WORK ──────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="How events work"
      >
        <motion.img
          src={cut(isDark
            ? "Reflective Geometric Molecular Sculpture.png"
            : "Geometric Blue and Orange Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            left: "2%",
            bottom: "10%",
            width: "clamp(80px, 9vw, 130px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: [0, -12, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10 grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="label accent-bar">How events work</p>
            <h2
              className="mt-5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 4.5vw, 60px)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--fg)",
              }}
            >
              Announced to community.
              <br />
              <em style={{ color: "var(--accent)" }}>Open to all SRMCEM students.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-8">
              {[
                {
                  step: "01",
                  title: "Announcements",
                  body: "Events are announced through the chapter's community channels. Keep an eye on the calendar — sessions fill up. Some events have limited spots for structured workshop formats.",
                },
                {
                  step: "02",
                  title: "Preparation",
                  body: "Some events share pre-reading or setup instructions. For CTFs and hackathons, teams are either pre-formed or assembled at the event. First-time participants are always welcome.",
                },
                {
                  step: "03",
                  title: "Participation",
                  body: "Sessions are run by members for members. Practitioners and alumni contribute their experience when available. All skill levels participate together.",
                },
                {
                  step: "04",
                  title: "After the event",
                  body: "Resources, writeups, and recordings are shared with participants. Members who build notable work during hackathons or CTFs are encouraged to present at future showcase sessions.",
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.step} delay={i * 0.07}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: "20px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        color: "var(--accent)",
                        letterSpacing: "0.1em",
                        paddingTop: "4px",
                        opacity: 0.8,
                      }}
                    >
                      {item.step}
                    </span>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(17px, 1.8vw, 22px)",
                          color: "var(--fg)",
                          lineHeight: 1.2,
                          letterSpacing: "-0.01em",
                          marginBottom: "8px",
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}
                      >
                        {item.body}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FILTER + LISTING ─────────────────────────────────────── */}
      <div
        className="px-[var(--gutter)] pb-16"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="pt-10 mb-6">
          <p className="label accent-bar" style={{ color: "var(--muted-fg)" }}>Events listing</p>
          <h2
            className="mt-4"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(28px, 4vw, 48px)",
              lineHeight: 1.05,
              color: "var(--fg)",
              letterSpacing: "-0.02em",
            }}
          >
            Browse all events
          </h2>
          <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)" }}>
            Listings are demonstration content until confirmed with dates and speakers.
          </p>
        </div>

        {/* Filter form */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 mb-3 flex flex-wrap gap-2.5"
          aria-label="Filter events"
        >
          <label htmlFor="q" className="sr-only">
            Search events by title
          </label>
          <Input
            id="q"
            type="search"
            placeholder="Search by title"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            className="flex-1 basis-60"
            aria-label="Search events by title"
          />
          <Select
            aria-label="Filter by category"
            value={f.category}
            onChange={(e) => set("category", e.target.value)}
            className="w-auto"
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
            className="w-auto"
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
            className="w-auto"
          >
            <option value="asc">Soonest first</option>
            <option value="desc">Latest first</option>
          </Select>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSp({}, { replace: true })}
          >
            Clear filters
          </Button>
        </form>

        {/* Result count */}
        <p className="label" aria-live="polite" style={{ color: "var(--muted-fg)" }}>
          {data ? `${list.length} event${list.length === 1 ? "" : "s"}` : ""}
        </p>

        {/* Results */}
        <QueryState loading={isLoading} error={error} />
        {data &&
          (list.length ? (
            list.map((e, i) =>
              i === 0 && e.featured && !filtered ? (
                <EventFeature key={e.id} e={e} />
              ) : (
                <EventRow key={e.id} e={e} />
              )
            )
          ) : (
            <div
              className="relative overflow-hidden mt-8"
              style={{
                border: "1px solid var(--border)",
                background: "var(--surface)",
                padding: "clamp(48px, 8vw, 96px) 32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
              }}
            >
              {/* Floating sculpture in empty state */}
              <motion.img
                src={cut(isDark
                  ? "Futuristic Neon Orbital Assembly.png"
                  : "Glossy Orbital Blue Sphere Sculpture.png")}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="select-none object-contain"
                style={{ width: "clamp(100px, 14vw, 180px)", opacity: 0.5 }}
                animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                draggable={false}
              />
              <p
                className="lead"
                style={{ color: "var(--muted-fg)", marginTop: 0, textAlign: "center" }}
              >
                No events match. Try a different search or clear the filters.
              </p>
            </div>
          ))}
      </div>
    </>
  );
}
