import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { HandArrow } from "@/components/ui/handdrawn";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { COMMUNITY_ROUTE } from "@/data/community";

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
    <div
      className="pointer-events-none absolute inset-0 opacity-[0.025]"
      aria-hidden="true"
      style={{
        backgroundImage:
          "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
        backgroundSize: "56px 56px",
      }}
    />

    <div className="section-inner relative z-10">
      <motion.p
        className="label"
        style={{ color: "var(--muted-fg)" }}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      >
        {label}
      </motion.p>

      <div className="mt-3" aria-label={`${a} ${b}`}>
        <LineReveal className="display" style={{ color: "var(--fg)" }} delay={0.04}>
          {a}
        </LineReveal>
        <LineReveal
          className="display"
          style={{ color: "var(--fg)", fontStyle: "italic" }}
          delay={0.1}
        >
          {b}
        </LineReveal>
      </div>

      {text && (
        <FadeReveal delay={0.2}>
          <p className="lead" style={{ maxWidth: "60ch" }}>
            {text}
          </p>
        </FadeReveal>
      )}
    </div>
  </section>
);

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
    <div
      className="pointer-events-none absolute top-8 right-[var(--gutter)] hidden opacity-15 md:block"
      aria-hidden="true"
    >
      <HandArrow className="h-8 w-16 rotate-45" />
    </div>

    <div
      className="pointer-events-none absolute right-0 bottom-0 h-60 w-60 opacity-[0.07]"
      aria-hidden="true"
    >
      <img
        src="/assets/processed/cutouts/Geometric Blue and Orange Sculpture.png"
        alt=""
        className="h-full w-full object-contain"
        loading="lazy"
      />
    </div>

    <div className="section-inner relative z-10">
      <motion.div
        className="mb-5"
        style={{
          width: "40px",
          height: "2px",
          background: "var(--accent)",
        }}
        initial={{ scaleX: 0, transformOrigin: "left" }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />

      <LineReveal className="headline" style={{ color: "var(--fg)", maxWidth: "740px" }}>
        {title}
      </LineReveal>

      <FadeReveal delay={0.14}>
        <p className="lead" style={{ maxWidth: "540px" }}>
          Learn something difficult. Build something useful. Meet people who challenge you to do better.
        </p>
      </FadeReveal>

      <FadeReveal delay={0.22}>
        <div className="mt-7 flex flex-wrap items-center gap-3.5">
          <Button asChild magnetic>
            <Link to={COMMUNITY_ROUTE} data-cursor="button">Join the Community</Link>
          </Button>
          <Button asChild variant="outline">
            <Link to="/events" data-cursor="button">Explore upcoming events</Link>
          </Button>
          <Link to="/contact" className="ulink" data-cursor="link">
            Get in touch
          </Link>
        </div>
      </FadeReveal>
    </div>
  </section>
);
