import { Link } from "react-router-dom";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/page";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import {
  HandUnderline,
  HandArrow,
  CrayonShield,
  CrayonNetwork,
  CrayonTerminal,
  CrayonAttackPath,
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
import { SculpturalVisual, FloatingVisual } from "@/components/ui/sculptural-visual";
import { MarqueeStrip, RevealOnScroll, ScrollTriggeredScale, SectionConnector } from "@/components/ui/section-transitions";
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
const heroVisual = {
  hidden: { opacity: 0, scale: 0.94 },
  show: { opacity: 1, scale: 1, transition: { duration: 1.1, ease: [0.16, 1, 0.3, 1] as const } },
};

/* ─── Domain data ───────────────────────────────────────────────── */
const domains = [
  {
    n: "01",
    name: "Cybersecurity",
    description: "Understand threats, defense, and attack surfaces.",
    href: "/programs#cybersecurity-fundamentals",
    img: "/assests/Futuristic Chrome Shield Emblem.png",
    accent: "#214BFF",
    dark: false,
  },
  {
    n: "02",
    name: "Programming & Dev",
    description: "Build tools, scripts, and working software.",
    href: "/programs#hackathons-builds",
    img: "/assests/Floating Blue Chrome Glass Cube.png",
    accent: "#FF79C8",
    dark: false,
  },
  {
    n: "03",
    name: "Reasoning & Aptitude",
    description: "Logic, analytical thinking, and problem-solving under pressure.",
    href: "/programs#reasoning-aptitude",
    img: "/assests/Glossy Geometric Progression Sculpture.png",
    accent: "#214BFF",
    dark: false,
  },
  {
    n: "04",
    name: "Hackathons",
    description: "Prototype, ship, and pitch in compressed timeframes.",
    href: "/programs#hackathons-builds",
    img: "/assests/Geometric Blue and Orange Sculpture.png",
    accent: "#FF79C8",
    dark: false,
  },
  {
    n: "05",
    name: "Capture The Flag",
    description: "Competitive cybersecurity challenges across multiple disciplines.",
    href: "/programs#capture-the-flag",
    img: "/assests/Neon Lime Network Lattice.png",
    accent: "#D6FF65",
    dark: true,
  },
  {
    n: "06",
    name: "Webinars & Showcases",
    description: "Learn from practitioners and present your own work.",
    href: "/programs#webinars-showcases",
    img: "/assests/Glowing Blue Network Globe.png",
    accent: "#214BFF",
    dark: false,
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
  const heroY = useTransform(heroScroll, [0, 1], [0, 120]);
  const heroOpacity = useTransform(heroScroll, [0, 0.65], [1, 0]);
  const heroScale = useTransform(heroScroll, [0, 1], [1, 1.06]);

  return (
    <>
      {/* ══ SECTION 01 — CINEMATIC HERO ════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative flex min-h-[calc(100svh-64px)] flex-col justify-center overflow-hidden py-16 lg:py-24"
        style={{ background: "var(--bg)" }}
        aria-label="Hero"
      >
        {/* Background technical grid */}
        <div
          className="pointer-events-none absolute inset-0 tech-grid"
          aria-hidden="true"
        />

        {/* Scroll-driven background scale */}
        <motion.div
          className="pointer-events-none absolute inset-0"
          style={{ scale: heroScale }}
          aria-hidden="true"
        />

        {/* Decorative sculptural element — top right, desktop only */}
        <motion.div
          className="pointer-events-none absolute top-[6%] right-[var(--gutter)] hidden xl:block"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {isDark ? (
            <CrayonShield className="h-20 w-16 opacity-40" />
          ) : (
            <div
              className="sticker grid aspect-square w-24 rotate-12 place-items-center rounded-full text-center text-xs font-extrabold leading-tight text-white opacity-80"
              style={{ background: "var(--accent)" }}
            >
              BUILT
              <br />
              TO
              <br />
              EXPLORE
            </div>
          )}
        </motion.div>

        {/* Grid layout: copy + visual */}
        <div className="grid items-center gap-10 px-[var(--gutter)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-16 xl:gap-20">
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
                <motion.span className="block" variants={heroLine}>
                  Build.
                </motion.span>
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
                <motion.span className="block" variants={heroLine}>
                  Break limits.
                </motion.span>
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
              <Button asChild>
                <Link to="/events">Explore Reskilll</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/about">Discover Our Community</Link>
              </Button>
              <Link to="/team" className="ulink hidden sm:inline">
                Meet the team
              </Link>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="mt-12 grid grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4 max-w-sm sm:max-w-none"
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

          {/* Visual column — cinematic video with parallax */}
          <motion.div
            variants={heroVisual}
            initial="hidden"
            animate="show"
            className="relative z-10 w-full"
          >
            <ThemeAwareVideo
              lightAsset={MEDIA_ASSETS.cobaltSculpture}
              darkAsset={MEDIA_ASSETS.cyberNetwork}
              priority={true}
              withAccentCorner={true}
              className="w-full shadow-2xl"
              frameClassName="shadow-[0_24px_64px_rgba(0,0,0,0.12)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.6)]"
              caption={
                isDark
                  ? "Cyber Defense Matrix · Constellation Mesh"
                  : "Cobalt Dynamic Sculpture · Reskilll Studio"
              }
            />

            {/* Floating sculptural accent behind video — desktop only */}
            <div
              className="pointer-events-none absolute -bottom-10 -left-10 w-32 hidden lg:block opacity-60"
              aria-hidden="true"
            >
              <motion.img
                src={
                  isDark
                    ? "/assests/Neon Lime Network Lattice.png"
                    : "/assests/Cobalt Loop with Tangerine Sphere.png"
                }
                alt=""
                loading="eager"
                className="w-full object-contain"
                animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </motion.div>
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
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40"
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
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="grid gap-[var(--gutter)] lg:grid-cols-[5fr_4fr] items-start">
          {/* Left: editorial manifesto */}
          <div>
            <FadeReveal>
              <p className="label accent-bar">About the community</p>
            </FadeReveal>
            <div className="mt-6 space-y-0">
              <LineReveal
                className="headline"
                delay={0}
              >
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
                <Link to="/about" className="ulink">
                  Read our story
                </Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right: sculptural visual */}
          <FadeReveal delay={0.2} className="relative">
            <ParallaxLayer speed={0.2} className="relative w-full">
              <div className="relative">
                <img
                  src={
                    isDark
                      ? "/assests/Futuristic Cobalt and Lime Glass Vortex.png"
                      : "/assests/Chrome and Cobalt Fluid Sculpture.png"
                  }
                  alt={
                    isDark
                      ? "Abstract cobalt and lime glass vortex sculpture"
                      : "Chrome and cobalt fluid abstract sculpture"
                  }
                  loading="lazy"
                  className="w-full object-contain max-h-[480px]"
                />
                {/* Editorial annotation */}
                <div
                  className="absolute bottom-4 left-4 mono text-[11px] hidden lg:block"
                  style={{ color: "var(--muted-fg)" }}
                  aria-hidden="true"
                >
                  Reskilll · 2026
                </div>
              </div>
            </ParallaxLayer>
          </FadeReveal>
        </div>
      </section>

      {/* ══ SECTION 03 — COMMUNITY SPIRIT ════════════════════════════ */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Community"
      >
        {/* Background large sculptural visual */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.06] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src="/assests/Glossy Blue Abstract Sculpture Landscape.png"
            alt=""
            className="h-full w-full object-cover"
            loading="lazy"
          />
        </div>

        <div className="relative z-10 max-w-4xl">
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
        </div>

        {/* Principles list */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 relative z-10">
          {[
            {
              title: "Learn in public",
              body: "Ask questions and share what you're working through. Confusion is part of the process.",
              n: "01",
            },
            {
              title: "Build with intent",
              body: "Make things that solve a real problem. Prototype, iterate, and ship something real.",
              n: "02",
            },
            {
              title: "Explore responsibly",
              body: "Test only what you're authorized to test. Responsible disclosure matters.",
              n: "03",
            },
            {
              title: "Grow together",
              body: "Teach what you learn and lift others up. The community is stronger than any individual.",
              n: "04",
            },
          ].map((p, i) => (
            <RevealOnScroll key={p.n} delay={i * 0.08}>
              <div className="rule pt-5">
                <span
                  className="mono text-[11px]"
                  style={{ color: "var(--accent)" }}
                  aria-hidden="true"
                >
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
                <p
                  className="mt-2 text-sm"
                  style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}
                >
                  {p.body}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ SECTION 04 — EXPLORE OUR DOMAINS ════════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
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
            <Link to="/programs" className="ulink shrink-0">
              All programs →
            </Link>
          </FadeReveal>
        </div>

        {/* Domain grid: asymmetric, editorial layout */}
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {domains.map((d, i) => (
            <RevealOnScroll key={d.n} delay={i * 0.06}>
              <Link
                to={d.href}
                className="group block domain-grid-item p-6 no-underline"
                style={{ background: "var(--bg)" }}
                aria-label={`Explore ${d.name}`}
              >
                {/* Visual */}
                <div className="mb-5 h-40 overflow-hidden flex items-center justify-center">
                  <motion.img
                    src={d.img}
                    alt=""
                    loading="lazy"
                    className="h-full w-auto max-w-[160px] object-contain domain-card-img"
                    whileHover={{ scale: 1.08, rotate: 2 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    aria-hidden="true"
                  />
                </div>

                {/* Text */}
                <div className="rule pt-4">
                  <span
                    className="mono text-[10px]"
                    style={{ color: "var(--accent)" }}
                  >
                    {d.n}
                  </span>
                  <h3
                    className="mt-1"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2vw, 26px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {d.name}
                  </h3>
                  <p
                    className="mt-1.5 text-sm"
                    style={{ color: "var(--muted-fg)", lineHeight: 1.6 }}
                  >
                    {d.description}
                  </p>
                  <span
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-colors duration-200"
                    style={{ color: "var(--accent)" }}
                  >
                    Explore
                    <motion.span
                      animate={{}}
                      className="inline-block"
                      style={{ transition: "transform 0.2s" }}
                    >
                      →
                    </motion.span>
                  </span>
                </div>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ SECTION 05 — CYBERSECURITY EXPERIENCE (always dark) ═══ */}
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

        <div className="grid items-center gap-16 lg:grid-cols-[1fr_1fr] relative z-10">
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
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest transition-colors"
                  style={{ background: "#5570FF", color: "#fff" }}
                >
                  Cybersecurity Fundamentals
                </Link>
                <Link
                  to="/programs#capture-the-flag"
                  className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest border transition-colors"
                  style={{ borderColor: "#2A2D36", color: "#9298A8" }}
                >
                  Capture The Flag
                </Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right: cyber network video */}
          <ScrollTriggeredScale delay={0.2}>
            <div className="relative">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.cyberNetwork}
                withAccentCorner={true}
                className="w-full"
                frameClassName="border-[#2A2D36]"
                caption="Digital Cybersecurity Network · Reskilll Defense Mesh"
              />

              {/* Floating shield accent */}
              <div
                className="pointer-events-none absolute -top-6 -right-4 w-20 opacity-50 hidden lg:block"
                aria-hidden="true"
              >
                <motion.img
                  src="/assests/Futuristic Neon Cybersecurity Lock.png"
                  alt=""
                  loading="lazy"
                  className="w-full object-contain"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                />
              </div>
            </div>
          </ScrollTriggeredScale>
        </div>

        {/* Bottom stats strip */}
        <div
          className="mt-16 pt-8 border-t grid grid-cols-2 md:grid-cols-4 gap-8 relative z-10"
          style={{ borderColor: "#2A2D36" }}
        >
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
                  fontSize: "clamp(28px, 4vw, 48px)",
                  lineHeight: 1,
                  color: "#5570FF",
                }}
              >
                {s.value}
              </p>
              <p
                className="label mt-1"
                style={{ color: "#9298A8" }}
              >
                {s.label}
              </p>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ══ SECTION 06 — PROGRAMS & ACTIVITIES ══════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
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

        <div className="mt-12 space-y-4">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-colors"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                }}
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

        {/* Two visual assets flanking the section */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ScrollTriggeredScale delay={0}>
            <div className="relative overflow-hidden border" style={{ borderColor: "var(--border)" }}>
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                caption="Collaborative Engineering · Geometric Assembly"
                className="w-full"
              />
            </div>
          </ScrollTriggeredScale>
          <ScrollTriggeredScale delay={0.1} className="hidden sm:block">
            <div className="relative flex items-center justify-center p-8 border" style={{ borderColor: "var(--border)", background: "var(--surface)", minHeight: "200px" }}>
              <img
                src={isDark ? "/assests/Neon Geometric Sci-Fi Sculpture.png" : "/assests/Cobalt Glass Geometric Sculpture.png"}
                alt=""
                loading="lazy"
                className="max-h-40 object-contain"
                aria-hidden="true"
              />
            </div>
          </ScrollTriggeredScale>
          <ScrollTriggeredScale delay={0.2} className="hidden lg:block">
            <div className="relative overflow-hidden border" style={{ borderColor: "var(--border)" }}>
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
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Upcoming events"
      >
        <div className="flex items-end justify-between gap-8 flex-wrap mb-10">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Events</p>
            </FadeReveal>
            <LineReveal className="headline mt-4" delay={0.1}>
              What's coming.
            </LineReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/events" className="ulink shrink-0">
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
              style={{ borderColor: "var(--border)" }}
            >
              <div className="flex justify-center mb-4" aria-hidden="true">
                <img
                  src="/assests/Futuristic Neon Orbital Assembly.png"
                  alt=""
                  loading="lazy"
                  className="h-24 object-contain opacity-50"
                />
              </div>
              <p
                className="lead"
                style={{ color: "var(--muted-fg)", marginTop: 0, textAlign: "center" }}
              >
                Events are being confirmed. Check back soon.
              </p>
              <div className="mt-6">
                <Link to="/contact" className="ulink">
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
        <FadeReveal>
          <p className="label accent-bar">The core team</p>
        </FadeReveal>
        <div className="mt-5 flex items-end justify-between gap-8 flex-wrap">
          <div>
            <LineReveal className="headline" delay={0.1}>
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
            <Link to="/team" className="ulink shrink-0">
              Meet the team →
            </Link>
          </FadeReveal>
        </div>

        <div className="mt-10 grid gap-x-10 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((t, i) => (
            <RevealOnScroll key={t.role} delay={i * 0.05}>
              <div className="rule pt-4 group">
                <p
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: t.featured
                      ? "clamp(24px, 3.5vw, 40px)"
                      : "clamp(18px, 2.5vw, 28px)",
                    lineHeight: 1.05,
                    color: "var(--fg)",
                    letterSpacing: "-0.01em",
                    transition: "color 0.2s",
                  }}
                  className="group-hover:text-[var(--accent)]"
                >
                  {t.name ?? (
                    <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                      To be announced
                    </span>
                  )}
                </p>
                <span
                  className="label mt-1.5 block"
                  style={t.featured ? { color: "var(--accent)" } : {}}
                >
                  {t.role}
                </span>
              </div>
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
              <Link to="/faculty-coordinator" className="ulink">
                Faculty profile
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ══ SECTION 09 — FINAL CTA ══════════════════════════════════ */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Call to action"
      >
        {/* Background sculptural visual */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/2 opacity-[0.07] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src={
              isDark
                ? "/assests/Futuristic Neon Orbital Assembly.png"
                : "/assests/Orbiting Forms in Blue and Orange.png"
            }
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-3xl">
          <FadeReveal>
            <p className="label accent-bar">Ready to begin?</p>
          </FadeReveal>

          <div className="mt-6">
            <LineReveal
              className="headline"
              delay={0.05}
            >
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
              <Button asChild>
                <Link to="/events">Join the Community</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/contact">Get in touch</Link>
              </Button>
            </div>
          </FadeReveal>
        </div>
      </section>
    </>
  );
}
