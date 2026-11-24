import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { CTA } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { ResponsiveImage } from "@/components/ui/image";
import { CrayonFlag, CrayonShield } from "@/components/ui/handdrawn";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
import { team } from "@/data/team";
import { facultyCoordinator } from "@/data/faculty";
import { usePageMeta } from "@/lib/meta";
import { useTheme } from "@/lib/theme";
import { cn } from "@/lib/utils";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

export default function TeamPage() {
  usePageMeta(
    "Leadership Team — Reskilll Student Chapter",
    "Meet the leadership team building Reskilll Student Chapter at SRMCEM Lucknow."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.team.hero.dark : VIDEO_CONFIG.team.hero.light;

  const lead = team.find((m) => m.featured);
  const ambassador = team.find((m) => m.role === "Campus Ambassador");
  const rest = team.filter((m) => !m.featured && m.role !== "Campus Ambassador");

  return (
    <>
      {/* ── CINEMATIC HERO + FEATURED LEADS ───────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="px-[var(--gutter)] py-24 overflow-hidden"
        as="section"
      >
        {/* Annotation */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>Leadership · 2024–25</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>SRMCEM · Lucknow</span>
        </div>

        {/* Large floating sculptural element — right side */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Cobalt and Lime Glass Vortex.png"
            : "Glossy Blue Abstract Sculpture Landscape.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "-5%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(300px, 34vw, 540px)",
            opacity: isDark ? 0.18 : 0.14,
            zIndex: 15,
          }}
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.18 : 0.14,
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

        {/* Small accent floating top corner */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Neon Cybersecurity Lock.png"
            : "Chrome Orb with Blue Orbit Ring.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden xl:block"
          style={{
            position: "absolute",
            right: "12%",
            top: "6%",
            width: "clamp(70px, 7vw, 100px)",
            opacity: isDark ? 0.4 : 0.28,
            zIndex: 15,
          }}
          initial={{ opacity: 0, scale: 0.7, rotate: -15 }}
          animate={{
            opacity: isDark ? 0.4 : 0.28,
            scale: 1,
            rotate: 0,
            y: [0, -10, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.5 },
            scale: { duration: 0.8, delay: 0.5 },
            rotate: { duration: 0.8, delay: 0.5 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.3 },
          }}
          draggable={false}
        />

        <div className="relative z-20 w-full">
          {/* Page heading */}
          <div className="max-w-3xl">
            <FadeReveal>
              <p className="label accent-bar">The people behind the community</p>
            </FadeReveal>
            <div className="mt-6">
              <LineReveal className="display" delay={0}>
                Eight roles.
              </LineReveal>
              <LineReveal
                className="display"
                delay={0.1}
                style={{ color: "var(--accent)", fontStyle: "italic" }}
              >
                One community.
              </LineReveal>
            </div>
            <FadeReveal delay={0.3}>
              <p className="lead" style={{ maxWidth: "54ch" }}>
                Meet the team building the spaces, experiences, and opportunities
                that help students learn by doing.
              </p>
            </FadeReveal>
          </div>

          {/* Featured: lead + ambassador — integrated into hero section */}
          <div className="mt-14 grid gap-x-6 gap-y-14 lg:grid-cols-12">
            {/* Lead — prominent */}
            {lead && (
              <Reveal className={cn("group", lead.className)}>
                <article>
                  <ResponsiveImage
                    src={lead.photo?.src}
                    alt={lead.photo?.alt ?? `Portrait of ${lead.name}`}
                    ratio={lead.ratio}
                    label={lead.name?.[0] ?? "S"}
                  />
                  <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    {isDark && (
                      <div className="pointer-events-none mb-2 opacity-40" aria-hidden="true">
                        <CrayonShield className="h-8 w-7" />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="label accent-bar" style={{ color: "var(--accent)" }}>{lead.role}</p>
                        <h2
                          className="mt-1.5"
                          style={{
                            fontFamily: "var(--font-serif)",
                            fontSize: "clamp(36px, 5vw, 72px)",
                            lineHeight: 1.0,
                            letterSpacing: "-0.015em",
                            color: "var(--fg)",
                          }}
                        >
                          {lead.name ?? (
                            <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                              Name awaiting confirmation
                            </span>
                          )}
                        </h2>
                      </div>
                      <span
                        className="hidden shrink-0 text-5xl opacity-20 lg:block"
                        style={{ fontFamily: "var(--font-serif)", color: "var(--accent)", lineHeight: 1 }}
                        aria-hidden="true"
                      >
                        ◆
                      </span>
                    </div>
                    <ul
                      className="mt-3 space-y-1"
                      style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "14px" }}
                    >
                      {lead.responsibilities.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )}

            {/* Campus Ambassador — secondary position */}
            {ambassador && (
              <Reveal className={cn("group", ambassador.className)}>
                <article>
                  <ResponsiveImage
                    src={ambassador.photo?.src}
                    alt={ambassador.photo?.alt ?? `Portrait of ${ambassador.name}`}
                    ratio={ambassador.ratio}
                    label={ambassador.name?.[0] ?? "H"}
                  />
                  <div className="mt-4 pt-4" style={{ borderTop: "1px solid var(--border)" }}>
                    <p className="label">{ambassador.role}</p>
                    <h2
                      className="mt-1.5"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(28px, 3.5vw, 48px)",
                        lineHeight: 1.05,
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                      }}
                    >
                      {ambassador.name ?? (
                        <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                          Name awaiting confirmation
                        </span>
                      )}
                    </h2>
                    <ul
                      className="mt-2 space-y-1"
                      style={{ listStyle: "disc", paddingLeft: "18px", color: "var(--muted-fg)", fontSize: "13px" }}
                    >
                      {ambassador.responsibilities.map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                </article>
              </Reveal>
            )}
          </div>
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

      {/* ── REMAINING TEAM ───────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Core team"
      >
        {/* Subtle floating accent for team section */}
        <motion.img
          src={cut(isDark
            ? "Neon Lime Network Lattice.png"
            : "Glossy Geometric Progression Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "2%",
            top: "5%",
            width: "clamp(80px, 9vw, 130px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: [0, -14, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10">
          <FadeReveal>
            <p className="label accent-bar">Core team</p>
          </FadeReveal>

          <div className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((member, i) => (
              <RevealOnScroll key={member.role} delay={i * 0.07}>
                <article className="group">
                  <div
                    style={{
                      aspectRatio: "4/5",
                      background: "var(--surface-muted)",
                      border: "1px solid var(--border)",
                      overflow: "hidden",
                      backgroundImage:
                        "repeating-linear-gradient(135deg, var(--border) 0 1px, transparent 1px 28px)",
                      position: "relative",
                    }}
                    className="transition-all duration-500 group-hover:border-[var(--accent)]"
                    data-cursor="image"
                  >
                    {member.photo && (
                      <img
                        src={member.photo.src}
                        alt={member.photo.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).style.display = "none";
                        }}
                      />
                    )}
                    {/* Monogram fallback */}
                    <div
                      className="absolute inset-0 flex items-end p-5 opacity-25"
                      aria-hidden="true"
                      style={{ pointerEvents: "none" }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(60px, 10vw, 100px)",
                          lineHeight: 1,
                          color: "var(--accent)",
                        }}
                      >
                        {member.name?.[0] ?? "?"}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3" style={{ borderTop: "1px solid var(--border)" }}>
                    <p className="label" style={{ color: "var(--muted-fg)" }}>{member.role}</p>
                    <p
                      className="mt-1 group-hover:text-[var(--accent)] transition-colors duration-200"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(20px, 2.5vw, 32px)",
                        lineHeight: 1.1,
                        letterSpacing: "-0.01em",
                        color: "var(--fg)",
                      }}
                    >
                      {member.name ?? (
                        <span style={{ color: "var(--muted-fg)", fontStyle: "italic" }}>
                          To be announced
                        </span>
                      )}
                    </p>
                  </div>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW THE TEAM WORKS ───────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="How the team works"
      >
        <motion.img
          src={cut(isDark
            ? "Futuristic Cobalt and Lime Glass Vortex.png"
            : "Glossy Blue Abstract Sculpture Landscape.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "2%",
            top: "12%",
            width: "clamp(80px, 9vw, 130px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10 grid gap-16 lg:grid-cols-2 lg:gap-24">
          <Reveal>
            <p className="label accent-bar">Structure</p>
            <h2
              className="mt-5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 4.5vw, 60px)",
                lineHeight: 1.05,
                letterSpacing: "-0.02em",
                color: "var(--fg)",
              }}
            >
              Eight roles.
              <br />
              <em style={{ color: "var(--accent)" }}>One direction.</em>
            </h2>
            <p className="lead mt-5" style={{ maxWidth: "50ch" }}>
              The Reskilll leadership team is organized into distinct roles — not a hierarchy.
              Every role has clear ownership, defined responsibilities, and direct involvement in running programs and events.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-6">
              {[
                {
                  role: "Chapter Lead",
                  description:
                    "Sets direction and coordinates across all functions. The chapter lead is accountable for strategy, partnerships with the institution, and ensuring programs deliver on their intent.",
                },
                {
                  role: "Campus Ambassador",
                  description:
                    "Bridges Reskilll and the wider student community. The ambassador drives awareness, outreach, and onboarding of new members.",
                },
                {
                  role: "Technical Leads",
                  description:
                    "Own the design and delivery of technical programs: cybersecurity workshops, CTFs, hackathons, and reasoning sessions. They set the technical standard.",
                },
                {
                  role: "Creative & Media",
                  description:
                    "Responsible for the visual identity, content, and community communications. This includes documentation of events, social presence, and design output.",
                },
                {
                  role: "Operations",
                  description:
                    "Event logistics, member records, and coordination. The operations role keeps everything running on time and to plan.",
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.role} delay={i * 0.06}>
                  <div
                    style={{
                      borderLeft: "2px solid var(--border)",
                      paddingLeft: "clamp(16px, 2vw, 24px)",
                      transition: "border-color 0.2s",
                    }}
                    onMouseEnter={(e) =>
                      ((e.currentTarget as HTMLElement).style.borderColor = "var(--accent)")
                    }
                    onMouseLeave={(e) =>
                      ((e.currentTarget as HTMLElement).style.borderColor = "var(--border)")
                    }
                  >
                    <p
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(16px, 1.6vw, 20px)",
                        color: "var(--fg)",
                        lineHeight: 1.2,
                        letterSpacing: "-0.01em",
                        marginBottom: "6px",
                      }}
                    >
                      {item.role}
                    </p>
                    <p className="text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
                      {item.description}
                    </p>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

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
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)",
          }}
          aria-hidden="true"
        />
        <div
          className="relative z-10 flex flex-col justify-end px-[var(--gutter)] pb-16 pt-24"
          style={{ minHeight: "clamp(300px, 40vw, 520px)" }}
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
              The team shows up.
              <br />
              <em style={{ color: "var(--accent)" }}>Every time.</em>
            </h2>
            <p
              className="mt-4 text-sm"
              style={{ color: "rgba(255,255,255,0.65)", maxWidth: "46ch", lineHeight: 1.75 }}
            >
              Every session, workshop, and competition is planned and executed by the
              student leadership team. The community runs because people choose to run it.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── FACULTY COORDINATOR ──────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Faculty Coordinator"
      >
        {/* Floating accent near faculty section */}
        <motion.img
          src={cut(isDark
            ? "Reflective Geometric Molecular Sculpture.png"
            : "Cobalt Glass Geometric Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            left: "3%",
            bottom: "8%",
            width: "clamp(60px, 7vw, 100px)",
            opacity: isDark ? 0.4 : 0.22,
            zIndex: 0,
          }}
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10 grid items-center gap-10 lg:grid-cols-[auto_1fr] lg:gap-16">
          <Reveal>
            <div
              className="overflow-hidden"
              style={{
                aspectRatio: "4/5",
                width: "clamp(160px, 20vw, 240px)",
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
            <p className="label accent-bar" style={{ color: "var(--accent)" }}>Under the guidance of</p>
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

      <CTA title="Join in." />
    </>
  );
}
