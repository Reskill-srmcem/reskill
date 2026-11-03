import { Link } from "react-router-dom";
import { CTA, PageHead } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { AnimatedNotebook } from "@/components/ui/animated-notebook";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";

// Crayon illustrations mapped to each program
const programIcons = [CrayonShield, CrayonLock, CrayonMagnify, CrayonTerminal, CrayonFlag, CrayonNetwork];

export default function ProgramsPage() {
  usePageMeta(
    "Programs — Reskilll",
    "Six long-term programs: fundamentals, workshops, aptitude, showcases, hackathons and CTFs."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <>
      <PageHead
        label="What we explore"
        a="Six ways"
        b="to level up."
        text="Choose a direction, develop practical skills, and turn curiosity into something you can demonstrate."
      />

      <div
        className="px-[var(--gutter)] pb-20"
        style={{ background: "var(--bg)" }}
      >
        {programs.map((p, idx) => {
          const Icon = programIcons[idx];
          return (
            <Reveal key={p.slug}>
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
                        opacity: 0.6,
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

                  {/* Dark mode: crayon illustration per program */}
                  {isDark && Icon && (
                    <div
                      className="pointer-events-none mt-6 opacity-35"
                      aria-hidden="true"
                    >
                      <Icon className="h-16 w-16" />
                    </div>
                  )}
                </div>

                {/* Content column */}
                <div>
                  <p style={{ color: "var(--muted-fg)", fontSize: "16px", lineHeight: 1.7 }}>
                    {p.description}
                  </p>

                  <h3
                    className="label mt-7"
                    style={{ color: "var(--muted-fg)" }}
                  >
                    Topics
                  </h3>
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
                  <p
                    style={{
                      color: "var(--muted-fg)",
                      fontSize: "15px",
                      marginTop: "4px",
                    }}
                  >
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

                  {/* Flagship Program Visual Assets */}
                  {p.slug === "cybersecurity-fundamentals" && (
                    <div className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.securityShield}
                        withAccentCorner={true}
                        caption="Defensive Security Crest · Hand-drawn Animated Shield"
                        className="shadow-lg"
                      />
                    </div>
                  )}

                  {p.slug === "security-workshops" && (
                    <div className="mt-8 max-w-xl">
                      <AnimatedNotebook />
                    </div>
                  )}

                  {p.slug === "hackathons-builds" && (
                    <div className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.geometricShapes}
                        withAccentCorner={true}
                        caption="Collaborative Prototyping · Dynamic Modular Assembly"
                        className="shadow-lg"
                      />
                    </div>
                  )}

                  {p.slug === "capture-the-flag" && (
                    <div className="mt-8 max-w-xl">
                      <ThemeAwareVideo
                        asset={MEDIA_ASSETS.ctfFlag}
                        withAccentCorner={true}
                        caption="Capture The Flag · Holographic Electric Blue Flag"
                        className="shadow-lg"
                      />
                    </div>
                  )}
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>

      {/* Learning journey strip */}
      <section
        className="section"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
        }}
      >
        <h2 className="sr-only">Learning journey</h2>
        <ol
          className="flex flex-col md:flex-row md:flex-wrap"
          style={{ listStyle: "none", padding: 0 }}
        >
          {["Discover", "Learn", "Practice", "Compete", "Showcase"].map((s, i) => (
            <li
              key={s}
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
          ))}
        </ol>
      </section>

      <CTA title="Start somewhere." />
    </>
  );
}
