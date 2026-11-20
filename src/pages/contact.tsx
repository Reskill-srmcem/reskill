import { useState } from "react";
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
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

        {/* Background sculptural element */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.07] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src={
              isDark
                ? "/assests/Glowing Blue Network Globe.png"
                : "/assests/Glossy Orbital Blue Sphere Sculpture.png"
            }
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-2xl">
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
        className="grid gap-[var(--gutter)] px-[var(--gutter)] pb-24 md:grid-cols-2"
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
              {...register("email")}
            />
            <FieldError id="e-email" msg={errors.email?.message} />

            <Label htmlFor="category">Inquiry category</Label>
            <Select id="category" {...register("category")}>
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
                <a className="ulink" href={`mailto:${site.contactEmail}`}>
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
                    <a key={s.url} className="ulink mr-5" href={s.url}>
                      {s.label}
                    </a>
                  ))
                : "Social links will appear here once confirmed."}
            </p>

            <div className="mt-8 pt-8" style={{ borderTop: "1px solid var(--border)" }}>
              <h3 className="label" style={{ color: "var(--muted-fg)" }}>
                Speakers & partners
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
