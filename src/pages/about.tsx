import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CTA } from "@/components/page";
import { HandBracket, CrayonShield } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, MarqueeStrip, ScrollTriggeredScale } from "@/components/ui/section-transitions";
import { Reveal } from "@/components/ui/reveal";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const principles = [
  ["Learn in public", "Ask questions and share what you're working through. Confusion is part of the process — not a reason to stay quiet."],
  ["Build with intent", "Make things that solve a real problem. Prototype, iterate, and ship something you can demonstrate to others."],
  ["Explore responsibly", "Test only what you're authorized to test. Responsible disclosure and ethical practice are non-negotiable."],
  ["Grow together", "Teach what you learn and lift others up. The community is collectively stronger than any individual member."],
];

const journey = ["Discover", "Learn", "Practice", "Compete", "Showcase"];

const values = [
  {
    title: "Practice over theory",
    body: "Concepts become skills through experimentation, not memorization. Every workshop, challenge, and build session is designed to give students direct experience with real tools and real problems.",
    n: "01",
  },
  {
    title: "Peer-driven learning",
    body: "Students learn as much from each other as from any structured curriculum. Collaboration, shared projects, and open discussion accelerate understanding in ways that solitary study cannot.",
    n: "02",
  },
  {
    title: "Ethical technology",
    body: "Understanding systems includes understanding responsibility. Security exploration, software development, and data work all carry ethical weight — and we take that seriously from day one.",
    n: "03",
  },
  {
    title: "Curiosity without ego",
    body: "The best learning environments are ones where nobody is afraid to be wrong. We build a culture where asking questions is valued more than pretending to already have the answers.",
    n: "04",
  },
];

export default function AboutPage() {
  usePageMeta("About — Reskilll Student Chapter", "Why Reskilll Student Chapter exists and how its community learns by doing.");
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.about.hero.dark : VIDEO_CONFIG.about.hero.light;

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.12}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="flex items-center px-[var(--gutter)] py-24"
        as="section"
        aria-label="About Reskilll Student Chapter"
      >
        {/* Floating annotation — upper right */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>SRMCEM · Lucknow</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Est. 2024</span>
        </div>

        <div className="relative z-10 grid items-center gap-12 lg:grid-cols-[1fr_0.6fr] w-full" style={{ overflow: "visible" }}>
          <div>
            <FadeReveal>
              <p className="label accent-bar">About the community</p>
            </FadeReveal>

            <div className="mt-6">
              <LineReveal className="display" delay={0}>
                We are
              </LineReveal>
              <LineReveal
                className="display"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" }}
              >
                builders.
              </LineReveal>
            </div>

            <FadeReveal delay={0.3}>
              <p className="lead" style={{ maxWidth: "58ch" }}>
                Reskilll Student Chapter is a student-led technology community at SRMCEM Lucknow,
                built around practical skills, hands-on experimentation, and peer learning.
                We exist because real ability comes from doing, not observing.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "56ch" }}>
                Whether you are interested in cybersecurity, building software, competing in challenges,
                or simply want to be part of a community that takes technology seriously —
                this is where you start.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link to="/programs" className="ulink" data-cursor="link">
                  Explore programs →
                </Link>
                <Link to="/team" className="ulink" data-cursor="link">
                  Meet the team →
                </Link>
              </div>
            </FadeReveal>
          </div>

          {/* Right column: large floating 2.5D object */}
          <div className="hidden lg:block" style={{ overflow: "visible" }}>
            <FadeReveal delay={0.2}>
              <div className="relative" style={{ overflow: "visible" }}>
                <motion.img
                  src={isDark ? cut("Neon Blue Maze with Green Pathways.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                  alt={isDark ? "Abstract neon network maze" : "Abstract cobalt ribbon sculpture"}
                  loading="eager"
                  draggable={false}
                  className="w-full object-contain select-none"
                  style={{
                    maxHeight: "480px",
                    filter: isDark
                      ? "drop-shadow(0 0 50px rgba(85,112,255,0.4)) drop-shadow(0 24px 64px rgba(0,0,0,0.65))"
                      : "drop-shadow(0 0 32px rgba(33,75,255,0.22)) drop-shadow(0 20px 56px rgba(0,0,0,0.18))",
                  }}
                  animate={{ y: [0, -16, -6, 0], rotate: [0, 1, -0.6, 0] }}
                  transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
                  data-cursor="image"
                />

                {/* Small rotating accent behind */}
                <div
                  className="pointer-events-none absolute -bottom-4 -right-4 z-[-1]"
                  aria-hidden="true"
                >
                  <motion.img
                    src={cut("Futuristic Blue Helix Sculpture.png")}
                    alt=""
                    loading="lazy"
                    draggable={false}
                    className="object-contain select-none"
                    style={{
                      width: "90px",
                      opacity: 0.6,
                      filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.3))",
                    }}
                    animate={{ rotate: [0, 360] }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  />
                </div>

                {/* Hand-drawn decoration */}
                <div
                  className="pointer-events-none absolute top-8 right-0 hidden lg:block"
                  aria-hidden="true"
                >
                  {isDark ? (
                    <CrayonShield className="h-20 w-16 opacity-25" />
                  ) : (
                    <HandBracket className="h-20 w-5 opacity-25" />
                  )}
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: 1, height: 32, background: "var(--accent)", opacity: 0.5 }}
          />
        </div>
      </VideoBackground>

      {/* ── WHAT IS RESKILLL ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="About Reskilll"
      >
        <div className="grid items-center gap-[var(--gutter)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Who we are</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                A community that
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                learns by doing.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ marginTop: "1rem", maxWidth: "54ch" }}>
                Reskilll Student Chapter is a student-led technology community at Shri Ramswaroop Memorial College of Engineering & Management in Lucknow.
                It was formed to give students a space to explore technology actively — through workshops, competitions, collaborative projects, and shared learning.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
                The chapter operates around a simple belief: that real technical ability grows through practice, not through passive study.
                Every activity — whether a guided lab, a build challenge, or a knowledge-sharing session — is designed with that principle in mind.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
                Students from any branch or year can participate. There is no requirement to already be an expert.
                The community is designed for people who are curious, willing to show up, and interested in learning alongside others.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.15}>
            <div className="w-full" data-cursor="image">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                withAccentCorner={true}
                className="shadow-xl"
                caption="Connected Components · Collaborative Modular Assembly"
              />
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ── VISION ───────────────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Vision"
      >
        <div className="relative z-10 grid gap-[var(--gutter)] lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollTriggeredScale delay={0.1} className="lg:order-2">
            <div className="relative" data-cursor="image" style={{ overflow: "visible" }}>
              <motion.img
                src={isDark ? cut("Neon Blue Maze with Green Pathways.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                alt={isDark ? "Abstract neon blue network maze" : "Abstract cobalt ribbon sculpture"}
                loading="lazy"
                draggable={false}
                className="w-full object-contain select-none"
                style={{
                  maxHeight: "420px",
                  filter: isDark
                    ? "drop-shadow(0 24px 64px rgba(0,0,0,0.6))"
                    : "drop-shadow(0 20px 56px rgba(0,0,0,0.14))",
                }}
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </ScrollTriggeredScale>

          <div className="lg:order-1">
            <FadeReveal>
              <p className="label accent-bar">Vision</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                Where students
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ color: "var(--accent)", fontStyle: "italic" }}
                delay={0.15}
              >
                build real skills.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead mt-4">
                To be the technology community at SRMCEM where students develop genuine, practical ability —
                not just academic knowledge, but the confidence and experience that comes from actually building, breaking, and solving things.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
                We believe the gap between understanding a concept and being able to apply it is closed through deliberate practice.
                Our programs, challenges, and collaborative activities are all oriented toward closing that gap — one problem at a time.
              </p>
            </FadeReveal>
          </div>
        </div>
      </section>

      {/* ── MISSION ──────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Mission"
      >
        <div className="grid items-start gap-[var(--gutter)] lg:grid-cols-[1fr_1fr]">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Mission</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                Build real skills.
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ color: "var(--accent)", fontStyle: "italic" }}
                delay={0.15}
              >
                Together.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead mt-4">
                We run workshops, competitions, and collaborative projects that
                turn curious minds into capable technologists. The goal is not
                just to learn — it is to build the confidence and experience to
                solve real problems.
              </p>
            </FadeReveal>
          </div>
          <FadeReveal delay={0.2}>
            <div className="pt-[calc(var(--gutter)*0.5)]">
              <div className="space-y-6">
                {[
                  { title: "Practical learning", body: "Workshops, labs, and guided exercises that give students direct experience with real tools in controlled, authorized environments." },
                  { title: "Technical exploration", body: "Cybersecurity, programming, web development, and analytical reasoning — explored through structured programs and self-directed projects." },
                  { title: "Peer community", body: "A space where students collaborate, share knowledge, and support each other's growth rather than competing in isolation." },
                  { title: "Skill demonstration", body: "Competitions, showcases, and build challenges that give students the opportunity to demonstrate what they can actually do." },
                ].map((item, i) => (
                  <RevealOnScroll key={item.title} delay={i * 0.07}>
                    <div className="rule pt-5">
                      <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.1, color: "var(--fg)" }}>
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                        {item.body}
                      </p>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* ── HOW WE WORK ──────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Learning philosophy"
      >
        <div className="grid items-center gap-[var(--gutter)] lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <FadeReveal>
              <p className="label accent-bar">How we work</p>
            </FadeReveal>
            <div className="mt-4">
              <LineReveal className="headline" delay={0.05}>
                Skills come
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                from practice.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ marginTop: "1rem" }}>
                We believe technical ability grows through experimenting, getting
                things wrong, working with others, and showing up consistently —
                not through slides alone.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                Each program is designed around active participation. Students work through challenges, build things,
                discuss findings, and support each other's learning. The structure exists to enable exploration,
                not to constrain it.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                Progress is measured by what you can actually do — by the challenges you have worked through,
                the things you have built, and the problems you have solved alongside others.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.15}>
            <div className="w-full" data-cursor="image">
              <VideoPanel
                config={VIDEO_CONFIG.about.community}
                aspectRatio="16/9"
                withCornerAccents
                caption="Modular Geometric Assembly · Collaborative Learning"
              />
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ── PRINCIPLES ───────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Our principles"
      >
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] items-start">
          <div>
            <FadeReveal>
              <p className="label accent-bar">How we operate</p>
            </FadeReveal>
            <div className="mt-5">
              <LineReveal className="headline" delay={0.05}>
                Four things we
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                believe deeply.
              </LineReveal>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {principles.map(([title, body], i) => (
              <RevealOnScroll key={title} delay={i * 0.08}>
                <div className="rule pt-5 h-full">
                  <span
                    className="mono text-[11px]"
                    style={{ color: "var(--accent)" }}
                    aria-hidden="true"
                  >
                    0{i + 1}
                  </span>
                  <h3
                    className="mt-3"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2.5vw, 28px)",
                      lineHeight: 1.1,
                      letterSpacing: "-0.01em",
                      color: "var(--fg)",
                    }}
                  >
                    {title}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                    {body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Community values"
      >
        <FadeReveal>
          <p className="label accent-bar">Community values</p>
          <div className="mt-5">
            <LineReveal className="headline" delay={0.05}>What shapes</LineReveal>
            <LineReveal className="headline" style={{ color: "var(--accent)", fontStyle: "italic" }} delay={0.12}>
              everything we do.
            </LineReveal>
          </div>
          <p className="lead mt-4" style={{ maxWidth: "52ch" }}>
            These values guide how we structure programs, how we run events, and how we build the community itself.
          </p>
        </FadeReveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => (
            <RevealOnScroll key={v.n} delay={i * 0.07}>
              <div
                className="p-6 h-full"
                style={{ border: "1px solid var(--border)", background: "var(--surface)" }}
              >
                <span className="mono text-[11px]" style={{ color: "var(--accent)" }} aria-hidden="true">
                  {v.n}
                </span>
                <h3 className="mt-3" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.1, color: "var(--fg)" }}>
                  {v.title}
                </h3>
                <p className="mt-3 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                  {v.body}
                </p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── STUDENT DEVELOPMENT ──────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)", overflow: "visible" }}
        aria-label="Student development"
      >
        <div className="grid items-center gap-16 lg:grid-cols-[1fr_0.6fr] relative z-10">
          <div>
            <FadeReveal><p className="label accent-bar">Student development</p></FadeReveal>
            <div className="mt-6">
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
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
                Over time, participation in Reskilll can help students explore technical skills,
                develop problem-solving confidence, improve communication through presentations and demos,
                and build a network of peers who take their craft seriously.
              </p>
            </FadeReveal>

            {/* Skill areas */}
            <div className="mt-10 grid gap-5 sm:grid-cols-2 relative z-10">
              {[
                { title: "Technical skills", body: "Applied security, programming, web development, and system-level thinking through structured programs.", n: "01" },
                { title: "Analytical thinking", body: "Logical reasoning, problem decomposition, and structured approaches to ambiguous challenges.", n: "02" },
                { title: "Collaboration", body: "Working effectively in teams, sharing knowledge, giving and receiving feedback constructively.", n: "03" },
                { title: "Communication", body: "Presenting technical work, writing clear documentation, and explaining complex ideas simply.", n: "04" },
              ].map((p, i) => (
                <RevealOnScroll key={p.n} delay={i * 0.08}>
                  <div className="rule pt-5">
                    <span className="mono text-[11px]" style={{ color: "var(--accent)" }} aria-hidden="true">{p.n}</span>
                    <h3 className="mt-2" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px, 2vw, 24px)", lineHeight: 1.1, color: "var(--fg)" }}>
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>{p.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          {/* Right: floating sculpture */}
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

      {/* ── PROGRAMS ─────────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Programs overview"
      >
        <div className="flex items-end justify-between gap-6 flex-wrap">
          <div>
            <FadeReveal>
              <p className="label accent-bar">What we offer</p>
            </FadeReveal>
            <div className="mt-5">
              <LineReveal className="headline" delay={0.05}>
                Six programs.
              </LineReveal>
              <LineReveal
                className="headline"
                style={{ fontStyle: "italic" }}
                delay={0.15}
              >
                One direction.
              </LineReveal>
            </div>
            <FadeReveal delay={0.25}>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75, maxWidth: "52ch" }}>
                Each program is built around a specific domain or skill area. Students can focus on one or move between multiple.
                The goal is depth and practical ability, not breadth of credentials.
              </p>
            </FadeReveal>
          </div>
          <FadeReveal delay={0.2}>
            <Link to="/programs" className="ulink shrink-0" data-cursor="link">
              View all programs →
            </Link>
          </FadeReveal>
        </div>

        <div className="mt-8 space-y-2">
          {programs.map((p, i) => (
            <RevealOnScroll key={p.slug} delay={i * 0.05}>
              <Link
                to={`/programs#${p.slug}`}
                className="group flex items-center gap-6 p-5 no-underline border transition-all duration-200"
                style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                data-cursor="link"
              >
                <span className="shrink-0 font-mono text-xs font-bold" style={{ color: "var(--accent)" }}>
                  0{p.n}
                </span>
                <div className="flex-1 min-w-0">
                  <p
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(18px, 2vw, 24px)",
                      lineHeight: 1.15,
                      color: "var(--fg)",
                    }}
                  >
                    {p.name}
                  </p>
                  <p className="mt-1 text-sm truncate" style={{ color: "var(--muted-fg)" }}>{p.description}</p>
                </div>
                <span
                  className="shrink-0 text-sm font-bold hidden sm:block transition-all duration-200 group-hover:translate-x-1"
                  style={{ color: "var(--accent)" }}
                >
                  →
                </span>
              </Link>
            </RevealOnScroll>
          ))}
        </div>
      </section>

      {/* ── HOW TO PARTICIPATE ───────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="How to participate"
      >
        <div className="grid items-start gap-[var(--gutter)] lg:grid-cols-[1fr_1fr]">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Get involved</p>
            </FadeReveal>
            <div className="mt-5">
              <LineReveal className="headline" delay={0.05}>
                How to
              </LineReveal>
              <LineReveal className="headline" style={{ color: "var(--accent)", fontStyle: "italic" }} delay={0.12}>
                participate.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead mt-4">
                Reskilll Student Chapter is open to all students at SRMCEM.
                There is no application process, no requirement to be from a particular branch, and no prerequisite expertise.
              </p>
              <p className="mt-4 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
                Participation is straightforward: attend events, work through programs, contribute to the community, and show up consistently.
                The community grows through participation, not through passive membership.
              </p>
            </FadeReveal>
          </div>
          <FadeReveal delay={0.2}>
            <div className="pt-[calc(var(--gutter)*0.5)]">
              <div className="space-y-5">
                {[
                  { step: "01", title: "Attend an event", body: "Start with any upcoming workshop, session, or challenge. No prior registration is typically required — check the events page for format details." },
                  { step: "02", title: "Join the community", body: "Connect with other members through the community channels. Follow updates on social platforms once they are published." },
                  { step: "03", title: "Explore a program", body: "Choose a program track that aligns with your interests. Work through material, attend sessions, and participate in activities." },
                  { step: "04", title: "Contribute", body: "Share what you are learning. Help others work through challenges. Present a project. The community gets better when everyone brings their perspective." },
                ].map((item, i) => (
                  <RevealOnScroll key={item.step} delay={i * 0.07}>
                    <div className="flex gap-5 rule pt-5">
                      <span className="mono text-[11px] mt-1 shrink-0" style={{ color: "var(--accent)" }} aria-hidden="true">{item.step}</span>
                      <div>
                        <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(18px, 2vw, 22px)", lineHeight: 1.1, color: "var(--fg)" }}>
                          {item.title}
                        </h3>
                        <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                          {item.body}
                        </p>
                      </div>
                    </div>
                  </RevealOnScroll>
                ))}
              </div>
            </div>
          </FadeReveal>
        </div>
      </section>

      {/* ── LEARNING JOURNEY ─────────────────────────────────────── */}
      <MarqueeStrip items={journey} speed={18} />

      {/* ── COMMUNITY IN ACTION — real footage ───────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(300px, 40vw, 520px)",
        }}
        aria-label="Community in action"
      >
        {/* Real WhatsApp event footage */}
        <video
          src="/media/videos/community-04.mp4"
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
              "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.08) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="relative z-10 flex flex-col justify-end px-[var(--gutter)] pb-16 pt-20"
          style={{ minHeight: "clamp(300px, 40vw, 520px)" }}
        >
          <FadeReveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.6)" }}>
              Reskilll · SRMCEM Lucknow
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
              The community
              <br />
              <em style={{ color: "var(--accent)" }}>in motion.</em>
            </h2>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.65)", maxWidth: "46ch", lineHeight: 1.75 }}
            >
              Every event and program is an opportunity to learn something real,
              meet people building seriously, and contribute to something that lasts
              longer than a semester.
            </p>
          </FadeReveal>
        </div>
      </section>

      <CTA title="Start somewhere." />
    </>
  );
}
