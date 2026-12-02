import { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { COORDINATOR_FORM_URL } from "@/data/site";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import type { TeamMember } from "@/types";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

function MemberPicture({
  member,
  eager = false,
  className,
  imgClassName,
}: {
  member: TeamMember;
  eager?: boolean;
  className?: string;
  imgClassName?: string;
}) {
  const srcSet = member.photo.webpSm
    ? `${member.photo.webpSm} 600w, ${member.photo.webp} 1200w`
    : member.photo.webp;

  return (
    <picture className={className}>
      {member.photo.webp && (
        <source
          srcSet={srcSet}
          sizes={member.photo.webpSm ? "(max-width: 768px) 92vw, 45vw" : undefined}
          type="image/webp"
        />
      )}
      <img
        src={member.photo.src}
        alt={member.photo.alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        draggable={false}
        style={
          member.photo.objectPosition
            ? { objectPosition: member.photo.objectPosition }
            : undefined
        }
        className={imgClassName}
      />
    </picture>
  );
}

const SECTION_LINKS = [
  { href: "#chapter-leadership", label: "01 · Chapter Leadership" },
  { href: "#tech-events", label: "02 · Tech & Events" },
  { href: "#creative-team", label: "03 · Creative Team" },
  { href: "#media-outreach", label: "04 · Media & Outreach" },
  { href: "#faculty-guidance", label: "05 · Guidance" },
  { href: "#coordinator-recruitment", label: "06 · Recruitment" },
];

export default function TeamPage() {
  usePageMeta(
    "Team — Reskilll Student Chapter",
    "Meet the nine student leaders and faculty coordinator behind the Reskilll Student Chapter at SRMCEM Lucknow."
  );

  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.team.hero.dark : VIDEO_CONFIG.team.hero.light;

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);

  const byId = (id: string) => team.find((m) => m.id === id)!;
  const saumya = byId("saumya-singh");
  const harsh = byId("harsh-singh");
  const arpit = byId("arpit-upadhyaya");
  const aryan = byId("aryan-rai");
  const chitransh = byId("chitransh-singh-rathaur");
  const anushka = byId("anushka-yadav");
  const somya = byId("somya-rai");
  const shreya = byId("shreya-srivastav");
  const gaurav = byId("gaurav-kumar");

  useEffect(() => {
    if (!selectedMember) {
      if (triggerRef.current) {
        triggerRef.current.focus();
        triggerRef.current = null;
      }
      return;
    }

    if (!triggerRef.current && document.activeElement instanceof HTMLElement) {
      triggerRef.current = document.activeElement;
    }
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedMember(null);
      } else if (e.key === "ArrowRight") {
        const idx = team.findIndex((m) => m.id === selectedMember.id);
        setSelectedMember(team[(idx + 1) % team.length]);
      } else if (e.key === "ArrowLeft") {
        const idx = team.findIndex((m) => m.id === selectedMember.id);
        setSelectedMember(team[(idx - 1 + team.length) % team.length]);
      } else if (e.key === "Tab" && modalRef.current) {
        const focusables = modalRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedMember]);

  const cycleMember = (dir: -1 | 1) => {
    if (!selectedMember) return;
    const idx = team.findIndex((m) => m.id === selectedMember.id);
    setSelectedMember(team[(idx + dir + team.length) % team.length]);
  };

  return (
    <>
      {/* ══ HERO / EDITORIAL INTRODUCTION ═══════════════════════════ */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        className="section-hero"
        as="section"
        aria-label="Reskilll Student Chapter Leadership Team"
      >
        {/* Subtle sculptural ambient element on large screens */}
        <img
          src={cut("Futuristic Cobalt and Lime Glass Vortex.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          draggable={false}
          className="pointer-events-none select-none object-contain hidden lg:block animate-float-a"
          style={{
            position: "absolute",
            right: "-3%",
            top: "14%",
            width: "clamp(260px, 28vw, 440px)",
            opacity: 0.24,
            zIndex: 5,
            filter: "drop-shadow(0 0 42px rgba(85,112,255,0.35))",
          }}
        />

        <div className="section-inner relative z-20">
          <div className="max-w-3xl">
            <FadeReveal immediate>
              <p className="label accent-bar">Chapter Organization · SRMCEM Lucknow</p>
            </FadeReveal>

            <h1 className="mt-3" aria-label="Nine leaders. Four pillars.">
              <LineReveal immediate className="display-xl" delay={0}>
                Nine leaders.
              </LineReveal>
              <LineReveal
                immediate
                className="display-xl"
                delay={0.06}
                style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }}
              >
                Four pillars.
              </LineReveal>
            </h1>

            <FadeReveal immediate delay={0.12}>
              <p className="lead">
                How the Reskilll Student Chapter is structured — from executive direction and
                technical engineering to creative craft and community outreach.
              </p>
            </FadeReveal>

            {/* Quick Section Jump Navigation */}
            <FadeReveal immediate delay={0.18}>
              <nav
                aria-label="Team sections"
                className="mt-6 pt-5 border-t border-white/12 flex flex-wrap gap-2"
              >
                {SECTION_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    data-cursor="link"
                    className="inline-flex min-h-[38px] items-center px-3 py-1.5 text-xs font-mono tracking-wider uppercase no-underline border border-white/15 bg-[#12141A]/85 text-[#F3F2EF] backdrop-blur-sm transition-colors hover:border-[#7C92FF] hover:text-[#7C92FF]"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>

      {/* ══ SECTION 01: CHAPTER LEADERSHIP ══════════════════════════ */}
      <section
        id="chapter-leadership"
        className="section relative overflow-hidden"
        style={{
          background: "#111319",
          color: "#F3F2EF",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-chapter-leadership"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 20% 25%, rgba(85,112,255,0.14) 0%, transparent 70%), radial-gradient(ellipse 45% 45% at 85% 75%, rgba(214,255,101,0.06) 0%, transparent 70%)",
          }}
        />

        <div className="section-inner relative z-10">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-white/12">
            <div>
              <FadeReveal>
                <p
                  className="label accent-bar"
                  style={{ color: "#9EA4B3", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  01 · Executive Direction
                </p>
              </FadeReveal>
              <h2
                id="heading-chapter-leadership"
                className="headline mt-2.5"
                style={{ color: "#FFFFFF" }}
              >
                Chapter Leadership
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Setting the chapter&apos;s vision, bridging student teams with SRMCEM, and building a
                community anchored in hands-on execution.
              </p>
            </FadeReveal>
          </div>

          {/* Asymmetric 12-col editorial studio pairing — 7-col Lead spread + 5-col Ambassador studio frame */}
          <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-start">
            {/* Saumya Singh — Chapter Lead */}
            <RevealOnScroll className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedMember(saumya)}
                data-cursor="link"
                className="group w-full text-left block border border-white/12 bg-[#161922] transition-colors duration-300 hover:border-[#5570FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C92FF]"
              >
                <div className="grid sm:grid-cols-[1.05fr_1fr] items-stretch">
                  {/* Studio portrait stage */}
                  <div
                    className="relative flex items-end justify-center overflow-hidden pt-12 px-4 min-h-[320px] sm:min-h-[410px]"
                    style={{
                      background:
                        "radial-gradient(ellipse 75% 65% at 50% 42%, rgba(85,112,255,0.26) 0%, #171B26 70%, #101218 100%)",
                    }}
                  >
                    <span
                      className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[200px] opacity-[0.06] text-white"
                      aria-hidden="true"
                    >
                      S
                    </span>

                    <MemberPicture
                      member={saumya}
                      eager
                      className="relative z-10 flex items-end justify-center w-full"
                      imgClassName="max-h-[330px] sm:max-h-[365px] w-auto object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_22px_38px_rgba(0,0,0,0.55)]"
                    />

                    <div
                      className="pointer-events-none absolute inset-0 z-10"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(16,18,24,0.94) 0%, rgba(16,18,24,0.22) 38%, transparent 100%)",
                      }}
                    />

                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                      <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-[#5570FF] text-white font-semibold">
                        {saumya.role}
                      </span>
                      <span className="font-mono text-[11px] text-white/75">01 / Lead</span>
                    </div>

                    <div className="absolute bottom-4 left-5 right-5 z-20">
                      <h3
                        className="transition-colors group-hover:text-[#7C92FF]"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(30px, 3.2vw, 44px)",
                          lineHeight: 1.02,
                          letterSpacing: "-0.02em",
                          color: "#FFFFFF",
                        }}
                      >
                        {saumya.name}
                      </h3>
                      <p className="mt-1 font-mono text-[11px] text-white/70">
                        {saumya.department}
                      </p>
                    </div>
                  </div>

                  {/* Editorial scope */}
                  <div className="flex flex-col justify-between p-5 sm:p-6 border-t sm:border-t-0 sm:border-l border-white/10">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-widest text-[#7C92FF] font-semibold">
                        Leadership Mandate
                      </p>
                      <ul className="mt-4 space-y-2.5 text-xs sm:text-sm text-white/78">
                        {saumya.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2.5 leading-snug">
                            <span className="text-[#5570FF] shrink-0">✦</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#7C92FF] group-hover:text-white transition-colors">
                      <span>Inspect portfolio</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </div>
              </button>
            </RevealOnScroll>

            {/* Harsh Singh — Campus Ambassador */}
            <RevealOnScroll className="lg:col-span-5 lg:mt-8" delay={0.1}>
              <button
                type="button"
                onClick={() => setSelectedMember(harsh)}
                data-cursor="link"
                className="group w-full text-left flex flex-col border border-white/12 border-t-2 border-t-[#5570FF] bg-[#161922] transition-colors duration-300 hover:border-[#7C92FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C92FF]"
              >
                <div
                  className="relative aspect-[4/3.35] w-full overflow-hidden flex items-end justify-center pt-10 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(85,112,255,0.20) 0%, rgba(214,255,101,0.06) 55%, #101218 100%)",
                  }}
                >
                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[185px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    H
                  </span>

                  <MemberPicture
                    member={harsh}
                    eager
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.52)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.20) 40%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {harsh.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/70">02 / Campus</span>
                  </div>

                  <div className="absolute bottom-4 left-5 right-5 z-20">
                    <h3
                      className="transition-colors group-hover:text-[#D6FF65]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 38px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {harsh.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-white/70">
                      {harsh.department}
                    </p>
                  </div>
                </div>

                <div className="p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {harsh.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#D6FF65] shrink-0">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#D6FF65] group-hover:text-white transition-colors">
                    <span>Inspect portfolio</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 02: TECHNOLOGY & EVENTS ═════════════════════════ */}
      <section
        id="tech-events"
        className="section relative overflow-hidden"
        style={{
          background: "#0B0C10",
          color: "#F3F2EF",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-tech-events"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 20% 60%, rgba(85,112,255,0.12) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 85% 30%, rgba(255,139,85,0.07) 0%, transparent 70%)",
          }}
        />

        <div className="section-inner relative z-10">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-white/12">
            <div>
              <FadeReveal>
                <p
                  className="label accent-bar"
                  style={{ color: "#9EA4B3", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  02 · Engineering &amp; Execution
                </p>
              </FadeReveal>
              <h2
                id="heading-tech-events"
                className="headline mt-2.5"
                style={{ color: "#FFFFFF" }}
              >
                Technology &amp; Events
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Where technical infrastructure meets on-ground delivery — building the platforms,
                labs, and logistics that power every workshop, CTF, and hackathon.
              </p>
            </FadeReveal>
          </div>

          {/* Harmonized Studio Duo — equal visual weight, subtle tech & live-ops accents */}
          <div className="mt-8 grid gap-7 md:grid-cols-2 md:items-stretch">
            {/* Arpit Upadhyay — Tech Lead */}
            <RevealOnScroll>
              <button
                type="button"
                onClick={() => setSelectedMember(arpit)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#141720] transition-colors duration-300 hover:border-[#5570FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5570FF]"
              >
                <div
                  className="relative aspect-[4/3.6] w-full overflow-hidden flex items-end justify-center pt-10 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(85,112,255,0.24) 0%, #151924 70%, #0E1016 100%)",
                  }}
                >
                  {/* Subtle engineering grid */}
                  <div
                    className="pointer-events-none absolute inset-0 tech-grid-fine"
                    style={{ opacity: 0.14 }}
                    aria-hidden="true"
                  />

                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[190px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    A
                  </span>

                  <MemberPicture
                    member={arpit}
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.55)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(20,23,32,0.94) 0%, rgba(20,23,32,0.20) 40%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {arpit.role}
                    </span>
                    <span className="font-mono text-[11px] text-[#7C92FF]">SYS // TECH</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <h3
                      className="transition-colors group-hover:text-[#7C92FF]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 40px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {arpit.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-white/70">
                      {arpit.department}
                    </p>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {arpit.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="font-mono text-[#5570FF] shrink-0">&gt;</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#7C92FF] group-hover:text-white transition-colors">
                    <span>Inspect technical scope</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>

            {/* Aryan Rai — Event Management Lead */}
            <RevealOnScroll delay={0.1}>
              <button
                type="button"
                onClick={() => setSelectedMember(aryan)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#141720] transition-colors duration-300 hover:border-[#FF8B55] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF8B55]"
              >
                <div
                  className="relative aspect-[4/3.6] w-full overflow-hidden flex items-end justify-center pt-10 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(255,139,85,0.18) 0%, rgba(85,112,255,0.12) 45%, #0E1016 100%)",
                  }}
                >
                  {/* Subtle event cadence diagonal strip */}
                  <div
                    className="pointer-events-none absolute top-0 right-0 w-36 h-36 opacity-15"
                    aria-hidden="true"
                    style={{
                      background:
                        "repeating-linear-gradient(135deg, rgba(255,139,85,0.7) 0 1px, transparent 1px 11px)",
                    }}
                  />

                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[190px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    A
                  </span>

                  <MemberPicture
                    member={aryan}
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.55)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(20,23,32,0.94) 0%, rgba(20,23,32,0.20) 40%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {aryan.role}
                    </span>
                    <span className="font-mono text-[11px] text-[#FFB088]">OPS // LIVE</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <h3
                      className="transition-colors group-hover:text-[#FFB088]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 40px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {aryan.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-white/70">
                      {aryan.department}
                    </p>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {aryan.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="font-mono text-[#FF8B55] shrink-0">◆</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#FFB088] group-hover:text-white transition-colors">
                    <span>Inspect operations scope</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03: CREATIVE TEAM (REFERENCE LAYOUT PRESERVED) ═══ */}
      <section
        id="creative-team"
        className="section relative overflow-hidden"
        style={{
          background: "#101218",
          color: "#F3F2EF",
          borderTop: "1px solid #222633",
        }}
        aria-labelledby="heading-creative-team"
      >
        {/* Subtle studio radial glow */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 65% 55% at 75% 35%, rgba(33,75,255,0.16) 0%, transparent 70%), radial-gradient(ellipse 45% 45% at 15% 80%, rgba(255,121,200,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="section-inner relative z-10">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-white/12">
            <div>
              <FadeReveal>
                <p
                  className="label accent-bar"
                  style={{ color: "#9EA4B3", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  03 · Creative Direction &amp; Brand Atelier
                </p>
              </FadeReveal>
              <h2
                id="heading-creative-team"
                className="headline mt-2.5"
                style={{ color: "#FFFFFF" }}
              >
                Creative Team
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Shaping Reskilll&apos;s visual identity, event aesthetics, motion language, and design
                consistency across every digital and physical touchpoint.
              </p>
            </FadeReveal>
          </div>

          {/* Dual Studio Composition — harmonious studio portrait pairing */}
          <div className="mt-8 grid gap-7 md:grid-cols-2 md:items-stretch">
            {/* Chitransh Singh Rathaur — Creative Lead (Studio portrait frame) */}
            <RevealOnScroll>
              <button
                type="button"
                onClick={() => setSelectedMember(chitransh)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#161922] transition-colors duration-300 hover:border-[#5570FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5570FF]"
              >
                <div
                  className="relative aspect-[4/4.3] w-full overflow-hidden flex items-end justify-center pt-6 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(85,112,255,0.26) 0%, #171B26 70%, #101218 100%)",
                  }}
                >
                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[200px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    C
                  </span>

                  <MemberPicture
                    member={chitransh}
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.48)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.18) 38%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {chitransh.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/75">Art Direction</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <h3
                      className="transition-colors group-hover:text-[#7C92FF]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 40px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {chitransh.name}
                    </h3>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {chitransh.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#5570FF] shrink-0">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#7C92FF] group-hover:text-white transition-colors">
                    <span>View creative scope</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>

            {/* Anushka Yadav — Creative Co-Lead (Studio portrait frame) */}
            <RevealOnScroll delay={0.1}>
              <button
                type="button"
                onClick={() => setSelectedMember(anushka)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#161922] transition-colors duration-300 hover:border-[#FF79C8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF79C8]"
              >
                <div
                  className="relative aspect-[4/4.3] w-full overflow-hidden flex items-end justify-center pt-6 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(85,112,255,0.24) 0%, #171B26 70%, #101218 100%)",
                  }}
                >
                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[200px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    A
                  </span>

                  <MemberPicture
                    member={anushka}
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.45)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.18) 38%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-white/12 backdrop-blur-md border border-white/20 text-white">
                      {anushka.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/75">Visual Storytelling</span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <h3
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 40px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {anushka.name}
                    </h3>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {anushka.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#FF79C8] shrink-0">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#FF9BD6] group-hover:text-white transition-colors">
                    <span>View creative scope</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 04: MEDIA, COMMUNICATIONS & OUTREACH ════════════ */}
      <section
        id="media-outreach"
        className="section relative overflow-hidden"
        style={{
          background: "#0B0C10",
          color: "#F3F2EF",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-media-outreach"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 55% at 80% 45%, rgba(85,112,255,0.12) 0%, transparent 70%), radial-gradient(ellipse 40% 45% at 15% 75%, rgba(214,255,101,0.05) 0%, transparent 70%)",
          }}
        />

        <div className="section-inner relative z-10">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-white/12">
            <div>
              <FadeReveal>
                <p
                  className="label accent-bar"
                  style={{ color: "#9EA4B3", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  04 · Narrative, Media &amp; Growth
                </p>
              </FadeReveal>
              <h2
                id="heading-media-outreach"
                className="headline mt-2.5"
                style={{ color: "#FFFFFF" }}
              >
                Media, Communications &amp; Outreach
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base text-white/75 leading-relaxed">
                Documenting what students build, shaping the chapter&apos;s public voice, and
                connecting with partners and peers across campus.
              </p>
            </FadeReveal>
          </div>

          {/* Asymmetric 12-column studio trio: 7-col Paired Social Media Studio + 5-col Outreach and PR Feature */}
          <div className="mt-8 grid gap-7 lg:grid-cols-12 lg:items-stretch">
            {/* Paired Social Media Editorial Spread (Somya Rai + Shreya Srivastava) */}
            <div className="lg:col-span-7 border border-white/12 bg-[#141720] p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-white/10">
                <span className="font-mono text-xs uppercase tracking-widest text-[#7C92FF] font-semibold">
                  Social Media &amp; Digital Storytelling
                </span>
                <span className="font-mono text-[11px] text-white/60">
                  Lead &amp; Co-Lead
                </span>
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                {[somya, shreya].map((member, idx) => (
                  <RevealOnScroll key={member.id} delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      data-cursor="link"
                      className="group w-full text-left flex flex-col h-full border border-white/10 bg-[#101218] transition-colors duration-300 hover:border-[#5570FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7C92FF]"
                    >
                      <div
                        className="relative aspect-[4/3.8] w-full flex items-end justify-center overflow-hidden pt-9 px-3"
                        style={{
                          background:
                            idx === 0
                              ? "radial-gradient(ellipse 72% 60% at 50% 42%, rgba(85,112,255,0.22) 0%, #151925 70%, #0E1016 100%)"
                              : "radial-gradient(ellipse 72% 60% at 50% 42%, rgba(124,146,255,0.20) 0%, #151925 70%, #0E1016 100%)",
                        }}
                      >
                        <span
                          className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[150px] opacity-[0.06] text-white"
                          aria-hidden="true"
                        >
                          S
                        </span>

                        <MemberPicture
                          member={member}
                          className="relative z-10 flex items-end justify-center h-full w-full"
                          imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_18px_32px_rgba(0,0,0,0.5)]"
                        />

                        <div
                          className="pointer-events-none absolute inset-0 z-10"
                          style={{
                            background:
                              "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.18) 40%, transparent 100%)",
                          }}
                        />

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2 z-20">
                          <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                            {member.role}
                          </span>
                          <span className="font-mono text-[10px] text-white/65">
                            0{idx + 1}
                          </span>
                        </div>

                        <div className="absolute bottom-3.5 left-4 right-4 z-20">
                          <h3
                            className="transition-colors group-hover:text-[#7C92FF]"
                            style={{
                              fontFamily: "var(--font-serif)",
                              fontSize: "clamp(24px, 2.4vw, 32px)",
                              lineHeight: 1.05,
                              color: "#FFFFFF",
                            }}
                          >
                            {member.name}
                          </h3>
                        </div>
                      </div>

                      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
                        <ul className="space-y-1.5 text-xs text-white/75">
                          {member.responsibilities.slice(0, 3).map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <span className="text-[#7C92FF] shrink-0">✦</span>
                              <span>{r}</span>
                            </li>
                          ))}
                        </ul>

                        <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#7C92FF] group-hover:text-white transition-colors">
                          <span>View role</span>
                          <span className="transition-transform group-hover:translate-x-1">→</span>
                        </div>
                      </div>
                    </button>
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            {/* Gaurav Kumar — Outreach and PR Lead (5 cols featured studio panel) */}
            <RevealOnScroll className="lg:col-span-5" delay={0.14}>
              <button
                type="button"
                onClick={() => setSelectedMember(gaurav)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#161922] transition-colors duration-300 hover:border-[#D6FF65] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6FF65]"
              >
                <div
                  className="relative aspect-[4/3.45] w-full overflow-hidden flex items-end justify-center pt-10 px-4"
                  style={{
                    background:
                      "radial-gradient(ellipse 70% 60% at 50% 45%, rgba(214,255,101,0.14) 0%, rgba(85,112,255,0.18) 48%, #101218 100%)",
                  }}
                >
                  <span
                    className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[190px] opacity-[0.06] text-white"
                    aria-hidden="true"
                  >
                    G
                  </span>

                  <MemberPicture
                    member={gaurav}
                    className="relative z-10 flex items-end justify-center h-full w-full"
                    imgClassName="h-[90%] w-auto max-w-full object-contain object-bottom transition-transform duration-700 group-hover:scale-[1.03] drop-shadow-[0_20px_36px_rgba(0,0,0,0.55)]"
                  />

                  <div
                    className="pointer-events-none absolute inset-0 z-10"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.20) 40%, transparent 100%)",
                    }}
                  />

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {gaurav.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/70">
                      {gaurav.department}
                    </span>
                  </div>

                  <div className="absolute bottom-5 left-5 right-5 z-20">
                    <h3
                      className="transition-colors group-hover:text-[#D6FF65]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3vw, 38px)",
                        lineHeight: 1.04,
                        color: "#FFFFFF",
                      }}
                    >
                      {gaurav.name}
                    </h3>
                    <p className="mt-1 font-mono text-[11px] text-white/70">
                      Outreach &amp; Public Relations
                    </p>
                  </div>
                </div>

                <div className="flex-1 p-5 sm:p-6 flex flex-col justify-between">
                  <ul className="space-y-1.5 text-xs sm:text-sm text-white/75">
                    {gaurav.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[#D6FF65] shrink-0">✦</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#D6FF65] group-hover:text-white transition-colors">
                    <span>Inspect outreach scope</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 05: UNDER THE GUIDANCE OF (FACULTY COORDINATOR) ══ */}
      <section
        id="faculty-guidance"
        className="section relative overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #0E1016 0%, #12141C 100%)",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-faculty-guidance"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 55% 60% at 50% 45%, rgba(85,112,255,0.10) 0%, transparent 72%)",
          }}
        />

        <div className="section-inner relative z-10">
          <RevealOnScroll>
            <div
              className="mx-auto max-w-4xl border border-white/12 border-t-2 border-t-[#5570FF] bg-[#141720]/90 p-6 sm:p-10 lg:p-12"
              style={{ boxShadow: "0 24px 64px rgba(0,0,0,0.45)" }}
            >
              <div className="grid gap-8 md:grid-cols-[260px_1fr] lg:grid-cols-[290px_1fr] md:items-center">
                {/* Faculty Coordinator Portrait Frame */}
                {facultyCoordinator.portrait ? (
                  <div className="mx-auto w-full max-w-[260px] md:max-w-none aspect-[4/5] overflow-hidden relative border border-white/15 bg-[#0E1016] shadow-[0_18px_42px_rgba(0,0,0,0.55)]">
                    <img
                      src={facultyCoordinator.portrait.src}
                      alt={facultyCoordinator.portrait.alt}
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover"
                      style={{ objectPosition: "50% 18%" }}
                    />
                    <div
                      className="pointer-events-none absolute inset-0"
                      style={{
                        background:
                          "linear-gradient(to top, rgba(16,18,24,0.55) 0%, rgba(16,18,24,0.08) 32%, transparent 100%)",
                      }}
                      aria-hidden="true"
                    />
                  </div>
                ) : (
                  <div
                    className="mx-auto flex h-14 w-14 items-center justify-center border border-white/15 bg-[#0B0C10] font-serif text-xl italic text-[#7C92FF]"
                    aria-hidden="true"
                  >
                    SC
                  </div>
                )}

                {/* Editorial Details */}
                <div className="text-center md:text-left min-w-0">
                  <p
                    id="heading-faculty-guidance"
                    className="label tracking-[0.16em]"
                    style={{ color: "#7C92FF" }}
                  >
                    UNDER THE GUIDANCE OF
                  </p>

                  <h2
                    className="mt-3"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(32px, 4.4vw, 56px)",
                      lineHeight: 1.02,
                      letterSpacing: "-0.02em",
                      color: "#FFFFFF",
                    }}
                  >
                    {facultyCoordinator.name}
                  </h2>

                  <p
                    className="mt-2 font-mono text-xs sm:text-sm uppercase tracking-[0.14em]"
                    style={{ color: "#9EA4B3" }}
                  >
                    {facultyCoordinator.title} · SRMCEM Lucknow
                  </p>

                  <div
                    className="mx-auto md:mx-0 my-6 h-px w-16"
                    style={{ background: "#5570FF", opacity: 0.6 }}
                    aria-hidden="true"
                  />

                  <p
                    className="mx-auto md:mx-0 max-w-[40ch] italic"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(19px, 2.1vw, 25px)",
                      lineHeight: 1.38,
                      color: "rgba(243,242,239,0.92)",
                    }}
                  >
                    &ldquo;Guided by experience. Empowering student ambition.&rdquo;
                  </p>
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* ══ COMMUNITY IN ACTION (VideoBackground — stable lifecycle) ═ */}
      <VideoBackground
        config={VIDEO_CONFIG.team.community}
        as="section"
        className="relative"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(300px, 38vw, 460px)",
        }}
        aria-label="Community in action"
      >
        <div
          className="section-inner flex flex-col justify-end px-[var(--gutter)] py-12 sm:py-16"
          style={{ minHeight: "clamp(300px, 38vw, 460px)" }}
        >
          <FadeReveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.72)" }}>
              The Team On The Ground
            </p>
            <h2
              className="mt-2.5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(30px, 4.5vw, 56px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              The team shows up.
              <br />
              <em style={{ color: "#7C92FF" }}>Every workshop. Every session.</em>
            </h2>
            <p
              className="mt-3 text-sm sm:text-base"
              style={{ color: "rgba(255,255,255,0.80)", maxWidth: "48ch", lineHeight: 1.65 }}
            >
              Every CTF competition, development sprint, and design lab is built by the students
              you see here.
            </p>
          </FadeReveal>
        </div>
      </VideoBackground>

      {/* ══ INTERACTIVE MEMBER SPOTLIGHT MODAL ═══════════════════════ */}
      <AnimatePresence>
        {selectedMember && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedMember(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/75 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Leadership Profile: ${selectedMember.name}`}
          >
            <motion.div
              ref={modalRef}
              initial={{ scale: 0.96, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden bg-[#141720] border border-white/15 shadow-2xl text-[#F3F2EF]"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close profile dialog"
                className="absolute top-3.5 right-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[#1E222E] border border-white/15 text-[#F3F2EF] hover:bg-[#5570FF] hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-12 max-h-[86vh] overflow-y-auto">
                <div
                  className="md:col-span-5 relative flex items-end justify-center min-h-[260px] md:min-h-[420px] p-5 overflow-hidden"
                  style={{
                    background: selectedMember.photo.isScene
                      ? "#0E1015"
                      : "radial-gradient(ellipse 75% 65% at 50% 45%, rgba(85,112,255,0.22) 0%, #151924 70%, #0E1015 100%)",
                  }}
                >
                  {!selectedMember.photo.isScene && (
                    <span
                      className="absolute inset-0 flex items-center justify-center font-serif text-[160px] select-none pointer-events-none opacity-[0.06] text-white"
                      aria-hidden="true"
                    >
                      {selectedMember.name[0]}
                    </span>
                  )}

                  <MemberPicture
                    member={selectedMember}
                    eager
                    className={cn(
                      "relative z-10 w-full flex items-end justify-center",
                      selectedMember.photo.isScene && "h-full"
                    )}
                    imgClassName={cn(
                      "transition-transform duration-300",
                      selectedMember.photo.isScene
                        ? "h-full w-full object-cover"
                        : "max-h-[320px] w-auto object-contain object-bottom drop-shadow-[0_18px_32px_rgba(0,0,0,0.6)]"
                    )}
                  />
                </div>

                <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="w-2 h-2 rounded-full bg-[#5570FF]" />
                      <span className="font-mono text-xs uppercase tracking-wider text-[#7C92FF] font-semibold">
                        {selectedMember.department}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3.2vw, 42px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.015em",
                        color: "#FFFFFF",
                      }}
                    >
                      {selectedMember.name}
                    </h2>

                    <p className="font-mono text-sm text-[#9EA4B3] mt-1">
                      {selectedMember.role} · Reskilll SRMCEM
                    </p>

                    <div className="mt-5 pt-4 border-t border-white/10">
                      <p className="text-xs font-mono uppercase tracking-wider text-[#9EA4B3] mb-2.5">
                        Role Responsibilities
                      </p>
                      <ul className="space-y-2 text-sm text-[#F3F2EF]/90">
                        {selectedMember.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[#7C92FF] mt-0.5">✦</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cycleMember(-1)}
                        className="min-h-[36px] px-3 border border-white/15 text-[#F3F2EF] hover:border-[#7C92FF] hover:text-[#7C92FF] transition-colors cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleMember(1)}
                        className="min-h-[36px] px-3 border border-white/15 text-[#F3F2EF] hover:border-[#7C92FF] hover:text-[#7C92FF] transition-colors cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      className="min-h-[36px] px-2 text-[#7C92FF] hover:underline cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ══ COORDINATOR RECRUITMENT CTA ═══════════════════════════════ */}
      <section
        id="coordinator-recruitment"
        aria-labelledby="heading-coordinator-recruitment"
        className="section relative overflow-hidden"
        style={{
          background: "#12141A",
          borderTop: "1px solid var(--border)",
          color: "#F3F2EF",
        }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 55% 65% at 15% 50%, rgba(85,112,255,0.14) 0%, transparent 72%), radial-gradient(ellipse 45% 55% at 88% 75%, rgba(214,255,101,0.06) 0%, transparent 72%)",
          }}
        />

        <div
          className="pointer-events-none absolute right-4 bottom-0 h-56 w-56 opacity-[0.09] hidden md:block"
          aria-hidden="true"
        >
          <img
            src={cut("Cobalt Loop with Tangerine Sphere.png")}
            alt=""
            className="h-full w-full object-contain"
            loading="lazy"
            draggable={false}
          />
        </div>

        <div className="section-inner relative z-10">
          <div className="border border-white/12 border-t-2 border-t-[#5570FF] bg-[#161922]/90 p-6 sm:p-10 lg:p-12 shadow-[0_24px_64px_rgba(0,0,0,0.42)]">
            <div className="max-w-3xl">
              <FadeReveal immediate>
                <p
                  className="label accent-bar"
                  style={{ color: "#9EA4B3", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  06 · Coordinator Recruitment · Reskilll SRMCEM
                </p>
              </FadeReveal>

              <div className="mt-3" aria-label="Become a Coordinator">
                <LineReveal
                  immediate
                  className="headline"
                  style={{ color: "#FFFFFF" }}
                  delay={0.04}
                >
                  Become a
                </LineReveal>
                <LineReveal
                  immediate
                  className="headline"
                  style={{ color: "#7C92FF", fontStyle: "italic" }}
                  delay={0.1}
                >
                  Coordinator.
                </LineReveal>
              </div>

              <h2 id="heading-coordinator-recruitment" className="sr-only">
                Become a Coordinator
              </h2>

              <FadeReveal immediate delay={0.16}>
                <p className="lead" style={{ maxWidth: "52ch", color: "rgba(243,242,239,0.8)" }}>
                  Be part of the team that builds experiences, creates opportunities, and brings
                  the Reskilll Student Chapter community to life.
                </p>
              </FadeReveal>

              <FadeReveal immediate delay={0.22}>
                <div className="mt-7 flex flex-wrap items-center gap-3.5">
                  <Button asChild magnetic>
                    <a
                      href={COORDINATOR_FORM_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="button"
                      aria-label="Apply for Coordinator Recruitment (opens Google Form in a new tab)"
                      className="group inline-flex items-center gap-2.5"
                    >
                      <span>Apply for Coordinator Recruitment</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </Button>

                  <Button asChild variant="outline">
                    <Link to="/contact" data-cursor="button">
                      Get in touch
                    </Link>
                  </Button>
                </div>
              </FadeReveal>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
