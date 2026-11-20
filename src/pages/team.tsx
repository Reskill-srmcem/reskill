import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CTA, PageHead } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { ResponsiveImage } from "@/components/ui/image";
import { CrayonFlag, CrayonShield } from "@/components/ui/handdrawn";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";

export default function TeamPage() {
  usePageMeta(
    "Leadership Team — Reskilll",
    "Meet the eight-person leadership team building Reskilll."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const lead = team.find((m) => m.featured);
  const ambassador = team.find((m) => m.role === "Campus Ambassador");
  const rest = team.filter((m) => !m.featured && m.role !== "Campus Ambassador");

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
            <p className="label accent-bar">The people behind the community</p>
          </FadeReveal>
          <div className="mt-6">
            <LineReveal className="display" delay={0}>
              Eight roles.
            </LineReveal>
            <LineReveal
              className="display"
              style={{ color: "var(--accent)", fontStyle: "italic" }}
              delay={0.1}
            >
              One community.
            </LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              Meet the team building the spaces, experiences, and opportunities
              that help students learn by doing.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* ── FEATURED: LEAD + CAMPUS AMBASSADOR ───────────────────── */}
      <section
        className="grid gap-x-6 gap-y-16 px-[var(--gutter)] pb-12 pt-4 lg:grid-cols-12"
        style={{ background: "var(--bg)" }}
        aria-label="Featured leadership"
      >
        {/* Lead — prominent */}
        {lead && (
          <Reveal className={cn("group", lead.className)}>
            <article>
              <ResponsiveImage
                src={lead.photo?.src}
                alt={lead.photo?.alt ?? `Portrait of ${lead.name}`}
                ratio={lead.ratio}
                label={lead.name?.[0] ?? "S"}
              />
              <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                {isDark && (
                  <div className="pointer-events-none mb-2 opacity-40" aria-hidden="true">
                    <CrayonShield className="h-8 w-7" />
                  </div>
                )}
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="label accent-bar" style={{ color: "var(--accent)" }}>{lead.role}</p>
                    <h2
                      className="mt-1.5"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(36px, 5vw, 72px)",
                        lineHeight: 1.0,
                        letterSpacing: "-0.015em",
                        color: "var(--fg)",
                      }}
                    >
                      {lead.name ?? (
                        <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                          Name awaiting confirmation
                        </span>
                      )}
                    </h2>
                  </div>
                  {/* Decorative accent mark */}
                  <span
                    className="hidden shrink-0 text-5xl opacity-20 lg:block"
                    style={{ fontFamily: "var(--font-serif)", color: "var(--accent)", lineHeight: 1 }}
                    aria-hidden="true"
                  >
                    ◆
                  </span>
                </div>
                <ul
                  className="mt-3 space-y-1"
                  style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "14px" }}
                >
                  {lead.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        )}

        {/* Campus Ambassador — secondary position */}
        {ambassador && (
          <Reveal className={cn("group", ambassador.className)}>
            <article>
              <ResponsiveImage
                src={ambassador.photo?.src}
                alt={ambassador.photo?.alt ?? `Portrait of ${ambassador.name}`}
                ratio={ambassador.ratio}
                label={ambassador.name?.[0] ?? "H"}
              />
              <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                <p className="label">{ambassador.role}</p>
                <h2
                  className="mt-1.5"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(28px, 3.5vw, 48px)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.01em",
                    color: "var(--fg)",
                  }}
                >
                  {ambassador.name ?? (
                    <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                      Name awaiting confirmation
                    </span>
                  )}
                </h2>
                <ul
                  className="mt-2 space-y-1"
                  style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "13px" }}
                >
                  {ambassador.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        )}
      </section>

      {/* ── REMAINING TEAM ───────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Core team"
      >
        <FadeReveal>
          <p className="label accent-bar">Core team</p>
        </FadeReveal>

        <div className="mt-10 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((member, i) => (
            <RevealOnScroll key={member.role} delay={i * 0.07}>
              <article className="group">
                <div
                  style={{
                    aspectRatio: "4/5",
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                    overflow: "hidden",
                    backgroundImage:
                      "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
                  }}
                >
                  {member.photo && (
                    <img
                      src={member.photo.src}
                      alt={member.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                </div>
                <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                  <p className="label" style={{ color: "var(--muted-fg)" }}>{member.role}</p>
                  <p
                    className="mt-1"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2.5vw, 32px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {member.name ?? (
                      <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                        To be announced
                      </span>
                    )}
                  </p>
                </div>
              </article>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── FACULTY COORDINATOR ──────────────────────────────────── */}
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
                backgroundImage:
                  "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
              }}
            >
              {facultyCoordinator.portrait && (
                <img
                  src={facultyCoordinator.portrait.src}
                  alt={facultyCoordinator.portrait.alt}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display = "none";
                  }}
                />
              )}
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="label accent-bar" style={{ color: "var(--accent)" }}>Under the guidance of</p>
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

      <CTA title="Join in." />
    </>
  );
}
