import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { MediaGallery } from "@/components/ui/media-gallery";
import { CTA } from "@/components/page";
import { facultyCoordinator } from "@/data/faculty";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";

/** Elegant portrait placeholder — monogram on textured background */
function PortraitPlaceholder({ name }: { name: string }) {
  const initial = name.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();
  return (
    <div
      className="relative flex h-full w-full items-end overflow-hidden p-8"
      style={{
        background: "var(--surface-muted)",
        backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 36px)",
        minHeight: "360px",
      }}
    >
      {/* Decorative geometric element */}
      <div
        className="pointer-events-none absolute top-6 right-6 size-20 opacity-20"
        aria-hidden="true"
        style={{ border: "2px solid var(--accent)", transform: "rotate(12deg)" }}
      />
      <span
        style={{
          fontFamily: "var(--font-serif)",
          fontSize: "clamp(72px, 10vw, 140px)",
          lineHeight: 0.9,
          color: "var(--accent)",
          opacity: 0.45,
          userSelect: "none",
        }}
        aria-hidden="true"
      >
        {initial}
      </span>
    </div>
  );
}

export default function FacultyCoordinatorPage() {
  usePageMeta(
    "Faculty Coordinator — Reskilll",
    "Dr. Shiv Charan is the Faculty Coordinator of Reskilll, guiding the student-led technology community."
  );

  const { theme } = useTheme();
  const isDark = theme === "dark";
  const f = facultyCoordinator;
  const [portraitBad, setPortraitBad] = useState(false);

  const hasGallery = f.gallery && f.gallery.length > 0;
  const hasIntro = !!f.introduction;
  const hasExpertise = f.expertiseAreas && f.expertiseAreas.length > 0;
  const hasMessage = !!f.messageToStudents;
  const hasDesignation = !!f.designation;
  const hasDepartment = !!f.department;

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderBottom: "1px solid var(--border)" }}
        aria-labelledby="faculty-name"
      >
        {/* Background decorative sculptural element */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/4 opacity-[0.07] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src={
              isDark
                ? "/assests/Reflective Geometric Molecular Sculpture.png"
                : "/assests/Cobalt Glass Geometric Sculpture.png"
            }
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.75fr] lg:gap-16 xl:gap-24 relative z-10">
          {/* Text column */}
          <div>
            <FadeReveal>
              <p className="label accent-bar" style={{ color: "var(--accent)" }}>
                Faculty Coordinator · Reskilll
              </p>
            </FadeReveal>

            <div className="mt-5">
              <LineReveal className="display" delay={0.05}>
                {f.name}
              </LineReveal>
            </div>

            {/* Designation / Department — only if confirmed */}
            {(hasDesignation || hasDepartment) && (
              <FadeReveal delay={0.3} className="mt-4 space-y-1">
                {hasDesignation && (
                  <p style={{ color: "var(--muted-fg)", fontSize: "15px" }}>{f.designation}</p>
                )}
                {hasDepartment && (
                  <p style={{ color: "var(--muted-fg)", fontSize: "15px" }}>{f.department}</p>
                )}
              </FadeReveal>
            )}

            <FadeReveal delay={0.35}>
              <p
                className="mt-3 text-sm uppercase tracking-widest font-bold"
                style={{ color: "var(--muted-fg)" }}
              >
                {f.title}
              </p>
            </FadeReveal>
          </div>

          {/* Portrait column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.2, 0.7, 0.2, 1], delay: 0.15 }}
          >
            <div
              style={{
                aspectRatio: "4/5",
                border: "1px solid var(--border)",
                overflow: "hidden",
              }}
            >
              {f.portrait && !portraitBad ? (
                <img
                  src={f.portrait.src}
                  alt={f.portrait.alt}
                  loading="eager"
                  className="h-full w-full object-cover object-top"
                  onError={() => setPortraitBad(true)}
                />
              ) : (
                <PortraitPlaceholder name={f.name} />
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── INTRODUCTION ──────────────────────────────────────────── */}
      {hasIntro && (
        <section
          className="section"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
          <div className="grid gap-[var(--gutter)] lg:grid-cols-[1fr_1.4fr]">
            <Reveal>
              <p className="label accent-bar">About</p>
              <h2 className="headline mt-4" style={{ color: "var(--fg)" }}>
                Introduction
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p style={{ color: "var(--muted-fg)", fontSize: "16px", lineHeight: 1.75 }}>
                {f.introduction}
              </p>
            </Reveal>
          </div>
        </section>
      )}

      {/* ── EXPERTISE AREAS ───────────────────────────────────────── */}
      {hasExpertise && (
        <section
          className="section"
          style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        >
          <Reveal>
            <p className="label accent-bar">Areas of expertise</p>
            <h2 className="headline mt-4" style={{ color: "var(--fg)" }}>
              Expertise.
            </h2>
          </Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {f.expertiseAreas!.map((area, i) => (
              <RevealOnScroll key={area} delay={i * 0.06}>
                <span
                  style={{
                    display: "inline-block",
                    padding: "6px 16px",
                    border: "1.5px solid var(--border)",
                    fontFamily: "var(--font-mono)",
                    fontSize: "13px",
                    color: "var(--fg)",
                  }}
                >
                  {area}
                </span>
              </RevealOnScroll>
            ))}
          </div>
        </section>
      )}

      {/* ── MESSAGE TO STUDENTS ───────────────────────────────────── */}
      {hasMessage && (
        <section
          className="section"
          style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        >
          <ScrollReveal>
            <p className="label accent-bar">Message to Students</p>
          </ScrollReveal>

          <Reveal delay={0.08}>
            <blockquote
              className="mt-8"
              style={{
                borderLeft: `4px solid var(--accent)`,
                paddingLeft: "clamp(20px, 3vw, 48px)",
                maxWidth: "72ch",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(22px, 2.8vw, 36px)",
                  lineHeight: 1.35,
                  color: "var(--fg)",
                  fontStyle: "italic",
                }}
              >
                "{f.messageToStudents}"
              </p>
              <footer
                className="mt-5"
                style={{ color: "var(--muted-fg)", fontSize: "14px", fontStyle: "normal" }}
              >
                — {f.name}, {f.title}
              </footer>
            </blockquote>
          </Reveal>
        </section>
      )}

      {/* ── GALLERY ───────────────────────────────────────────────── */}
      {hasGallery && (
        <section
          className="section"
          style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
        >
          <Reveal>
            <p className="label accent-bar">Photography</p>
            <h2 className="headline mt-3" style={{ color: "var(--fg)" }}>
              Moments.
            </h2>
          </Reveal>
          <div className="mt-10">
            <MediaGallery images={f.gallery!} layout="editorial" />
          </div>
        </section>
      )}

      {/* ── CLOSING ───────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <h2 className="headline" style={{ color: "var(--fg)" }}>
              Guided learning.
              <br />
              <em style={{ color: "var(--accent)" }}>Real experience.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="lead" style={{ maxWidth: "48ch" }}>
              Faculty coordination bridges institutional knowledge with student-led exploration.
              At Reskilll, guidance and independence work together — building a community where
              curiosity is encouraged and learning is taken seriously.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider no-underline transition-colors"
                style={{ color: "var(--accent)" }}
              >
                About Reskilll
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
              <Link
                to="/team"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider no-underline transition-colors"
                style={{ color: "var(--muted-fg)" }}
              >
                Meet the Team
                <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <CTA title="Your next chapter starts here." />
    </>
  );
}
