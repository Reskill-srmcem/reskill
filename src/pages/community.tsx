import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { VideoBackground, VideoPanel } from "@/components/ui/video-background";
import { HandUnderline } from "@/components/ui/handdrawn";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { RevealOnScroll } from "@/components/ui/section-transitions";
import { PlatformIcon } from "@/components/ui/social-icons";
import {
  WHATSAPP_PLATFORM,
  LINKEDIN_PLATFORM,
  INSTAGRAM_PLATFORM,
} from "@/data/community";
import { VIDEO_CONFIG } from "@/data/video-config";
import { site } from "@/data/site";
import { usePageMeta } from "@/lib/meta";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

export default function CommunityPage() {
  usePageMeta(
    "Join the Community — Reskilll Student Chapter",
    "Connect with Reskilll Student Chapter at SRMCEM Lucknow via our official WhatsApp Community, LinkedIn, and Instagram."
  );

  return (
    <>
      {/* ══ SECTION 01 — HERO ════════════════════════════════════════════ */}
      <VideoBackground
        config={VIDEO_CONFIG.community.hero}
        priority
        parallaxFactor={0.08}
        as="section"
        className="section-hero relative flex items-center overflow-hidden"
        aria-label="Join the Reskilll Student Chapter community"
      >
        {/* Ambient architectural cutout */}
        <img
          src={cut("Reflective Geometric Molecular Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          draggable={false}
          className="pointer-events-none select-none object-contain hidden xl:block animate-float-a"
          style={{
            position: "absolute",
            right: "-3%",
            top: "10%",
            width: "clamp(260px, 26vw, 400px)",
            opacity: 0.16,
            zIndex: 4,
          }}
        />

        <div className="section-inner relative z-20 grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7 min-w-0">
            <FadeReveal immediate>
              <p className="label accent-bar" style={{ color: "rgba(214,255,101,0.9)" }}>
                {site.name} · {site.collegeShort}
              </p>
            </FadeReveal>

            <h1
              className="mt-3.5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(38px, 6.2vw, 92px)",
                lineHeight: 0.94,
                letterSpacing: "-0.025em",
                color: "#F3F2EF",
                overflowWrap: "break-word",
              }}
              aria-label="Your next opportunity starts with a community."
            >
              <LineReveal immediate delay={0}>
                Your next opportunity
              </LineReveal>
              <LineReveal immediate delay={0.06}>
                starts with a{" "}
                <em style={{ color: "#D6FF65", fontStyle: "italic" }}>
                  community.
                </em>
              </LineReveal>
            </h1>

            <motion.div
              className="pointer-events-none mt-1.5 w-[min(320px,72vw)]"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.14 }}
              aria-hidden="true"
            >
              <HandUnderline />
            </motion.div>

            <FadeReveal immediate delay={0.14}>
              <p
                className="lead"
                style={{
                  maxWidth: "56ch",
                  color: "rgba(243,242,239,0.82)",
                }}
              >
                Reskilll Student Chapter brings together students exploring
                technology, cybersecurity, development, workshops, events, and
                hackathons. Connect with curious minds, share what you are
                building, and stay close to wherever the next opportunity
                happens.
              </p>
            </FadeReveal>

            <FadeReveal immediate delay={0.2}>
              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <a
                  href="#connect-with-us"
                  data-cursor="button"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2.5 px-6 py-3 no-underline text-[13px] font-extrabold uppercase tracking-[0.06em] btn-sweep relative overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10]"
                  style={{
                    background: "#D6FF65",
                    color: "#0B0C10",
                  }}
                >
                  <span>Connect with us</span>
                  <span aria-hidden="true" className="font-mono text-sm">
                    ↓
                  </span>
                </a>

                <Link
                  to="/events"
                  data-cursor="button"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 px-5 py-3 no-underline text-[13px] font-extrabold uppercase tracking-[0.06em] border transition-colors duration-200 hover:border-[#7C92FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B0C10]"
                  style={{
                    borderColor: "rgba(255,255,255,0.22)",
                    color: "#F3F2EF",
                    background: "rgba(18,20,26,0.55)",
                  }}
                >
                  Explore events
                </Link>
              </div>
            </FadeReveal>
          </div>

          <div className="lg:col-span-5 min-w-0">
            <FadeReveal immediate delay={0.18}>
              <VideoPanel
                config={VIDEO_CONFIG.community.campusMoments}
                priority
                withCornerAccents
                aspectRatio="4/3"
                caption="SRMCEM Lucknow · Student-led workshops, sessions & community builds"
              />
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>

      {/* ══ SECTION 02 — CONNECT WITH US ═════════════════════════════════ */}
      <section
        id="connect-with-us"
        className="section relative"
        style={{
          background: "var(--bg)",
          borderTop: "1px solid var(--border)",
        }}
        aria-labelledby="heading-connect-with-us"
      >
        <div className="section-inner">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between pb-7 border-b border-[var(--border)]">
            <div>
              <FadeReveal>
                <p className="label accent-bar">02 · Connect with us</p>
              </FadeReveal>
              <div className="mt-2.5">
                <h2 id="heading-connect-with-us" className="headline">
                  Three ways into the{" "}
                  <em
                    style={{
                      color: "var(--accent-text, var(--accent))",
                      fontStyle: "italic",
                    }}
                  >
                    chapter.
                  </em>
                </h2>
              </div>
            </div>

            <FadeReveal delay={0.1}>
              <p
                className="text-sm sm:text-base"
                style={{
                  color: "var(--muted-fg)",
                  maxWidth: "46ch",
                  lineHeight: 1.6,
                }}
              >
                Join the direct student community on WhatsApp, follow formal
                updates on LinkedIn, and catch campus moments on Instagram.
              </p>
            </FadeReveal>
          </div>

          {/* ── A. WHATSAPP — PRIMARY COMMUNITY (Asymmetric Feature Band) ── */}
          <RevealOnScroll className="mt-8">
            <article
              aria-labelledby="platform-whatsapp-heading"
              className="group relative overflow-hidden border transition-colors duration-300"
              style={{
                background: "var(--surface)",
                borderColor: WHATSAPP_PLATFORM.accentBorder,
                borderLeft: `4px solid ${WHATSAPP_PLATFORM.accentHex}`,
              }}
            >
              {/* Subtle atmospheric corner wash */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-85"
                style={{
                  background:
                    "radial-gradient(ellipse 55% 80% at 92% 18%, rgba(37, 211, 102, 0.11) 0%, transparent 68%)",
                }}
              />

              <div className="relative z-10 grid gap-8 p-6 sm:p-8 lg:grid-cols-[1.25fr_0.85fr] lg:items-center lg:gap-12 lg:p-11">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="inline-flex size-10 items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                      style={{
                        background: WHATSAPP_PLATFORM.accentSoft,
                        borderColor: WHATSAPP_PLATFORM.accentBorder,
                        color: WHATSAPP_PLATFORM.accentHex,
                      }}
                    >
                      <PlatformIcon id="whatsapp" className="size-5" />
                    </span>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <span
                        className="label"
                        style={{ color: WHATSAPP_PLATFORM.accentHex }}
                      >
                        {WHATSAPP_PLATFORM.eyebrow}
                      </span>
                      <span
                        className="font-mono text-[10.5px] uppercase tracking-wider px-2 py-0.5 border"
                        style={{
                          color: "#F3F2EF",
                          borderColor: "rgba(37, 211, 102, 0.35)",
                          background: "rgba(37, 211, 102, 0.08)",
                        }}
                      >
                        Primary Destination
                      </span>
                    </div>
                  </div>

                  <h3
                    id="platform-whatsapp-heading"
                    className="mt-5"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(30px, 4.2vw, 54px)",
                      lineHeight: 0.98,
                      letterSpacing: "-0.02em",
                      color: "var(--fg)",
                    }}
                  >
                    {WHATSAPP_PLATFORM.heading}
                  </h3>

                  <p
                    className="mt-3.5 text-base sm:text-[17px]"
                    style={{
                      color: "rgba(243,242,239,0.82)",
                      maxWidth: "50ch",
                      lineHeight: 1.65,
                    }}
                  >
                    {WHATSAPP_PLATFORM.description}
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-4">
                    <a
                      href={WHATSAPP_PLATFORM.url}
                      target={WHATSAPP_PLATFORM.target}
                      rel={WHATSAPP_PLATFORM.rel}
                      aria-label={WHATSAPP_PLATFORM.ariaLabel}
                      data-cursor="button"
                      className="group/cta inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-3 px-6 py-3.5 no-underline text-[13px] font-extrabold uppercase tracking-[0.06em] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(37,211,102,0.26)] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#25D366] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12141A]"
                      style={{
                        background: WHATSAPP_PLATFORM.accentHex,
                        color: "#07140C",
                      }}
                    >
                      <PlatformIcon id="whatsapp" className="size-4 shrink-0" />
                      <span>{WHATSAPP_PLATFORM.ctaLabel}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>

                    <span
                      className="font-mono text-[11.5px]"
                      style={{ color: "var(--muted-fg)" }}
                    >
                      {WHATSAPP_PLATFORM.externalHint}
                    </span>
                  </div>
                </div>

                {/* Right dossier panel */}
                <div
                  className="relative overflow-hidden border p-5 sm:p-6"
                  style={{
                    background: "#0D0F14",
                    borderColor: "var(--border)",
                  }}
                >
                  <img
                    src={cut("Neon Lime Network Lattice.png")}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    draggable={false}
                    className="pointer-events-none select-none absolute -right-8 -bottom-8 w-40 opacity-[0.14] object-contain"
                  />

                  <p
                    className="font-mono text-[11px] uppercase tracking-widest"
                    style={{ color: WHATSAPP_PLATFORM.accentHex }}
                  >
                    Inside the WhatsApp community
                  </p>

                  <ul
                    className="mt-4 space-y-3.5 relative z-10"
                    style={{ listStyle: "none", padding: 0, margin: "1rem 0 0" }}
                  >
                    {WHATSAPP_PLATFORM.highlights.map((item, idx) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 pt-3 border-t border-[var(--border)]/70 first:border-t-0 first:pt-0"
                      >
                        <span
                          className="font-mono text-[11px] pt-0.5 shrink-0"
                          style={{ color: WHATSAPP_PLATFORM.accentHex }}
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                        <span
                          className="text-sm"
                          style={{ color: "var(--fg)", lineHeight: 1.5 }}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          </RevealOnScroll>

          {/* ── B & C. LINKEDIN + INSTAGRAM (Asymmetric Editorial Pair) ── */}
          <div className="mt-6 grid gap-6 lg:grid-cols-12 items-stretch">
            {/* B. LINKEDIN — EDITORIAL BROADSHEET COLUMN (7 cols) */}
            <RevealOnScroll delay={0.05} className="lg:col-span-7 flex">
              <article
                aria-labelledby="platform-linkedin-heading"
                className="group relative flex flex-col justify-between w-full border p-6 sm:p-8 transition-colors duration-300 hover:border-[#3B82F6]/70"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                  borderTop: `2px solid ${LINKEDIN_PLATFORM.accentHex}`,
                }}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border)]">
                    <div className="flex items-center gap-3">
                      <span
                        className="inline-flex size-9 items-center justify-center border transition-transform duration-300 group-hover:scale-105"
                        style={{
                          background: LINKEDIN_PLATFORM.accentSoft,
                          borderColor: LINKEDIN_PLATFORM.accentBorder,
                          color: "#60A5FA",
                        }}
                      >
                        <PlatformIcon id="linkedin" className="size-4.5" />
                      </span>
                      <span
                        className="label"
                        style={{ color: "#60A5FA" }}
                      >
                        {LINKEDIN_PLATFORM.eyebrow}
                      </span>
                    </div>

                    <span
                      className="font-mono text-[11px]"
                      style={{ color: "var(--muted-fg)" }}
                    >
                      LinkedIn · Official Chapter Page
                    </span>
                  </div>

                  <h3
                    id="platform-linkedin-heading"
                    className="mt-6"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(28px, 3.2vw, 42px)",
                      lineHeight: 1.02,
                      letterSpacing: "-0.02em",
                      color: "var(--fg)",
                    }}
                  >
                    {LINKEDIN_PLATFORM.heading}
                  </h3>

                  <p
                    className="mt-3 text-sm sm:text-base"
                    style={{
                      color: "var(--muted-fg)",
                      maxWidth: "52ch",
                      lineHeight: 1.65,
                    }}
                  >
                    {LINKEDIN_PLATFORM.description}
                  </p>

                  <div className="mt-6 grid gap-3 sm:grid-cols-3 border-t border-[var(--border)] pt-5">
                    {LINKEDIN_PLATFORM.highlights.map((item, idx) => (
                      <div key={item} className="min-w-0">
                        <span
                          className="font-mono text-[10.5px]"
                          style={{ color: "#60A5FA" }}
                          aria-hidden="true"
                        >
                          0{idx + 1}
                        </span>
                        <p
                          className="mt-1 text-xs sm:text-[13px]"
                          style={{ color: "var(--fg)", lineHeight: 1.5 }}
                        >
                          {item}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-7 pt-5 border-t border-[var(--border)] flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={LINKEDIN_PLATFORM.url}
                    target={LINKEDIN_PLATFORM.target}
                    rel={LINKEDIN_PLATFORM.rel}
                    aria-label={LINKEDIN_PLATFORM.ariaLabel}
                    data-cursor="button"
                    className="group/cta inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2.5 px-5 py-3 no-underline text-[12.5px] font-extrabold uppercase tracking-[0.06em] border transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3B82F6] hover:border-[#3B82F6] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#60A5FA] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12141A]"
                    style={{
                      borderColor: LINKEDIN_PLATFORM.accentBorder,
                      color: "#F3F2EF",
                      background: "rgba(59, 130, 246, 0.10)",
                    }}
                  >
                    <PlatformIcon id="linkedin" className="size-4 shrink-0" />
                    <span>{LINKEDIN_PLATFORM.ctaLabel}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </a>

                  <span
                    className="font-mono text-[11px]"
                    style={{ color: "var(--muted-fg)" }}
                  >
                    {LINKEDIN_PLATFORM.externalHint}
                  </span>
                </div>
              </article>
            </RevealOnScroll>

            {/* C. INSTAGRAM — VISUAL-FIRST STUDIO FRAME (5 cols) */}
            <RevealOnScroll delay={0.1} className="lg:col-span-5 flex">
              <article
                aria-labelledby="platform-instagram-heading"
                className="group relative flex flex-col justify-between w-full border overflow-hidden transition-colors duration-300 hover:border-[#F472B6]/70"
                style={{
                  background: "var(--surface)",
                  borderColor: "var(--border)",
                  borderTop: `2px solid ${INSTAGRAM_PLATFORM.accentHex}`,
                }}
              >
                {/* Visual-first studio frame using existing chapter asset */}
                <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-[var(--border)] bg-[#0E1015]">
                  <picture className="block h-full w-full">
                    <source srcSet="/media/posters/community-03.webp" type="image/webp" />
                    <img
                      src="/media/posters/community-03.jpg"
                      alt="Reskilll Student Chapter campus activity moments"
                      loading="lazy"
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </picture>
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(180deg, rgba(11,12,16,0.18) 0%, rgba(11,12,16,0.72) 100%)",
                    }}
                  />
                  <div className="absolute inset-x-4 bottom-3.5 flex items-center justify-between gap-2">
                    <span
                      className="inline-flex items-center gap-2 px-2.5 py-1 border font-mono text-[11px]"
                      style={{
                        background: "rgba(11,12,16,0.82)",
                        borderColor: INSTAGRAM_PLATFORM.accentBorder,
                        color: "#F9A8D4",
                      }}
                    >
                      <PlatformIcon id="instagram" className="size-3.5" />
                      <span>@srmcem_reskilll</span>
                    </span>
                    <span
                      className="font-mono text-[10.5px] uppercase tracking-wider"
                      style={{ color: "rgba(243,242,239,0.82)" }}
                    >
                      {INSTAGRAM_PLATFORM.eyebrow}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <h3
                      id="platform-instagram-heading"
                      style={{
                        fontFamily: "var(--font-serif)",
                        fontSize: "clamp(26px, 3vw, 38px)",
                        lineHeight: 1.02,
                        letterSpacing: "-0.02em",
                        color: "var(--fg)",
                      }}
                    >
                      {INSTAGRAM_PLATFORM.heading}
                    </h3>

                    <p
                      className="mt-3 text-sm sm:text-base"
                      style={{
                        color: "var(--muted-fg)",
                        lineHeight: 1.62,
                      }}
                    >
                      {INSTAGRAM_PLATFORM.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[var(--border)]">
                    <a
                      href={INSTAGRAM_PLATFORM.url}
                      target={INSTAGRAM_PLATFORM.target}
                      rel={INSTAGRAM_PLATFORM.rel}
                      aria-label={INSTAGRAM_PLATFORM.ariaLabel}
                      data-cursor="button"
                      className="group/cta inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 px-5 py-3 no-underline text-[12.5px] font-extrabold uppercase tracking-[0.06em] border transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#F472B6] hover:border-[#F472B6] hover:text-[#160810] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F472B6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#12141A]"
                      style={{
                        borderColor: INSTAGRAM_PLATFORM.accentBorder,
                        color: "#F3F2EF",
                        background: INSTAGRAM_PLATFORM.accentSoft,
                      }}
                    >
                      <PlatformIcon id="instagram" className="size-4 shrink-0" />
                      <span>{INSTAGRAM_PLATFORM.ctaLabel}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* ══ SECTION 03 — CONTINUE EXPLORING ══════════════════════════════ */}
      <section
        className="section-compact relative"
        style={{
          background: "var(--surface)",
          borderTop: "1px solid var(--border)",
        }}
        aria-label="Explore chapter programs and events"
      >
        <div className="section-inner">
          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "Upcoming events",
                body: "See workshops, hackathons, and CTF sessions on the chapter calendar.",
                to: "/events",
                cta: "Browse events →",
              },
              {
                n: "02",
                title: "Program tracks",
                body: "Explore the six hands-on learning tracks led by chapter coordinators.",
                to: "/programs",
                cta: "View programs →",
              },
              {
                n: "03",
                title: "Collaborate with us",
                body: "Interested in speaking, mentoring, or partnering with the chapter?",
                to: "/contact",
                cta: "Get in touch →",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.n} delay={i * 0.05}>
                <div className="rule pt-4">
                  <span
                    className="font-mono text-[11px]"
                    style={{ color: "var(--accent-text, var(--accent))" }}
                    aria-hidden="true"
                  >
                    {item.n}
                  </span>
                  <h3
                    className="mt-1.5"
                    style={{
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(20px, 2vw, 26px)",
                      lineHeight: 1.1,
                      color: "var(--fg)",
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    className="mt-1.5 text-sm"
                    style={{ color: "var(--muted-fg)", lineHeight: 1.6 }}
                  >
                    {item.body}
                  </p>
                  <div className="mt-3">
                    <Link to={item.to} className="ulink" data-cursor="link">
                      {item.cta}
                    </Link>
                  </div>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
