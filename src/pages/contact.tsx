import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { FieldError, Input, Label, Select, Textarea } from "@/components/ui/field";
import { Reveal } from "@/components/ui/reveal";
import { site } from "@/data/site";
import { usePageMeta } from "@/lib/meta";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { useTheme } from "@/lib/theme";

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
    "Contact — Reskilll",
    "Get in touch with the Reskilll community."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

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
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="section-hero relative overflow-hidden"
        style={{ background: "var(--bg)" }}
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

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
            opacity: isDark ? 0.35 : 0.3,
            zIndex: 1,
          }}
          initial={{ opacity: 0, x: 50, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.35 : 0.3,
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

        {/* Small accent floating top-left */}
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
            opacity: isDark ? 0.4 : 0.25,
            zIndex: 1,
          }}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{
            opacity: isDark ? 0.4 : 0.25,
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

        <div className="relative max-w-2xl" style={{ zIndex: 10 }}>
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
      </section>

      {/* ── FORM + CONTACT INFO ──────────────────────────────────── */}
      <div
        className="grid gap-[var(--gutter)] px-[var(--gutter)] pb-16 md:grid-cols-2"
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
    </>
  );
}
