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
      <PageHead
        label="The people behind the community"
        a="Eight roles."
        b="One community."
        text="Meet the team building the spaces, experiences, and opportunities that help students learn by doing."
      />

      {/* ── FEATURED: LEAD + CAMPUS AMBASSADOR ─────────────────── */}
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
                    <p className="label" style={{ color: "var(--accent)" }}>{lead.role}</p>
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
                      {lead.name ?? <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>Name awaiting confirmation</span>}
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
                    lineHeight: 1.0,
                    letterSpacing: "-0.015em",
                    color: "var(--fg)",
                  }}
                >
                  {ambassador.name ?? <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>Name awaiting confirmation</span>}
                </h2>
                <ul
                  className="mt-3 space-y-1"
                  style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "14px" }}
                >
                  {ambassador.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        )}
      </section>

      {/* ── EDITORIAL SECTION HEADER ───────────────────────────── */}
      <div
        className="px-[var(--gutter)] py-10"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)", borderBottom: "1px solid var(--border)" }}
      >
        <ScrollReveal>
          <p className="label">Core Team</p>
          <h2
            className="mt-2"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "clamp(28px, 4vw, 56px)",
              lineHeight: 1.0,
              color: "var(--fg)",
            }}
          >
            Leads & specialists.
          </h2>
        </ScrollReveal>
      </div>

      {/* ── REMAINING SIX MEMBERS ─────────────────────────────── */}
      <div
        className="grid gap-x-6 gap-y-16 px-[var(--gutter)] pb-24 pt-12 lg:grid-cols-12"
        style={{ background: "var(--bg)" }}
      >
        {rest.map((m, i) => (
          <Reveal
            key={m.role}
            className={cn("group", m.className, i % 2 && "max-lg:ml-[8vw]")}
            delay={i * 0.06}
          >
            <article>
              <ResponsiveImage
                src={m.photo?.src}
                alt={m.photo?.alt ?? `Portrait of ${m.name ?? m.role}`}
                ratio={m.ratio}
                label={m.name?.[0] ?? "?"}
              />
              <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                {isDark && i === rest.length - 1 && (
                  <div className="pointer-events-none mb-2 opacity-40" aria-hidden="true">
                    <CrayonFlag className="h-8 w-6" />
                  </div>
                )}
                <p className="label">{m.role}</p>
                <h3
                  className="mt-1.5"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(28px, 3.5vw, 52px)",
                    lineHeight: 1.0,
                    letterSpacing: "-0.015em",
                    color: "var(--fg)",
                  }}
                >
                  {m.name ?? <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>Name awaiting confirmation</span>}
                </h3>
                <ul
                  className="mt-3 space-y-1"
                  style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "14px" }}
                >
                  {m.responsibilities.map((r) => <li key={r}>{r}</li>)}
                </ul>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* ── FACULTY COORDINATOR PREVIEW ───────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Faculty Coordinator"
      >
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="label" style={{ color: "var(--accent)" }}>Under the guidance of</p>
            <h2
              className="mt-3"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 4.5vw, 64px)",
                lineHeight: 1.0,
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
                View faculty profile
              </Link>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <motion.div
              className="overflow-hidden"
              style={{
                aspectRatio: "4/5",
                maxWidth: "320px",
                background: "var(--surface-muted)",
                border: "1px solid var(--border)",
                backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 36px)",
              }}
              whileHover={{ scale: 1.01 }}
              transition={{ duration: 0.3 }}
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
            </motion.div>
          </Reveal>
        </div>
      </section>

      <CTA title="Join in." />
    </>
  );
}
