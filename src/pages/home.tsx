import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import {
  EventFeature,
  EventRow,
  OngoingEventAnnouncementStrip,
  OngoingEventCard,
  QueryState,
} from "@/components/events";
import { isCompletedStatus, isOngoingStatus, isUpcomingStatus } from "@/lib/events";
import { HandUnderline, CrayonTerminal } from "@/components/ui/handdrawn";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { BlueRibbonTransition } from "@/components/ui/blue-ribbon-transition";
import { VIDEO_CONFIG } from "@/data/video-config";
import { COMMUNITY_ROUTE } from "@/data/community";
import { programs } from "@/data/programs";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, ScrollTriggeredScale, MarqueeStrip } from "@/components/ui/section-transitions";
import { ParallaxLayer } from "@/components/ui/parallax-section";

const heroContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.04, delayChildren: 0.03 } },
};
const heroLine = {
  hidden: { opacity: 0, y: 28, clipPath: "inset(0 0 100% 0)" },
  show: {
    opacity: 1,
    y: 0,
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};
const heroFade = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: [0.2, 0.7, 0.2, 1] as const } },
};

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const domains = [
  {
    n: "01",
    name: "Cybersecurity",
    description: "Understand threats, defense, and attack surfaces.",
    href: "/programs#cybersecurity-fundamentals",
    img: cut("Futuristic Chrome Shield Emblem.png"),
    dark: false,
  },
  {
    n: "02",
    name: "Programming & Dev",
    description: "Build tools, scripts, and working software.",
    href: "/programs#hackathons-builds",
    img: cut("Floating Blue Chrome Glass Cube.png"),
    dark: false,
  },
  {
    n: "03",
    name: "Reasoning & Aptitude",
    description: "Logic, analytical thinking, and problem-solving under pressure.",
    href: "/programs#reasoning-aptitude",
    img: cut("Glossy Geometric Progression Sculpture.png"),
    dark: false,
  },
  {
    n: "04",
    name: "Hackathons",
    description: "Prototype, ship, and pitch in compressed timeframes.",
    href: "/programs#hackathons-builds",
    img: cut("Geometric Blue and Orange Sculpture.png"),
    dark: false,
  },
  {
    n: "05",
    name: "Capture The Flag",
    description: "Competitive cybersecurity challenges across multiple disciplines.",
    href: "/programs#capture-the-flag",
    img: cut("Neon Lime Network Lattice.png"),
    dark: true,
  },
  {
    n: "06",
    name: "Webinars & Showcases",
    description: "Learn from practitioners and present your own work.",
    href: "/programs#webinars-showcases",
    img: cut("Glowing Blue Network Globe.png"),
    dark: false,
  },
];

const stats = [
  { label: "Programs", value: "6" },
  { label: "Core tracks", value: "6+" },
  { label: "Events planned", value: "10+" },
  { label: "Leadership", value: "9" },
];

export default function HomePage() {
  usePageMeta(
    "Reskilll Student Chapter",
    "A student-led technology community at SRMCEM learning cybersecurity, building projects and competing together."
  );
  const { data, isLoading, error } = useEvents();
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const ongoing = (data ?? []).filter((e) => isOngoingStatus(e.status));
  const featuredOngoing = ongoing.find((e) => e.featured) ?? ongoing[0];
  const upcoming = (data ?? []).filter((e) => isUpcomingStatus(e.status));
  const completed = (data ?? []).filter((e) => isCompletedStatus(e.status));

  const heroVideoConfig = isDark ? VIDEO_CONFIG.home.hero.dark : VIDEO_CONFIG.home.hero.light;

  const byId = (id: string) => team.find((m) => m.id === id)!;
  const chapterLeads = [byId("saumya-singh"), byId("harsh-singh")];
  const deptGroups = [
    {
      label: "Technology & Events",
      href: "/team#tech-events",
      members: [byId("arpit-upadhyaya"), byId("aryan-rai")],
    },
    {
      label: "Creative Team",
      href: "/team#creative-team",
      members: [byId("chitransh-singh-rathaur"), byId("anushka-yadav")],
    },
    {
      label: "Media, Comms & Outreach",
      href: "/team#media-outreach",
      members: [byId("somya-rai"), byId("shreya-srivastav"), byId("gaurav-kumar")],
    },
  ];

  return (
    <>
      {/* ══ ONGOING EVENT ANNOUNCEMENT STRIP (Initial Viewport) ═══════ */}
      {featuredOngoing && <OngoingEventAnnouncementStrip event={featuredOngoing} />}

      {/* ══ SECTION 01 — CINEMATIC HERO ═══════════════════════════════ */}
      <VideoBackground
        config={heroVideoConfig}
        priority
        parallaxFactor={0.1}
        as="section"
        className="hero-stage section-hero"
      >
        <div
          className="pointer-events-none absolute inset-0 tech-grid"
          aria-hidden="true"
          style={{ zIndex: 3, opacity: isDark ? 0.08 : 0.14 }}
        />

        <div className="section-inner relative z-10 grid items-center gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="z-10 min-w-0">
            <div>
              <motion.p
                className="label inline-flex items-center gap-2 px-2.5 py-1"
                variants={heroFade}
                style={{
                  color: isDark ? "rgba(214,255,101,0.95)" : "var(--accent)",
                  background: isDark ? "rgba(214,255,101,0.08)" : "rgba(33,75,255,0.08)",
                  border: `1px solid ${isDark ? "rgba(214,255,101,0.22)" : "rgba(33,75,255,0.22)"}`,
                }}
              >
                <span
                  style={{
                    display: "inline-block",
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: isDark ? "#D6FF65" : "var(--accent)",
                  }}
                />
                Reskilll Student Chapter · SRMCEM Lucknow
              </motion.p>
            </div>

            <h1
              className="display-xl mt-3.5"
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
                <motion.span className="block" variants={heroLine}>Break limits.</motion.span>
              </span>
            </h1>

            <motion.div variants={heroFade} className="pointer-events-none mt-1 w-[min(380px,82vw)]" aria-hidden="true">
              <HandUnderline />
            </motion.div>

            <motion.p
              className="lead"
              variants={heroFade}
              style={{ color: isDark ? "rgba(241,240,234,0.78)" : "var(--muted-fg)" }}
            >
              A community for curious minds, ambitious builders, and future technologists.
              Cybersecurity, creative problem-solving, and student projects — learn by doing.
            </motion.p>

            <motion.div className="mt-6 flex flex-wrap items-center gap-3.5" variants={heroFade}>
              <Button asChild magnetic>
                <Link to="/events" data-cursor="button">Explore Reskilll</Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/about" data-cursor="button">Our Community</Link>
              </Button>
              <Link
                to="/team"
                className="ulink hidden sm:inline"
                data-cursor="link"
                style={{ color: isDark ? "rgba(241,240,234,0.85)" : undefined }}
              >
                Meet the team
              </Link>
            </motion.div>

            <motion.div
              className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-4 max-w-md sm:max-w-xl"
              variants={heroFade}
            >
              {stats.map((s) => (
                <div
                  key={s.label}
                  className="stat-block"
                  style={{ borderTopColor: isDark ? "rgba(241,240,234,0.18)" : "var(--border)" }}
                >
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(26px, 3.2vw, 40px)",
                      lineHeight: 1,
                      letterSpacing: "-0.02em",
                      color: isDark ? "#D6FF65" : "var(--accent)",
                    }}
                  >
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: isDark ? "rgba(241,240,234,0.6)" : "var(--muted-fg)" }}>
                    {s.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Visual column — floating 3D sculpture */}
          <div className="relative hidden lg:block">
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, scale: 0.92, y: 28 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
              <img
                src={isDark ? cut("Futuristic Cobalt and Lime Glass Vortex.png") : cut("Chrome and Cobalt Fluid Sculpture.png")}
                alt={isDark ? "Cobalt and lime glass vortex sculpture" : "Chrome and cobalt fluid sculpture"}
                loading="eager"
                draggable={false}
                className="w-full object-contain select-none animate-float-a"
                style={{
                  maxHeight: "520px",
                  filter: isDark
                    ? "drop-shadow(0 0 50px rgba(85,112,255,0.38)) drop-shadow(0 28px 64px rgba(0,0,0,0.7))"
                    : "drop-shadow(0 0 36px rgba(33,75,255,0.22)) drop-shadow(0 22px 56px rgba(0,0,0,0.16))",
                }}
                data-cursor="image"
              />
            </motion.div>

            <div className="pointer-events-none absolute -top-6 -right-4 z-20 hidden xl:block" aria-hidden="true">
              <img
                src={cut("Futuristic Chrome Cube Sculpture.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="object-contain select-none animate-float-b"
                style={{ width: "115px", filter: "drop-shadow(0 12px 28px rgba(0,0,0,0.3))" }}
              />
            </div>

            <div className="pointer-events-none absolute -bottom-6 -left-4 z-0 hidden lg:block" aria-hidden="true">
              <img
                src={isDark ? cut("Neon Lime Network Lattice.png") : cut("Cobalt Loop with Tangerine Sphere.png")}
                alt=""
                loading="lazy"
                draggable={false}
                className="object-contain select-none animate-float-c"
                style={{ width: "100px", opacity: 0.78, filter: "drop-shadow(0 8px 22px rgba(0,0,0,0.25))" }}
              />
            </div>
          </div>
        </div>

        {isDark && (
          <div className="pointer-events-none absolute bottom-4 right-[var(--gutter)] hidden opacity-25 lg:block" aria-hidden="true">
            <CrayonTerminal className="h-9 w-14" />
          </div>
        )}
      </VideoBackground>

      {/* ══ MARQUEE STRIP ═════════════════════════════════════════════ */}
      <MarqueeStrip
        items={[
          "Cybersecurity",
          "Build. Break. Learn.",
          "Capture The Flag",
          "Hackathons",
          "Student Community",
          "Webinars",
          "Reasoning & Aptitude",
          "SRMCEM Lucknow",
        ]}
      />

      {/* ══ FEATURED ONGOING EVENT ════════════════════════════════════ */}
      {featuredOngoing && (
        <section
          className="section-compact relative"
          style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
          aria-label="Featured ongoing event"
        >
          <div className="section-inner">
            <div className="flex items-end justify-between gap-4 flex-wrap mb-5">
              <div>
                <FadeReveal>
                  <p className="label accent-bar">Ongoing Event</p>
                </FadeReveal>
                <LineReveal className="subhead mt-2" delay={0.05}>
                  Featured national hackathon.
                </LineReveal>
              </div>
              <FadeReveal delay={0.1}>
                <Link to="/events" className="ulink shrink-0" data-cursor="link">
                  View all events →
                </Link>
              </FadeReveal>
            </div>
            <OngoingEventCard event={featuredOngoing} />
          </div>
        </section>
      )}

      {/* ══ SECTION 02 — INTRODUCING RESKILLL ═════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
      >
        <div className="section-inner grid gap-8 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr] items-center">
          <div className="relative z-10">
            <FadeReveal>
              <p className="label accent-bar">About the community</p>
            </FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0}>The classroom</LineReveal>
              <LineReveal className="headline" delay={0.08} style={{ color: "var(--accent)", fontStyle: "italic" }}>
                is only the start.
              </LineReveal>
            </div>

            <FadeReveal delay={0.18}>
              <p className="lead">
                Reskilll Student Chapter is where students stop watching and start building.
                We run workshops, competitions, and collaborative projects that turn curious minds into capable technologists.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "50ch" }}>
                Real ability comes from doing, not observing. Every workshop, CTF challenge, and
                hackathon sprint is built around active practice.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <Link to="/about" className="ulink" data-cursor="link">Read our story</Link>
                <span aria-hidden="true" style={{ color: "var(--border)" }}>·</span>
                <Link to="/programs" className="ulink" data-cursor="link">Explore programs</Link>
              </div>
            </FadeReveal>
          </div>

          <div className="relative hidden lg:block">
            <ParallaxLayer speed={0.1} className="overflow-visible">
              <div className="relative">
                <img
                  src={isDark ? cut("Exploded Chrome and Cobalt Glass Sculpture.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                  alt={isDark ? "Exploded chrome and cobalt sculpture" : "Cobalt ribbon sculpture"}
                  loading="lazy"
                  draggable={false}
                  className="w-full object-contain select-none animate-float-a"
                  style={{
                    maxHeight: "420px",
                    filter: isDark
                      ? "drop-shadow(0 0 42px rgba(85,112,255,0.32)) drop-shadow(0 22px 54px rgba(0,0,0,0.65))"
                      : "drop-shadow(0 0 28px rgba(33,75,255,0.18)) drop-shadow(0 18px 48px rgba(0,0,0,0.14))",
                  }}
                  data-cursor="image"
                />
                <p className="mt-2 text-right mono text-[11px]" style={{ color: "var(--muted-fg)" }} aria-hidden="true">
                  Reskilll Student Chapter · SRMCEM
                </p>
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03 — EXPLORE OUR DOMAINS ══════════════════════════ */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Explore our domains"
      >
        <div className="section-inner">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <FadeReveal><p className="label accent-bar">What we do</p></FadeReveal>
              <LineReveal className="headline mt-2.5" delay={0.08}>Explore our domains.</LineReveal>
            </div>
            <FadeReveal delay={0.14}>
              <Link to="/programs" className="ulink shrink-0" data-cursor="link">All programs →</Link>
            </FadeReveal>
          </div>

          <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {domains.map((d, i) => (
              <RevealOnScroll key={d.n} delay={i * 0.05} className={i === 0 ? "lg:col-span-2" : ""}>
                <Link
                  to={d.href}
                  className="group block h-full domain-card-v2 no-underline"
                  style={{
                    background: d.dark ? "#0C0D10" : "var(--surface)",
                    padding: i === 0 ? "clamp(24px,3.5vw,44px)" : "clamp(20px,2.5vw,30px)",
                    border: "1px solid var(--border)",
                  }}
                  aria-label={`Explore ${d.name}`}
                  data-cursor="link"
                >
                  <div className={cn("flex gap-4", i === 0 ? "flex-col lg:flex-row lg:items-center" : "flex-col items-start")}>
                    <div
                      className={cn(i === 0 ? "lg:w-44 lg:shrink-0" : "w-full", "flex items-center justify-center")}
                      style={{ height: i === 0 ? "auto" : "clamp(120px, 16vw, 170px)" }}
                    >
                      <img
                        src={d.img}
                        alt=""
                        loading="lazy"
                        draggable={false}
                        className="object-contain select-none obj-layer"
                        style={{
                          height: i === 0 ? "clamp(140px,16vw,200px)" : "100%",
                          width: "auto",
                          maxWidth: i === 0 ? "190px" : "160px",
                          filter: d.dark
                            ? "drop-shadow(0 0 28px rgba(85,112,255,0.4)) drop-shadow(0 14px 36px rgba(0,0,0,0.6))"
                            : "drop-shadow(0 10px 26px rgba(0,0,0,0.16))",
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="rule pt-3.5 flex-1 w-full">
                      <span className="mono text-[10px]" style={{ color: d.dark ? "#7C92FF" : "var(--accent)" }}>
                        {d.n}
                      </span>
                      <h3
                        className="mt-1"
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: i === 0 ? "clamp(24px, 2.8vw, 38px)" : "clamp(20px, 2vw, 25px)",
                          lineHeight: 1.1,
                          letterSpacing: "-0.01em",
                          color: d.dark ? "#F1F0EA" : "var(--fg)",
                        }}
                      >
                        {d.name}
                      </h3>
                      <p className="mt-1.5 text-sm" style={{ color: d.dark ? "#A1A7B8" : "var(--muted-fg)", lineHeight: 1.55 }}>
                        {d.description}
                      </p>
                      <span
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest group-hover:gap-2.5 transition-all duration-200"
                        style={{ color: d.dark ? "#7C92FF" : "var(--accent)" }}
                      >
                        Explore →
                      </span>
                    </div>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ══ SECTION 04 — CYBERSECURITY (always dark) ══════════════════ */}
      <VideoBackground
        config={VIDEO_CONFIG.home.cybersecurityBg}
        as="section"
        className="section"
        style={{ borderTop: "1px solid #2A2D36" }}
        contentZIndex={10}
      >
        <div className="pointer-events-none absolute inset-0 tech-grid-fine" aria-hidden="true" style={{ zIndex: 3 }} />

        <div className="section-inner grid items-center gap-10 lg:grid-cols-[1fr_1fr] relative z-10">
          <div>
            <FadeReveal>
              <p className="label accent-bar" style={{ color: "#9BA3B8", "--accent": "#5570FF" } as React.CSSProperties}>
                Cybersecurity
              </p>
            </FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" style={{ color: "#F1F0EA" }} delay={0.05}>Know your</LineReveal>
              <LineReveal className="headline" style={{ color: "#7C92FF", fontStyle: "italic" }} delay={0.12}>
                attack surface.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead" style={{ color: "#B0B6C6", maxWidth: "46ch" }}>
                From web security fundamentals to Capture The Flag competitions, we learn how systems fail
                so we can build systems that don&apos;t.
              </p>
            </FadeReveal>
            <FadeReveal delay={0.26}>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/programs#cybersecurity-fundamentals"
                  className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 no-underline text-xs font-bold uppercase tracking-widest transition-opacity hover:opacity-90"
                  style={{ background: "#5570FF", color: "#fff" }}
                  data-cursor="button"
                >
                  Fundamentals
                </Link>
                <Link
                  to="/programs#capture-the-flag"
                  className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 no-underline text-xs font-bold uppercase tracking-widest border transition-colors hover:border-[#7C92FF] hover:text-white"
                  style={{ borderColor: "#3A3E4C", color: "#C4C9D6" }}
                  data-cursor="link"
                >
                  Capture The Flag
                </Link>
              </div>
            </FadeReveal>

            <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-4 relative z-10">
              {[
                { label: "Security tracks", value: "3" },
                { label: "CTF disciplines", value: "4+" },
                { label: "Lab format", value: "Authorized" },
                { label: "Skill level", value: "All levels" },
              ].map((s) => (
                <div key={s.label}>
                  <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(22px, 3vw, 34px)", lineHeight: 1, color: "#7C92FF" }}>
                    {s.value}
                  </p>
                  <p className="label mt-1" style={{ color: "#9BA3B8" }}>{s.label}</p>
                </div>
              ))}
            </div>
          </div>

          <ScrollTriggeredScale delay={0.14}>
            <div className="relative" data-cursor="image">
              <VideoPanel
                config={VIDEO_CONFIG.home.cybersecurity}
                aspectRatio="16/9"
                withCornerAccents
                caption="Animated Cybersecurity Shield · Defensive Practice"
              />
              <div className="pointer-events-none absolute -top-8 -right-6 hidden xl:block" aria-hidden="true" style={{ zIndex: 10 }}>
                <img
                  src={cut("Futuristic Neon Cybersecurity Lock.png")}
                  alt=""
                  loading="lazy"
                  draggable={false}
                  className="object-contain select-none animate-float-b"
                  style={{ width: "120px", filter: "drop-shadow(0 0 28px rgba(85,112,255,0.45)) drop-shadow(0 14px 36px rgba(0,0,0,0.7))" }}
                />
              </div>
            </div>
          </ScrollTriggeredScale>
        </div>
      </VideoBackground>

      {/* ══ SECTION 05 — THE COMMUNITY ════════════════════════════════ */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="The community"
      >
        <div className="section-inner grid items-start gap-8 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <FadeReveal><p className="label accent-bar">The community</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0}>Curiosity</LineReveal>
              <LineReveal className="headline" delay={0.08} style={{ color: "var(--accent)", fontStyle: "italic" }}>
                creates momentum.
              </LineReveal>
            </div>
            <FadeReveal delay={0.18}>
              <p className="lead" style={{ maxWidth: "54ch" }}>
                Every member brings a different angle — systems thinking, creative problem solving,
                design, security, or persistence. Together, we figure things out that none of us could alone.
              </p>
            </FadeReveal>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {[
                { title: "Learn in public", body: "Ask questions and share what you're working through. Confusion is part of the process.", n: "01" },
                { title: "Build with intent", body: "Make things that solve a real problem. Prototype, iterate, and ship something real.", n: "02" },
                { title: "Explore responsibly", body: "Test only what you're authorized to test. Responsible disclosure matters.", n: "03" },
                { title: "Grow together", body: "Teach what you learn and lift others up. The community is stronger than any individual.", n: "04" },
              ].map((p, i) => (
                <RevealOnScroll key={p.n} delay={i * 0.06}>
                  <div className="rule pt-4">
                    <span className="mono text-[11px]" style={{ color: "var(--accent)" }} aria-hidden="true">{p.n}</span>
                    <h3
                      className="mt-1.5"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(20px, 2.2vw, 26px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                      }}
                    >
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>{p.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="relative hidden lg:flex items-center justify-center pt-6">
            <img
              src={cut("Glossy Blue Abstract Sculpture Landscape.png")}
              alt=""
              loading="lazy"
              draggable={false}
              className="w-full object-contain select-none animate-float-a"
              style={{ maxHeight: "410px", opacity: 0.78, filter: "drop-shadow(0 20px 54px rgba(0,0,0,0.22))" }}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ══ SECTION 06 — PROGRAMS & ACTIVITIES ════════════════════════ */}
      <section className="section" style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }} aria-label="Programs and activities">
        <div className="section-inner">
          <FadeReveal>
            <p className="label accent-bar">Programs</p>
            <h2 className="headline mt-2.5" style={{ color: "var(--fg)" }}>Learn. Practice. Compete.</h2>
            <p className="lead">Six program tracks, each designed around doing rather than just listening.</p>
          </FadeReveal>

          <div className="mt-7 grid gap-8 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div className="space-y-2.5 min-w-0">
              {programs.map((p, i) => (
                <RevealOnScroll key={p.slug} delay={i * 0.04}>
                  <Link
                    to={`/programs#${p.slug}`}
                    className="group flex items-center gap-4 sm:gap-5 p-4 sm:p-5 no-underline border transition-colors duration-200 hover:border-[var(--accent)]"
                    style={{ background: "var(--bg)", borderColor: "var(--border)" }}
                    data-cursor="link"
                    aria-label={`Explore ${p.name}`}
                  >
                    <span className="shrink-0 font-mono text-xs font-bold" style={{ color: "var(--accent)" }}>
                      0{p.n}
                    </span>
                    <div className="flex-1 min-w-0">
                      <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.15, color: "var(--fg)" }}>
                        {p.name}
                      </p>
                      <p className="mt-1 text-xs sm:text-sm truncate" style={{ color: "var(--muted-fg)" }}>{p.description}</p>
                    </div>
                    <span className="shrink-0 font-bold text-sm transition-transform group-hover:translate-x-1 hidden sm:block" style={{ color: "var(--accent)" }}>
                      →
                    </span>
                  </Link>
                </RevealOnScroll>
              ))}
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              <ScrollTriggeredScale delay={0.05}>
                <VideoPanel
                  config={VIDEO_CONFIG.home.programs}
                  withCornerAccents
                  caption="Blue Ribbon Flow · Editorial Programs Visual"
                />
              </ScrollTriggeredScale>
              <ScrollTriggeredScale delay={0.12}>
                <VideoPanel
                  config={VIDEO_CONFIG.home.ctf}
                  withCornerAccents
                  caption="Capture The Flag · Competitive Rounds"
                />
              </ScrollTriggeredScale>
            </div>
          </div>
        </div>
      </section>

      {/* ══ SECTION 07 — EVENTS HIGHLIGHTS ════════════════════════════ */}
      <section className="section relative" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }} aria-label="Upcoming events">
        <div className="section-inner">
          <div className="flex items-end justify-between gap-6 flex-wrap mb-6">
            <div>
              <FadeReveal><p className="label accent-bar">Events</p></FadeReveal>
              <LineReveal className="headline mt-2.5" delay={0.08}>What&apos;s coming.</LineReveal>
            </div>
            <FadeReveal delay={0.14}>
              <Link to="/events" className="ulink shrink-0" data-cursor="link">All events →</Link>
            </FadeReveal>
          </div>

          <QueryState loading={isLoading} error={error} />
          {data && (
            <>
              {ongoing.length > 0 && (
                <div className="mb-10">
                  <p className="label accent-bar mb-3" style={{ color: "var(--accent-text, var(--accent))" }}>
                    Ongoing events
                  </p>
                  {ongoing.map((e) => (
                    <EventRow key={e.id} e={e} />
                  ))}
                </div>
              )}

              {upcoming.length > 0 ? (
                <div className="space-y-0">
                  <p className="label mb-3" style={{ color: "var(--muted-fg)" }}>
                    Upcoming events
                  </p>
                  {upcoming.slice(0, 4).map((e, i) =>
                    i === 0 && e.featured ? <EventFeature key={e.id} e={e} /> : <EventRow key={e.id} e={e} />
                  )}
                </div>
              ) : ongoing.length === 0 ? (
                <div className="border p-8 text-center" style={{ borderColor: "var(--border)", background: "var(--surface)" }}>
                  <p className="lead mx-auto" style={{ color: "var(--muted-fg)", marginTop: 0 }}>
                    Events are being confirmed. Check back soon.
                  </p>
                  <div className="mt-5">
                    <Link to="/contact" className="ulink" data-cursor="link">Get notified</Link>
                  </div>
                </div>
              ) : null}

              {completed.length > 0 && (
                <div className="mt-10 pt-8 border-t border-[var(--border)]">
                  <p className="label accent-bar mb-3" style={{ color: "var(--muted-fg)" }}>
                    Completed events
                  </p>
                  {completed.map((e) => (
                    <EventRow key={e.id} e={e} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>

      {/* ══ SECTION 08 — LEADERSHIP COLLECTIVE PREVIEW (Editorial, non-repetitive) ══ */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Leadership Collective"
      >
        <div className="section-inner">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-7 border-b border-[var(--border)]">
            <div>
              <FadeReveal>
                <p className="label accent-bar">The Leadership Collective</p>
              </FadeReveal>
              <div className="mt-2.5">
                <LineReveal className="headline" delay={0.06}>Nine disciplines,</LineReveal>
                <LineReveal className="headline" style={{ fontStyle: "italic", color: "var(--accent)" }} delay={0.12}>
                  one student chapter.
                </LineReveal>
              </div>
              <FadeReveal delay={0.18}>
                <p className="lead" style={{ maxWidth: "56ch" }}>
                  Organized across chapter leadership, technology &amp; events, creative direction, and media outreach —
                  under the guidance of {facultyCoordinator.name} ({facultyCoordinator.title}).
                </p>
              </FadeReveal>
            </div>
            <FadeReveal delay={0.2}>
              <Link
                to="/team"
                className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 bg-[var(--accent)] text-white text-xs font-mono uppercase tracking-wider transition-opacity hover:opacity-90 no-underline shrink-0"
                data-cursor="button"
              >
                <span>Explore Full Team</span>
                <span>→</span>
              </Link>
            </FadeReveal>
          </div>

          {/* Chapter Leadership Spotlight Pair */}
          <div className="mt-7 grid gap-5 md:grid-cols-2">
            {chapterLeads.map((m, idx) => (
              <RevealOnScroll key={m.id} delay={idx * 0.08}>
                <Link
                  to="/team#chapter-leadership"
                  data-cursor="link"
                  className="group flex items-end gap-5 border border-[var(--border)] bg-[var(--bg)] p-5 no-underline transition-colors hover:border-[var(--accent)]"
                >
                  <div className="w-[115px] sm:w-[140px] shrink-0 flex items-end justify-center bg-[var(--surface)] border border-[var(--border)] pt-3 px-2 h-[155px] overflow-hidden">
                    <picture className="flex justify-center w-full">
                      {m.photo.webp && <source srcSet={m.photo.webp} type="image/webp" />}
                      <img
                        src={m.photo.src}
                        alt={m.photo.alt}
                        loading="lazy"
                        className="max-h-[142px] w-auto object-contain object-bottom transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </picture>
                  </div>
                  <div className="min-w-0 flex-1 py-1">
                    <span className="font-mono text-[11px] uppercase tracking-widest text-[var(--accent)] font-semibold">
                      {m.role}
                    </span>
                    <h3
                      className="mt-1 transition-colors group-hover:text-[var(--accent)]"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(24px, 2.4vw, 32px)",
                        lineHeight: 1.06,
                        color: "var(--fg)",
                      }}
                    >
                      {m.name}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[var(--muted-fg)] line-clamp-2">
                      {m.responsibilities[0]} · {m.responsibilities[1]}
                    </p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>

          {/* Functional Departments Strip */}
          <div className="mt-5 grid gap-4 lg:grid-cols-3">
            {deptGroups.map((grp, i) => (
              <RevealOnScroll key={grp.label} delay={0.1 + i * 0.06}>
                <Link
                  to={grp.href}
                  data-cursor="link"
                  className="group block h-full border border-[var(--border)] bg-[var(--bg)] p-5 no-underline transition-colors hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[var(--border)]">
                    <span className="font-mono text-xs uppercase tracking-wider text-[var(--accent)] font-semibold">
                      {grp.label}
                    </span>
                    <span className="font-mono text-xs text-[var(--muted-fg)] group-hover:text-[var(--accent)]">→</span>
                  </div>
                  <ul className="mt-3.5 space-y-2.5">
                    {grp.members.map((m) => (
                      <li key={m.id} className="flex items-center justify-between gap-3">
                        <span className="font-serif text-lg sm:text-xl text-[var(--fg)]">{m.name}</span>
                        <span className="font-mono text-[11px] text-[var(--muted-fg)] text-right">{m.role}</span>
                      </li>
                    ))}
                  </ul>
                </Link>
              </RevealOnScroll>
            ))}
          </div>

          {/* Faculty Guidance Mention Strip */}
          <div className="mt-5 border border-[var(--border)] bg-[var(--surface-muted)]/50 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-xs sm:text-sm font-mono text-[var(--muted-fg)]">
              Under the guidance of <strong className="text-[var(--fg)]">{facultyCoordinator.name}</strong> · {facultyCoordinator.title}
            </p>
            <Link to="/team#faculty-guidance" className="text-xs font-mono text-[var(--accent)] hover:underline shrink-0" data-cursor="link">
              View team structure →
            </Link>
          </div>
        </div>
      </section>

      {/* ══ BLUE RIBBON TRANSITION ════════════════════════════════════ */}
      <BlueRibbonTransition />

      {/* ══ COMMUNITY IN ACTION (VideoBackground — no raw <video>) ════ */}
      <VideoBackground
        config={VIDEO_CONFIG.home.communityFootage}
        as="section"
        className="relative"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(280px, 36vw, 440px)",
        }}
        aria-label="Community in action"
      >
        <div
          className="section-inner flex flex-col justify-end px-[var(--gutter)] py-12 sm:py-16"
          style={{ minHeight: "clamp(280px, 36vw, 440px)" }}
        >
          <FadeReveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.7)" }}>
              Community in action
            </p>
            <h2
              className="mt-2.5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(28px, 4.5vw, 54px)",
                lineHeight: 1.02,
                letterSpacing: "-0.02em",
                color: "#fff",
              }}
            >
              Real students.
              <br />
              <em style={{ color: "#D6FF65" }}>Real learning.</em>
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: "rgba(255,255,255,0.78)", maxWidth: "46ch", lineHeight: 1.65 }}>
              Every session at Reskilll is planned and run by members. The community grows because
              students choose to build it together.
            </p>
          </FadeReveal>
        </div>
      </VideoBackground>

      {/* ══ FINAL CTA ═════════════════════════════════════════════════ */}
      <VideoBackground
        config={VIDEO_CONFIG.home.community}
        as="section"
        className="section relative"
        style={{ borderTop: "1px solid var(--border)" }}
        contentZIndex={10}
      >
        <div className="section-inner relative z-10">
          <div className="max-w-3xl">
            <FadeReveal>
              <p className="label accent-bar" style={{ color: isDark ? "rgba(214,255,101,0.85)" : "var(--muted-fg)" }}>
                Ready to begin?
              </p>
            </FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05} style={{ color: isDark ? "#F1F0EA" : "var(--fg)" }}>
                Your next chapter
              </LineReveal>
              <LineReveal className="headline" style={{ color: isDark ? "#D6FF65" : "var(--accent)", fontStyle: "italic" }} delay={0.12}>
                starts here.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead" style={{ maxWidth: "50ch", color: isDark ? "rgba(241,240,234,0.8)" : "var(--muted-fg)" }}>
                Explore new skills, meet curious minds, and build something meaningful with Reskilll Student Chapter.
              </p>
              <div className="mt-6 flex flex-wrap gap-3.5">
                <Button asChild magnetic>
                  <Link to={COMMUNITY_ROUTE} data-cursor="button">Join the Community</Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/contact" data-cursor="button">Get in touch</Link>
                </Button>
              </div>
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>
    </>
  );
}
