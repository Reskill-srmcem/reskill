import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { HandBracket, CrayonShield } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, MarqueeStrip, ScrollTriggeredScale } from "@/components/ui/section-transitions";
import { ParallaxLayer } from "@/components/ui/parallax-section";

const principles = [
  ["Learn in public", "Ask questions and share what you're working through. Confusion is part of the process."],
  ["Build with intent", "Make things that solve a real problem. Prototype, iterate, and ship something real."],
  ["Explore responsibly", "Test only what you're authorized to test. Responsible disclosure matters."],
  ["Grow together", "Teach what you learn and lift others up. The community is stronger than any individual."],
];

const journey = ["Discover", "Learn", "Practice", "Compete", "Showcase"];

export default function AboutPage() {
  usePageMeta("About — Reskilll", "Why Reskilll exists and how its student community learns by doing.");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
        aria-label="About Reskilll"
      >
        {/* Background grid */}
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

        {/* Background sculptural element */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.07] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src={
              isDark
                ? "/assests/Futuristic Cobalt and Lime Glass Vortex.png"
                : "/assests/Chrome and Cobalt Fluid Sculpture.png"
            }
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        {/* Hand-drawn decoration */}
        <div
          className="pointer-events-none absolute top-0 right-[var(--gutter)] hidden lg:block"
          aria-hidden="true"
        >
          {isDark ? (
            <CrayonShield className="h-28 w-24 opacity-30" />
          ) : (
            <HandBracket className="h-24 w-6 opacity-30" />
          )}
        </div>

        <div className="relative z-10 max-w-4xl">
          <FadeReveal>
            <p className="label accent-bar">About the community</p>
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
              Reskilll is a student-led technology community built around practical
              skills, hands-on experimentation, and peer learning. We exist because
              real ability comes from doing, not observing.
            </p>
          </FadeReveal>
        </div>
      </section>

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
                not through slides alone. The curriculum is built around doing,
                and doing it properly.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                Like modular components locking together, each participant brings
                a different perspective — whether in systems architecture, defensive
                analysis, or product design. Together, the community builds
                cohesive capability.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.15}>
            <div className="w-full">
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
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Our mission"
      >
        {/* Background abstract visual */}
        <div
          className="pointer-events-none absolute left-0 top-0 h-full w-1/3 opacity-[0.06] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src="/assests/Reflective Geometric Molecular Sculpture.png"
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 grid gap-[var(--gutter)] lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollTriggeredScale delay={0.1} className="lg:order-2">
            <div className="relative">
              <img
                src={
                  isDark
                    ? "/assests/Neon Blue Maze with Green Pathways.png"
                    : "/assests/Cobalt Ribbon in Warm Minimalism.png"
                }
                alt={
                  isDark
                    ? "Abstract neon blue network maze illustration"
                    : "Abstract cobalt ribbon sculpture in warm minimalism"
                }
                loading="lazy"
                className="w-full max-h-96 object-contain"
              />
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

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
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
      </section>

      {/* ── PROGRAMS ─────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Programs overview"
      >
        <FadeReveal>
          <p className="label accent-bar">What we offer</p>
        </FadeReveal>
        <div className="mt-5 flex items-end justify-between gap-6 flex-wrap">
          <div>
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
          <FadeReveal delay={0.2}>
            <Link to="/programs" className="ulink shrink-0">
              View all programs →
            </Link>
          </FadeReveal>
        </div>

        <div className="mt-10 space-y-3">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-colors"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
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
      <MarqueeStrip
        items={journey}
        speed={18}
      />

      <CTA title="Start somewhere." />
    </>
  );
}
