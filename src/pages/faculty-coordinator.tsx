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

// Animation variants
const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};
const heroItem = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
};
const portraitReveal = {
  hidden: { opacity: 0, scale: 0.97, y: 24 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.9, ease: [0.2, 0.7, 0.2, 1] as const, delay: 0.15 } },
};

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
        style={{
          border: "2px solid var(--accent)",
          borderRadius: "0",
          transform: "rotate(12deg)",
        }}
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
        {/* Background decorative shape */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full opacity-5"
          style={{ background: "var(--accent)" }}
          aria-hidden="true"
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.75fr] lg:gap-16 xl:gap-24">
          {/* Text column */}
          <motion.div variants={heroContainer} initial="hidden" animate="show">
            <motion.p
              variants={heroItem}
              className="label"
              style={{ color: "var(--accent)" }}
            >
              Faculty Coordinator · Reskilll
            </motion.p>

            <motion.h1
              id="faculty-name"
              variants={heroItem}
              className="display mt-5"
              style={{ color: "var(--fg)" }}
            >
              {f.name}
            </motion.h1>

            {/* Designation / Department — only if confirmed */}
            {(hasDesignation || hasDepartment) && (
              <motion.div variants={heroItem} className="mt-4 space-y-1">
                {hasDesignation && (
                  <p style={{ color: "var(--muted-fg)", fontSize: "15px" }}>{f.designation}</p>
                )}
                {hasDepartment && (
                  <p style={{ color: "var(--muted-fg)", fontSize: "15px" }}>{f.department}</p>
                )}
              </motion.div>
            )}

            {/* Decorative rule */}
            <motion.div
              variants={heroItem}
              className="mt-8 h-px w-24"
              style={{ background: "var(--accent)", opacity: 0.5 }}
              aria-hidden="true"
            />

            {/* Role badge */}
            <motion.div variants={heroItem} className="mt-6">
              <span
                className="inline-block px-3 py-1.5 text-xs font-bold uppercase tracking-widest"
                style={{
                  background: isDark ? "rgba(108,131,255,0.12)" : "rgba(33,75,255,0.08)",
                  color: "var(--accent)",
                  border: "1px solid var(--accent)",
                  borderRadius: 0,
                  opacity: 0.85,
                }}
              >
                Faculty Coordinator
              </span>
            </motion.div>

            {/* Introduction — only if content is verified */}
            {hasIntro && (
              <motion.p
                variants={heroItem}
                className="lead mt-8"
                style={{ maxWidth: "52ch" }}
              >
                {f.introduction}
              </motion.p>
            )}
          </motion.div>

          {/* Portrait column */}
          <motion.div
            variants={portraitReveal}
            initial="hidden"
            animate="show"
            className="w-full"
          >
            <div
              className="overflow-hidden"
              style={{
                border: "1px solid var(--border)",
                aspectRatio: "4 / 5",
                maxWidth: "420px",
              }}
            >
              {f.portrait && !portraitBad ? (
                <img
                  src={f.portrait.src}
                  alt={f.portrait.alt}
                  loading="eager"
                  onError={() => setPortraitBad(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <PortraitPlaceholder name={f.name} />
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── EXPERTISE ──────────────────────────────────────────────── */}
      {hasExpertise && (
        <section
          className="section"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
          <ScrollReveal>
            <p className="label">Areas of Expertise</p>
          </ScrollReveal>
          <div className="mt-6 flex flex-wrap gap-3">
            {f.expertiseAreas!.map((area) => (
              <ScrollReveal key={area} delay={0.05}>
                <span
                  className="inline-block px-4 py-2 text-sm font-medium"
                  style={{
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                    color: "var(--fg)",
                  }}
                >
                  {area}
                </span>
              </ScrollReveal>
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
            <p className="label">Message to Students</p>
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
            <p className="label">Photography</p>
            <h2
              className="headline mt-3"
              style={{ color: "var(--fg)" }}
            >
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
