import { useState } from "react";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/field";
import { VideoBackground } from "@/components/ui/video-background";
import { PlatformIcon } from "@/components/ui/social-icons";
import { VIDEO_CONFIG } from "@/data/video-config";
import { COMMUNITY_PLATFORMS, COMMUNITY_ROUTE } from "@/data/community";
import { site } from "@/data/site";
import { usePageMeta } from "@/lib/meta";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { useTheme } from "@/lib/theme";
import { RevealOnScroll } from "@/components/ui/section-transitions";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

const cats = [
  "General inquiry",
  "Workshop or speaking proposal",
  "Partnership",
  "Sponsorship",
  "Volunteering",
] as const;

const schema = z.object({
  name: z.string().trim().min(1, "Enter your name.").max(100, "Name must be 100 characters or fewer."),
  email: z.string().trim().email("Enter a valid email address.").max(254, "Email address is too long."),
  category: z.enum(cats),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters.")
    .max(2000, "Message must be 2000 characters or fewer."),
});

type Values = z.infer<typeof schema>;

export default function ContactPage() {
  usePageMeta(
    "Contact — Reskilll Student Chapter",
    "Get in touch with the Reskilll Student Chapter community at SRMCEM Lucknow."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";
  const heroConfig = isDark ? VIDEO_CONFIG.contact.hero.dark : VIDEO_CONFIG.contact.hero.light;

  const [status, setStatus] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Values>({
    resolver: zodResolver(schema),
    defaultValues: { category: cats[0] },
  });

  const onSubmit = (v: Values) => {
    if (!site.contactEmail) {
      return setStatus("Nothing was sent. A contact email has not been configured yet.");
    }
    location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(v.category)}&body=${encodeURIComponent(
      `${v.message}\n\n${v.name} (${v.email})`
    )}`;
  };

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.08}
        className="section-hero flex items-center"
        as="section"
      >
        <div
          className="pointer-events-none absolute top-5 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.85 }}>
            Reskilll Student Chapter
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.7 }}>
            SRMCEM · Lucknow
          </span>
        </div>

        <img
          src={cut(isDark ? "Glowing Blue Network Globe.png" : "Glossy Orbital Blue Sphere Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          draggable={false}
          className="pointer-events-none select-none object-contain hidden lg:block animate-float-a"
          style={{
            position: "absolute",
            right: "0%",
            top: "12%",
            width: "clamp(240px, 28vw, 400px)",
            opacity: isDark ? 0.22 : 0.18,
            zIndex: 5,
          }}
        />

        <div className="section-inner relative z-20">
          <div className="max-w-2xl">
            <FadeReveal immediate>
              <p className="label accent-bar">Say hello</p>
            </FadeReveal>
            <h1 className="mt-2.5" aria-label="Get in touch.">
              <LineReveal immediate className="display-xl" delay={0}>Get in</LineReveal>
              <LineReveal immediate className="display-xl" style={{ color: "var(--accent-text, var(--accent))", fontStyle: "italic" }} delay={0.06}>
                touch.
              </LineReveal>
            </h1>
            <FadeReveal immediate delay={0.12}>
              <p className="lead" style={{ maxWidth: "48ch" }}>
                Questions, speaking proposals, partnerships, or a wish to help out. Tell us what&apos;s on your mind.
              </p>
            </FadeReveal>
          </div>
        </div>
      </VideoBackground>

      {/* ── FORM + CONTACT INFO ──────────────────────────────────── */}
      <section className="section" style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}>
        <div className="section-inner grid gap-10 md:grid-cols-2 items-start">
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-describedby="proto-notice"
            className="border border-[var(--border)] bg-[var(--surface-elevated,#181B22)]/65 p-5 sm:p-7"
          >
            <p id="proto-notice" className="label" style={{ color: "var(--muted-fg)" }}>
              Frontend prototype: this form does not send messages yet.
            </p>

            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
              maxLength={100}
              aria-invalid={!!errors.name}
              aria-describedby="e-name"
              autoComplete="name"
              data-cursor="interactive"
              {...register("name")}
            />
            <FieldError id="e-name" msg={errors.name?.message} />

            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              maxLength={254}
              aria-invalid={!!errors.email}
              aria-describedby="e-email"
              autoComplete="email"
              data-cursor="interactive"
              {...register("email")}
            />
            <FieldError id="e-email" msg={errors.email?.message} />

            <Label htmlFor="category">Inquiry category</Label>
            <Select id="category" data-cursor="interactive" {...register("category")}>
              {cats.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </Select>

            <Label htmlFor="message">Message</Label>
            <Textarea
              id="message"
              rows={5}
              maxLength={2000}
              aria-invalid={!!errors.message}
              aria-describedby="e-message"
              data-cursor="interactive"
              {...register("message")}
            />
            <FieldError id="e-message" msg={errors.message?.message} />

            <p className="mt-2.5 text-sm" style={{ color: "var(--muted-fg)" }}>
              We use what you enter only to reply to you.
            </p>

            <Button type="submit" className="mt-4 min-h-[44px]">
              {site.contactEmail ? "Open in your email app" : "Check message"}
            </Button>

            {status && (
              <p
                role="status"
                className="mt-4 border border-[var(--border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm"
                style={{ color: "var(--fg)" }}
              >
                {status}
              </p>
            )}
          </form>

          <div>
            <div className="relative mb-6 hidden md:block" aria-hidden="true">
              <img
                src={cut("Glossy Blue Abstract Sculpture Landscape.png")}
                alt=""
                loading="lazy"
                data-cursor="image"
                className="select-none object-contain animate-float-b"
                style={{
                  width: "clamp(120px, 14vw, 170px)",
                  opacity: 0.88,
                  filter: "drop-shadow(0 0 28px rgba(85,112,255,0.28)) drop-shadow(0 16px 36px rgba(0,0,0,0.65))",
                }}
                draggable={false}
              />
            </div>

            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(32px, 4.2vw, 52px)",
                lineHeight: 1.0,
                color: "var(--fg)",
                letterSpacing: "-0.02em",
              }}
            >
              Elsewhere
            </h2>

            <p className="lead">
              {site.contactEmail ? (
                <a className="ulink" data-cursor="link" href={`mailto:${site.contactEmail}`}>
                  {site.contactEmail}
                </a>
              ) : (
                <span style={{ color: "var(--muted-fg)" }}>
                  A public contact email has not been published yet.
                </span>
              )}
            </p>

            <div className="mt-5 flex flex-col gap-2.5">
              {COMMUNITY_PLATFORMS.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target={platform.target}
                  rel={platform.rel}
                  aria-label={platform.ariaLabel}
                  data-cursor="link"
                  className="group inline-flex min-h-[40px] w-fit items-center gap-2.5 no-underline transition-colors hover:text-[var(--accent-text,var(--accent))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                  style={{ color: "var(--fg)", fontSize: "15px" }}
                >
                  <PlatformIcon
                    id={platform.id}
                    className="size-4 shrink-0 text-[var(--muted-fg)] transition-colors group-hover:text-[var(--accent-text,var(--accent))]"
                  />
                  <span>{platform.footerLabel}</span>
                  <span
                    aria-hidden="true"
                    className="text-xs opacity-65 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              ))}
              <div className="pt-2">
                <Link to={COMMUNITY_ROUTE} className="ulink" data-cursor="link">
                  Join the community →
                </Link>
              </div>
            </div>

            <div className="mt-6 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
              <h3 className="label" style={{ color: "var(--muted-fg)" }}>Speakers &amp; partners</h3>
              <p className="mt-2" style={{ color: "var(--muted-fg)", fontSize: "15px", lineHeight: 1.65 }}>
                Include your topic or proposal, expected audience and timing. We review every submission personally.
              </p>
            </div>

            <div className="mt-6 pt-6" style={{ borderTop: "1px solid var(--border)" }}>
              <h3 className="label" style={{ color: "var(--muted-fg)" }}>Affiliation</h3>
              <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.68 }}>
                {site.affiliation}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHAT TO INCLUDE ──────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Inquiry guidance"
      >
        <div className="section-inner">
          <FadeReveal>
            <p className="label accent-bar">What to include</p>
            <h2 className="headline mt-2.5">
              Help us respond <em style={{ color: "var(--accent-text, var(--accent))" }}>meaningfully.</em>
            </h2>
          </FadeReveal>

          <div className="mt-7 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "General inquiry",
                body: "Tell us who you are and what you're looking for. If you're a student, include your year of study and areas of interest.",
              },
              {
                label: "Workshop or speaking proposal",
                body: "Include a brief description of your topic, expected level, and preferred session format.",
              },
              {
                label: "Partnership or collaboration",
                body: "Describe the nature of the partnership, what you bring, and how it benefits the student community.",
              },
              {
                label: "Sponsorship",
                body: "Tell us about your organization and what kind of involvement or support you have in mind.",
              },
              {
                label: "Volunteering",
                body: "Explain your background, your skills, and the contribution you'd like to make to Reskilll.",
              },
              {
                label: "Media & documentation",
                body: "If interested in covering an event, share your format (photo, video, editorial) and platform.",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.label} delay={i * 0.05}>
                <div
                  className="h-full border border-[var(--border)] bg-[var(--bg)] transition-colors hover:border-[var(--accent)]"
                  style={{ padding: "clamp(18px, 2.5vw, 26px)" }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-wider mb-2" style={{ color: "var(--accent-text, var(--accent))" }}>
                    {item.label}
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                    {item.body}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* ── WAYS TO CONNECT ───────────────────────────────────────── */}
      <section
        className="section relative"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Ways to connect"
      >
        <div className="section-inner grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12 items-start">
          <div>
            <FadeReveal>
              <p className="label accent-bar">Ways to connect</p>
              <h2 className="headline mt-2.5">
                Three ways <em style={{ color: "var(--accent-text, var(--accent))" }}>to get involved.</em>
              </h2>
            </FadeReveal>
          </div>

          <div className="space-y-6">
            {[
              {
                n: "01",
                title: "Join as a member",
                body: "SRMCEM students can participate in programs, events, and community activities with no prerequisite barrier.",
              },
              {
                n: "02",
                title: "Contribute as a practitioner",
                body: "We welcome guest speakers, workshop facilitators, and mentors in cybersecurity, software engineering, and design.",
              },
              {
                n: "03",
                title: "Support as a partner",
                body: "Organizations supporting student-led technology education can sponsor events, provide tooling, or co-organize initiatives.",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.n} delay={i * 0.06}>
                <div className="rule pt-4 grid grid-cols-[auto_1fr] gap-5">
                  <span className="font-mono text-[11px] pt-1" style={{ color: "var(--accent-text, var(--accent))" }}>
                    {item.n}
                  </span>
                  <div>
                    <p style={{ fontFamily: "var(--font-serif)", fontSize: "clamp(19px, 1.9vw, 24px)", color: "var(--fg)", lineHeight: 1.15 }}>
                      {item.title}
                    </p>
                    <p className="mt-1.5 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.65 }}>
                      {item.body}
                    </p>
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
