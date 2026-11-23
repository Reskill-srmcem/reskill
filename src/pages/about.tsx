import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CTA } from "@/components/page";
import { HandBracket, CrayonShield } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, MarqueeStrip, ScrollTriggeredScale } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const principles = [
  ["Learn in public", "Ask questions and share what you're working through. Confusion is part of the process."],
  ["Build with intent", "Make things that solve a real problem. Prototype, iterate, and ship something real."],
  ["Explore responsibly", "Test only what you're authorized to test. Responsible disclosure matters."],
  ["Grow together", "Teach what you learn and lift others up. The community is stronger than any individual."],
];

const journey = ["Discover", "Learn", "Practice", "Compete", "Showcase"];

export default function AboutPage() {
  usePageMeta("About — Reskilll Student Chapter", "Why Reskilll Student Chapter exists and how its community learns by doing.");
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.about.hero.dark : VIDEO_CONFIG.about.hero.light;

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.12}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="flex items-center px-[var(--gutter)] py-24"
        as="section"
        aria-label="About Reskilll Student Chapter"
      >
        {/* Floating annotation — upper right */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>SRMCEM · Lucknow</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Est. 2024</span>
        </div>

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.6fr] w-full" style={{ overflow: "visible" }}>
          <div>
            <FadeReveal>
              <p className="label accent-bar" style={{ color: isDark ? "var(--accent)" : "var(--accent)" }}>About the community</p>
            </FadeReveal>

            <div className="mt-6">
              <LineReveal className="display" delay={0}>
                We are
              </LineReveal>
              <LineReveal
                className="display"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" }}
              >
                builders.
              </LineReveal>
            </div>

            <FadeReveal delay={0.3}>
              <p className="lead" style={{ maxWidth: "58ch" }}>
                Reskilll Student Chapter is a student-led technology community at SRMCEM Lucknow,
                built around practical skills, hands-on experimentation, and peer learning.
                We exist because real ability comes from doing, not observing.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/programs" className="ulink" data-cursor="link">
                  Explore programs →
                </Link>
                <Link to="/team" className="ulink" data-cursor="link">
                  Meet the team →
                </Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right column: large floating 2.5D object */}
          <div className="hidden lg:block" style={{ overflow: "visible" }}>
            <FadeReveal delay={0.2}>
              <div className="relative" style={{ overflow: "visible" }}>
                <motion.img
                  src={isDark ? cut("Neon Blue Maze with Green Pathways.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                  alt={isDark ? "Abstract neon network maze" : "Abstract cobalt ribbon sculpture"}
                  loading="eager"
                  draggable={false}
                  className="w-full object-contain select-none"
                  style={{
                    maxHeight: "480px",
                    filter: isDark
                      ? "drop-shadow(0 0 50px rgba(85,112,255,0.4)) drop-shadow(0 24px 64px rgba(0,0,0,0.65))"
                      : "drop-shadow(0 0 32px rgba(33,75,255,0.22)) drop-shadow(0 20px 56px rgba(0,0,0,0.18))",
                  }}
                  animate={{ y: [0, -16, -6, 0], rotate: [0, 1, -0.6, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  data-cursor="image"
                />

                {/* Small rotating accent behind */}
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 z-[-1]"
                  aria-hidden="true"
                >
                  <motion.img
                    src={cut("Futuristic Blue Helix Sculpture.png")}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="object-contain select-none"
                    style={{
                      width: "90px",
                      opacity: 0.6,
                      filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))",
                    }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Hand-drawn decoration */}
                <div
                  className="pointer-events-none absolute top-8 right-0 hidden lg:block"
                  aria-hidden="true"
                >
                  {isDark ? (
                    <CrayonShield className="h-20 w-16 opacity-25" />
                  ) : (
                    <HandBracket className="h-20 w-5 opacity-25" />
                  )}
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 32, background: "var(--accent)", opacity: 0.5 }}
          />
        </div>
      </VideoBackground>

      {/* ── SKILLS FROM PRACTICE ─────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="grid items-center gap-[var(--gutter)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <FadeReveal>
              <p className="label accent-bar">How we work</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                Skills come
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                from practice.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ marginTop: "1rem" }}>
                We believe technical ability grows through experimenting, getting
                things wrong, working with others, and showing up consistently —
                not through slides alone.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                Like modular components locking together, each participant brings
                a different perspective — whether in systems architecture, defensive
                analysis, or product design.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.15}>
            <div className="w-full" data-cursor="image">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                withAccentCorner={true}
                className="shadow-xl"
                caption="Connected Components · Collaborative Modular Assembly"
              />
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ── OUR MISSION ──────────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Our mission"
      >
        <div className="relative z-10 grid gap-[var(--gutter)] lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollTriggeredScale delay={0.1} className="lg:order-2">
            <div className="relative" data-cursor="image" style={{ overflow: "visible" }}>
              <motion.img
                src={isDark ? cut("Neon Blue Maze with Green Pathways.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                alt={isDark ? "Abstract neon blue network maze" : "Abstract cobalt ribbon sculpture"}
                loading="lazy"
                draggable={false}
                className="w-full object-contain select-none"
                style={{
                  maxHeight: "420px",
                  filter: isDark
                    ? "drop-shadow(0 24px 64px rgba(0,0,0,0.6))"
                    : "drop-shadow(0 20px 56px rgba(0,0,0,0.14))",
                }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
              <div
                className="pointer-events-none absolute -top-6 -right-6 hidden lg:block"
                aria-hidden="true"
              >
                <motion.img
                  src={cut("Glossy Cobalt Bridge Sculpture.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{
                    width: "90px",
                    opacity: 0.65,
                    filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.25))",
                  }}
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </ScrollTriggeredScale>

          <div className="lg:order-1">
            <FadeReveal>
              <p className="label accent-bar">Our mission</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                Build real skills.
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ color: "var(--accent)", fontStyle: "italic" }}
                delay={0.15}
              >
                Together.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead">
                We run workshops, competitions, and collaborative projects that
                turn curious minds into capable technologists. The goal isn't
                just to learn — it's to build the confidence and experience to
                solve real problems.
              </p>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Our principles"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] items-start">
          <div>
            <FadeReveal>
              <p className="label accent-bar">How we operate</p>
            </FadeReveal>
            <div className="mt-5">
              <LineReveal className="headline" delay={0.05}>
                Four things we
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                believe deeply.
              </LineReveal>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {principles.map(([title, body], i) => (
              <RevealOnScroll key={title} delay={i * 0.08}>
                <div className="rule pt-5 h-full">
                  <span
                    className="mono text-[11px]"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <h3
                    className="mt-3"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2.5vw, 28px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {title}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                    {body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROGRAMS ─────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Programs overview"
      >
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <FadeReveal>
              <p className="label accent-bar">What we offer</p>
            </FadeReveal>
            <div className="mt-5">
              <LineReveal className="headline" delay={0.05}>
                Six programs.
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                One direction.
              </LineReveal>
            </div>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/programs" className="ulink shrink-0" data-cursor="link">
              View all programs →
            </Link>
          </FadeReveal>
        </div>

        <div className="mt-8 space-y-2">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-all duration-200"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                data-cursor="link"
              >
                <span className="shrink-0 font-mono text-xs font-bold" style={{ color: "var(--accent)" }}>
                  0{p.n}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(18px, 2vw, 24px)",
                      lineHeight: 1.15,
                      color: "var(--fg)",
                    }}
                  >
                    {p.name}
                  </p>
                </div>
                <span
                  className="shrink-0 text-sm font-bold hidden sm:block transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: "var(--accent)" }}
                >
                  →
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── LEARNING JOURNEY ─────────────────────────────────────── */}
      <MarqueeStrip items={journey} speed={18} />

      <CTA title="Start somewhere." />
    </>
  );
}
