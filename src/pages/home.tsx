import { Link } from "react-router-dom";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/page";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import {
  HandUnderline,
  CrayonShield,
  CrayonTerminal,
} from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { BlueRibbonTransition } from "@/components/ui/blue-ribbon-transition";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { programs } from "@/data/programs";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale, MarqueeStrip } from "@/components/ui/section-transitions";
import { ParallaxLayer } from "@/components/ui/parallax-section";

/* ─── Framer Motion variants ────────────────────────────────────── */
const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.1 } },
};
const heroLine = {
  hidden: { opacity: 0, y: 56, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const },
  },
};
const heroFade = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } },
};

/* ─── Cutout paths helper ───────────────────────────────────────── */
const cut = (name: string) => `/assets/processed/cutouts/${name}`;
const orig = (name: string) => `/assests/${name}`;

/* ─── Domain data ───────────────────────────────────────────────── */
const domains = [
  {
    n: "01",
    name: "Cybersecurity",
    description: "Understand threats, defense, and attack surfaces.",
    href: "/programs#cybersecurity-fundamentals",
    img: cut("Futuristic Chrome Shield Emblem.png"),
    imgFallback: orig("Futuristic Chrome Shield Emblem.png"),
    accent: "#214BFF",
    dark: false,
    wide: true,
  },
  {
    n: "02",
    name: "Programming & Dev",
    description: "Build tools, scripts, and working software.",
    href: "/programs#hackathons-builds",
    img: cut("Floating Blue Chrome Glass Cube.png"),
    imgFallback: orig("Floating Blue Chrome Glass Cube.png"),
    accent: "#FF79C8",
    dark: false,
    wide: false,
  },
  {
    n: "03",
    name: "Reasoning & Aptitude",
    description: "Logic, analytical thinking, and problem-solving under pressure.",
    href: "/programs#reasoning-aptitude",
    img: cut("Glossy Geometric Progression Sculpture.png"),
    imgFallback: orig("Glossy Geometric Progression Sculpture.png"),
    accent: "#214BFF",
    dark: false,
    wide: false,
  },
  {
    n: "04",
    name: "Hackathons",
    description: "Prototype, ship, and pitch in compressed timeframes.",
    href: "/programs#hackathons-builds",
    img: cut("Geometric Blue and Orange Sculpture.png"),
    imgFallback: orig("Geometric Blue and Orange Sculpture.png"),
    accent: "#FF79C8",
    dark: false,
    wide: false,
  },
  {
    n: "05",
    name: "Capture The Flag",
    description: "Competitive cybersecurity challenges across multiple disciplines.",
    href: "/programs#capture-the-flag",
    img: cut("Neon Lime Network Lattice.png"),
    imgFallback: orig("Neon Lime Network Lattice.png"),
    accent: "#D6FF65",
    dark: true,
    wide: false,
  },
  {
    n: "06",
    name: "Webinars & Showcases",
    description: "Learn from practitioners and present your own work.",
    href: "/programs#webinars-showcases",
    img: cut("Glowing Blue Network Globe.png"),
    imgFallback: orig("Glowing Blue Network Globe.png"),
    accent: "#214BFF",
    dark: false,
    wide: false,
  },
];

/* ─── Stats ─────────────────────────────────────────────────────── */
const stats = [
  { label: "Programs", value: "6+" },
  { label: "Domains", value: "7" },
  { label: "Events planned", value: "10+" },
  { label: "Leadership", value: "8" },
];

export default function HomePage() {
  usePageMeta(
    "Reskilll",
    "A student-led technology community learning cybersecurity, building projects and competing together."
  );
  const { data, isLoading, error } = useEvents();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const upcoming = (data ?? []).filter(
    (e) => e.status !== "done" && e.status !== "cancelled"
  );

  /* Scroll-driven hero parallax */
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY       = useTransform(heroScroll, [0, 1], [0, 120]);
  const heroOpacity = useTransform(heroScroll, [0, 0.65], [1, 0]);
  const heroObjY    = useTransform(heroScroll, [0, 1], [0, -60]);

  return (
    <>
      {/* ══ SECTION 01 — CINEMATIC HERO ════════════════════════════════ */}
      <section
        ref={heroRef}
        className="hero-stage relative overflow-visible"
        style={{ background: "var(--bg)", paddingInline: "var(--gutter)", paddingBlock: "clamp(72px,10vw,140px)" }}
        aria-label="Hero"
      >
        {/* Background technical grid */}
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

        {/* Ambient glow behind hero objects */}
        <div
          className="pointer-events-none absolute inset-0 ambient-glow-warm"
          aria-hidden="true"
          style={{ zIndex: 0 }}
        />

        {/* Grid layout: copy + visual */}
        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 xl:gap-20">

          {/* Copy column */}
          <motion.div
            variants={heroContainer}
            initial="hidden"
            animate="show"
            className="z-10"
          >
            <motion.p className="label accent-bar" variants={heroFade}>
              Student-led technology community
            </motion.p>

            <h1
              className="display mt-4"
              style={{ color: "var(--fg)" }}
              aria-label="Build. Explore. Break limits."
            >
              <span className="block overflow-hidden">
                <motion.span className="block" variants={heroLine}>Build.</motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  variants={heroLine}
                  style={{ color: "var(--accent)", fontStyle: "italic" }}
                >
                  Explore.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span className="block" variants={heroLine}>Break limits.</motion.span>
              </span>
            </h1>

            {/* Hand-drawn underline */}
            <motion.div
              variants={heroFade}
              className="pointer-events-none mt-1 w-[min(480px,90vw)]"
              aria-hidden="true"
            >
              <HandUnderline />
            </motion.div>

            <motion.p className="lead" variants={heroFade}>
              A community for curious minds, ambitious builders, and future
              technologists. Cybersecurity, creative problem-solving, and
              ambitious student projects — learn by doing.
            </motion.p>

            <motion.div
              className="mt-8 flex flex-wrap items-center gap-3.5"
              variants={heroFade}
            >
              <Button asChild magnetic>
                <Link to="/events" data-cursor="button">Explore Reskilll</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/about" data-cursor="button">Our Community</Link>
              </Button>
              <Link to="/team" className="ulink hidden sm:inline" data-cursor="link">
                Meet the team
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="mt-10 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 max-w-sm sm:max-w-none"
              variants={heroFade}
            >
              {stats.map((s) => (
                <div key={s.label} className="stat-block">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(28px, 4vw, 48px)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                      color: "var(--accent)",
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: "var(--muted-fg)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual column — 2.5D depth composition */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
            {/* Primary hero sculpture — large floating cutout */}
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.9, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              style={{ y: heroObjY }}
            >
              <motion.img
                src={isDark
                  ? cut("Futuristic Cobalt and Lime Glass Vortex.png")
                  : cut("Chrome and Cobalt Fluid Sculpture.png")
                }
                alt={isDark ? "Cobalt and lime glass vortex sculpture" : "Chrome and cobalt fluid sculpture"}
                loading="eager"
                draggable={false}
                className="w-full object-contain select-none obj-glow-blue"
                style={{ maxHeight: "580px", filter: isDark
                  ? "drop-shadow(0 0 60px rgba(85,112,255,0.4)) drop-shadow(0 32px 80px rgba(0,0,0,0.7))"
                  : "drop-shadow(0 0 40px rgba(33,75,255,0.25)) drop-shadow(0 24px 64px rgba(0,0,0,0.18))"
                }}
                animate={{ y: [0, -18, -6, 0], rotate: [0, 1.2, -0.8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                data-cursor="image"
              />
            </motion.div>

            {/* Secondary accent — top right, smaller, different depth */}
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
                style={{
                  width: "130px",
                  filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.3))",
                }}
                animate={{ y: [0, 10, 0], rotate: [0, -4, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
              />
            </motion.div>

            {/* Tertiary accent — bottom left, different depth */}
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
                style={{
                  width: "110px",
                  filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.25))",
                }}
                animate={{ y: [0, -10, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
              />
            </motion.div>
          </div>
        </div>

        {/* Dark mode terminal annotation */}
        {isDark && (
          <div
            className="pointer-events-none absolute bottom-4 right-[var(--gutter)] hidden opacity-25 lg:block"
            aria-hidden="true"
          >
            <CrayonTerminal className="h-10 w-16" />
          </div>
        )}

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
          style={{ opacity: heroOpacity }}
          aria-hidden="true"
        >
          <span className="label text-[10px]">scroll</span>
          <motion.div
            className="w-px h-10"
            style={{ background: "var(--muted-fg)" }}
            animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </section>

      {/* ══ MARQUEE STRIP ══════════════════════════════════════════════ */}
      <MarqueeStrip
        items={[
          "Cybersecurity",
          "Build. Break. Learn.",
          "Capture The Flag",
          "Hackathons",
          "Student Community",
          "Webinars",
          "Reasoning & Aptitude",
          "Open to All",
        ]}
      />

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
              <LineReveal className="headline" delay={0}>
                The classroom
              </LineReveal>
              <LineReveal
                className="headline"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" } as React.CSSProperties}
              >
                is only the start.
              </LineReveal>
            </div>

            <FadeReveal delay={0.3}>
              <p className="lead mt-6" style={{ maxWidth: "50ch" }}>
                Reskilll is where students stop watching and start building.
                We run workshops, competitions, and collaborative projects
                that turn curious minds into capable technologists.
              </p>
              <p
                className="mt-4 text-sm"
                style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "48ch" }}
              >
                The community is built around a simple belief: real ability
                comes from doing, not observing. Every workshop, every CTF
                challenge, every hackathon sprint is designed around that idea.
              </p>
              <div className="mt-8">
                <Link to="/about" className="ulink" data-cursor="link">
                  Read our story
                </Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right: floating 2.5D sculpture — no rectangular box */}
          <div className="relative hidden lg:block" style={{ overflow: "visible" }}>
          <FadeReveal delay={0.2}>
            <div style={{ overflow: "visible" }}>
            <ParallaxLayer speed={0.15} className="relative w-full">
              <div className="relative" style={{ overflow: "visible" }}>
                {/* Primary large floating object */}
                <motion.img
                  src={isDark
                    ? cut("Futuristic Cobalt and Lime Glass Vortex.png")
                    : cut("Chrome and Cobalt Fluid Sculpture.png")
                  }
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

                {/* Secondary floating accent — behind and right */}
                <div
                  className="pointer-events-none absolute -bottom-6 -right-6 z-[-1]"
                  aria-hidden="true"
                >
                  <motion.img
                    src={cut("Futuristic Blue Helix Sculpture.png")}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="object-contain select-none"
                    style={{
                      width: "120px",
                      opacity: 0.65,
                      filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))",
                    }}
                    animate={{ y: [0, -8, 0], rotate: [0, 180, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Editorial annotation */}
                <div
                  className="absolute bottom-2 left-2 mono text-[11px]"
                  style={{ color: "var(--muted-fg)" }}
                  aria-hidden="true"
                >
                  Reskilll · 2026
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
            <FadeReveal>
              <p className="label accent-bar">What we do</p>
            </FadeReveal>
            <LineReveal className="headline mt-4" delay={0.1}>
              Explore our domains.
            </LineReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/programs" className="ulink shrink-0" data-cursor="link">
              All programs →
            </Link>
          </FadeReveal>
        </div>

        {/* Domain grid: asymmetric, editorial layout */}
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
                {/* Floating object — not in a box, sits above content */}
                <div
                  className={`flex ${i === 0 ? "lg:flex-row" : "flex-col"} gap-4 items-${i === 0 ? "center" : "start"}`}
                >
                  {/* Visual — floating cutout, no container */}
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
                          ? `drop-shadow(0 0 30px rgba(85,112,255,0.4)) drop-shadow(0 16px 40px rgba(0,0,0,0.6))`
                          : `drop-shadow(0 12px 32px rgba(0,0,0,0.18))`,
                      }}
                      whileHover={{ scale: 1.08, y: -6 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      aria-hidden="true"
                    />
                  </div>

                  {/* Text */}
                  <div className="rule pt-4 flex-1">
                    <span
                      className="mono text-[10px]"
                      style={{ color: d.dark ? "#5570FF" : "var(--accent)" }}
                    >
                      {d.n}
                    </span>
                    <h3
                      className="mt-1"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: i === 0 ? "clamp(24px, 3vw, 42px)" : "clamp(20px, 2vw, 26px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                        color: d.dark ? "#F1F0EA" : "var(--fg)",
                      }}
                    >
                      {d.name}
                    </h3>
                    <p
                      className="mt-1.5 text-sm"
                      style={{ color: d.dark ? "#9298A8" : "var(--muted-fg)", lineHeight: 1.6 }}
                    >
                      {d.description}
                    </p>
                    <span
                      className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest group-hover:gap-2.5 transition-all duration-200"
                      style={{ color: d.dark ? "#5570FF" : "var(--accent)" }}
                    >
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ SECTION 04 — CYBERSECURITY EXPERIENCE (always dark) ═══ */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "#0C0D10", borderTop: "1px solid #2A2D36" }}
        aria-label="Cybersecurity"
      >
        {/* Fine grid overlay */}
        <div
          className="pointer-events-none absolute inset-0 tech-grid-fine"
          aria-hidden="true"
        />

        {/* Large ambient glow behind objects */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 60% 60% at 80% 50%, rgba(85,112,255,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr] relative z-10">
          {/* Left: editorial copy */}
          <div>
            <FadeReveal>
              <p
                className="label accent-bar"
                style={{ color: "#9298A8", "--accent": "#5570FF" } as React.CSSProperties}
              >
                Cybersecurity
              </p>
            </FadeReveal>
            <div className="mt-6">
              <LineReveal
                className="headline"
                style={{ color: "#F1F0EA" } as React.CSSProperties}
                delay={0.05}
              >
                Know your
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ color: "#5570FF", fontStyle: "italic" } as React.CSSProperties}
                delay={0.15}
              >
                attack surface.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p
                className="lead"
                style={{ color: "#9298A8", maxWidth: "46ch" }}
              >
                From web security fundamentals to Capture The Flag competitions,
                we learn how systems fail so we can build systems that don't.
              </p>
            </FadeReveal>
            <FadeReveal delay={0.4}>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/programs#cybersecurity-fundamentals"
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest transition-all hover:opacity-90 active:scale-[0.98]"
                  style={{ background: "#5570FF", color: "#fff" }}
                  data-cursor="button"
                >
                  Fundamentals
                </Link>
                <Link
                  to="/programs#capture-the-flag"
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest border transition-all hover:border-[#5570FF] hover:text-[#5570FF]"
                  style={{ borderColor: "#2A2D36", color: "#9298A8" }}
                  data-cursor="link"
                >
                  Capture The Flag
                </Link>
              </div>
            </FadeReveal>

            {/* Stats strip inline */}
            <div className="mt-10 grid grid-cols-2 gap-6 md:grid-cols-4 relative z-10">
              {[
                { label: "Security tracks", value: "3" },
                { label: "CTF disciplines", value: "4+" },
                { label: "Lab format", value: "Authorized" },
                { label: "Skill level", value: "All levels" },
              ].map((s, i) => (
                <RevealOnScroll key={s.label} delay={i * 0.08}>
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(24px, 3.5vw, 40px)",
                      lineHeight: 1,
                      color: "#5570FF",
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: "#9298A8" }}>
                    {s.label}
                  </p>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Right: cyber network video + floating sculptural accents */}
          <ScrollTriggeredScale delay={0.2}>
            <div className="relative" data-cursor="image" style={{ overflow: "visible" }}>
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.cyberNetwork}
                withAccentCorner={true}
                className="w-full"
                frameClassName="border-[#2A2D36]"
                caption="Digital Cybersecurity Network · Reskilll Defense Mesh"
              />

              {/* Large floating lock — right of video */}
              <div
                className="pointer-events-none absolute -top-10 -right-12 hidden lg:block"
                aria-hidden="true"
                style={{ zIndex: 10 }}
              >
                <motion.img
                  src={cut("Futuristic Neon Cybersecurity Lock.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{
                    width: "160px",
                    filter: "drop-shadow(0 0 30px rgba(85,112,255,0.5)) drop-shadow(0 16px 40px rgba(0,0,0,0.7))",
                  }}
                  animate={{ y: [0, -10, 0], rotate: [0, 2, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>

              {/* Shield bottom-left accent */}
              <div
                className="pointer-events-none absolute -bottom-8 -left-10 hidden lg:block"
                aria-hidden="true"
                style={{ zIndex: 10 }}
              >
                <motion.img
                  src={cut("Futuristic Chrome Shield Emblem.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{
                    width: "100px",
                    opacity: 0.7,
                    filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.6))",
                  }}
                  animate={{ y: [0, 6, 0], rotate: [0, -3, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                />
              </div>
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ══ SECTION 05 — COMMUNITY SPIRIT ════════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Community"
      >
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.6fr] relative z-10">
          <div>
            <FadeReveal>
              <p className="label accent-bar">The community</p>
            </FadeReveal>
            <div className="mt-6">
              <LineReveal className="display" delay={0}>
                Curiosity
              </LineReveal>
              <LineReveal
                className="display"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" } as React.CSSProperties}
              >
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
            <div className="mt-12 grid gap-6 sm:grid-cols-2 relative z-10">
              {[
                { title: "Learn in public", body: "Ask questions and share what you're working through. Confusion is part of the process.", n: "01" },
                { title: "Build with intent", body: "Make things that solve a real problem. Prototype, iterate, and ship something real.", n: "02" },
                { title: "Explore responsibly", body: "Test only what you're authorized to test. Responsible disclosure matters.", n: "03" },
                { title: "Grow together", body: "Teach what you learn and lift others up. The community is stronger than any individual.", n: "04" },
              ].map((p, i) => (
                <RevealOnScroll key={p.n} delay={i * 0.08}>
                  <div className="rule pt-5">
                    <span className="mono text-[11px]" style={{ color: "var(--accent)" }} aria-hidden="true">
                      {p.n}
                    </span>
                    <h3
                      className="mt-2"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(20px, 2.5vw, 28px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                      {p.body}
                    </p>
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
                style={{
                  maxHeight: "460px",
                  filter: "drop-shadow(0 24px 64px rgba(0,0,0,0.2))",
                }}
                animate={{ y: [0, -14, 0] }}
                transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 06 — PROGRAMS & ACTIVITIES ══════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Programs and activities"
      >
        <FadeReveal>
          <p className="label accent-bar">Programs</p>
          <h2 className="headline mt-4" style={{ color: "var(--fg)" }}>
            Learn. Practice. Compete.
          </h2>
          <p className="lead">
            Six program tracks, each designed around doing rather than
            just listening.
          </p>
        </FadeReveal>

        <div className="mt-10 space-y-3">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-all duration-200"
                style={{
                  background: "var(--bg)",
                  borderColor: "var(--border)",
                }}
                data-cursor="link"
                aria-label={`Explore ${p.name}`}
              >
                <span
                  className="shrink-0 font-mono text-xs font-bold"
                  style={{ color: "var(--accent)" }}
                >
                  0{p.n}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(18px, 2vw, 24px)",
                      lineHeight: 1.15,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {p.name}
                  </p>
                  <p
                    className="mt-1 text-sm truncate"
                    style={{ color: "var(--muted-fg)" }}
                  >
                    {p.description}
                  </p>
                </div>
                <motion.span
                  className="shrink-0 font-bold text-sm transition-colors hidden sm:block"
                  style={{ color: "var(--accent)" }}
                  whileHover={{ x: 4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                >
                  →
                </motion.span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>

        {/* Two visual assets — floating objects, not in boxes */}
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ScrollTriggeredScale delay={0}>
            <div className="relative overflow-hidden border" style={{ borderColor: "var(--border)" }} data-cursor="image">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                caption="Collaborative Engineering · Geometric Assembly"
                className="w-full"
              />
            </div>
          </ScrollTriggeredScale>
          <div className="hidden sm:flex items-center justify-center p-6" style={{ border: "1px solid var(--border)", background: "var(--bg)", minHeight: "200px" }}>
          <ScrollTriggeredScale delay={0.1}>
            <motion.img
              src={isDark ? cut("Neon Geometric Sci-Fi Sculpture.png") : cut("Cobalt Glass Geometric Sculpture.png")}
              alt=""
              loading="lazy"
              draggable={false}
              className="object-contain select-none"
              style={{
                maxHeight: "160px",
                filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.18))",
              }}
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              aria-hidden="true"
            />
          </ScrollTriggeredScale>
          </div>
          <ScrollTriggeredScale delay={0.2} className="hidden lg:block">
            <div className="relative overflow-hidden border" style={{ borderColor: "var(--border)" }} data-cursor="image">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.ctfFlag}
                caption="Capture The Flag · Electric Blue Flag"
                className="w-full"
              />
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ══ SECTION 07 — EVENTS HIGHLIGHTS ══════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Upcoming events"
      >
        <div className="flex items-end justify-between gap-8 flex-wrap mb-8">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Events</p>
            </FadeReveal>
            <div className="relative">
              <LineReveal className="headline mt-4" delay={0.1}>
                What's coming.
              </LineReveal>
              {/* Floating accent to the right of heading on desktop */}
              <div
                className="pointer-events-none absolute -top-4 -right-4 hidden xl:block"
                aria-hidden="true"
                style={{ zIndex: 0 }}
              >
                <motion.img
                  src={cut("Futuristic Neon Orbital Assembly.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none"
                  style={{
                    width: "100px",
                    opacity: 0.5,
                    filter: "drop-shadow(0 8px 24px rgba(0,0,0,0.3))",
                  }}
                  animate={{ y: [0, -8, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/events" className="ulink shrink-0" data-cursor="link">
              All events →
            </Link>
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
            <div
              className="border p-10 text-center"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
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
              <p
                className="lead"
                style={{ color: "var(--muted-fg)", marginTop: 0, textAlign: "center" }}
              >
                Events are being confirmed. Check back soon.
              </p>
              <div className="mt-6">
                <Link to="/contact" className="ulink" data-cursor="link">
                  Get notified
                </Link>
              </div>
            </div>
          )
        )}
      </section>

      {/* ══ SECTION 08 — OUR PEOPLE ═══════════════════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--surface-muted)", borderTop: "1px solid var(--border)" }}
        aria-label="Our people"
      >
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <FadeReveal>
              <p className="label accent-bar">The core team</p>
            </FadeReveal>
            <LineReveal className="headline mt-4" delay={0.1}>
              Eight roles,
            </LineReveal>
            <LineReveal
              className="headline"
              style={{ fontStyle: "italic" } as React.CSSProperties}
              delay={0.2}
            >
              one community.
            </LineReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/team" className="ulink shrink-0" data-cursor="link">
              Meet the team →
            </Link>
          </FadeReveal>
        </div>

        {/* Team grid */}
        <div className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 md:grid-cols-4">
          {team.map((t, i) => (
            <RevealOnScroll key={t.role} delay={i * 0.05}>
              <Link to="/team" className="group block no-underline" data-cursor="link">
                <div
                  style={{
                    aspectRatio: "3/4",
                    background: "var(--surface-muted)",
                    border: "1px solid var(--border)",
                    overflow: "hidden",
                    backgroundImage: "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
                    position: "relative",
                  }}
                  className="transition-transform duration-500 group-hover:scale-[1.01]"
                >
                  {t.photo && (
                    <img
                      src={t.photo.src}
                      alt={t.photo.alt}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).style.display = "none";
                      }}
                    />
                  )}
                  <div
                    className="absolute inset-0 flex items-end justify-start p-4 opacity-30"
                    aria-hidden="true"
                    style={{ pointerEvents: "none" }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(48px, 8vw, 80px)",
                        lineHeight: 1,
                        color: "var(--accent)",
                      }}
                    >
                      {t.name?.[0] ?? "?"}
                    </span>
                  </div>
                </div>
                <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                  <p className="label" style={{ color: "var(--muted-fg)" }}>
                    {t.role}
                  </p>
                  <p
                    className="mt-1 group-hover:text-[var(--accent)] transition-colors duration-200"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(16px, 2vw, 22px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {t.name ?? (
                      <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                        To be announced
                      </span>
                    )}
                  </p>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ CINEMATIC BLUE RIBBON TRANSITION ════════════════════════ */}
      <BlueRibbonTransition />

      {/* ══ SECTION — FACULTY COORDINATOR ══════════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Faculty Coordinator"
      >
        <div className="grid items-center gap-10 lg:grid-cols-[0.4fr_1fr] lg:gap-16">
          <Reveal>
            <div
              className="overflow-hidden editorial-frame"
              style={{
                aspectRatio: "4/5",
                maxWidth: "240px",
                background: "var(--surface-muted)",
                border: "1px solid var(--border)",
                backgroundImage:
                  "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
              }}
              data-cursor="image"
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
            <p className="label accent-bar" style={{ color: "var(--accent)" }}>
              Under the guidance of
            </p>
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
              <Link to="/faculty-coordinator" className="ulink" data-cursor="link">
                Faculty profile
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ SECTION 09 — FINAL CTA ══════════════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Call to action"
      >
        {/* Floating composition — right side */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full hidden lg:block"
          aria-hidden="true"
          style={{ width: "420px", overflow: "visible" }}
        >
          <motion.img
            src={isDark ? cut("Futuristic Neon Orbital Assembly.png") : cut("Orbiting Forms in Blue and Orange.png")}
            alt=""
            loading="lazy"
            draggable={false}
            className="absolute object-contain select-none"
            style={{
              right: "-40px",
              top: "50%",
              transform: "translateY(-50%)",
              width: "380px",
              opacity: 0.4,
              filter: "drop-shadow(0 24px 64px rgba(0,0,0,0.2))",
            }}
            animate={{ y: [0, -20, 0], rotate: [0, 3, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>

        {/* Left side: helix */}
        <div
          className="pointer-events-none absolute left-0 bottom-0 hidden xl:block"
          aria-hidden="true"
          style={{ overflow: "visible" }}
        >
          <motion.img
            src={cut("Futuristic Blue Helix Sculpture.png")}
            alt=""
            loading="lazy"
            draggable={false}
            className="object-contain select-none"
            style={{
              width: "200px",
              opacity: 0.3,
              filter: "drop-shadow(0 16px 48px rgba(0,0,0,0.2))",
            }}
            animate={{ y: [0, -16, 0], rotate: [0, -4, 0] }}
            transition={{ duration: 11, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          />
        </div>

        <div className="relative z-10 max-w-3xl">
          <FadeReveal>
            <p className="label accent-bar">Ready to begin?</p>
          </FadeReveal>

          <div className="mt-6">
            <LineReveal className="headline" delay={0.05}>
              Your next chapter
            </LineReveal>
            <LineReveal
              className="headline"
              style={{ color: "var(--accent)", fontStyle: "italic" } as React.CSSProperties}
              delay={0.15}
            >
              starts here.
            </LineReveal>
          </div>

          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "50ch" }}>
              Explore new skills, meet curious minds, and build something
              meaningful with Reskilll.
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
      </section>
    </>
  );
}
