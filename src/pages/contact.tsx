import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/field";
import { Reveal } from "@/components/ui/reveal";
import { VideoBackground } from "@/components/ui/video-background";
import { VIDEO_CONFIG } from "@/data/video-config";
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
  name: z.string().trim().min(1, "Enter your name."),
  email: z.string().email("Enter a valid email address."),
  category: z.enum(cats),
  message: z
    .string()
    .trim()
    .min(10, "Write a message of at least 10 characters."),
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
    if (!site.contactEmail)
      return setStatus(
        "Nothing was sent. A contact email has not been configured yet."
      );
    location.href = `mailto:${site.contactEmail}?subject=${encodeURIComponent(
      v.category
    )}&body=${encodeURIComponent(
      `${v.message}\n\n${v.name} (${v.email})`
    )}`;
  };

  return (
    <>
      {/* ── CINEMATIC HERO ────────────────────────────────────────── */}
      <VideoBackground
        config={heroConfig}
        priority
        parallaxFactor={0.1}
        style={{ minHeight: "calc(100svh - 64px)" }}
        className="flex items-center px-[var(--gutter)] py-24 overflow-hidden"
        as="section"
      >
        {/* Annotation top-right */}
        <div
          className="pointer-events-none absolute top-6 right-8 hidden xl:flex flex-col items-end gap-1 z-20"
          aria-hidden="true"
        >
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--accent)", opacity: 0.8 }}>Reskilll Student Chapter</span>
          <span className="font-mono text-[10px] tracking-widest uppercase" style={{ color: "var(--muted-fg)", opacity: 0.6 }}>SRMCEM · Lucknow</span>
        </div>

        {/* Large floating sculptural object — right side */}
        <motion.img
          src={cut(isDark
            ? "Glowing Blue Network Globe.png"
            : "Glossy Orbital Blue Sphere Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "-2%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(280px, 32vw, 500px)",
            opacity: isDark ? 0.22 : 0.18,
            zIndex: 15,
          }}
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.22 : 0.18,
            x: 0,
            scale: 1,
            y: ["-50%", "calc(-50% - 20px)", "-50%"],
            rotate: [0, -1.5, 0],
          }}
          transition={{
            opacity: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 1.0, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.0 },
            rotate: { duration: 9, repeat: Infinity, ease: "easeInOut", delay: 1.0 },
          }}
          draggable={false}
        />

        {/* Small accent floating bottom-center */}
        <motion.img
          src={cut(isDark
            ? "Neon Blue Maze with Green Pathways.png"
            : "Cobalt Glass Geometric Sculpture.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden xl:block"
          style={{
            position: "absolute",
            right: "30%",
            bottom: "10%",
            width: "clamp(70px, 7vw, 110px)",
            opacity: isDark ? 0.3 : 0.2,
            zIndex: 15,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: isDark ? 0.3 : 0.2,
            scale: 1,
            y: [0, -12, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.7 },
            scale: { duration: 0.8, delay: 0.7 },
            y: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
            rotate: { duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1.5 },
          }}
          draggable={false}
        />

        <div className="relative max-w-2xl" style={{ zIndex: 20 }}>
          <FadeReveal>
            <p className="label accent-bar">Say hello</p>
          </FadeReveal>
          <div className="mt-6">
            <LineReveal className="display" delay={0}>
              Get in
            </LineReveal>
            <LineReveal
              className="display"
              style={{ color: "var(--accent)", fontStyle: "italic" }}
              delay={0.1}
            >
              touch.
            </LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "50ch" }}>
              Questions, speaking proposals, partnerships, or a wish to help out.
              Tell us what's on your mind.
            </p>
          </FadeReveal>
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

      {/* ── FORM + CONTACT INFO ──────────────────────────────────── */}
      <div
        className="grid gap-[var(--gutter)] px-[var(--gutter)] pt-12 pb-16 md:grid-cols-2"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        {/* Form */}
        <Reveal>
          <form
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            aria-describedby="proto-notice"
          >
            <p
              id="proto-notice"
              className="label"
              style={{ color: "var(--muted-fg)" }}
            >
              Frontend prototype: this form does not send messages yet.
            </p>

            <Label htmlFor="name">Name</Label>
            <Input
              id="name"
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
              aria-invalid={!!errors.message}
              aria-describedby="e-message"
              data-cursor="interactive"
              {...register("message")}
            />
            <FieldError id="e-message" msg={errors.message?.message} />

            <p className="mt-3 text-sm" style={{ color: "var(--muted-fg)" }}>
              We use what you enter only to reply to you.
            </p>

            <Button type="submit" className="mt-4">
              {site.contactEmail ? "Open in your email app" : "Check message"}
            </Button>

            {status && (
              <p
                role="status"
                className="mt-3 text-sm"
                style={{ color: "var(--muted-fg)" }}
              >
                {status}
              </p>
            )}
          </form>
        </Reveal>

        {/* Contact info sidebar */}
        <Reveal delay={0.12}>
          <div style={{ paddingTop: "clamp(0px, 4vw, 40px)" }}>
            {/* Floating sculpture — decorative, properly sized */}
            <div className="relative mb-8 hidden md:block" aria-hidden="true">
              <motion.img
                src={cut(isDark
                  ? "Glossy Blue Abstract Sculpture Landscape.png"
                  : "Sculptural Glass Orb in a Futuristic Abstract Composition.png")}
                alt=""
                loading="lazy"
                data-cursor="image"
                className="select-none object-contain"
                style={{
                  width: "clamp(140px, 16vw, 200px)",
                  opacity: isDark ? 0.85 : 0.75,
                  filter: "drop-shadow(0 12px 32px rgba(0,0,0,0.25))",
                }}
                animate={{ y: [0, -12, 0], rotate: [0, 2.5, 0] }}
                transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                draggable={false}
              />
            </div>

            <h2
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 5vw, 64px)",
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

            <p className="mt-4" style={{ color: "var(--muted-fg)", fontSize: "15px" }}>
              {site.social.length
                ? site.social.map((s) => (
                    <a key={s.url} className="ulink mr-5" data-cursor="link" href={s.url}>
                      {s.label}
                    </a>
                  ))
                : "Social links will appear here once confirmed."}
            </p>

            <div className="mt-8 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
              <h3 className="label" style={{ color: "var(--muted-fg)" }}>
                Speakers &amp; partners
              </h3>
              <p className="mt-2" style={{ color: "var(--muted-fg)", fontSize: "15px" }}>
                Include your topic or proposal, expected audience and timing.
                We review every submission personally.
              </p>
            </div>

            <div className="mt-8 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
              <h3 className="label" style={{ color: "var(--muted-fg)" }}>Affiliation</h3>
              <p className="mt-2 text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.7 }}>
                {site.affiliation}
              </p>
            </div>
          </div>
        </Reveal>
      </div>

      {/* ── WHAT TO INCLUDE ──────────────────────────────────────── */}
      <section
        className="section relative overflow-hidden"
        style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
        aria-label="Inquiry guidance"
      >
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
            top: "10%",
            width: "clamp(80px, 9vw, 130px)",
            opacity: isDark ? 0.35 : 0.2,
            zIndex: 0,
          }}
          animate={{ y: [0, -14, 0], rotate: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          draggable={false}
        />

        <div className="relative z-10">
          <Reveal>
            <p className="label accent-bar">What to include</p>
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
              Help us respond
              <br />
              <em style={{ color: "var(--accent)" }}>meaningfully.</em>
            </h2>
          </Reveal>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "General inquiry",
                body: "Tell us who you are and what you're looking for. If you're a student interested in getting involved, include your year of study and what areas interest you most.",
              },
              {
                label: "Workshop or speaking proposal",
                body: "Include a brief description of your topic, expected depth level (beginner / intermediate / advanced), and your preferred session format. Length and timing can be discussed.",
              },
              {
                label: "Partnership or collaboration",
                body: "Describe the nature of the partnership, what you bring, and what you're looking for from Reskilll. We consider proposals that genuinely benefit our student community.",
              },
              {
                label: "Sponsorship",
                body: "Tell us about your organization and what kind of involvement you have in mind. Include relevant context about your products or services and how they relate to our community.",
              },
              {
                label: "Volunteering",
                body: "Explain your background, your skills, and the kind of contribution you'd like to make. Reskilll is built on student involvement — your time and expertise matter.",
              },
              {
                label: "Media & documentation",
                body: "If you're interested in covering or documenting a Reskilll event, let us know the format (photography, video, written) and your intended audience or platform.",
              },
            ].map((item, i) => (
              <RevealOnScroll key={item.label} delay={i * 0.07}>
                <div
                  style={{
                    border: "1px solid var(--border)",
                    background: "var(--bg)",
                    padding: "clamp(20px, 2.5vw, 28px)",
                    transition: "border-color 0.25s",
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
                      fontFamily: "var(--font-mono)",
                      fontSize: "11px",
                      color: "var(--accent)",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                      marginBottom: "10px",
                    }}
                  >
                    {item.label}
                  </p>
                  <p className="text-sm" style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}>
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
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
        aria-label="Ways to connect"
      >
        <div className="relative z-10 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <p className="label accent-bar">Ways to connect</p>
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
              Three ways
              <br />
              <em style={{ color: "var(--accent)" }}>to get involved.</em>
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-10">
              {[
                {
                  n: "01",
                  title: "Join as a member",
                  body: "SRMCEM students can join Reskilll as active members. Participation in programs, events, and community activities is open to all enrolled students. Reach out through this form or connect with an existing member.",
                },
                {
                  n: "02",
                  title: "Contribute as a practitioner",
                  body: "If you have domain expertise in cybersecurity, software engineering, or a related field, we welcome guest speakers, workshop facilitators, and mentors. You set the format — we handle the logistics.",
                },
                {
                  n: "03",
                  title: "Support as a partner",
                  body: "Organizations that support student-led technology education can explore partnership with Reskilll. This includes sponsoring events, providing tools and resources, or co-organizing initiatives.",
                },
              ].map((item, i) => (
                <RevealOnScroll key={item.n} delay={i * 0.08}>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns: "auto 1fr",
                      gap: "20px",
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "var(--font-mono)",
                        fontSize: "11px",
                        color: "var(--accent)",
                        letterSpacing: "0.1em",
                        paddingTop: "4px",
                        opacity: 0.8,
                      }}
                    >
                      {item.n}
                    </span>
                    <div>
                      <p
                        style={{
                          fontFamily: "var(--font-serif)",
                          fontSize: "clamp(18px, 1.9vw, 24px)",
                          color: "var(--fg)",
                          lineHeight: 1.2,
                          letterSpacing: "-0.01em",
                          marginBottom: "8px",
                        }}
                      >
                        {item.title}
                      </p>
                      <p
                        className="text-sm"
                        style={{ color: "var(--muted-fg)", lineHeight: 1.75 }}
                      >
                        {item.body}
                      </p>
                    </div>
                  </div>
                </RevealOnScroll>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

    </>
  );
}
