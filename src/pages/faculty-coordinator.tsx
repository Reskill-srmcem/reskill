import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { Reveal } from "@/components/ui/reveal";
import { ScrollReveal } from "@/components/ui/scroll-reveal";
import { MediaGallery } from "@/components/ui/media-gallery";
import { CTA } from "@/components/page";
import { facultyCoordinator } from "@/data/faculty";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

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
    "Faculty Coordinator — Reskilll Student Chapter",
    "Faculty Coordinator of Reskilll Student Chapter, guiding the student-led technology community at SRMCEM Lucknow."
  );

  const { theme } = useTheme();
  const isDark = theme === "dark";
  const f = facultyCoordinator;
  const heroConfig = isDark ? VIDEO_CONFIG.faculty.hero.dark : VIDEO_CONFIG.faculty.hero.light;
  const [portraitBad, setPortraitBad] = useState(false);

  const hasGallery = f.gallery && f.gallery.length > 0;
  const hasIntro = !!f.introduction;
  const hasExpertise = f.expertiseAreas && f.expertiseAreas.length > 0;
  const hasMessage = !!f.messageToStudents;
  const hasDesignation = !!f.designation;
  const hasDepartment = !!f.department;

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="px-[var(--gutter)] py-24 overflow-hidden"
        as="section"
        aria-labelledby="faculty-name"
      >
        {/* Annotation top-right */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>Faculty Coordinator</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Reskilll Student Chapter · SRMCEM</span>
        </div>

        {/* Floating accent — upper right */}
        <motion.img
          src={cut(isDark
            ? "Reflective Geometric Molecular Sculpture.png"
            : "Cobalt Glass Geometric Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden xl:block"
          style={{
            position: "absolute",
            right: "2%",
            top: "4%",
            width: "clamp(80px, 8vw, 120px)",
            opacity: isDark ? 0.3 : 0.2,
            zIndex: 15,
          }}
          initial={{ opacity: 0, scale: 0.7, rotate: -20 }}
          animate={{
            opacity: isDark ? 0.3 : 0.2,
            scale: 1,
            rotate: 0,
            y: [0, -12, 0],
          }}
          transition={{
            opacity: { duration: 0.9, delay: 0.4 },
            scale: { duration: 0.9, delay: 0.4 },
            rotate: { duration: 0.9, delay: 0.4 },
            y: { duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1.3 },
          }}
          draggable={false}
        />

        {/* Floating accent — lower left corner */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Neon Cybersecurity Lock.png"
            : "Chrome Orb with Blue Orbit Ring.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            left: "1%",
            bottom: "5%",
            width: "clamp(70px, 7vw, 100px)",
            opacity: isDark ? 0.28 : 0.15,
            zIndex: 15,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: isDark ? 0.28 : 0.15,
            scale: 1,
            y: [0, -10, 0],
            rotate: [0, 6, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.6 },
            scale: { duration: 0.8, delay: 0.6 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
            rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.6 },
          }}
          draggable={false}
        />

        <div className="grid items-start gap-12 lg:grid-cols-[1fr_0.75fr] lg:gap-16 xl:gap-24 relative z-20 w-full">
          {/* Text column */}
          <div>
            <FadeReveal>
              <p className="label accent-bar" style={{ color: "var(--accent)" }}>
                Faculty Coordinator · Reskilll Student Chapter
              </p>
            </FadeReveal>

            <div className="mt-5">
              <LineReveal className="display" delay={0.05}>
                <span id="faculty-name">{f.name}</span>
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

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          aria-hidden="true"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 32, background: "var(--accent)", opacity: 0.5 }}
          />
        </div>
      </VideoBackground>

      {/* ── INTRODUCTION ──────────────────────────────────────────── */}
      {hasIntro && (
        <section
          className="section relative overflow-hidden"
          style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        >
          {/* Floating accent for introduction section */}
          <motion.img
            src={cut(isDark
              ? "Glossy Blue Abstract Sculpture Landscape.png"
              : "Glossy Cobalt Bridge Sculpture.png")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none object-contain hidden lg:block"
            style={{
              position: "absolute",
              right: "3%",
              top: "50%",
              transform: "translateY(-50%)",
              width: "clamp(100px, 11vw, 160px)",
              opacity: isDark ? 0.3 : 0.18,
              zIndex: 0,
            }}
            animate={{ y: ["-50%", "calc(-50% - 14px)", "-50%"], rotate: [0, 3, 0] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            draggable={false}
          />

          <div className="relative z-10 grid gap-[var(--gutter)] lg:grid-cols-[0.4fr_1fr]">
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
          className="section-compact relative overflow-hidden"
          style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        >
          {/* Floating molecular sculpture — expertise section */}
          <motion.img
            src={cut(isDark
              ? "Neon Geometric Sci-Fi Sculpture.png"
              : "Geometric Blue and Orange Sculpture.png")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none object-contain hidden lg:block"
            style={{
              position: "absolute",
              right: "2%",
              bottom: "10%",
              width: "clamp(90px, 10vw, 140px)",
              opacity: isDark ? 0.38 : 0.22,
              zIndex: 0,
            }}
            animate={{ y: [0, -12, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
            draggable={false}
          />

          <div className="relative z-10">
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
                    data-cursor="interactive"
                    style={{
                      display: "inline-block",
                      padding: "6px 16px",
                      border: "1.5px solid var(--border)",
                      fontFamily: "var(--font-mono)",
                      fontSize: "13px",
                      color: "var(--fg)",
                      transition: "border-color 0.2s, color 0.2s",
                      cursor: "default",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--accent)";
                      (e.currentTarget as HTMLElement).style.color = "var(--accent)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
                      (e.currentTarget as HTMLElement).style.color = "var(--fg)";
                    }}
                  >
                    {area}
                  </span>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── MESSAGE TO STUDENTS ───────────────────────────────────── */}
      {hasMessage && (
        <section
          className="section-compact relative overflow-hidden"
          style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        >
          {/* Floating sculptural accent — quote section */}
          <motion.img
            src={cut(isDark
              ? "Futuristic Blue Helix Sculpture.png"
              : "Futuristic Blue Ribbon Sculpture.png")}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none select-none object-contain hidden lg:block"
            style={{
              position: "absolute",
              left: "2%",
              top: "50%",
              transform: "translateY(-50%)",
              width: "clamp(80px, 9vw, 130px)",
              opacity: isDark ? 0.35 : 0.2,
              zIndex: 0,
            }}
            animate={{ y: ["-50%", "calc(-50% - 10px)", "-50%"], rotate: [0, 2, 0] }}
            transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
            draggable={false}
          />

          <div className="relative z-10">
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
          </div>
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
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        {/* Floating accent — closing section */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Chrome Cube Sculpture.png"
            : "Floating Blue Chrome Glass Cube.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "4%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(100px, 12vw, 160px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: ["-50%", "calc(-50% - 16px)", "-50%"], rotate: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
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
                data-cursor="link"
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
                data-cursor="link"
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
