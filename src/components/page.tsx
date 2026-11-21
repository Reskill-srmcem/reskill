import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HandArrow } from "@/components/ui/handdrawn";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";

/* ─── PageHead ──────────────────────────────────────────────────
   Shared hero header used on About, Programs, Team, Events, etc.
   Provides a cinematic entrance for every interior page.
──────────────────────────────────────────────────────────────── */
export const PageHead = ({
  label,
  a,
  b,
  text,
}: {
  label: string;
  a: string;
  b: string;
  text?: string;
  h1?: boolean;
}) => (
  <section
    className="section relative overflow-hidden"
    style={{ background: "var(--bg)" }}
  >
    {/* Subtle fine-grid background texture */}
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.025]"
      aria-hidden="true"
      style={{
        backgroundImage:
          "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    />

    {/* Eyebrow label */}
    <motion.p
      className="label relative z-10"
      style={{ color: "var(--muted-fg)" }}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
    >
      {label}
    </motion.p>

    {/* Two-line display heading */}
    <div className="relative z-10 mt-5" aria-label={`${a} ${b}`}>
      <LineReveal
        className="display"
        style={{ color: "var(--fg)" }}
        delay={0.05}
      >
        {a}
      </LineReveal>
      <LineReveal
        className="display"
        style={{ color: "var(--fg)", fontStyle: "italic" }}
        delay={0.14}
      >
        {b}
      </LineReveal>
    </div>

    {/* Optional body copy */}
    {text && (
      <FadeReveal delay={0.28}>
        <p className="lead relative z-10 mt-6" style={{ maxWidth: "620px" }}>
          {text}
        </p>
      </FadeReveal>
    )}
  </section>
);

/* ─── CTA ───────────────────────────────────────────────────────
   Full-width call-to-action section used as the closing beat on
   every interior page.
──────────────────────────────────────────────────────────────── */
export const CTA = ({
  title = "Your next chapter starts here.",
}: {
  title?: string;
}) => (
  <section
    className="section relative overflow-hidden"
    style={{
      background: "var(--surface)",
      borderTop: "1px solid var(--border)",
    }}
  >
    {/* Decorative hand-drawn arrow */}
    <div
      className="pointer-events-none absolute top-10 right-[var(--gutter)] hidden opacity-15 md:block"
      aria-hidden="true"
    >
      <HandArrow className="h-8 w-16 rotate-45" />
    </div>

    {/* Background sculptural hint */}
    <div
      className="pointer-events-none absolute right-0 bottom-0 h-72 w-72 opacity-[0.04]"
      aria-hidden="true"
    >
      <img
        src="/assests/Geometric Blue and Orange Sculpture.png"
        alt=""
        className="h-full w-full object-contain"
        loading="lazy"
      />
    </div>

    {/* Accent line */}
    <motion.div
      className="mb-8"
      style={{
        width: "40px",
        height: "2px",
        background: "var(--accent)",
      }}
      initial={{ scaleX: 0, transformOrigin: "left" }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      aria-hidden="true"
    />

    {/* Headline */}
    <LineReveal
      className="headline"
      style={{ color: "var(--fg)", maxWidth: "760px" }}
    >
      {title}
    </LineReveal>

    {/* Body */}
    <FadeReveal delay={0.18}>
      <p className="lead mt-5" style={{ maxWidth: "560px" }}>
        Learn something difficult. Build something useful. Meet people who
        challenge you to do better.
      </p>
    </FadeReveal>

    {/* Buttons */}
    <FadeReveal delay={0.3}>
      <div className="mt-10 flex flex-wrap gap-3.5">
        <Button asChild magnetic>
          <Link to="/events" data-cursor="button">Explore upcoming events</Link>
        </Button>
        <Button asChild variant="outline">
          <Link to="/contact" data-cursor="button">Get in touch</Link>
        </Button>
      </div>
    </FadeReveal>
  </section>
);
