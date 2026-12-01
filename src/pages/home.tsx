import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/page";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import { HandUnderline, CrayonShield, CrayonTerminal } from "@/components/ui/handdrawn";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { BlueRibbonTransition } from "@/components/ui/blue-ribbon-transition";
import { VIDEO_CONFIG } from "@/data/video-config";
import { programs } from "@/data/programs";
import { team } from "@/data/team";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale, MarqueeStrip } from "@/components/ui/section-transitions";
import { ParallaxLayer } from "@/components/ui/parallax-section";
import { WordmarkHero } from "@/components/layout/wordmark";

/* ─── Framer Motion variants ────────────────────────────────────── */
const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
};
const heroLine = {
  hidden: { opacity: 0, y: 56, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1, y: 0, clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};
const heroFade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
};

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const domains = [
  { n: "01", name: "Cybersecurity", description: "Understand threats, defense, and attack surfaces.", href: "/programs#cybersecurity-fundamentals", img: cut("Futuristic Chrome Shield Emblem.png"), accent: "#214BFF", dark: false, wide: true },
  { n: "02", name: "Programming & Dev", description: "Build tools, scripts, and working software.", href: "/programs#hackathons-builds", img: cut("Floating Blue Chrome Glass Cube.png"), accent: "#FF79C8", dark: false, wide: false },
  { n: "03", name: "Reasoning & Aptitude", description: "Logic, analytical thinking, and problem-solving under pressure.", href: "/programs#reasoning-aptitude", img: cut("Glossy Geometric Progression Sculpture.png"), accent: "#214BFF", dark: false, wide: false },
  { n: "04", name: "Hackathons", description: "Prototype, ship, and pitch in compressed timeframes.", href: "/programs#hackathons-builds", img: cut("Geometric Blue and Orange Sculpture.png"), accent: "#FF79C8", dark: false, wide: false },
  { n: "05", name: "Capture The Flag", description: "Competitive cybersecurity challenges across multiple disciplines.", href: "/programs#capture-the-flag", img: cut("Neon Lime Network Lattice.png"), accent: "#D6FF65", dark: true, wide: false },
  { n: "06", name: "Webinars & Showcases", description: "Learn from practitioners and present your own work.", href: "/programs#webinars-showcases", img: cut("Glowing Blue Network Globe.png"), accent: "#214BFF", dark: false, wide: false },
];

const stats = [
  { label: "Programs", value: "6+" },
  { label: "Domains", value: "7" },
  { label: "Events planned", value: "10+" },
  { label: "Leadership", value: "8" },
];

export default function HomePage() {
  usePageMeta(
    "Reskilll Student Chapter",
    "A student-led technology community at SRMCEM learning cybersecurity, building projects and competing together."
  );
  const { data, isLoading, error } = useEvents();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const upcoming = (data ?? []).filter((e) => e.status !== "done" && e.status !== "cancelled");

  /* Scroll-driven hero parallax */
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY       = useTransform(heroScroll, [0, 1], [0, 120]);
  const heroOpacity = useTransform(heroScroll, [0, 0.65], [1, 0]);
  const heroObjY    = useTransform(heroScroll, [0, 1], [0, -60]);

  const heroVideoConfig = isDark ? VIDEO_CONFIG.home.hero.dark : VIDEO_CONFIG.home.hero.light;

  return (
    <>
      {/* ══ SECTION 01 — CINEMATIC HERO (Full-bleed video) ══════════════ */}
      <VideoBackground
        config={heroVideoConfig}
        priority
        parallaxFactor={0.12}
        as="section"
        className="hero-stage relative"
        style={{ paddingInline: "var(--gutter)", paddingBlock: "clamp(72px,10vw,140px)" }}
      >
        {/* Technical grid overlay */}
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" style={{ zIndex: 3, opacity: isDark ? 0.08 : 0.15 }} />

        {/* Content layer */}
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-20" style={{ width: "100%" }}>

          {/* Copy column */}
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="z-10">

            {/* Official logo — prominent hero lockup */}
            <motion.div
              variants={heroFade}
              className="mb-6"
              style={{ display: "inline-block" }}
            >
              <WordmarkHero />
            </motion.div>

            <motion.p
              className="label"
              variants={heroFade}
              style={{
                display: "inline-flex", alignItems: "center", gap: "8px",
                color: isDark ? "rgba(214,255,101,0.9)" : "var(--accent)",
                background: isDark ? "rgba(214,255,101,0.08)" : "rgba(33,75,255,0.08)",
                border: `1px solid ${isDark ? "rgba(214,255,101,0.2)" : "rgba(33,75,255,0.2)"}`,
                padding: "4px 10px",
              }}
            >
              <span style={{ display: "inline-block", width: "6px", height: "6px", borderRadius: "50%", background: isDark ? "#D6FF65" : "var(--accent)" }} />
              Reskilll Student Chapter · SRMCEM Lucknow
            </motion.p>

            <h1
              className="display mt-4"
              style={{ color: isDark ? "#F1F0EA" : "#171717" }}
              aria-label="Build. Explore. Break limits."
            >
              <span className="block overflow-hidden">
                <motion.span className="block" variants={heroLine}>Build.</motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  variants={heroLine}
                  style={{ color: isDark ? "#D6FF65" : "var(--accent)", fontStyle: "italic" }}
                >
                  Explore.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block" variants={heroLine} style={{ color: isDark ? "#F1F0EA" : "#171717" }}>Break limits.</motion.span>
              </span>
            </h1>

            {/* Hand-drawn underline */}
            <motion.div variants={heroFade} className="pointer-events-none mt-1 w-[min(480px,90vw)]" aria-hidden="true">
              <HandUnderline />
            </motion.div>

            <motion.p
              className="lead"
              variants={heroFade}
              style={{ color: isDark ? "rgba(241,240,234,0.75)" : "var(--muted-fg)" }}
            >
              A community for curious minds, ambitious builders, and future
              technologists. Cybersecurity, creative problem-solving, and
              ambitious student projects — learn by doing.
            </motion.p>

            <motion.div className="mt-8 flex flex-wrap items-center gap-3.5" variants={heroFade}>
              <Button asChild magnetic>
                <Link to="/events" data-cursor="button">Explore Reskilll</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/about" data-cursor="button">Our Community</Link>
              </Button>
              <Link to="/team" className="ulink hidden sm:inline" data-cursor="link"
                style={{ color: isDark ? "rgba(241,240,234,0.8)" : undefined }}
              >
                Meet the team
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 max-w-sm sm:max-w-none"
              variants={heroFade}
            >
              {stats.map((s) => (
                <div key={s.label} className="stat-block" style={{ borderTopColor: isDark ? "rgba(241,240,234,0.15)" : "var(--border)" }}>
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(28px, 4vw, 48px)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                      color: isDark ? "#D6FF65" : "var(--accent)",
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: isDark ? "rgba(241,240,234,0.55)" : "var(--muted-fg)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual column — floating 3D sculpture */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: heroObjY }}
            >
              <motion.img
                src={isDark ? cut("Futuristic Cobalt and Lime Glass Vortex.png") : cut("Chrome and Cobalt Fluid Sculpture.png")}
                alt={isDark ? "Cobalt and lime glass vortex sculpture" : "Chrome and cobalt fluid sculpture"}
                loading="eager"
                draggable={false}
                className="w-full object-contain select-none"
                style={{
                  maxHeight: "580px",
                  filter: isDark
                    ? "drop-shadow(0 0 60px rgba(85,112,255,0.4)) drop-shadow(0 32px 80px rgba(0,0,0,0.7))"
                    : "drop-shadow(0 0 40px rgba(33,75,255,0.25)) drop-shadow(0 24px 64px rgba(0,0,0,0.18))",
                }}
                animate={{ y: [0, -18, -6, 0], rotate: [0, 1.2, -0.8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                data-cursor="image"
              />
            </motion.div>

            {/* Secondary accent */}
            <motion.div
              className="pointer-events-none absolute -top-8 -right-8 z-20 hidden xl:block"
              initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
              animate={{ opacity: 0.85, scale: 1, rotate: 0 }}
              transition={{ duration: 1.1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              <motion.img
                src={cut("Futuristic Chrome Cube Sculpture.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="object-contain select-none"
                style={{ width: "130px", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.3))" }}
                animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />
            </motion.div>

            {/* Tertiary accent */}
            <motion.div
              className="pointer-events-none absolute -bottom-8 -left-6 z-0 hidden lg:block"
              initial={{ opacity: 0, scale: 0.7, y: 30 }}
              animate={{ opacity: 0.7, scale: 1, y: 0 }}
              transition={{ duration: 1, delay: 1, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden="true"
            >
              <motion.img
                src={isDark ? cut("Neon Lime Network Lattice.png") : cut("Cobalt Loop with Tangerine Sphere.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="object-contain select-none"
                style={{ width: "110px", filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.25))" }}
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
            </motion.div>
          </div>
        </div>

        {/* Dark terminal annotation */}
        {isDark && (
          <div className="pointer-events-none absolute bottom-4 right-[var(--gutter)] hidden opacity-25 lg:block" aria-hidden="true">
            <CrayonTerminal className="h-10 w-16" />
          </div>
        )}

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: heroOpacity, zIndex: 10 }}
          aria-hidden="true"
        >
          <span className="label text-[10px]" style={{ color: isDark ? "rgba(241,240,234,0.5)" : "var(--muted-fg)" }}>scroll</span>
          <motion.div
            className="w-px h-10"
            style={{ background: isDark ? "rgba(241,240,234,0.4)" : "var(--muted-fg)" }}
            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </VideoBackground>

      {/* ══ MARQUEE STRIP ══════════════════════════════════════════════ */}
      <MarqueeStrip items={["Cybersecurity", "Build. Break. Learn.", "Capture The Flag", "Hackathons", "Student Community", "Webinars", "Reasoning & Aptitude", "Open to All", "SRMCEM Lucknow"]} />

      {/* ══ SECTION 02 — INTRODUCING RESKILLL ════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", overflow: "visible" }}
      >
        <div className="grid gap-[var(--gutter)] lg:grid-cols-[5fr_4fr] items-center">
          {/* Left: editorial manifesto */}
          <div className="relative z-10">
            <FadeReveal>
              <p className="label accent-bar">About the community</p>
            </FadeReveal>
            <div className="mt-6 space-y-0">
              <LineReveal className="headline" delay={0}>The classroom</LineReveal>
              <LineReveal className="headline" delay={0.1} style={{ color: "var(--accent)", fontStyle: "italic" } as React.CSSProperties}>
                is only the start.
              </LineReveal>
            </div>

            <FadeReveal delay={0.3}>
              <p className="lead mt-6" style={{ maxWidth: "50ch" }}>
                Reskilll Student Chapter is where students stop watching and start building.
                We run workshops, competitions, and collaborative projects
                that turn curious minds into capable technologists.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "48ch" }}>
                The community is built around a simple belief: real ability
                comes from doing, not observing. Every workshop, every CTF
                challenge, every hackathon sprint is designed around that idea.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/about" className="ulink" data-cursor="link">Read our story</Link>
                <span style={{ color: "var(--border)" }}>·</span>
                <Link to="/programs" className="ulink" data-cursor="link">Explore programs</Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right: floating 2.5D sculpture */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
            <FadeReveal delay={0.2}>
              <div style={{ overflow: "visible" }}>
                <ParallaxLayer speed={0.15} className="relative w-full">
                  <div className="relative" style={{ overflow: "visible" }}>
                    <motion.img
                      src={isDark ? cut("Futuristic Cobalt and Lime Glass Vortex.png") : cut("Chrome and Cobalt Fluid Sculpture.png")}
                      alt={isDark ? "Abstract cobalt and lime glass vortex" : "Chrome and cobalt fluid sculpture"}
                      loading="lazy"
                      draggable={false}
                      className="w-full object-contain select-none"
                      style={{
                        maxHeight: "520px",
                        filter: isDark
                          ? "drop-shadow(0 0 50px rgba(85,112,255,0.35)) drop-shadow(0 24px 64px rgba(0,0,0,0.65))"
                          : "drop-shadow(0 0 32px rgba(33,75,255,0.2)) drop-shadow(0 20px 56px rgba(0,0,0,0.15))",
                      }}
                      animate={{ y: [0, -14, -4, 0] }}
                      transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                      data-cursor="image"
                    />
                    {/* Secondary floating accent */}
                    <div className="pointer-events-none absolute -bottom-6 -right-6 z-[-1]" aria-hidden="true">
                      <motion.img
                        src={cut("Futuristic Blue Helix Sculpture.png")}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="object-contain select-none"
                        style={{ width: "120px", opacity: 0.65, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))" }}
                        animate={{ y: [0, -8, 0], rotate: [0, 180, 360] }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                      />
                    </div>
                    {/* Editorial annotation */}
                    <div className="absolute bottom-2 left-2 mono text-[11px]" style={{ color: "var(--muted-fg)" }} aria-hidden="true">
                      Reskilll Student Chapter · 2026
                    </div>
                  </div>
                </ParallaxLayer>
              </div>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03 — EXPLORE OUR DOMAINS ════════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Explore our domains"
      >
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <FadeReveal><p className="label accent-bar">What we do</p></FadeReveal>
            <LineReveal className="headline mt-4" delay={0.1}>Explore our domains.</LineReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/programs" className="ulink shrink-0" data-cursor="link">All programs →</Link>
          </FadeReveal>
        </div>

        {/* Domain grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d, i) => (
            <RevealOnScroll key={d.n} delay={i * 0.06} className={i === 0 ? "lg:col-span-2" : ""}>
              <Link
                to={d.href}
                className="group block domain-card-v2 no-underline"
                style={{
                  background: d.dark ? "#0C0D10" : "var(--surface)",
                  padding: i === 0 ? "clamp(28px,4vw,56px)" : "clamp(20px,3vw,36px)",
                  border: "1px solid var(--border)",
                }}
                aria-label={`Explore ${d.name}`}
                data-cursor="link"
              >
                <div className={`flex ${i === 0 ? "lg:flex-row" : "flex-col"} gap-4 items-${i === 0 ? "center" : "start"}`}>
                  <div
                    className={`${i === 0 ? "lg:w-52 lg:shrink-0" : "w-full"} flex items-center justify-center`}
                    style={{ height: i === 0 ? "auto" : "clamp(140px, 22vw, 200px)" }}
                  >
                    <motion.img
                      src={d.img}
                      alt=""
                      loading="lazy"
                      draggable={false}
                      className="object-contain select-none obj-layer"
                      style={{
                        height: i === 0 ? "clamp(160px,20vw,240px)" : "100%",
                        width: "auto",
                        maxWidth: i === 0 ? "220px" : "180px",
                        filter: d.dark
                          ? "drop-shadow(0 0 30px rgba(85,112,255,0.4)) drop-shadow(0 16px 40px rgba(0,0,0,0.6))"
                          : "drop-shadow(0 12px 32px rgba(0,0,0,0.18))",
                      }}
                      whileHover={{ scale: 1.08, y: -6 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                    />
                  </div>
                  <div className="rule pt-4 flex-1">
                    <span className="mono text-[10px]" style={{ color: d.dark ? "#5570FF" : "var(--accent)" }}>{d.n}</span>
                    <h3 className="mt-1" style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: i === 0 ? "clamp(24px, 3vw, 42px)" : "clamp(20px, 2vw, 26px)",
                      lineHeight: 1.1, letterSpacing: "-0.01em",
                      color: d.dark ? "#F1F0EA" : "var(--fg)",
                    }}>
                      {d.name}
                    </h3>
                    <p className="mt-1.5 text-sm" style={{ color: d.dark ? "#9298A8" : "var(--muted-fg)", lineHeight: 1.6 }}>
                      {d.description}
                    </p>
                    <span className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest group-hover:gap-2.5 transition-all duration-200"
                      style={{ color: d.dark ? "#5570FF" : "var(--accent)" }}>
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ SECTION 04 — CYBERSECURITY (always dark, full video immersion) ═ */}
      <VideoBackground
        config={VIDEO_CONFIG.home.cybersecurity}
        as="section"
        className="section"
        style={{ borderTop: "1px solid #2A2D36" }}
        contentZIndex={10}
      >
        {/* Fine grid overlay */}
        <div className="pointer-events-none absolute inset-0 tech-grid-fine" aria-hidden="true" style={{ zIndex: 3 }} />

        {/* Accent glow */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 60% 60% at 80% 50%, rgba(85,112,255,0.08) 0%, transparent 70%)",
            zIndex: 3,
          }}
        />

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] relative z-10">
          {/* Left: editorial copy */}
          <div>
            <FadeReveal>
              <p className="label accent-bar" style={{ color: "#9298A8", "--accent": "#5570FF" } as React.CSSProperties}>Cybersecurity</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" style={{ color: "#F1F0EA" } as React.CSSProperties} delay={0.05}>Know your</LineReveal>
              <LineReveal className="headline" style={{ color: "#5570FF", fontStyle: "italic" } as React.CSSProperties} delay={0.15}>attack surface.</LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ color: "#9298A8", maxWidth: "46ch" }}>
                From web security fundamentals to Capture The Flag competitions,
                we learn how systems fail so we can build systems that don't.
              </p>
            </FadeReveal>
            <FadeReveal delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/programs#cybersecurity-fundamentals"
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest transition-all hover:opacity-90"
                  style={{ background: "#5570FF", color: "#fff" }}
                  data-cursor="button"
                >Fundamentals</Link>
                <Link
                  to="/programs#capture-the-flag"
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest border transition-all hover:border-[#5570FF] hover:text-[#5570FF]"
                  style={{ borderColor: "#2A2D36", color: "#9298A8" }}
                  data-cursor="link"
                >Capture The Flag</Link>
              </div>
            </FadeReveal>

            {/* Stats strip */}
            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 relative z-10">
              {[
                { label: "Security tracks", value: "3" },
                { label: "CTF disciplines", value: "4+" },
                { label: "Lab format", value: "Authorized" },
                { label: "Skill level", value: "All levels" },
              ].map((s, i) => (
                <RevealOnScroll key={s.label} delay={i * 0.08}>
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(24px, 3.5vw, 40px)", lineHeight: 1, color: "#5570FF" }}>
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: "#9298A8" }}>{s.label}</p>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Right: video panel + floating sculptural accents */}
          <ScrollTriggeredScale delay={0.2}>
            <div className="relative" data-cursor="image" style={{ overflow: "visible" }}>
              <VideoPanel
                config={VIDEO_CONFIG.home.cybersecurity}
                aspectRatio="16/9"
                withCornerAccents
                caption="Digital Cybersecurity Network · Reskilll Defense Mesh"
              />

              {/* Large floating lock */}
              <div className="pointer-events-none absolute -top-10 -right-12 hidden lg:block" aria-hidden="true" style={{ zIndex: 10 }}>
                <motion.img
                  src={cut("Futuristic Neon Cybersecurity Lock.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{ width: "160px", filter: "drop-shadow(0 0 30px rgba(85,112,255,0.5)) drop-shadow(0 16px 40px rgba(0,0,0,0.7))" }}
                  animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              {/* Shield bottom-left */}
              <div className="pointer-events-none absolute -bottom-8 -left-10 hidden lg:block" aria-hidden="true" style={{ zIndex: 10 }}>
                <motion.img
                  src={cut("Futuristic Chrome Shield Emblem.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{ width: "100px", opacity: 0.7, filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.6))" }}
                  animate={{ y: [0, 6, 0], rotate: [0, -3, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />
              </div>
            </div>
          </ScrollTriggeredScale>
        </div>
      </VideoBackground>

      {/* ══ SECTION 05 — COMMUNITY SPIRIT ════════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Community"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.6fr] relative z-10">
          <div>
            <FadeReveal><p className="label accent-bar">The community</p></FadeReveal>
            <div className="mt-4">
              <LineReveal className="display" delay={0}>Curiosity</LineReveal>
              <LineReveal className="display" delay={0.1} style={{ color: "var(--accent)", fontStyle: "italic" } as React.CSSProperties}>
                creates momentum.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ maxWidth: "56ch" }}>
                Every member brings a different angle — systems thinking, creative
                problem solving, design, security, or pure stubbornness. Together,
                we figure things out that none of us could alone.
              </p>
            </FadeReveal>

            {/* Principles list */}
            <div className="mt-8 grid gap-5 sm:grid-cols-2 relative z-10">
              {[
                { title: "Learn in public", body: "Ask questions and share what you're working through. Confusion is part of the process.", n: "01" },
                { title: "Build with intent", body: "Make things that solve a real problem. Prototype, iterate, and ship something real.", n: "02" },
                { title: "Explore responsibly", body: "Test only what you're authorized to test. Responsible disclosure matters.", n: "03" },
                { title: "Grow together", body: "Teach what you learn and lift others up. The community is stronger than any individual.", n: "04" },
              ].map((p, i) => (
                <RevealOnScroll key={p.n} delay={i * 0.08}>
                  <div className="rule pt-5">
                    <span className="mono text-[11px]" style={{ color: "var(--accent)" }} aria-hidden="true">{p.n}</span>
                    <h3 className="mt-2" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px, 2.5vw, 28px)", lineHeight: 1.1, letterSpacing: "-0.01em", color: "var(--fg)" }}>
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>{p.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Right: floating 2.5D sculpture */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 40 }}
              whileInView={{ opacity: 0.65, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src={cut("Glossy Blue Abstract Sculpture Landscape.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="w-full object-contain select-none"
                style={{ maxHeight: "460px", filter: "drop-shadow(0 24px 64px rgba(0,0,0,0.2))" }}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 06 — PROGRAMS & ACTIVITIES ══════════════════════ */}
      <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }} aria-label="Programs and activities">
        <FadeReveal>
          <p className="label accent-bar">Programs</p>
          <h2 className="headline mt-4" style={{ color: "var(--fg)" }}>Learn. Practice. Compete.</h2>
          <p className="lead">Six program tracks, each designed around doing rather than just listening.</p>
        </FadeReveal>

        <div className="mt-10 space-y-3">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-all duration-200"
                style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                data-cursor="link"
                aria-label={`Explore ${p.name}`}
              >
                <span className="shrink-0 font-mono text-xs font-bold" style={{ color: "var(--accent)" }}>0{p.n}</span>
                <div className="flex-1 min-w-0">
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.15, letterSpacing: "-0.01em", color: "var(--fg)" }}>
                    {p.name}
                  </p>
                  <p className="mt-1 text-sm truncate" style={{ color: "var(--muted-fg)" }}>{p.description}</p>
                </div>
                <motion.span
                  className="shrink-0 font-bold text-sm transition-colors hidden sm:block"
                  style={{ color: "var(--accent)" }}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >→</motion.span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        {/* Two video panels — editorial layout */}
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ScrollTriggeredScale delay={0}>
            <VideoPanel
              config={VIDEO_CONFIG.home.programs}
              withCornerAccents
              caption="Blue Ribbon Flow · Editorial Programs Visual"
            />
          </ScrollTriggeredScale>

          <div className="hidden sm:flex items-center justify-center p-6" style={{ border: "1px solid var(--border)", background: "var(--bg)", minHeight: "200px" }}>
            <ScrollTriggeredScale delay={0.1}>
              <motion.img
                src={isDark ? cut("Neon Geometric Sci-Fi Sculpture.png") : cut("Cobalt Glass Geometric Sculpture.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="object-contain select-none"
                style={{ maxHeight: "160px", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.18))" }}
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              />
            </ScrollTriggeredScale>
          </div>

          <ScrollTriggeredScale delay={0.2} className="hidden lg:block">
            <VideoPanel
              config={VIDEO_CONFIG.home.ctf}
              withCornerAccents
              caption="Capture The Flag · Electric Blue Flag"
            />
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ══ SECTION 07 — EVENTS HIGHLIGHTS ══════════════════════════ */}
      <section className="section relative" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }} aria-label="Upcoming events">
        <div className="flex items-end justify-between gap-8 flex-wrap mb-8">
          <div>
            <FadeReveal><p className="label accent-bar">Events</p></FadeReveal>
            <div className="relative">
              <LineReveal className="headline mt-4" delay={0.1}>What's coming.</LineReveal>
              <div className="pointer-events-none absolute -top-4 -right-4 hidden xl:block" aria-hidden="true" style={{ zIndex: 0 }}>
                <motion.img
                  src={cut("Futuristic Neon Orbital Assembly.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{ width: "100px", opacity: 0.5, filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))" }}
                  animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/events" className="ulink shrink-0" data-cursor="link">All events →</Link>
          </FadeReveal>
        </div>

        <QueryState loading={isLoading} error={error} />
        {data && (
          upcoming.length > 0 ? (
            <div className="space-y-0">
              {upcoming.slice(0, 4).map((e, i) =>
                i === 0 && e.featured ? (
                  <EventFeature key={e.id} e={e} />
                ) : (
                  <EventRow key={e.id} e={e} />
                )
              )}
            </div>
          ) : (
            <div className="border p-10 text-center" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
              <div className="flex justify-center mb-4" aria-hidden="true">
                <motion.img
                  src={cut("Futuristic Neon Orbital Assembly.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{ height: "120px", filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.25))" }}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
              <p className="lead" style={{ color: "var(--muted-fg)", marginTop: 0, textAlign: "center" }}>
                Events are being confirmed. Check back soon.
              </p>
              <div className="mt-6">
                <Link to="/contact" className="ulink" data-cursor="link">Get notified</Link>
              </div>
            </div>
          )
        )}
      </section>

      {/* ══ SECTION 08 — LEADERSHIP COLLECTIVE ══════════════════════ */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Leadership Collective"
      >
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <FadeReveal>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full border border-[var(--border)] bg-[var(--surface-muted)]/60">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] animate-pulse" />
                <span className="font-mono text-xs uppercase tracking-wider text-[var(--muted-fg)]">
                  The Leadership Collective
                </span>
              </div>
            </FadeReveal>
            <LineReveal className="headline" delay={0.1}>Nine disciplines,</LineReveal>
            <LineReveal className="headline" style={{ fontStyle: "italic", color: "var(--accent)" } as React.CSSProperties} delay={0.2}>
              one student movement.
            </LineReveal>
            <FadeReveal delay={0.25}>
              <p className="mt-4 text-sm sm:text-base text-[var(--muted-fg)]" style={{ maxWidth: "56ch", lineHeight: 1.7 }}>
                The designers, engineers, organizers, and storytellers building Reskilll at SRMCEM Lucknow.
                Learn more about their roles and responsibilities.
              </p>
            </FadeReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link
              to="/team"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-sm bg-[var(--accent)] text-white text-xs font-mono uppercase tracking-wider transition-all duration-200 hover:opacity-90 no-underline shadow-md"
              data-cursor="button"
            >
              <span>Explore All 9 Roles</span>
              <span>→</span>
            </Link>
          </FadeReveal>
        </div>

        {/* Curated 9-Member Editorial Grid (3x3 on Desktop) */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((t, i) => (
            <RevealOnScroll key={t.id} delay={i * 0.04}>
              <Link
                to="/team"
                className="group relative block overflow-hidden rounded-sm transition-all duration-300 hover:shadow-xl no-underline"
                style={{
                  background: "var(--surface-muted)",
                  border: "1px solid var(--border)",
                }}
                data-cursor="link"
              >
                {/* Portrait Canvas */}
                <div
                  className="relative aspect-[4/5] overflow-hidden flex items-end justify-center"
                  style={{
                    background:
                      t.id === "chitransh-singh-rathaur"
                        ? "#0F1115"
                        : "linear-gradient(180deg, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.15) 100%)",
                  }}
                >
                  {/* Background Monogram */}
                  <span
                    className="absolute inset-0 flex items-center justify-center font-serif text-[110px] select-none pointer-events-none opacity-[0.08] text-[var(--accent)]"
                    aria-hidden="true"
                  >
                    {t.name[0]}
                  </span>

                  {/* High Quality Cutout / Portrait */}
                  <picture className="relative z-10 w-full flex items-end justify-center">
                    <source srcSet={t.photo.webp} type="image/webp" />
                    <img
                      src={t.photo.src}
                      alt={t.photo.alt}
                      loading="lazy"
                      className={cn(
                        "transition-transform duration-500 group-hover:scale-[1.04]",
                        t.id === "chitransh-singh-rathaur"
                          ? "h-full w-full object-cover object-center"
                          : "max-h-[90%] w-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.2)]"
                      )}
                    />
                  </picture>

                  {/* Department pill */}
                  <div className="absolute top-3 left-3 z-20">
                    <span className="px-2 py-0.5 text-[10px] font-mono uppercase tracking-wider bg-[var(--surface)]/90 backdrop-blur-sm border border-[var(--border)] rounded-xs text-[var(--muted-fg)]">
                      {t.department}
                    </span>
                  </div>

                  {/* Corner Index */}
                  <div className="absolute top-3 right-3 z-20">
                    <span className="font-mono text-[10px] text-[var(--muted-fg)] opacity-70">
                      0{i + 1}
                    </span>
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-4 border-t border-[var(--border)] bg-[var(--surface)]">
                  <p className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
                    {t.role}
                  </p>
                  <p
                    className="mt-1 transition-colors duration-200 group-hover:text-[var(--accent)]"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2.2vw, 26px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {t.name}
                  </p>

                  <div className="mt-3 pt-2.5 border-t border-[var(--border)]/60 flex items-center justify-between text-xs font-mono text-[var(--muted-fg)] group-hover:text-[var(--accent)]">
                    <span className="line-clamp-1 text-[11px]">{t.responsibilities[0]}</span>
                    <span className="shrink-0 ml-2">→</span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        {/* Bottom Ticker Ribbon */}
        <div className="mt-10 p-3.5 rounded-sm border border-[var(--border)] bg-[var(--surface-muted)]/50 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-[var(--muted-fg)]">
          <div className="flex items-center gap-2">
            <span className="text-[var(--accent)]">✦</span>
            <span>Nine Confirmed Leadership Disciplines · SRMCEM Lucknow Chapter</span>
          </div>
          <Link to="/team" className="text-[var(--accent)] hover:underline flex items-center gap-1 font-medium">
            <span>Meet the team in detail</span>
            <span>→</span>
          </Link>
        </div>
      </section>

      {/* ══ CINEMATIC BLUE RIBBON TRANSITION ════════════════════════ */}
      <BlueRibbonTransition />

      {/* ══ COMMUNITY IN ACTION — real event footage ════════════════ */}
      <section
        className="relative overflow-hidden"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(300px, 38vw, 500px)",
        }}
        aria-label="Community in action"
      >
        {/* Real WhatsApp event footage */}
        <video
          src="/media/videos/community-01.mp4"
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
        {/* Gradient overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.05) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="relative z-10 flex flex-col justify-end px-[var(--gutter)] pb-16 pt-20"
          style={{ minHeight: "clamp(300px, 38vw, 500px)" }}
        >
          <Reveal>
            <p
              className="label"
              style={{ color: "rgba(255,255,255,0.6)" }}
            >
              Community in action
            </p>
            <h2
              className="mt-3"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4.5vw, 56px)",
                lineHeight: 1.0,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Real students.
              <br />
              <em style={{ color: "#D6FF65" }}>Real learning.</em>
            </h2>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.65)", maxWidth: "46ch", lineHeight: 1.75 }}
            >
              Every session at Reskilll is planned and run by members.
              The community grows because students choose to build it together.
            </p>
          </Reveal>
        </div>
      </section>


      {/* ══ SECTION 09 — FINAL CTA ═══════════════════════════════════ */}
      <VideoBackground
        config={VIDEO_CONFIG.home.community}
        as="section"
        className="section relative"
        style={{ borderTop: "1px solid var(--border)" }}
        contentZIndex={10}
      >
        <div className="relative z-10 max-w-3xl">
          <FadeReveal><p className="label accent-bar" style={{ color: isDark ? "rgba(214,255,101,0.8)" : "var(--muted-fg)" }}>Ready to begin?</p></FadeReveal>
          <div className="mt-6">
            <LineReveal className="headline" delay={0.05} style={{ color: isDark ? "#F1F0EA" : "var(--fg)" } as React.CSSProperties}>Your next chapter</LineReveal>
            <LineReveal className="headline" style={{ color: isDark ? "#D6FF65" : "var(--accent)", fontStyle: "italic" } as React.CSSProperties} delay={0.15}>starts here.</LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "50ch", color: isDark ? "rgba(241,240,234,0.75)" : "var(--muted-fg)" }}>
              Explore new skills, meet curious minds, and build something
              meaningful with Reskilll Student Chapter.
            </p>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <Button asChild magnetic>
                <Link to="/events" data-cursor="button">Join the Community</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact" data-cursor="button">Get in touch</Link>
              </Button>
            </div>
          </FadeReveal>
        </div>
      </VideoBackground>
    </>
  );
}
