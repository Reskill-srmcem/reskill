import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CTA } from "@/components/page";
import { CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { AnimatedNotebook } from "@/components/ui/animated-notebook";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

// Crayon illustrations mapped to each program
const programIcons = [CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork];

// Editorial sculptural images for each program
const programVisuals: Record<string, { light: string; dark: string; alt: string }> = {
  "cybersecurity-fundamentals": {
    light: cut("Futuristic Chrome Shield Emblem.png"),
    dark: cut("Futuristic Neon Cybersecurity Lock.png"),
    alt: "Cybersecurity shield emblem",
  },
  "security-workshops": {
    light: cut("Cobalt Glass Geometric Sculpture.png"),
    dark: cut("Neon Geometric Sci-Fi Sculpture.png"),
    alt: "Abstract geometric sculpture representing structured learning",
  },
  "reasoning-aptitude": {
    light: cut("Glossy Geometric Progression Sculpture.png"),
    dark: cut("Reflective Geometric Molecular Sculpture.png"),
    alt: "Geometric progression sculpture",
  },
  "webinars-showcases": {
    light: cut("Glossy Blue Ring with Chrome Sphere.png"),
    dark: cut("Glowing Blue Network Globe.png"),
    alt: "Abstract sphere representing presentations and webinars",
  },
  "hackathons-builds": {
    light: cut("Geometric Blue and Orange Sculpture.png"),
    dark: cut("Orbiting Forms in Blue and Orange.png"),
    alt: "Abstract geometric forms representing collaborative building",
  },
  "capture-the-flag": {
    light: cut("Futuristic Blue Ribbon Sculpture.png"),
    dark: cut("Neon Lime Network Lattice.png"),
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
        className="section-hero relative"
        style={{ background: "var(--bg)", overflow: "visible" }}
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 mesh-bg-blue" aria-hidden="true" />

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.55fr]" style={{ overflow: "visible" }}>
          <div className="max-w-3xl">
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

          {/* Hero floating object */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
            <motion.img
              src={isDark ? cut("Futuristic Cobalt and Lime Glass Vortex.png") : cut("Exploded Chrome and Cobalt Glass Sculpture.png")}
              alt=""
              loading="eager"
              draggable={false}
              className="w-full object-contain select-none"
              style={{
                maxHeight: "420px",
                filter: isDark
                  ? "drop-shadow(0 0 50px rgba(85,112,255,0.35)) drop-shadow(0 24px 64px rgba(0,0,0,0.7))"
                  : "drop-shadow(0 0 30px rgba(33,75,255,0.18)) drop-shadow(0 20px 56px rgba(0,0,0,0.14))",
              }}
              animate={{ y: [0, -14, -4, 0], rotate: [0, 1.5, -0.8, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
          </div>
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
                className="rule grid gap-8 py-10 lg:grid-cols-[1fr_2fr] lg:gap-16"
              >
                {/* Number + name + floating visual column */}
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

                  {/* Sculptural floating visual — no box, just the object */}
                  {visual && (
                    <div className="mt-6 hidden lg:flex items-center justify-start" aria-hidden="true" data-cursor="image" style={{ overflow: "visible" }}>
                      <motion.img
                        src={isDark ? visual.dark : visual.light}
                        alt={visual.alt}
                        loading="lazy"
                        draggable={false}
                        className="object-contain select-none"
                        style={{
                          maxWidth: "280px",
                          maxHeight: "240px",
                          filter: isDark
                            ? "drop-shadow(0 16px 48px rgba(0,0,0,0.6))"
                            : "drop-shadow(0 12px 36px rgba(0,0,0,0.16))",
                        }}
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 7 + idx, repeat: Infinity, ease: "easeInOut", delay: idx * 0.5 }}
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
                        data-cursor="link"
                        to={`/events?category=${p.eventCategory}`}
                      >
                        See related events
                      </Link>
                    ) : (
                      <Link className="ulink" data-cursor="link" to="/contact">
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
