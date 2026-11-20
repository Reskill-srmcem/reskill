import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { AnimatedNotebook } from "@/components/ui/animated-notebook";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale } from "@/components/ui/section-transitions";

// Crayon illustrations mapped to each program
const programIcons = [CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork];

// Editorial sculptural images for each program
const programVisuals: Record<string, { light: string; dark: string; alt: string }> = {
  "cybersecurity-fundamentals": {
    light: "/assests/Futuristic Chrome Shield Emblem.png",
    dark: "/assests/Futuristic Neon Cybersecurity Lock.png",
    alt: "Cybersecurity shield emblem",
  },
  "security-workshops": {
    light: "/assests/Cobalt Glass Geometric Sculpture.png",
    dark: "/assests/Neon Geometric Sci-Fi Sculpture.png",
    alt: "Abstract geometric sculpture representing structured learning",
  },
  "reasoning-aptitude": {
    light: "/assests/Glossy Geometric Progression Sculpture.png",
    dark: "/assests/Reflective Geometric Molecular Sculpture.png",
    alt: "Geometric progression sculpture",
  },
  "webinars-showcases": {
    light: "/assests/Glossy Blue Ring with Chrome Sphere.png",
    dark: "/assests/Glowing Blue Network Globe.png",
    alt: "Abstract sphere representing presentations and webinars",
  },
  "hackathons-builds": {
    light: "/assests/Geometric Blue and Orange Sculpture.png",
    dark: "/assests/Orbiting Forms in Blue and Orange.png",
    alt: "Abstract geometric forms representing collaborative building",
  },
  "capture-the-flag": {
    light: "/assests/Futuristic Blue Ribbon Sculpture.png",
    dark: "/assests/Neon Lime Network Lattice.png",
    alt: "Abstract ribbon sculpture representing CTF challenges",
  },
};

export default function ProgramsPage() {
  usePageMeta(
    "Programs — Reskilll",
    "Six long-term programs: fundamentals, workshops, aptitude, showcases, hackathons and CTFs."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />
        <div className="relative z-10 max-w-3xl">
          <FadeReveal>
            <p className="label accent-bar">What we explore</p>
          </FadeReveal>
          <div className="mt-6">
            <LineReveal className="display" delay={0}>
              Six ways
            </LineReveal>
            <LineReveal
              className="display"
              style={{ color: "var(--accent)", fontStyle: "italic" }}
              delay={0.1}
            >
              to level up.
            </LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              Choose a direction, develop practical skills, and turn curiosity
              into something you can demonstrate.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* ── PROGRAM LISTING ──────────────────────────────────────── */}
      <div
        className="px-[var(--gutter)] pb-20"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        {programs.map((p, idx) => {
          const Icon = programIcons[idx];
          const visual = programVisuals[p.slug];

          return (
            <RevealOnScroll key={p.slug} delay={0.05}>
              <article
                id={p.slug}
                className="rule grid gap-8 py-12 lg:grid-cols-[1fr_2fr] lg:gap-16"
              >
                {/* Number + name column */}
                <div className="flex flex-col justify-between">
                  <div>
                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(80px, 11vw, 160px)",
                        lineHeight: 0.85,
                        color: "var(--accent)",
                        opacity: 0.5,
                        letterSpacing: "-0.03em",
                      }}
                    >
                      {p.n}
                    </p>
                    <h2
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3.5vw, 52px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                        marginTop: "8px",
                      }}
                    >
                      {p.name}
                    </h2>
                  </div>

                  {/* Sculptural visual */}
                  {visual && (
                    <div className="mt-6 max-w-[180px] hidden lg:block" aria-hidden="true">
                      <img
                        src={isDark ? visual.dark : visual.light}
                        alt={visual.alt}
                        loading="lazy"
                        className="w-full object-contain max-h-40"
                      />
                    </div>
                  )}
                </div>

                {/* Content column */}
                <div>
                  <p style={{ color: "var(--muted-fg)", fontSize: "16px", lineHeight: 1.7 }}>
                    {p.description}
                  </p>

                  <h3 className="label mt-7" style={{ color: "var(--muted-fg)" }}>Topics</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {p.topics.map((t) => (
                      <span
                        key={t}
                        style={{
                          display: "inline-block",
                          padding: "3px 10px",
                          border: "1.5px solid var(--border)",
                          color: "var(--muted-fg)",
                          fontFamily: "var(--font-mono)",
                          fontSize: "12px",
                        }}
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <h3
                    className="label mt-6"
                    style={{ color: "var(--muted-fg)" }}
                  >
                    Example activity ·{" "}
                    <span style={{ color: "var(--accent)", opacity: 0.8 }}>
                      {p.availability === "planned" ? "planned" : "available"}
                    </span>
                  </h3>
                  <p style={{ color: "var(--muted-fg)", fontSize: "15px", marginTop: "4px" }}>
                    {p.activities}
                  </p>

                  <p className="mt-5">
                    {p.eventCategory ? (
                      <Link
                        className="ulink"
                        to={`/events?category=${p.eventCategory}`}
                      >
                        See related events
                      </Link>
                    ) : (
                      <Link className="ulink" to="/contact">
                        Ask about this program
                      </Link>
                    )}
                  </p>

                  {/* Video assets for flagship programs */}
                  {p.slug === "cybersecurity-fundamentals" && (
                    <ScrollTriggeredScale delay={0.1} className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.securityShield}
                        withAccentCorner={true}
                        caption="Defensive Security Crest · Hand-drawn Animated Shield"
                        className="shadow-lg"
                      />
                    </ScrollTriggeredScale>
                  )}

                  {p.slug === "security-workshops" && (
                    <div className="mt-8 max-w-xl">
                      <AnimatedNotebook />
                    </div>
                  )}

                  {p.slug === "hackathons-builds" && (
                    <ScrollTriggeredScale delay={0.1} className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.geometricShapes}
                        withAccentCorner={true}
                        caption="Collaborative Prototyping · Dynamic Modular Assembly"
                        className="shadow-lg"
                      />
                    </ScrollTriggeredScale>
                  )}

                  {p.slug === "capture-the-flag" && (
                    <ScrollTriggeredScale delay={0.1} className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.ctfFlag}
                        withAccentCorner={true}
                        caption="Capture The Flag · Holographic Electric Blue Flag"
                        className="shadow-lg"
                      />
                    </ScrollTriggeredScale>
                  )}
                </div>
              </article>
            </RevealOnScroll>
          );
        })}
      </div>

      {/* ── LEARNING JOURNEY ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <h2 className="sr-only">Learning journey</h2>
        <ol
          className="flex flex-col md:flex-row md:flex-wrap"
          style={{ listStyle: "none", padding: 0 }}
        >
          {["Discover", "Learn", "Practice", "Compete", "Showcase"].map((s, i) => (
            <RevealOnScroll key={s} delay={i * 0.08}>
              <li
                className="py-3 pr-7"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(28px, 4.5vw, 64px)",
                  lineHeight: 1.0,
                  color: "var(--fg)",
                }}
              >
                {i > 0 && (
                  <span
                    aria-hidden="true"
                    className="mr-6 hidden md:inline"
                    style={{ color: "var(--accent)" }}
                  >
                    →
                  </span>
                )}
                {s}
              </li>
            </RevealOnScroll>
          ))}
        </ol>
      </section>

      <CTA title="Start somewhere." />
    </>
  );
}
