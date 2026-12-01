import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CTA } from "@/components/page";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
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
  { href: "#creative-team", label: "02 · Creative Team" },
  { href: "#tech-events", label: "03 · Tech & Events" },
  { href: "#media-outreach", label: "04 · Media & PR" },
  { href: "#faculty-guidance", label: "05 · Guidance" },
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

  const byId = (id: string) => team.find((m) => m.id === id)!;
  const saumya = byId("saumya-singh");
  const harsh = byId("harsh-singh");
  const chitransh = byId("chitransh-singh-rathaur");
  const anushka = byId("anushka-yadav");
  const arpit = byId("arpit-upadhyaya");
  const aryan = byId("aryan-rai");
  const somya = byId("somya-rai");
  const shreya = byId("shreya-srivastav");
  const gaurav = byId("gaurav-kumar");

  useEffect(() => {
    if (!selectedMember) return;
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
          src={cut(
            isDark
              ? "Futuristic Cobalt and Lime Glass Vortex.png"
              : "Glossy Blue Abstract Sculpture Landscape.png"
          )}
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
            opacity: isDark ? 0.22 : 0.16,
            zIndex: 5,
          }}
        />

        <div className="section-inner relative z-20">
          <div className="max-w-3xl">
            <FadeReveal immediate>
              <p className="label accent-bar">Chapter Organization · SRMCEM Lucknow</p>
            </FadeReveal>

            <div className="mt-3">
              <LineReveal immediate className="display-xl" delay={0}>
                Nine leaders.
              </LineReveal>
              <LineReveal
                immediate
                className="display-xl"
                delay={0.06}
                style={{ color: "var(--accent)", fontStyle: "italic" }}
              >
                Four pillars.
              </LineReveal>
            </div>

            <FadeReveal immediate delay={0.12}>
              <p className="lead">
                How the Reskilll Student Chapter is structured — from executive direction and creative
                craft to technical engineering, live event execution, and community outreach.
              </p>
            </FadeReveal>

            {/* Quick Section Jump Navigation */}
            <FadeReveal immediate delay={0.18}>
              <nav
                aria-label="Team sections"
                className="mt-6 pt-5 border-t border-[var(--border)] flex flex-wrap gap-2"
              >
                {SECTION_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    data-cursor="link"
                    className="inline-flex min-h-[38px] items-center px-3 py-1.5 text-xs font-mono tracking-wider uppercase no-underline border border-[var(--border)] bg-[var(--surface)]/80 text-[var(--fg)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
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
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-labelledby="heading-chapter-leadership"
      >
        <div className="section-inner">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end pb-7 border-b border-[var(--border)]">
            <div>
              <FadeReveal>
                <p className="label accent-bar">01 · Executive Direction</p>
              </FadeReveal>
              <h2 id="heading-chapter-leadership" className="headline mt-2.5">
                Chapter Leadership
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                Setting the chapter&apos;s vision, bridging student teams with SRMCEM, and building a
                community anchored in hands-on execution.
              </p>
            </FadeReveal>
          </div>

          {/* Asymmetric editorial pairing — NOT two identical cards */}
          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            {/* Saumya Singh — Chapter Lead (Left 7 cols, editorial split) */}
            <RevealOnScroll className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setSelectedMember(saumya)}
                data-cursor="link"
                className="group w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="grid sm:grid-cols-[1.05fr_1fr] gap-6 items-end border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-7 transition-colors duration-300 group-hover:border-[var(--accent)]">
                  {/* Portrait stage */}
                  <div className="relative flex items-end justify-center overflow-hidden bg-gradient-to-b from-[var(--surface)] to-[var(--surface-muted)] pt-6 px-4 min-h-[300px] sm:min-h-[380px]">
                    <span
                      className="absolute top-3 left-3 font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-bold"
                      aria-hidden="true"
                    >
                      01 / Lead
                    </span>
                    <span
                      className="pointer-events-none select-none absolute inset-0 flex items-center justify-center font-serif text-[170px] opacity-[0.06] text-[var(--accent)]"
                      aria-hidden="true"
                    >
                      S
                    </span>
                    <MemberPicture
                      member={saumya}
                      eager
                      className="relative z-10 flex justify-center w-full"
                      imgClassName="max-h-[350px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.03] drop-shadow-[0_16px_28px_rgba(0,0,0,0.14)]"
                    />
                  </div>

                  {/* Editorial bio/scope */}
                  <div className="flex flex-col justify-between h-full py-1">
                    <div>
                      <span className="inline-block px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-[var(--accent)] text-white font-semibold">
                        {saumya.role}
                      </span>
                      <h3
                        className="mt-3 transition-colors group-hover:text-[var(--accent)]"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(30px, 3.4vw, 46px)",
                          lineHeight: 1.02,
                          letterSpacing: "-0.02em",
                          color: "var(--fg)",
                        }}
                      >
                        {saumya.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--muted-fg)]">
                        {saumya.department}
                      </p>

                      <ul className="mt-5 space-y-2 text-sm text-[var(--muted-fg)] border-t border-[var(--border)] pt-4">
                        {saumya.responsibilities.map((r) => (
                          <li key={r} className="flex items-start gap-2 leading-snug">
                            <span className="text-[var(--accent)] mt-0.5 shrink-0">—</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>Inspect portfolio</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
                  </div>
                </div>
              </button>
            </RevealOnScroll>

            {/* Harsh Singh — Campus Ambassador (Right 5 cols, stepped offset composition) */}
            <RevealOnScroll className="lg:col-span-5 lg:mt-10" delay={0.1}>
              <button
                type="button"
                onClick={() => setSelectedMember(harsh)}
                data-cursor="link"
                className="group w-full text-left block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div className="border-t-2 border-[var(--accent)] bg-[var(--surface-muted)]/45 border-x border-b border-x-[var(--border)] border-b-[var(--border)] p-5 sm:p-6 transition-colors duration-300 group-hover:bg-[var(--surface-muted)]/75">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-bold">
                      {harsh.role}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted-fg)]">02 / Campus</span>
                  </div>

                  <div className="grid grid-cols-[135px_1fr] sm:grid-cols-[175px_1fr] gap-5 items-end">
                    <div className="relative flex items-end justify-center overflow-hidden bg-[var(--surface)] border border-[var(--border)] pt-4 px-2 min-h-[210px] sm:min-h-[245px]">
                      <MemberPicture
                        member={harsh}
                        eager
                        className="relative z-10 flex justify-center w-full"
                        imgClassName="max-h-[225px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
                      />
                    </div>

                    <div className="pb-1">
                      <h3
                        className="transition-colors group-hover:text-[var(--accent)]"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(26px, 2.8vw, 36px)",
                          lineHeight: 1.04,
                          letterSpacing: "-0.015em",
                          color: "var(--fg)",
                        }}
                      >
                        {harsh.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--muted-fg)]">
                        {harsh.department}
                      </p>
                      <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[var(--muted-fg)]">
                        {harsh.responsibilities.slice(0, 3).map((r) => (
                          <li key={r} className="flex items-start gap-2">
                            <span className="text-[var(--accent)] shrink-0">·</span>
                            <span>{r}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--muted-fg)] group-hover:text-[var(--accent)]">
                    <span>Inspect portfolio</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 02: CREATIVE TEAM ═══════════════════════════════ */}
      <section
        id="creative-team"
        className="section relative overflow-hidden"
        style={{
          background: "#101218",
          color: "#F1F0EA",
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
                  style={{ color: "#9BA3B8", "--accent": "#5570FF" } as React.CSSProperties}
                >
                  02 · Creative Direction &amp; Brand Atelier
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
              <p className="text-sm sm:text-base text-white/70 leading-relaxed">
                Shaping Reskilll&apos;s visual identity, event aesthetics, motion language, and design
                consistency across every digital and physical touchpoint.
              </p>
            </FadeReveal>
          </div>

          {/* Dual Studio Composition — equal respect, contrasting photographic treatments */}
          <div className="mt-8 grid gap-7 md:grid-cols-2 md:items-stretch">
            {/* Chitransh Singh Rathaur — Creative Lead (Full SRMCEM scene preserved) */}
            <RevealOnScroll>
              <button
                type="button"
                onClick={() => setSelectedMember(chitransh)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col border border-white/12 bg-[#161922] transition-colors duration-300 hover:border-[#5570FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5570FF]"
              >
                <div className="relative aspect-[4/4.3] w-full overflow-hidden bg-[#0A0C10]">
                  <MemberPicture
                    member={chitransh}
                    className="block h-full w-full"
                    imgClassName="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(16,18,24,0.92) 0%, rgba(16,18,24,0.22) 45%, transparent 100%)",
                    }}
                  />
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-black/55 backdrop-blur-md border border-white/20 text-white">
                      {chitransh.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/70">Art Direction</span>
                  </div>
                  <div className="absolute bottom-5 left-5 right-5">
                    <h3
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
                    <span>→</span>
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

                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-20">
                    <span className="px-2.5 py-1 text-[11px] font-mono uppercase tracking-widest bg-white/12 backdrop-blur-md border border-white/20 text-white">
                      {anushka.role}
                    </span>
                    <span className="font-mono text-[11px] text-white/70">Visual Storytelling</span>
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
                    <span>→</span>
                  </div>
                </div>
              </button>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03: TECHNOLOGY & EVENTS ═════════════════════════ */}
      <section
        id="tech-events"
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-labelledby="heading-tech-events"
      >
        <div className="section-inner">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-[var(--border)]">
            <div>
              <FadeReveal>
                <p className="label accent-bar">03 · Engineering &amp; Execution</p>
              </FadeReveal>
              <h2 id="heading-tech-events" className="headline mt-2.5">
                Technology &amp; Events
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                Where technical infrastructure meets on-ground delivery — building the platforms,
                labs, and logistics that power every workshop, CTF, and hackathon.
              </p>
            </FadeReveal>
          </div>

          {/* Connected architectural split layout */}
          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            {/* Arpit Upadhyaya — Tech Lead */}
            <RevealOnScroll>
              <button
                type="button"
                onClick={() => setSelectedMember(arpit)}
                data-cursor="link"
                className="group relative w-full h-full text-left overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {/* Technical fine grid motif */}
                <div
                  className="pointer-events-none absolute inset-0 tech-grid"
                  style={{ opacity: 0.2 }}
                  aria-hidden="true"
                />

                <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-center sm:items-end">
                  <div className="w-full sm:w-[220px] shrink-0 flex items-end justify-center bg-[var(--bg)] border border-[var(--border)] pt-5 px-3 min-h-[250px] overflow-hidden">
                    <MemberPicture
                      member={arpit}
                      className="flex justify-center w-full"
                      imgClassName="max-h-[235px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
                    />
                  </div>

                  <div className="flex-1 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-bold">
                        {arpit.role}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-fg)]">
                        SYS // TECH
                      </span>
                    </div>

                    <h3
                      className="mt-2 transition-colors group-hover:text-[var(--accent)]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(26px, 2.8vw, 36px)",
                        lineHeight: 1.05,
                        color: "var(--fg)",
                      }}
                    >
                      {arpit.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--muted-fg)]">
                      {arpit.department}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[var(--muted-fg)]">
                      {arpit.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="font-mono text-[var(--accent)] shrink-0">&gt;</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>Inspect technical scope</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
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
                className="group relative w-full h-full text-left overflow-hidden border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-7 transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                {/* Warm diagonal cadence strip */}
                <div
                  className="pointer-events-none absolute top-0 right-0 w-28 h-28 opacity-15"
                  aria-hidden="true"
                  style={{
                    background:
                      "repeating-linear-gradient(135deg, var(--accent) 0 1px, transparent 1px 10px)",
                  }}
                />

                <div className="relative z-10 flex flex-col sm:flex-row gap-6 items-center sm:items-end">
                  <div className="w-full sm:w-[220px] shrink-0 flex items-end justify-center bg-[var(--surface-muted)]/60 border border-[var(--border)] pt-5 px-3 min-h-[250px] overflow-hidden">
                    <MemberPicture
                      member={aryan}
                      className="flex justify-center w-full"
                      imgClassName="max-h-[235px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
                    />
                  </div>

                  <div className="flex-1 w-full">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-bold">
                        {aryan.role}
                      </span>
                      <span className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted-fg)]">
                        OPS // LIVE
                      </span>
                    </div>

                    <h3
                      className="mt-2 transition-colors group-hover:text-[var(--accent)]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(26px, 2.8vw, 36px)",
                        lineHeight: 1.05,
                        color: "var(--fg)",
                      }}
                    >
                      {aryan.name}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-[var(--muted-fg)]">
                      {aryan.department}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-[var(--muted-fg)]">
                      {aryan.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2">
                          <span className="font-mono text-[var(--accent)] shrink-0">◆</span>
                          <span>{r}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                      <span>Inspect operations scope</span>
                      <span className="transition-transform group-hover:translate-x-1">→</span>
                    </div>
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
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-labelledby="heading-media-outreach"
      >
        <div className="section-inner">
          <div className="grid gap-5 lg:grid-cols-[1.1fr_0.9fr] lg:items-end pb-7 border-b border-[var(--border)]">
            <div>
              <FadeReveal>
                <p className="label accent-bar">04 · Narrative, Media &amp; Growth</p>
              </FadeReveal>
              <h2 id="heading-media-outreach" className="headline mt-2.5">
                Media, Communications &amp; Outreach
              </h2>
            </div>
            <FadeReveal delay={0.1}>
              <p className="text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                Documenting what students build, shaping the chapter&apos;s public voice, and
                connecting with partners and peers across campus.
              </p>
            </FadeReveal>
          </div>

          {/* Asymmetric 12-column editorial trio: 7-col Media Pair + 5-col Marketing & PR Feature */}
          <div className="mt-8 grid gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Shared Social Media Editorial Spread (Somya Rai + Shreya Srivastav) */}
            <div className="lg:col-span-7 border border-[var(--border)] bg-[var(--bg)] p-5 sm:p-6 flex flex-col justify-between">
              <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                  Social Media &amp; Digital Storytelling
                </span>
                <span className="font-mono text-[11px] text-[var(--muted-fg)]">
                  Lead &amp; Co-Lead
                </span>
              </div>

              <div className="mt-5 grid gap-6 sm:grid-cols-2">
                {[somya, shreya].map((member, idx) => (
                  <RevealOnScroll key={member.id} delay={idx * 0.08}>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(member)}
                      data-cursor="link"
                      className="group w-full text-left flex flex-col h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                    >
                      <div className="relative flex items-end justify-center overflow-hidden bg-[var(--surface)] border border-[var(--border)] pt-5 px-3 min-h-[255px]">
                        <span
                          className="pointer-events-none select-none absolute top-2 right-3 font-serif text-5xl opacity-10 text-[var(--accent)]"
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                        <MemberPicture
                          member={member}
                          className="relative z-10 flex justify-center w-full"
                          imgClassName="max-h-[240px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
                        />
                      </div>

                      <div className="mt-4 flex-1 flex flex-col justify-between">
                        <div>
                          <p className="font-mono text-[11px] uppercase tracking-wider text-[var(--accent)] font-semibold">
                            {member.role}
                          </p>
                          <h3
                            className="mt-1 transition-colors group-hover:text-[var(--accent)]"
                            style={{
                              fontFamily: "var(--font-serif)",
                              fontSize: "clamp(24px, 2.4vw, 32px)",
                              lineHeight: 1.06,
                              color: "var(--fg)",
                            }}
                          >
                            {member.name}
                          </h3>
                          <ul className="mt-3 space-y-1 text-xs text-[var(--muted-fg)]">
                            {member.responsibilities.slice(0, 3).map((r) => (
                              <li key={r} className="flex items-start gap-1.5">
                                <span className="text-[var(--accent)]">·</span>
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="mt-4 pt-2.5 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--muted-fg)] group-hover:text-[var(--accent)]">
                          <span>View role</span>
                          <span>→</span>
                        </div>
                      </div>
                    </button>
                  </RevealOnScroll>
                ))}
              </div>
            </div>

            {/* Gaurav Kumar — Marketing & PR Lead (5 cols) */}
            <RevealOnScroll className="lg:col-span-5" delay={0.14}>
              <button
                type="button"
                onClick={() => setSelectedMember(gaurav)}
                data-cursor="link"
                className="group w-full h-full text-left flex flex-col justify-between border border-[var(--border)] bg-[var(--surface-muted)]/55 p-5 sm:p-6 transition-colors duration-300 hover:border-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 pb-4 border-b border-[var(--border)]">
                    <span className="font-mono text-xs uppercase tracking-widest text-[var(--accent)] font-semibold">
                      {gaurav.role}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--muted-fg)]">
                      {gaurav.department}
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-[140px_1fr] sm:grid-cols-[175px_1fr] gap-5 items-end">
                    <div className="relative flex items-end justify-center overflow-hidden bg-[var(--surface)] border border-[var(--border)] pt-4 px-2 min-h-[240px]">
                      <MemberPicture
                        member={gaurav}
                        className="relative z-10 flex justify-center w-full"
                        imgClassName="max-h-[225px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04] drop-shadow-[0_12px_20px_rgba(0,0,0,0.12)]"
                      />
                    </div>

                    <div className="pb-1">
                      <h3
                        className="transition-colors group-hover:text-[var(--accent)]"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(26px, 2.8vw, 36px)",
                          lineHeight: 1.05,
                          color: "var(--fg)",
                        }}
                      >
                        {gaurav.name}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[var(--muted-fg)]">
                        Outreach &amp; Public Relations
                      </p>
                    </div>
                  </div>

                  <ul className="mt-5 space-y-2 text-xs sm:text-sm text-[var(--muted-fg)] border-t border-[var(--border)] pt-4">
                    {gaurav.responsibilities.map((r) => (
                      <li key={r} className="flex items-start gap-2">
                        <span className="text-[var(--accent)] shrink-0">—</span>
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 pt-3 border-t border-[var(--border)] flex items-center justify-between text-xs font-mono text-[var(--accent)]">
                  <span>Inspect outreach scope</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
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
            "linear-gradient(180deg, var(--bg) 0%, var(--surface-muted) 100%)",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-faculty-guidance"
      >
        <div className="section-inner">
          <RevealOnScroll>
            <div className="mx-auto max-w-4xl border border-[var(--border)] bg-[var(--surface)] px-6 py-10 sm:px-12 sm:py-14 text-center shadow-[0_18px_48px_rgba(23,23,23,0.05)]">
              {/* Academic crest monogram */}
              <div
                className="mx-auto mb-5 flex h-14 w-14 items-center justify-center border border-[var(--border)] bg-[var(--bg)] font-serif text-xl italic text-[var(--accent)]"
                aria-hidden="true"
              >
                SC
              </div>

              <p
                id="heading-faculty-guidance"
                className="label tracking-[0.16em]"
                style={{ color: "var(--accent)" }}
              >
                UNDER THE GUIDANCE OF
              </p>

              <h2
                className="mt-4"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(34px, 5vw, 62px)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                  color: "var(--fg)",
                }}
              >
                {facultyCoordinator.name}
              </h2>

              <p
                className="mt-2 font-mono text-xs sm:text-sm uppercase tracking-[0.14em]"
                style={{ color: "var(--muted-fg)" }}
              >
                {facultyCoordinator.title} · SRMCEM Lucknow
              </p>

              <div
                className="mx-auto my-6 h-px w-16"
                style={{ background: "var(--accent)", opacity: 0.45 }}
                aria-hidden="true"
              />

              <p
                className="mx-auto max-w-[44ch] italic"
                style={{
                  fontFamily: "var(--font-serif)",
                  fontSize: "clamp(20px, 2.2vw, 26px)",
                  lineHeight: 1.35,
                  color: "var(--fg)",
                }}
              >
                &ldquo;Guided by experience. Empowering student ambition.&rdquo;
              </p>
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
            <p className="label" style={{ color: "rgba(255,255,255,0.7)" }}>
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
              style={{ color: "rgba(255,255,255,0.78)", maxWidth: "48ch", lineHeight: 1.65 }}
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
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`Leadership Profile: ${selectedMember.name}`}
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0, y: 16 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.96, opacity: 0, y: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl overflow-hidden bg-[var(--surface)] border border-[var(--border)] shadow-2xl text-[var(--fg)]"
            >
              <button
                ref={closeBtnRef}
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Close profile dialog"
                className="absolute top-3.5 right-3.5 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--fg)] hover:bg-[var(--accent)] hover:text-white transition-colors cursor-pointer"
              >
                ✕
              </button>

              <div className="grid md:grid-cols-12 max-h-[86vh] overflow-y-auto">
                <div
                  className="md:col-span-5 relative flex items-end justify-center min-h-[260px] md:min-h-[420px] p-5 overflow-hidden"
                  style={{
                    background: selectedMember.photo.isScene
                      ? "#0E1015"
                      : "linear-gradient(180deg, var(--bg) 0%, var(--surface-muted) 100%)",
                  }}
                >
                  {!selectedMember.photo.isScene && (
                    <span
                      className="absolute inset-0 flex items-center justify-center font-serif text-[160px] select-none pointer-events-none opacity-[0.06] text-[var(--accent)]"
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
                        : "max-h-[320px] w-auto object-contain object-bottom drop-shadow-[0_14px_26px_rgba(0,0,0,0.14)]"
                    )}
                  />
                </div>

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
                        fontSize: "clamp(28px, 3.2vw, 42px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.015em",
                        color: "var(--fg)",
                      }}
                    >
                      {selectedMember.name}
                    </h2>

                    <p className="font-mono text-sm text-[var(--muted-fg)] mt-1">
                      {selectedMember.role} · Reskilll SRMCEM
                    </p>

                    <div className="mt-5 pt-4 border-t border-[var(--border)]">
                      <p className="text-xs font-mono uppercase tracking-wider text-[var(--muted-fg)] mb-2.5">
                        Role Responsibilities
                      </p>
                      <ul className="space-y-2 text-sm text-[var(--fg)]">
                        {selectedMember.responsibilities.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <span className="text-[var(--accent)] mt-0.5">✦</span>
                            <span className="leading-relaxed">{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[var(--border)] flex items-center justify-between gap-3 text-xs font-mono">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cycleMember(-1)}
                        className="min-h-[36px] px-3 border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleMember(1)}
                        className="min-h-[36px] px-3 border border-[var(--border)] text-[var(--fg)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        Next →
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedMember(null)}
                      className="min-h-[36px] px-2 text-[var(--accent)] hover:underline cursor-pointer"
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

      <CTA title="Join in." />
    </>
  );
}
