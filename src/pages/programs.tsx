import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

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

const programPanelConfig: Record<string, { config: typeof VIDEO_CONFIG.programs.cybersecurity; caption: string }> = {
  "cybersecurity-fundamentals": {
    config: VIDEO_CONFIG.programs.cybersecurity,
    caption: "Defensive Security Crest · Animated Shield",
  },
  "security-workshops": {
    config: VIDEO_CONFIG.programs.cyber_network,
    caption: "Cyber Network Mesh · Guided Lab Systems",
  },
  "reasoning-aptitude": {
    config: VIDEO_CONFIG.programs.reasoning,
    caption: "Geometric Studio Forms · Analytical Practice",
  },
  "webinars-showcases": {
    config: VIDEO_CONFIG.programs.webinars,
    caption: "Abstract Shapes Assembling · Knowledge Exchange",
  },
  "hackathons-builds": {
    config: VIDEO_CONFIG.programs.hackathons,
    caption: "Collaborative Prototyping · Modular Assembly",
  },
  "capture-the-flag": {
    config: VIDEO_CONFIG.programs.ctf,
    caption: "Capture The Flag · Competitive Security",
  },
};

export default function ProgramsPage() {
  usePageMeta(
    "Programs — Reskilll Student Chapter",
    "Six program tracks — cybersecurity fundamentals, workshops, reasoning & aptitude, webinars, hackathons and CTFs."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = VIDEO_CONFIG.programs.hero;

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        className="section-hero flex items-center"
        as="section"
        aria-label="Programs"
      >
        <div
          className="pointer-events-none absolute top-5 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "#D6FF65" }}>
            6 Tracks
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "rgba(241,240,234,0.65)" }}>
            Practical · Competitive · Applied
          </span>
        </div>

        <div className="section-inner relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-3xl">
            <FadeReveal immediate>
              <p className="label accent-bar">What we explore</p>
            </FadeReveal>
            <h1 className="mt-2.5" aria-label="Six ways to level up.">
              <LineReveal immediate className="display-xl" delay={0}>Six ways</LineReveal>
              <LineReveal
                immediate
                className="display-xl"
                style={{ color: isDark ? "#D6FF65" : "var(--accent)", fontStyle: "italic" }}
                delay={0.06}
              >
                to level up.
              </LineReveal>
            </h1>
            <FadeReveal immediate delay={0.12}>
              <p className="lead" style={{ maxWidth: "54ch", color: "rgba(241,240,234,0.8)" }}>
                Every program at Reskilll is designed around doing rather than observing.
                Pick a direction, develop practical skills, and build something you can demonstrate.
              </p>
            </FadeReveal>

            <FadeReveal immediate delay={0.18}>
              <nav aria-label="Program tracks" className="mt-6 flex flex-wrap gap-2">
                {programs.map((p) => (
                  <a
                    key={p.slug}
                    href={`#${p.slug}`}
                    className="inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs font-bold uppercase tracking-wider no-underline border transition-colors hover:border-[#D6FF65] hover:text-[#D6FF65]"
                    style={{ borderColor: "var(--border)", color: "rgba(241,240,234,0.8)", background: "rgba(20,22,25,0.6)" }}
                  >
                    {p.n < 10 ? `0${p.n}` : p.n} {p.name.split(" ")[0]}
                  </a>
                ))}
              </nav>
            </FadeReveal>
          </div>

          <div className="relative hidden lg:flex justify-center">
            <img
              src={isDark ? cut("Futuristic Cobalt and Lime Glass Vortex.png") : cut("Exploded Chrome and Cobalt Glass Sculpture.png")}
              alt=""
              loading="eager"
              draggable={false}
              className="w-full object-contain select-none animate-float-a"
              style={{
                maxHeight: "380px",
                filter: "drop-shadow(0 0 46px rgba(85,112,255,0.35)) drop-shadow(0 22px 54px rgba(0,0,0,0.7))",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </VideoBackground>

      {/* ── PROGRAM LISTING ──────────────────────────────────────── */}
      <div
        className="px-[var(--gutter)] py-8 sm:py-12"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        <div className="section-inner">
          {programs.map((p, idx) => {
            const visual = programVisuals[p.slug];
            const panel = programPanelConfig[p.slug];

            return (
              <RevealOnScroll key={p.slug} delay={0.04}>
                <article
                  id={p.slug}
                  className={cn(
                    "grid gap-8 py-10 sm:py-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-12 items-start",
                    idx > 0 && "rule"
                  )}
                >
                  {/* Left column: number + title + sculptural accent kept cohesive */}
                  <div className="flex flex-col gap-5">
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(54px, 6.5vw, 92px)",
                          lineHeight: 0.85,
                          color: "var(--accent)",
                          opacity: 0.65,
                          letterSpacing: "-0.03em",
                        }}
                      >
                        0{p.n}
                      </p>
                      <h2
                        className="mt-2"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(28px, 3.2vw, 44px)",
                          lineHeight: 1.06,
                          letterSpacing: "-0.015em",
                          color: "var(--fg)",
                        }}
                      >
                        {p.name}
                      </h2>
                    </div>

                    {visual && (
                      <div className="hidden lg:flex items-center justify-start pt-2" aria-hidden="true" data-cursor="image">
                        <img
                          src={isDark ? visual.dark : visual.light}
                          alt={visual.alt}
                          loading="lazy"
                          draggable={false}
                          className="object-contain select-none animate-float-b"
                          style={{
                            maxWidth: "230px",
                            maxHeight: "200px",
                            filter: "drop-shadow(0 16px 40px rgba(0,0,0,0.6))",
                          }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Content column */}
                  <div>
                    {p.intro && (
                      <p style={{ color: "var(--fg)", fontSize: "17px", lineHeight: 1.7, maxWidth: "64ch" }}>
                        {p.intro}
                      </p>
                    )}

                    <p className="mt-3" style={{ color: "var(--muted-fg)", fontSize: "15px", lineHeight: 1.7, maxWidth: "64ch" }}>
                      {p.description}
                    </p>

                    {p.whyItMatters && (
                      <div className="mt-5 pl-4" style={{ borderLeft: "2px solid var(--accent)" }}>
                        <p className="label" style={{ color: isDark ? "#7C92FF" : "var(--accent)", marginBottom: "4px" }}>
                          Why it matters
                        </p>
                        <p style={{ color: "var(--muted-fg)", fontSize: "14px", lineHeight: 1.68 }}>{p.whyItMatters}</p>
                      </div>
                    )}

                    {p.whatYouExplore && p.whatYouExplore.length > 0 && (
                      <div className="mt-6">
                        <h3 className="label" style={{ color: "var(--muted-fg)" }}>What you explore</h3>
                        <ul className="mt-2.5 space-y-1.5" style={{ listStyle: "none", padding: 0 }}>
                          {p.whatYouExplore.map((item) => (
                            <li key={item} className="flex items-start gap-2.5" style={{ color: "var(--muted-fg)", fontSize: "14px", lineHeight: 1.6 }}>
                              <span style={{ color: "var(--accent)", flexShrink: 0 }}>→</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <h3 className="label mt-6" style={{ color: "var(--muted-fg)" }}>Topics</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {p.topics.map((t) => (
                        <span
                          key={t}
                          style={{
                            display: "inline-block",
                            padding: "3px 10px",
                            border: "1px solid var(--border)",
                            color: "var(--muted-fg)",
                            fontFamily: "var(--font-mono)",
                            fontSize: "12px",
                          }}
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    {p.approach && (
                      <div className="mt-5">
                        <h3 className="label" style={{ color: "var(--muted-fg)" }}>Learning approach</h3>
                        <p className="mt-1.5" style={{ color: "var(--muted-fg)", fontSize: "14px", lineHeight: 1.68 }}>{p.approach}</p>
                      </div>
                    )}

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--border)]">
                      <div>
                        <p className="label" style={{ color: "var(--muted-fg)" }}>
                          Format · <span style={{ color: isDark ? "#D6FF65" : "var(--accent)" }}>{p.availability}</span>
                        </p>
                        <p style={{ color: "var(--fg)", fontSize: "14px", marginTop: "2px" }}>{p.activities}</p>
                      </div>

                      {p.eventCategory ? (
                        <Link className="ulink shrink-0" data-cursor="link" to={`/events?category=${p.eventCategory}`}>
                          See related events
                        </Link>
                      ) : (
                        <Link className="ulink shrink-0" data-cursor="link" to="/contact">
                          Ask about this program
                        </Link>
                      )}
                    </div>

                    {panel && (
                      <ScrollTriggeredScale delay={0.08} className="mt-6 max-w-xl">
                        <VideoPanel
                          config={panel.config}
                          withCornerAccents
                          caption={panel.caption}
                          aspectRatio="16/9"
                        />
                      </ScrollTriggeredScale>
                    )}
                  </div>
                </article>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>

      {/* ── LEARNING JOURNEY ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="section-inner">
          <FadeReveal>
            <p className="label accent-bar">Your path</p>
            <h2 className="headline mt-2.5" style={{ color: "var(--fg)" }}>
              The learning journey.
            </h2>
            <p className="lead" style={{ maxWidth: "52ch" }}>
              Every program follows a natural progression — from first exposure through to practiced ability and public demonstration.
            </p>
          </FadeReveal>

          <ol
            className="mt-7 flex flex-col sm:flex-row sm:flex-wrap gap-y-2"
            style={{ listStyle: "none", padding: 0 }}
          >
            {["Discover", "Learn", "Practice", "Compete", "Showcase"].map((s, i) => (
              <RevealOnScroll key={s} delay={i * 0.06}>
                <li
                  className="py-2 pr-6"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(26px, 3.8vw, 52px)",
                    lineHeight: 1.05,
                    color: "var(--fg)",
                  }}
                >
                  {i > 0 && (
                    <span aria-hidden="true" className="mr-5 hidden sm:inline" style={{ color: "var(--accent)" }}>
                      →
                    </span>
                  )}
                  {s}
                </li>
              </RevealOnScroll>
            ))}
          </ol>
        </div>
      </section>

      <CTA title="Start somewhere." />
    </>
  );
}
