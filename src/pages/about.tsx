import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { HandBracket, CrayonShield } from "@/components/ui/handdrawn";
import { ThemeAwareVideo } from "@/components/ui/theme-aware-video";
import { MEDIA_ASSETS } from "@/data/media-assets";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { COMMUNITY_ROUTE } from "@/data/community";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll, MarqueeStrip, ScrollTriggeredScale } from "@/components/ui/section-transitions";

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
    body: "Concepts become skills through experimentation, not memorization. Every workshop, challenge, and build session gives students direct experience with real tools.",
    n: "01",
  },
  {
    title: "Peer-driven learning",
    body: "Students learn as much from each other as from any structured curriculum. Shared projects and open discussion accelerate understanding.",
    n: "02",
  },
  {
    title: "Ethical technology",
    body: "Understanding systems includes understanding responsibility. Security exploration, software development, and data work carry ethical weight from day one.",
    n: "03",
  },
  {
    title: "Curiosity without ego",
    body: "The best learning environments are ones where nobody is afraid to be wrong. Asking questions is valued more than pretending to know.",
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
        parallaxFactor={0.08}
        className="section-hero flex items-center"
        as="section"
        aria-label="About Reskilll Student Chapter"
      >
        <div
          className="pointer-events-none absolute top-5 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.85 }}>
            SRMCEM · Lucknow
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.7 }}>
            Student-Led Chapter
          </span>
        </div>

        <div className="section-inner relative z-10 grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <FadeReveal immediate>
              <p className="label accent-bar">About the community</p>
            </FadeReveal>

            <h1 className="mt-2.5" aria-label="We are builders.">
              <LineReveal immediate className="display-xl" delay={0}>We are</LineReveal>
              <LineReveal immediate className="display-xl" delay={0.06} style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }}>
                builders.
              </LineReveal>
            </h1>

            <FadeReveal immediate delay={0.12}>
              <p className="lead" style={{ maxWidth: "56ch" }}>
                Reskilll Student Chapter is a student-led technology community at SRMCEM Lucknow,
                built around practical skills, hands-on experimentation, and peer learning.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "54ch" }}>
                Whether you are interested in cybersecurity, building software, competing in challenges,
                or working alongside peers who take technology seriously — this is where you start.
              </p>
              <div className="mt-6 flex flex-wrap gap-5">
                <Link to="/programs" className="ulink" data-cursor="link">Explore programs →</Link>
                <Link to="/team" className="ulink" data-cursor="link">Meet the team →</Link>
              </div>
            </FadeReveal>
          </div>

          <div className="hidden lg:block">
            <FadeReveal delay={0.14}>
              <div className="relative">
                <img
                  src={isDark ? cut("Neon Blue Maze with Green Pathways.png") : cut("Cobalt Ribbon in Warm Minimalism.png")}
                  alt={isDark ? "Abstract neon network maze" : "Abstract cobalt ribbon sculpture"}
                  loading="eager"
                  draggable={false}
                  className="w-full object-contain select-none animate-float-a"
                  style={{
                    maxHeight: "420px",
                    filter: isDark
                      ? "drop-shadow(0 0 46px rgba(85,112,255,0.35)) drop-shadow(0 22px 54px rgba(0,0,0,0.65))"
                      : "drop-shadow(0 0 28px rgba(33,75,255,0.2)) drop-shadow(0 18px 48px rgba(0,0,0,0.16))",
                  }}
                  data-cursor="image"
                />
                <div className="pointer-events-none absolute top-6 right-2 hidden lg:block" aria-hidden="true">
                  {isDark ? <CrayonShield className="h-16 w-14 opacity-25" /> : <HandBracket className="h-16 w-5 opacity-25" />}
                </div>
              </div>
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>

      {/* ── WHO WE ARE ───────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="About Reskilll"
      >
        <div className="section-inner grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <FadeReveal><p className="label accent-bar">Who we are</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05}>A community that</LineReveal>
              <LineReveal className="headline" style={{ fontStyle: "italic" }} delay={0.12}>
                learns by doing.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead" style={{ maxWidth: "54ch" }}>
                Reskilll Student Chapter is a student-led technology community at Shri Ramswaroop
                Memorial College of Engineering &amp; Management in Lucknow.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "52ch" }}>
                The chapter operates around a simple belief: real technical ability grows through
                practice, not passive study. Students from any branch or year can participate — no
                prerequisite expertise required.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.1}>
            <div className="w-full" data-cursor="image">
              <ThemeAwareVideo
                asset={MEDIA_ASSETS.geometricShapes}
                withAccentCorner
                className="shadow-lg"
                caption="Connected Components · Collaborative Modular Assembly"
              />
            </div>
          </ScrollTriggeredScale>
        </div>
      </section>

      {/* ── VISION ───────────────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Vision"
      >
        <div className="section-inner grid items-center gap-8 lg:gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <ScrollTriggeredScale delay={0.08} className="lg:order-1 hidden lg:block">
            <img
              src={cut("Futuristic Blue Helix Sculpture.png")}
              alt=""
              loading="lazy"
              draggable={false}
              className="w-full object-contain select-none animate-float-b"
              style={{
                maxHeight: "360px",
                filter: "drop-shadow(0 0 36px rgba(85,112,255,0.28)) drop-shadow(0 20px 54px rgba(0,0,0,0.68))",
              }}
              aria-hidden="true"
            />
          </ScrollTriggeredScale>

          <div className="lg:order-2">
            <FadeReveal><p className="label accent-bar">Vision</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05}>Where students</LineReveal>
              <LineReveal className="headline" style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }} delay={0.12}>
                build real skills.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead">
                To be the technology community at SRMCEM where students develop genuine, practical ability —
                the confidence that comes from building, breaking, and solving things.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7, maxWidth: "52ch" }}>
                The gap between understanding a concept and applying it is closed through deliberate practice.
                Our programs, challenges, and collaborative activities are oriented toward closing that gap.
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
        <div className="section-inner grid items-start gap-8 lg:gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <FadeReveal><p className="label accent-bar">Mission</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05}>Build real skills.</LineReveal>
              <LineReveal className="headline" style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }} delay={0.12}>
                Together.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead">
                We run workshops, competitions, and collaborative projects that turn curious minds
                into capable technologists.
              </p>
            </FadeReveal>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {[
              { title: "Practical learning", body: "Workshops, labs, and guided exercises with real tools in controlled, authorized environments." },
              { title: "Technical exploration", body: "Cybersecurity, programming, web development, and analytical reasoning explored through structured tracks." },
              { title: "Peer community", body: "A space where students collaborate, share knowledge, and support each other's growth." },
              { title: "Skill demonstration", body: "Competitions, showcases, and build challenges to demonstrate what you can actually build." },
            ].map((item, i) => (
              <RevealOnScroll key={item.title} delay={i * 0.06}>
                <div className="rule pt-4">
                  <h3 style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.15, color: "var(--fg)" }}>
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {item.body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE WORK ──────────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Learning philosophy"
      >
        <div className="section-inner grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <FadeReveal><p className="label accent-bar">How we work</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05}>Skills come</LineReveal>
              <LineReveal className="headline" style={{ fontStyle: "italic" }} delay={0.12}>
                from practice.
              </LineReveal>
            </div>
            <FadeReveal delay={0.2}>
              <p className="lead">
                Technical ability grows through experimenting, getting things wrong, working with
                others, and showing up consistently — not through slides alone.
              </p>
              <p className="mt-3 text-sm sm:text-base" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                Progress is measured by what you can actually do — the challenges worked through,
                prototypes shipped, and problems solved alongside others.
              </p>
            </FadeReveal>
          </div>

          <ScrollTriggeredScale delay={0.1}>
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

      {/* ── PRINCIPLES & VALUES ──────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Our principles"
      >
        <div className="section-inner grid gap-8 lg:gap-12 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div>
            <FadeReveal><p className="label accent-bar">How we operate</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0.05}>Four things we</LineReveal>
              <LineReveal className="headline" style={{ fontStyle: "italic", color: "var(--accent-text, var(--accent))" }} delay={0.12}>
                believe deeply.
              </LineReveal>
            </div>
            <p className="lead">
              These principles guide how we structure programs, run events, and build the chapter together.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            {principles.map(([title, body], i) => (
              <RevealOnScroll key={title} delay={i * 0.06}>
                <div className="rule pt-4 h-full">
                  <span className="mono text-[11px]" style={{ color: "var(--accent-text, var(--accent))" }} aria-hidden="true">
                    0{i + 1}
                  </span>
                  <h3 className="mt-2" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px, 2.2vw, 26px)", lineHeight: 1.1, color: "var(--fg)" }}>
                    {title}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── COMMUNITY VALUES ─────────────────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Community values"
      >
        <div className="section-inner">
          <FadeReveal>
            <p className="label accent-bar">Community values</p>
            <h2 className="headline mt-2.5" style={{ color: "var(--fg)" }}>
              What shapes <em style={{ color: "var(--accent-text, var(--accent))" }}>everything we do.</em>
            </h2>
          </FadeReveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <RevealOnScroll key={v.n} delay={i * 0.06}>
                <div className="p-5 h-full border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--accent)]">
                  <span className="mono text-[11px]" style={{ color: "var(--accent-text, var(--accent))" }} aria-hidden="true">{v.n}</span>
                  <h3 className="mt-2.5" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.1, color: "var(--fg)" }}>
                    {v.title}
                  </h3>
                  <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {v.body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── STUDENT DEVELOPMENT (unique copy & sculpture) ─────────── */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Student development"
      >
        <div className="section-inner grid items-center gap-8 lg:gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <FadeReveal><p className="label accent-bar">Student development</p></FadeReveal>
            <div className="mt-2.5">
              <LineReveal className="headline" delay={0}>Growth</LineReveal>
              <LineReveal className="headline" delay={0.08} style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }}>
                that compounds.
              </LineReveal>
            </div>
            <FadeReveal delay={0.18}>
              <p className="lead" style={{ maxWidth: "54ch" }}>
                Participation in Reskilll helps students build technical craft, problem-solving
                confidence, communication skills through live demos, and lasting peer collaborations.
              </p>
            </FadeReveal>

            <div className="mt-7 grid gap-5 sm:grid-cols-2">
              {[
                { title: "Technical skills", body: "Applied security, programming, web development, and system-level thinking.", n: "01" },
                { title: "Analytical thinking", body: "Logical reasoning, problem decomposition, and structured approaches to ambiguous problems.", n: "02" },
                { title: "Collaboration", body: "Working effectively in teams, sharing knowledge, and giving constructive feedback.", n: "03" },
                { title: "Communication", body: "Presenting technical work, writing clear documentation, and explaining ideas simply.", n: "04" },
              ].map((p, i) => (
                <RevealOnScroll key={p.n} delay={i * 0.06}>
                  <div className="rule pt-4">
                    <span className="mono text-[11px]" style={{ color: "var(--accent-text, var(--accent))" }} aria-hidden="true">{p.n}</span>
                    <h3 className="mt-1.5" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(19px, 2vw, 24px)", lineHeight: 1.1, color: "var(--fg)" }}>
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>{p.body}</p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center justify-center">
            <img
              src={cut("Reflective Geometric Molecular Sculpture.png")}
              alt=""
              loading="lazy"
              draggable={false}
              className="w-full object-contain select-none animate-float-a"
              style={{
                maxHeight: "380px",
                opacity: 0.92,
                filter: "drop-shadow(0 0 32px rgba(85,112,255,0.24)) drop-shadow(0 24px 60px rgba(0,0,0,0.7))",
              }}
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* ── PROGRAMS & HOW TO PARTICIPATE ────────────────────────── */}
      <section
        className="section"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Programs overview and participation"
      >
        <div className="section-inner">
          <div className="flex items-end justify-between gap-6 flex-wrap">
            <div>
              <FadeReveal><p className="label accent-bar">What we offer</p></FadeReveal>
              <h2 className="headline mt-2.5">
                Six programs. <em style={{ color: "var(--accent-text, var(--accent))" }}>One direction.</em>
              </h2>
            </div>
            <Link to="/programs" className="ulink shrink-0" data-cursor="link">View all programs →</Link>
          </div>

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {programs.map((p, i) => (
              <RevealOnScroll key={p.slug} delay={i * 0.04}>
                <Link
                  to={`/programs#${p.slug}`}
                  className="group flex flex-col justify-between h-full p-5 no-underline border transition-colors duration-200 hover:border-[var(--accent)]"
                  style={{ background: "var(--surface)", borderColor: "var(--border)" }}
                  data-cursor="link"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold" style={{ color: "var(--accent-text, var(--accent))" }}>0{p.n}</span>
                      <span className="font-mono text-xs text-[var(--muted-fg)] transition-transform duration-200 group-hover:translate-x-1 group-hover:text-[var(--accent-text,var(--accent))]">→</span>
                    </div>
                    <p className="mt-2.5" style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(20px, 2vw, 24px)", lineHeight: 1.15, color: "var(--fg)" }}>
                      {p.name}
                    </p>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.55 }}>{p.description}</p>
                  </div>
                </Link>
              </RevealOnScroll>
            ))}
          </div>

          {/* How to participate */}
          <div className="mt-12 pt-10 border-t border-[var(--border)] grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="label accent-bar">Get involved</p>
              <h2 className="headline mt-2.5">
                How to <em style={{ color: "var(--accent-text, var(--accent))" }}>participate.</em>
              </h2>
              <p className="lead">
                Open to all students at SRMCEM. No application barrier, no branch restriction, and no prerequisite expertise.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              {[
                { step: "01", title: "Attend an event", body: "Start with any upcoming workshop, session, or challenge on the calendar.", to: "/events", cta: "Browse events →" },
                { step: "02", title: "Join the community", body: "Connect with members on WhatsApp, LinkedIn, and Instagram for updates.", to: COMMUNITY_ROUTE, cta: "Join the community →" },
                { step: "03", title: "Explore a program", body: "Choose a track that interests you and practice alongside peers.", to: "/programs", cta: "View programs →" },
                { step: "04", title: "Contribute", body: "Share what you learn, help others debug, or showcase a project.", to: "/contact", cta: "Get in touch →" },
              ].map((item, i) => (
                <RevealOnScroll key={item.step} delay={i * 0.05}>
                  <div className="rule pt-4">
                    <span className="mono text-[11px]" style={{ color: "var(--accent-text, var(--accent))" }} aria-hidden="true">{item.step}</span>
                    <h3 className="mt-1.5" style={{ fontFamily: "var(--font-serif)", fontSize: "20px", lineHeight: 1.15, color: "var(--fg)" }}>
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.6 }}>{item.body}</p>
                    <div className="mt-2.5">
                      <Link to={item.to} className="text-xs font-mono uppercase tracking-wider no-underline hover:underline" style={{ color: "var(--accent-text, var(--accent))" }} data-cursor="link">
                        {item.cta}
                      </Link>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip items={journey} speed={22} />

      {/* ── COMMUNITY IN MOTION (VideoBackground) ────────────────── */}
      <VideoBackground
        config={VIDEO_CONFIG.about.communityFootage}
        as="section"
        className="relative"
        style={{
          borderTop: "1px solid var(--border)",
          minHeight: "clamp(280px, 36vw, 440px)",
        }}
        aria-label="Community in motion"
      >
        <div
          className="section-inner flex flex-col justify-end px-[var(--gutter)] py-12 sm:py-16"
          style={{ minHeight: "clamp(280px, 36vw, 440px)" }}
        >
          <FadeReveal>
            <p className="label" style={{ color: "rgba(255,255,255,0.7)" }}>Reskilll · SRMCEM Lucknow</p>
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
              The community <em style={{ color: "#7C92FF" }}>in motion.</em>
            </h2>
            <p className="mt-3 text-sm sm:text-base" style={{ color: "rgba(255,255,255,0.78)", maxWidth: "46ch", lineHeight: 1.65 }}>
              Every event and program is an opportunity to learn something real and build alongside peers.
            </p>
          </FadeReveal>
        </div>
      </VideoBackground>

      <CTA title="Start somewhere." />
    </>
  );
}
