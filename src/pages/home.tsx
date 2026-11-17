import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/page";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import {
  HandUnderline,
  HandArrow,
  CrayonShield,
  CrayonNetwork,
  CrayonTerminal,
} from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { BlueRibbonTransition } from "@/components/ui/blue-ribbon-transition";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";

// Framer Motion variants for hero text reveal
const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
};
const heroLine = {
  hidden: { opacity: 0, y: 48 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.75, ease: [0.2, 0.7, 0.2, 1] as const },
  },
};
const heroFade = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.6, delay: 0.45 } },
};

export default function HomePage() {
  usePageMeta(
    "Reskilll",
    "A student-led technology community learning cybersecurity, building projects and competing together."
  );
  const { data, isLoading, error } = useEvents();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const upcoming = (data ?? []).filter(
    (e) => e.status !== "done" && e.status !== "cancelled"
  );

  return (
    <>
      {/* ── HERO ────────────────────────────────────────────────── */}
      <section
        className="section relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden py-12 lg:py-16"
        style={{ background: "var(--bg)" }}
      >
        {/* Background grid (dark mode only) */}
        <div
          className="pointer-events-none absolute inset-0 tech-grid"
          aria-hidden="true"
        />

        {/* Hand-drawn decoration — light: spinning sticker, dark: shield */}
        <div
          className="pointer-events-none absolute top-[6%] right-[var(--gutter)] hidden xl:block"
          aria-hidden="true"
        >
          {isDark ? (
            <CrayonShield className="h-20 w-16 opacity-40" />
          ) : (
            <div
              className="sticker grid aspect-square w-24 rotate-12 place-items-center rounded-full text-center text-xs font-extrabold leading-tight text-white opacity-80"
              style={{ background: "var(--accent)" }}
            >
              BUILT
              <br />
              TO
              <br />
              EXPLORE
            </div>
          )}
        </div>

        {/* Responsive Hero Grid */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-12 xl:gap-16">
          {/* Hero copy */}
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="z-10">
            <motion.p className="label" variants={heroFade}>
              Student-led technology community
            </motion.p>

            <h1
              className="display mt-4"
              style={{ color: "var(--fg)" }}
              aria-label="Learn the rules. Then explore what's possible."
            >
              <motion.span className="block" variants={heroLine}>
                Learn the rules.
              </motion.span>
              <motion.span
                className="block"
                variants={heroLine}
                style={{
                  color: "var(--accent)",
                  fontStyle: "italic",
                  marginLeft: "0.08em",
                }}
              >
                Then explore
              </motion.span>
              <motion.span className="block" variants={heroLine}>
                what's possible.
              </motion.span>
            </h1>

            {/* Hand-drawn underline under first line */}
            <motion.div
              variants={heroFade}
              className="pointer-events-none mt-1 w-[min(480px,90vw)]"
              aria-hidden="true"
            >
              <HandUnderline />
            </motion.div>

            <motion.p className="lead" variants={heroFade}>
              Cybersecurity, creative problem-solving, and ambitious student projects.
              Learn by doing, build with others, and put your skills to the test.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3.5"
              variants={heroFade}
            >
              <Button asChild>
                <Link to="/events">Explore Events</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/programs">Discover Our Programs</Link>
              </Button>
              <Link to="/team" className="ulink hidden sm:inline">
                Meet the community
              </Link>
            </motion.div>
          </motion.div>

          {/* Cinematic Hero Video (Theme-Aware: Cobalt Sculpture in Light / Cyber Network in Dark) */}
          <motion.div
            variants={heroFade}
            initial="hidden"
            animate="show"
            className="relative z-10 w-full"
          >
            <ThemeAwareVideo
              lightAsset={MEDIA_ASSETS.cobaltSculpture}
              darkAsset={MEDIA_ASSETS.cyberNetwork}
              priority={true}
              withAccentCorner={true}
              className="w-full shadow-2xl"
              frameClassName="rounded-lg shadow-[0_20px_50px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_rgba(0,0,0,0.7)]"
              caption={
                isDark
                  ? "Cyber Defense Matrix · Constellation Mesh"
                  : "Cobalt Dynamic Sculpture · Reskilll Studio"
              }
            />
          </motion.div>
        </div>

        {/* Dark mode: terminal annotation */}
        {isDark && (
          <div
            className="pointer-events-none absolute bottom-4 right-[var(--gutter)] hidden opacity-25 lg:block"
            aria-hidden="true"
          >
            <CrayonTerminal className="h-10 w-16" />
          </div>
        )}
      </section>

      {/* ── COMMUNITY INTRO ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div
          className="grid gap-[var(--gutter)] lg:grid-cols-[5fr_4fr]"
        >
          <Reveal>
            <h2 className="headline" style={{ color: "var(--fg)" }}>
              The classroom
              <br />
              <em>is only the start.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ marginTop: 0 }}>
              Students here learn by building, experimenting in authorized
              environments, solving problems and collaborating on technical projects.
              Nobody needs to be an expert to begin.
            </p>

            {isDark && (
              <div className="mt-6 pointer-events-none opacity-40" aria-hidden="true">
                <CrayonNetwork className="h-16 w-28" />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ── PROGRAMS ────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <p className="label">What we explore</p>
          <div className="mt-2 flex items-center gap-3" aria-hidden="true">
            <HandArrow className="h-6 w-12 opacity-40" />
          </div>
        </Reveal>

        <div className="mt-8">
          {programs.map((p) => (
            <Reveal key={p.slug}>
              <Link
                to={`/programs#${p.slug}`}
                className="rule group grid grid-cols-[60px_1fr] items-baseline gap-6 py-7 no-underline md:grid-cols-[clamp(70px,11vw,160px)_1fr_auto] md:gap-12"
                style={{
                  color: "var(--fg)",
                  ...(p.n % 2 === 0 ? { paddingLeft: "min(8vw, 64px)" } : {}),
                }}
              >
                <span
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(44px, 8vw, 116px)",
                    lineHeight: 0.88,
                    color: "var(--accent)",
                    opacity: 0.7,
                    transition: "opacity 0.2s",
                  }}
                  className="group-hover:opacity-100"
                >
                  {p.n}
                </span>

                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(24px, 3.2vw, 48px)",
                      lineHeight: 1.0,
                      color: "var(--fg)",
                      transition: "color 0.2s",
                    }}
                    className="group-hover:text-[var(--accent)]"
                  >
                    {p.name}
                  </h3>
                  <p
                    className="mt-1.5 max-w-[50ch]"
                    style={{ color: "var(--muted-fg)", fontSize: "15px" }}
                  >
                    {p.description}
                  </p>
                </div>

                <span className="ulink col-start-2 w-fit text-base md:col-start-auto">
                  See program
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── EVENTS ──────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <p className="label">
            Coming up{" "}
            <span
              className="mono"
              style={{ color: "var(--muted-fg)", opacity: 0.6 }}
            >
              · demonstration listings
            </span>
          </p>
        </Reveal>

        <div className="mt-6">
          <QueryState loading={isLoading} error={error} />
          {upcoming[0] && <EventFeature e={upcoming[0]} />}
          {upcoming.slice(1, 4).map((e) => (
            <EventRow key={e.id} e={e} />
          ))}
        </div>

        <div className="mt-6">
          <Link to="/events" className="ulink">
            All events
          </Link>
        </div>
      </section>

      {/* ── LEARNING JOURNEY ────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <h2 className="headline" style={{ color: "var(--fg)" }}>
            Explore. Participate.
            <br />
            <em>Show what you build.</em>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-12 md:grid-cols-3">
          {[
            ["Explore", "Discover a program or event that matches where you are right now."],
            ["Participate", "Join a workshop, challenge, or project. Show up and contribute."],
            ["Show what you build", "Share your work and learn from the community. Every project teaches something."],
          ].map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.08}>
              <div style={{ marginTop: `${i * 40}px` }} className="max-md:!mt-0">
                <b
                  style={{
                    display: "block",
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(56px, 9vw, 120px)",
                    lineHeight: 0.85,
                    color: "var(--accent)",
                    opacity: 0.65,
                  }}
                >
                  {i + 1}
                </b>
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(24px, 3vw, 40px)",
                    lineHeight: 1.05,
                    color: "var(--fg)",
                    marginTop: "8px",
                  }}
                >
                  {title}
                </h3>
                <p
                  style={{ color: "var(--muted-fg)", marginTop: "8px", fontSize: "15px" }}
                >
                  {desc}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── TEAM PREVIEW ────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <p className="label">The core team</p>
          <h2
            className="headline my-4"
            style={{ color: "var(--fg)" }}
          >
            Eight roles,
            <br />
            <em>one community.</em>
          </h2>
        </Reveal>

        <div className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
          {team.map((t, i) => (
            <Reveal key={t.role} delay={i * 0.04}>
              <div className="rule pt-4">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: t.featured ? "clamp(32px, 5vw, 64px)" : "clamp(24px, 3.5vw, 48px)",
                    lineHeight: 1.0,
                    color: t.featured ? "var(--fg)" : "var(--fg)",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {t.name ?? (
                    <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                      To be announced
                    </span>
                  )}
                </p>
                <span
                  className="label mt-1 block"
                  style={t.featured ? { color: "var(--accent)" } : {}}
                >
                  {t.role}
                </span>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-8">
          <Link to="/team" className="ulink">
            Meet the team
          </Link>
        </div>
      </section>

      {/* ── CINEMATIC BLUE RIBBON TRANSITION ─────────────────────── */}
      <BlueRibbonTransition />

      {/* ── FACULTY COORDINATOR PREVIEW ───────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Faculty Coordinator"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
          <Reveal>
            <div
              className="overflow-hidden"
              style={{
                aspectRatio: "4/5",
                maxWidth: "240px",
                background: "var(--surface-muted)",
                border: "1px solid var(--border)",
                backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
              }}
            >
              {facultyCoordinator.portrait && (
                <img
                  src={facultyCoordinator.portrait.src}
                  alt={facultyCoordinator.portrait.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                  onError={(e) => { (e.currentTarget as HTMLImageElement).style.display = "none"; }}
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="label" style={{ color: "var(--accent)" }}>Under the guidance of</p>
            <h2
              className="mt-3"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 72px)",
                lineHeight: 1.0,
                letterSpacing: "-0.015em",
                color: "var(--fg)",
              }}
            >
              {facultyCoordinator.name}
            </h2>
            <p
              className="mt-2 text-sm uppercase tracking-widest font-bold"
              style={{ color: "var(--muted-fg)" }}
            >
              {facultyCoordinator.title}
            </p>
            <div className="mt-8">
              <Link to="/faculty-coordinator" className="ulink">
                Faculty profile
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────────────── */}
      <CTA />
    </>
  );
}
