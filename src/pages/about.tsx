import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { HandBracket, HandStar, CrayonAttackPath, CrayonShield } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";

const principles = [
  ["Learn in public", "Ask questions and share what you're working through. Confusion is part of the process."],
  ["Build with intent", "Make things that solve a real problem. Prototype, iterate, and ship something real."],
  ["Explore responsibly", "Test only what you're authorized to test. Responsible disclosure matters."],
  ["Grow together", "Teach what you learn and lift others up. The community is stronger than any individual."],
];

export default function AboutPage() {
  usePageMeta("About — Reskilll", "Why Reskilll exists and how its student community learns by doing.");
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
      >
        <Reveal>
          <p className="label">About the community</p>
        </Reveal>

        <div className="relative mt-5">
          <Reveal>
            <h1
              className="display"
              style={{ color: "var(--fg)" }}
              aria-label="We are builders."
            >
              We are
              <br />
              <em style={{ color: "var(--accent)" }}>builders.</em>
            </h1>
          </Reveal>

          {/* Light: bracket annotation; Dark: shield */}
          <div
            className="pointer-events-none absolute top-0 right-0 hidden lg:block"
            aria-hidden="true"
          >
            {isDark ? (
              <CrayonShield className="h-28 w-24 opacity-30" />
            ) : (
              <HandBracket className="h-24 w-6 opacity-30" />
            )}
          </div>
        </div>

        <Reveal>
          <p
            className="lead"
            style={{ maxWidth: "58ch" }}
          >
            Reskilll is a student-led technology community built around practical skills,
            hands-on experimentation, and peer learning. We exist because real ability
            comes from doing, not observing.
          </p>
        </Reveal>
      </section>

      {/* ── SKILLS FROM PRACTICE ───────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="grid items-center gap-[var(--gutter)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Reveal>
              <h2 className="headline" style={{ color: "var(--fg)" }}>
                Skills come
                <br />
                <em>from practice.</em>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="lead" style={{ marginTop: "1rem" }}>
                We believe technical ability grows through experimenting, getting things wrong,
                working with others, and showing up consistently — not through slides alone.
                The curriculum is built around doing, and doing it properly.
              </p>
              <p
                className="mt-4 text-sm"
                style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}
              >
                Like modular components locking together, each participant brings a different
                perspective — whether in systems architecture, defensive analysis, or product
                design. Together, the community builds cohesive capability.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.15}>
            <div className="w-full">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                withAccentCorner={true}
                className="shadow-xl"
                frameClassName="rounded-lg shadow-[0_12px_40px_rgba(0,0,0,0.08)] dark:shadow-[0_12px_40px_rgba(0,0,0,0.5)]"
                caption="Connected Components · Collaborative Modular Assembly"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── MISSION ────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <div className="grid gap-[var(--gutter)] md:grid-cols-2">
          <Reveal>
            <h2 className="headline" style={{ color: "var(--fg)" }}>
              Our
              <br />
              <em>mission.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="lead" style={{ marginTop: 0 }}>
              Make technical education accessible through hands-on cybersecurity learning,
              practical problem-solving, and genuine collaboration. Everything is student-led.
              Every experiment is run responsibly.
            </p>
            {isDark && (
              <div className="mt-6 pointer-events-none opacity-25" aria-hidden="true">
                <CrayonAttackPath className="h-12 w-48" />
              </div>
            )}
          </Reveal>
        </div>
      </section>

      {/* ── APPROACH ───────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <h2 className="headline" style={{ color: "var(--fg)" }}>
            Our approach.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <ol
            className="mt-10 flex flex-wrap"
            style={{ listStyle: "none", padding: 0 }}
            aria-label="Learning approach steps"
          >
            {["Learn", "Practice", "Compete", "Build", "Share"].map((s, i) => (
              <li
                key={s}
                className="py-3 pr-6"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(28px, 4.5vw, 62px)",
                  lineHeight: 1.0,
                  color: "var(--fg)",
                }}
              >
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    style={{ marginRight: "16px", color: "var(--accent)" }}
                  >
                    →
                  </span>
                )}
                {s}
              </li>
            ))}
          </ol>
        </Reveal>
      </section>

      {/* ── PRINCIPLES ─────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <div className="flex items-center gap-4">
            <h2 className="headline" style={{ color: "var(--fg)" }}>
              Principles.
            </h2>
            {!isDark && (
              <HandStar
                className="h-8 w-8 opacity-30 translate-y-[-12px]"
                aria-hidden="true"
              />
            )}
          </div>
        </Reveal>

        <div className="mt-10">
          {principles.map(([title, desc], i) => (
            <Reveal key={title} delay={i * 0.06}>
              <div
                className="rule grid gap-4 py-7 md:grid-cols-2 md:gap-12"
              >
                <h3
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(24px, 3vw, 40px)",
                    lineHeight: 1.05,
                    color: "var(--fg)",
                  }}
                >
                  {title}
                </h3>
                <p style={{ color: "var(--muted-fg)", fontSize: "15px" }}>{desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ── PROGRAM AREAS ──────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
      >
        <Reveal>
          <h2 className="headline" style={{ color: "var(--fg)" }}>
            Our focus.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p
            className="lead"
            style={{ maxWidth: "62ch" }}
          >
            {programs.map((p) => p.name).join(" · ")}.
          </p>
          <div className="mt-6">
            <Link to="/programs" className="ulink">
              See the programs
            </Link>
          </div>
        </Reveal>
      </section>

      <CTA title="Come and take part." />
    </>
  );
}
