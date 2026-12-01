import { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { CTA } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { CrayonShield } from "@/components/ui/handdrawn";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { team } from "@/data/team";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import type { TeamMember } from "@/types";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

// Category tabs
type CategoryTab = "all" | "executive" | "creative" | "tech" | "comms";

const CATEGORY_MAP: Record<CategoryTab, string[]> = {
  all: team.map((m) => m.id),
  executive: ["saumya-singh", "harsh-singh"],
  creative: ["chitransh-singh-rathaur", "anushka-yadav"],
  tech: ["arpit-upadhyaya", "aryan-rai"],
  comms: ["somya-rai", "shreya-srivastav", "gaurav-kumar"],
};

export default function TeamPage() {
  usePageMeta(
    "Leadership Team — Reskilll Student Chapter",
    "Meet the nine leaders building the Reskilll Student Chapter at SRMCEM Lucknow."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.team.hero.dark : VIDEO_CONFIG.team.hero.light;

  const [activeTab, setActiveTab] = useState<CategoryTab>("all");
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedMember(null);
      } else if (e.key === "ArrowRight" && selectedMember) {
        const idx = team.findIndex((m) => m.id === selectedMember.id);
        const next = team[(idx + 1) % team.length];
        setSelectedMember(next);
      } else if (e.key === "ArrowLeft" && selectedMember) {
        const idx = team.findIndex((m) => m.id === selectedMember.id);
        const prev = team[(idx - 1 + team.length) % team.length];
        setSelectedMember(prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedMember]);

  const lead = team.find((m) => m.id === "saumya-singh")!;
  const ambassador = team.find((m) => m.id === "harsh-singh")!;
  const creativeLead = team.find((m) => m.id === "chitransh-singh-rathaur")!;
  const creativeCoLead = team.find((m) => m.id === "anushka-yadav")!;
  const rest = team.filter(
    (m) =>
      m.id !== "saumya-singh" &&
      m.id !== "harsh-singh" &&
      m.id !== "chitransh-singh-rathaur" &&
      m.id !== "anushka-yadav"
  );

  const filteredMembers = team.filter((m) => CATEGORY_MAP[activeTab].includes(m.id));

  return (
    <>
      {/* ── CINEMATIC HERO + EDITORIAL INTRODUCTION ──────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="px-[var(--gutter)] py-20 lg:py-28 overflow-hidden"
        as="section"
      >
        {/* Top Annotation */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span
            className="font-mono text-[10px] tracking-widest uppercase font-medium"
            style={{ color: "var(--accent)" }}
          >
            Leadership Studio · 2024–25
          </span>
          <span
            className="font-mono text-[10px] tracking-widest uppercase"
            style={{ color: "var(--muted-fg)", opacity: 0.7 }}
          >
            SRMCEM · Lucknow · 9 Roles
          </span>
        </div>

        {/* Large floating sculptural element — right side */}
        <motion.img
          src={cut(
            isDark
              ? "Futuristic Cobalt and Lime Glass Vortex.png"
              : "Glossy Blue Abstract Sculpture Landscape.png"
          )}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "-4%",
            top: "45%",
            transform: "translateY(-50%)",
            width: "clamp(300px, 32vw, 520px)",
            opacity: isDark ? 0.2 : 0.15,
            zIndex: 15,
          }}
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.2 : 0.15,
            x: 0,
            scale: 1,
            y: ["-50%", "calc(-50% - 16px)", "-50%"],
            rotate: [0, 1.5, 0],
          }}
          transition={{
            opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
            rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
          }}
          draggable={false}
        />

        <div className="relative z-20 w-full max-w-7xl mx-auto">
          {/* Page heading */}
          <div className="max-w-3xl">
            <FadeReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-5 rounded-full border border-[var(--border)] bg-[var(--surface)]/70 backdrop-blur-sm">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted-fg)]">
                  The Leadership Collective
                </span>
              </div>
            </FadeReveal>

            <div>
              <LineReveal className="display" delay={0}>
                Nine disciplines.
              </LineReveal>
              <LineReveal
                className="display"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" }}
              >
                One shared standard.
              </LineReveal>
            </div>

            <FadeReveal delay={0.25}>
              <p
                className="lead mt-6 text-base sm:text-lg"
                style={{ maxWidth: "56ch", color: "var(--muted-fg)", lineHeight: 1.7 }}
              >
                The strategists, designers, engineers, and coordinators building the Reskilll Student
                Chapter at SRMCEM Lucknow. We believe student technology communities should feel
                ambitious, well-designed, and grounded in real execution.
              </p>
            </FadeReveal>

            {/* Quick Filter Navigation */}
            <FadeReveal delay={0.35}>
              <div className="mt-8 flex flex-wrap gap-2 pt-4 border-t border-[var(--border)]/60">
                {(
                  [
                    { id: "all", label: "All Members (9)" },
                    { id: "executive", label: "Executive (2)" },
                    { id: "creative", label: "Creative Studio (2)" },
                    { id: "tech", label: "Tech & Ops (2)" },
                    { id: "comms", label: "Comms & PR (3)" },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "px-3.5 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-200 rounded-sm cursor-pointer",
                      activeTab === tab.id
                        ? "bg-[var(--fg)] text-[var(--bg)] font-semibold shadow-sm"
                        : "bg-[var(--surface)]/60 text-[var(--muted-fg)] hover:text-[var(--fg)] border border-[var(--border)] hover:border-[var(--accent)]"
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </FadeReveal>
          </div>

          {/* ── CHAPTER LEAD & AMBASSADOR HERO COMPOSITION ──────────── */}
          <div className="mt-14 pt-8 border-t border-[var(--border)] grid gap-8 lg:grid-cols-12 lg:items-end">
            {/* Saumya Singh — Chapter Lead Feature */}
            <Reveal className="lg:col-span-7">
              <article
                onClick={() => setSelectedMember(lead)}
                className="group relative cursor-pointer block rounded-sm p-6 sm:p-8 transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(244,242,236,0.95) 100%)",
                  border: "1px solid var(--border)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
                }}
              >
                <div className="grid sm:grid-cols-12 gap-6 items-end">
                  {/* Portrait Column */}
                  <div className="sm:col-span-6 relative flex items-end justify-center overflow-hidden rounded-sm min-h-[340px] sm:min-h-[420px] bg-gradient-to-t from-[var(--surface-muted)] to-transparent">
                    {/* Background Monogram */}
                    <span
                      className="absolute inset-0 flex items-center justify-center font-serif text-[180px] select-none pointer-events-none opacity-[0.07] text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      S
                    </span>
                    {/* Cutout Portrait */}
                    <picture className="relative z-10 w-full flex items-end justify-center">
                      <source srcSet={lead.photo.webp} type="image/webp" />
                      <img
                        src={lead.photo.src}
                        alt={lead.photo.alt}
                        loading="eager"
                        className="max-h-[380px] sm:max-h-[420px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_15px_25px_rgba(0,0,0,0.12)]"
                      />
                    </picture>
                  </div>

                  {/* Details Column */}
                  <div className="sm:col-span-6 flex flex-col justify-between h-full pt-4 sm:pt-0">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                        <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                          {lead.role}
                        </span>
                      </div>
                      <h2
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(32px, 4vw, 54px)",
                          lineHeight: 1.05,
                          letterSpacing: "-0.015em",
                          color: "var(--fg)",
                        }}
                      >
                        {lead.name}
                      </h2>
                      <p className="font-mono text-xs text-[var(--muted-fg)] mt-1">
                        Executive Direction · SRMCEM
                      </p>

                      <p className="mt-4 text-xs font-mono uppercase tracking-wider text-[var(--muted-fg)]">
                        Strategic Focus:
                      </p>
                      <ul className="mt-2 space-y-1.5 text-xs text-[var(--muted-fg)]">
                        {lead.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <span className="text-[var(--accent)] mt-0.5">✦</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)] group-hover:underline">
                      <span>View Leadership Profile</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Harsh Singh — Campus Ambassador */}
            <Reveal className="lg:col-span-5" delay={0.1}>
              <article
                onClick={() => setSelectedMember(ambassador)}
                className="group relative cursor-pointer block rounded-sm p-6 sm:p-7 transition-all duration-300"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(244,242,236,0.95) 100%)",
                  border: "1px solid var(--border)",
                  boxShadow: "0 10px 30px rgba(0,0,0,0.04)",
                }}
              >
                <div className="grid sm:grid-cols-12 gap-5 items-end">
                  {/* Portrait Column */}
                  <div className="sm:col-span-6 relative flex items-end justify-center overflow-hidden rounded-sm min-h-[300px] sm:min-h-[360px] bg-gradient-to-t from-[var(--surface-muted)] to-transparent">
                    {/* Background Monogram */}
                    <span
                      className="absolute inset-0 flex items-center justify-center font-serif text-[150px] select-none pointer-events-none opacity-[0.07] text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      H
                    </span>
                    <picture className="relative z-10 w-full flex items-end justify-center">
                      <source srcSet={ambassador.photo.webp} type="image/webp" />
                      <img
                        src={ambassador.photo.src}
                        alt={ambassador.photo.alt}
                        loading="eager"
                        className="max-h-[320px] sm:max-h-[360px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_12px_20px_rgba(0,0,0,0.1)]"
                      />
                    </picture>
                  </div>

                  {/* Details Column */}
                  <div className="sm:col-span-6 flex flex-col justify-between h-full pt-4 sm:pt-0">
                    <div>
                      <div className="flex items-center gap-2 mb-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
                        <span className="font-mono text-xs uppercase tracking-widest text-[var(--muted-fg)] font-semibold">
                          {ambassador.role}
                        </span>
                      </div>
                      <h3
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(26px, 3vw, 40px)",
                          lineHeight: 1.1,
                          letterSpacing: "-0.01em",
                          color: "var(--fg)",
                        }}
                      >
                        {ambassador.name}
                      </h3>
                      <p className="font-mono text-xs text-[var(--muted-fg)] mt-1">
                        Campus Relations & Outreach
                      </p>

                      <ul className="mt-4 space-y-1.5 text-xs text-[var(--muted-fg)]">
                        {ambassador.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <span className="text-[var(--accent)] mt-0.5">•</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)] group-hover:underline">
                      <span>View Profile</span>
                      <span>→</span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </VideoBackground>

      {/* ── SECTION 02: DEDICATED CREATIVE LEADERSHIP STUDIO ──────── */}
      <section
        className="section relative overflow-hidden"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
        aria-label="Creative Leadership Studio"
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          {/* Header */}
          <div className="max-w-3xl mb-12">
            <FadeReveal>
              <div className="flex items-center gap-3">
                <p className="label accent-bar">Design & Brand Atelier</p>
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted-fg)] opacity-60">
                  // Creative Direction
                </span>
              </div>
            </FadeReveal>
            <LineReveal
              className="mt-4"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 4.5vw, 56px)",
                lineHeight: 1.05,
                letterSpacing: "-0.015em",
                color: "var(--fg)",
              }}
            >
              The creative vision behind every experience.
            </LineReveal>
            <FadeReveal delay={0.2}>
              <p
                className="mt-4 text-base"
                style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "58ch" }}
              >
                Visual identity, event storytelling, physical & digital collateral, and motion
                design. Chitransh Singh Rathaur and Anushka Yadav lead the visual language that
                defines Reskilll across every canvas.
              </p>
            </FadeReveal>
          </div>

          {/* Dual-Portrait Studio Composition */}
          <div className="grid gap-8 md:grid-cols-2">
            {/* Chitransh Singh Rathaur — Creative Lead */}
            <RevealOnScroll delay={0.05}>
              <article
                onClick={() => setSelectedMember(creativeLead)}
                className="group relative cursor-pointer overflow-hidden rounded-sm transition-all duration-500 hover:shadow-xl"
                style={{
                  background: "#121418",
                  color: "#F1F0EA",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#0A0C0F]">
                  <picture>
                    <source srcSet={creativeLead.photo.webp} type="image/webp" />
                    <img
                      src={creativeLead.photo.src}
                      alt={creativeLead.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    />
                  </picture>

                  {/* Gradient vignette overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(18,20,24,0.95) 0%, rgba(18,20,24,0.3) 45%, transparent 100%)",
                    }}
                  />

                  {/* Top Badge */}
                  <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-10">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-white/10 backdrop-blur-md rounded-xs border border-white/15 text-white">
                      Creative Lead
                    </span>
                    <span className="font-mono text-xs text-white/50">01 / Art Direction</span>
                  </div>

                  {/* Bottom Text in Image */}
                  <div className="absolute bottom-6 left-6 right-6 z-10">
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3.2vw, 42px)",
                        lineHeight: 1.05,
                        color: "#FFFFFF",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {creativeLead.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-white/70">
                      Visual Identity · Motion · Design Systems
                    </p>
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="p-6 bg-[#16181F] border-t border-white/10">
                  <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                    Core Ownership
                  </p>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {creativeLead.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#5570FF] mt-0.5">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono text-[#5570FF] group-hover:text-white transition-colors">
                    <span>Inspect Creative Scope</span>
                    <span>→</span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>

            {/* Anushka Yadav — Creative Co-Lead */}
            <RevealOnScroll delay={0.15}>
              <article
                onClick={() => setSelectedMember(creativeCoLead)}
                className="group relative cursor-pointer overflow-hidden rounded-sm transition-all duration-500 hover:shadow-xl"
                style={{
                  background: "#181A22",
                  color: "#F1F0EA",
                  border: "1px solid rgba(255,255,255,0.1)",
                }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-gradient-to-b from-[#1C1F2B] to-[#12141A] flex items-end justify-center">
                  {/* Background Monogram */}
                  <span
                    className="absolute inset-0 flex items-center justify-center font-serif text-[180px] select-none pointer-events-none opacity-[0.06] text-[#5570FF]"
                    aria-hidden="true"
                  >
                    A
                  </span>

                  <picture className="relative z-10 w-full flex items-end justify-center">
                    <source srcSet={creativeCoLead.photo.webp} type="image/webp" />
                    <img
                      src={creativeCoLead.photo.src}
                      alt={creativeCoLead.photo.alt}
                      loading="lazy"
                      className="max-h-[88%] w-auto object-contain transition-transform duration-700 group-hover:scale-105 drop-shadow-[0_20px_35px_rgba(0,0,0,0.4)]"
                    />
                  </picture>

                  {/* Gradient vignette overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(24,26,34,0.95) 0%, rgba(24,26,34,0.2) 45%, transparent 100%)",
                    }}
                  />

                  {/* Top Badge */}
                  <div className="absolute top-5 left-5 right-5 flex justify-between items-center z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-white/10 backdrop-blur-md rounded-xs border border-white/15 text-white">
                      Creative Co-Lead
                    </span>
                    <span className="font-mono text-xs text-white/50">02 / Creative Production</span>
                  </div>

                  {/* Bottom Text in Image */}
                  <div className="absolute bottom-6 left-6 right-6 z-20">
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3.2vw, 42px)",
                        lineHeight: 1.05,
                        color: "#FFFFFF",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {creativeCoLead.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-white/70">
                      Visual Storytelling · Brand Collateral · Production
                    </p>
                  </div>
                </div>

                {/* Bottom Card Content */}
                <div className="p-6 bg-[#16181F] border-t border-white/10">
                  <p className="text-xs font-mono uppercase tracking-wider text-white/50 mb-3">
                    Core Ownership
                  </p>
                  <ul className="space-y-1.5 text-xs text-white/80">
                    {creativeCoLead.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#5570FF] mt-0.5">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-4 border-t border-white/10 flex justify-between items-center text-xs font-mono text-[#5570FF] group-hover:text-white transition-colors">
                    <span>Inspect Creative Scope</span>
                    <span>→</span>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>

          {/* Studio Synergy Ribbon */}
          <div className="mt-8 p-4 rounded-sm border border-[var(--border)] bg-[var(--surface-muted)]/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="font-serif italic text-lg text-[var(--accent)]">✦</span>
              <p className="text-xs font-mono text-[var(--muted-fg)] uppercase tracking-wider">
                Reskilll Creative Studio Synergy: Identity ✕ Storytelling ✕ Physical Collateral
              </p>
            </div>
            <span className="font-mono text-[11px] text-[var(--muted-fg)] opacity-70">
              Chitransh Singh Rathaur & Anushka Yadav
            </span>
          </div>
        </div>
      </section>

      {/* ── SECTION 03: SPECIALIZED CORE LEADERSHIP ──────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
        aria-label="Core Leadership Team"
      >
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <FadeReveal>
                <p className="label accent-bar">Specialized Disciplines</p>
              </FadeReveal>
              <h2
                className="mt-4"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(32px, 4vw, 52px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.015em",
                  color: "var(--fg)",
                }}
              >
                Engineering, operations, and public narrative.
              </h2>
            </div>
            <p className="text-xs font-mono text-[var(--muted-fg)] uppercase tracking-wider">
              Showing {filteredMembers.length} of {team.length} Leadership Roles
            </p>
          </div>

          {/* Core Members Dynamic Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((member, i) => {
              const isMatch = CATEGORY_MAP[activeTab].includes(member.id);
              if (!isMatch && activeTab !== "all") return null;

              return (
                <RevealOnScroll key={member.id} delay={i * 0.08}>
                  <article
                    onClick={() => setSelectedMember(member)}
                    className="group relative cursor-pointer block rounded-sm p-5 transition-all duration-300 hover:shadow-lg"
                    style={{
                      background: "var(--surface)",
                      border: "1px solid var(--border)",
                    }}
                  >
                    {/* Portrait Box */}
                    <div
                      className="relative aspect-[4/5] overflow-hidden rounded-xs flex items-end justify-center"
                      style={{
                        background:
                          "linear-gradient(180deg, var(--surface) 0%, var(--surface-muted) 100%)",
                        border: "1px solid var(--border)",
                      }}
                    >
                      {/* Monogram Background */}
                      <span
                        className="absolute inset-0 flex items-center justify-center font-serif text-[120px] select-none pointer-events-none opacity-[0.06] text-[var(--accent)]"
                        aria-hidden="true"
                      >
                        {member.name[0]}
                      </span>

                      <picture className="relative z-10 w-full flex items-end justify-center">
                        <source srcSet={member.photo.webp} type="image/webp" />
                        <img
                          src={member.photo.src}
                          alt={member.photo.alt}
                          loading="lazy"
                          className="max-h-[90%] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.1)]"
                        />
                      </picture>

                      {/* Department pill */}
                      <div className="absolute top-3 left-3 z-20">
                        <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] rounded-xs text-[var(--muted-fg)]">
                          {member.department}
                        </span>
                      </div>
                    </div>

                    {/* Member Details */}
                    <div className="mt-4 pt-3 border-t border-[var(--border)]">
                      <div className="flex items-center justify-between">
                        <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
                          {member.role}
                        </p>
                        <span className="font-mono text-[10px] text-[var(--muted-fg)]">
                          0{i + 5}
                        </span>
                      </div>

                      <h3
                        className="mt-1 transition-colors duration-200 group-hover:text-[var(--accent)]"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(22px, 2.5vw, 30px)",
                          lineHeight: 1.1,
                          letterSpacing: "-0.01em",
                          color: "var(--fg)",
                        }}
                      >
                        {member.name}
                      </h3>

                      <ul className="mt-3 space-y-1 text-xs text-[var(--muted-fg)]">
                        {member.responsibilities.slice(0, 3).map((r) => (
                          <li key={r} className="line-clamp-1 flex items-center gap-1.5">
                            <span className="text-[var(--accent)] text-[10px]">•</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 pt-3 border-t border-[var(--border)]/60 flex items-center justify-between text-xs font-mono text-[var(--muted-fg)] group-hover:text-[var(--accent)]">
                        <span>Role Details</span>
                        <span>→</span>
                      </div>
                    </div>
                  </article>
                </RevealOnScroll>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 04: HOW THE NINE ROLES OPERATE ────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Leadership Architecture"
      >
        <div className="relative z-10 max-w-7xl mx-auto grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="label accent-bar">Organization Model</p>
              <h2
                className="mt-5"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(32px, 4.5vw, 56px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.02em",
                  color: "var(--fg)",
                }}
              >
                Nine roles.
                <br />
                <em style={{ color: "var(--accent)" }}>One unified output.</em>
              </h2>
              <p className="lead mt-5" style={{ maxWidth: "46ch", lineHeight: 1.75 }}>
                The Reskilll leadership team is organized into specialized functional leads rather
                than a detached bureaucracy. Every member owns a real operational portfolio,
                builds alongside students, and ships events directly.
              </p>

              <div className="mt-8 p-5 rounded-sm border border-[var(--border)] bg-[var(--surface-muted)]/50">
                <p className="font-mono text-xs uppercase tracking-wider text-[var(--fg)] font-semibold">
                  Chapter Leadership Roster:
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2 text-xs font-mono text-[var(--muted-fg)]">
                  <div>• Executive Direction</div>
                  <div>• Campus Relations</div>
                  <div>• Creative Lead</div>
                  <div>• Creative Co-Lead</div>
                  <div>• Technical Lead</div>
                  <div>• Event Operations</div>
                  <div>• Social Media Lead</div>
                  <div>• Social Media Co-Lead</div>
                  <div>• Marketing & PR Lead</div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  title: "Chapter Governance",
                  lead: "Saumya Singh (Chapter Lead)",
                  desc: "Sets high-level direction, institutional coordination with SRMCEM administration, partnerships, and strategic community growth.",
                },
                {
                  title: "Campus Relations",
                  lead: "Harsh Singh (Campus Ambassador)",
                  desc: "Connects students across departments, manages member onboarding, on-ground community sentiment, and institutional outreach.",
                },
                {
                  title: "Creative Atelier",
                  lead: "Chitransh Singh Rathaur & Anushka Yadav",
                  desc: "Oversees visual design identity, event posters, creative collateral, motion assets, and comprehensive aesthetic consistency across mediums.",
                },
                {
                  title: "Engineering Systems",
                  lead: "Arpit Upadhyaya (Tech Lead)",
                  desc: "Architects challenge platforms, hands-on workshop repositories, cybersecurity labs, CTF challenges, and technical reliability.",
                },
                {
                  title: "Event Operations",
                  lead: "Aryan Rai (Event Management Lead)",
                  desc: "Directs end-to-end event execution, speaker schedules, venue logistics, operational timelines, and attendee hospitality.",
                },
                {
                  title: "Media & Growth",
                  lead: "Somya Rai, Shreya Srivastav & Gaurav Kumar",
                  desc: "Drives real-time event coverage, multi-channel narrative distribution, public relations, and campus-wide marketing campaigns.",
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.title} delay={i * 0.05}>
                  <div
                    className="p-5 rounded-sm border border-[var(--border)] bg-[var(--bg)]/70 transition-all duration-200 hover:border-[var(--accent)]"
                    style={{ height: "100%" }}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-widest text-[var(--accent)] font-semibold">
                      {item.lead}
                    </p>
                    <h3
                      className="mt-1"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "20px",
                        lineHeight: 1.2,
                        color: "var(--fg)",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs text-[var(--muted-fg)] leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 05: COMMUNITY IN ACTION (REAL EVENT FOOTAGE) ───── */}
      <section
        className="relative overflow-hidden"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(340px, 42vw, 540px)",
        }}
        aria-label="Community in action"
      >
        <video
          src="/media/videos/community-02.mp4"
          autoPlay
          loop
          muted
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          aria-hidden="true"
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 50%, rgba(0,0,0,0.15) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="relative z-10 flex flex-col justify-end px-[var(--gutter)] pb-16 pt-24 max-w-7xl mx-auto"
          style={{ minHeight: "clamp(340px, 42vw, 540px)" }}
        >
          <Reveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.7)" }}>
              The Team On The Ground
            </p>
            <h2
              className="mt-3"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 5vw, 64px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              The team shows up.
              <br />
              <em style={{ color: "#5570FF" }}>Every workshop. Every session.</em>
            </h2>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.75)", maxWidth: "48ch", lineHeight: 1.75 }}
            >
              Every CTF competition, development hackathon, and design lab is organized by the
              students you see here. The chapter thrives because dedicated people show up and execute.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── INTERACTIVE MEMBER SPOTLIGHT MODAL ─────────────────────── */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`Leadership Profile: ${selectedMember.name}`}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden rounded-sm bg-[var(--surface)] border border-[var(--border)] shadow-2xl text-[var(--fg)]"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedMember(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 z-30 p-2 rounded-full bg-[var(--surface-muted)] text-[var(--fg)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-12 max-h-[85vh] overflow-y-auto">
                {/* Left Portrait Column */}
                <div
                  className="md:col-span-5 relative flex items-end justify-center min-h-[300px] md:min-h-[460px] p-6 overflow-hidden"
                  style={{
                    background:
                      selectedMember.id === "chitransh-singh-rathaur"
                        ? "#101216"
                        : "linear-gradient(180deg, var(--surface) 0%, var(--surface-muted) 100%)",
                  }}
                >
                  <span
                    className="absolute inset-0 flex items-center justify-center font-serif text-[180px] select-none pointer-events-none opacity-[0.06] text-[var(--accent)]"
                    aria-hidden="true"
                  >
                    {selectedMember.name[0]}
                  </span>

                  <picture className="relative z-10 w-full flex items-end justify-center">
                    <source srcSet={selectedMember.photo.webp} type="image/webp" />
                    <img
                      src={selectedMember.photo.src}
                      alt={selectedMember.photo.alt}
                      className={cn(
                        "w-auto transition-transform duration-300 drop-shadow-[0_15px_30px_rgba(0,0,0,0.15)]",
                        selectedMember.id === "chitransh-singh-rathaur"
                          ? "h-full w-full object-cover"
                          : "max-h-[360px] object-contain"
                      )}
                    />
                  </picture>
                </div>

                {/* Right Details Column */}
                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
                        {selectedMember.department}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(30px, 3.5vw, 46px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.015em",
                        color: "var(--fg)",
                      }}
                    >
                      {selectedMember.name}
                    </h2>

                    <p className="font-mono text-sm text-[var(--muted-fg)] mt-1 font-medium">
                      {selectedMember.role} · Reskilll SRMCEM
                    </p>

                    <div className="mt-6 pt-5 border-t border-[var(--border)]">
                      <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted-fg)] mb-3">
                        Official Leadership Portfolio:
                      </p>
                      <ul className="space-y-2 text-sm text-[var(--fg)]">
                        {selectedMember.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[var(--accent)] mt-1">✦</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Navigation footer */}
                  <div className="mt-8 pt-4 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--muted-fg)]">
                    <span>Use ← and → arrows to cycle team</span>
                    <button
                      onClick={() => setSelectedMember(null)}
                      className="text-[var(--accent)] hover:underline cursor-pointer"
                    >
                      Close [Esc]
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <CTA title="Join in." />
    </>
  );
}
