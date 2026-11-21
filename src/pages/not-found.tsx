import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/meta";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";

export default function NotFoundPage() {
  usePageMeta("Page not found — Reskilll", "This page does not exist.");

  return (
    <section
      className="section-hero relative overflow-hidden"
      style={{ background: "var(--bg)", minHeight: "80vh" }}
    >
      {/* ── Background decorative sculpture ─────────────────── */}
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 select-none"
        aria-hidden="true"
      >
        <motion.img
          src="/assests/Futuristic Neon Orbital Assembly.png"
          alt=""
          className="h-full w-full object-contain object-right"
          loading="eager"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 0.07, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      {/* ── Fine grid overlay ───────────────────────────────── */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      {/* ── Content ─────────────────────────────────────────── */}
      <div className="relative z-10">
        {/* Eyebrow */}
        <motion.p
          className="label"
          style={{ color: "var(--muted-fg)" }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <span
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "13px",
              color: "var(--accent)",
            }}
          >
            404
          </span>{" "}
          · Page not found
        </motion.p>

        {/* Large display heading */}
        <div className="mt-6" aria-label="Page not found.">
          <LineReveal
            className="display"
            style={{ color: "var(--fg)" }}
            delay={0.08}
          >
            Page not
          </LineReveal>
          <LineReveal
            className="display"
            style={{ color: "var(--accent)", fontStyle: "italic" }}
            delay={0.18}
          >
            found.
          </LineReveal>
        </div>

        {/* Body copy */}
        <FadeReveal delay={0.32}>
          <p className="lead mt-6" style={{ maxWidth: "520px" }}>
            That address doesn't lead anywhere. Head back to the start and
            explore from there.
          </p>
        </FadeReveal>

        {/* CTA */}
        <FadeReveal delay={0.44}>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild data-cursor="button">
              <Link to="/">Back to home</Link>
            </Button>
            <Button asChild variant="outline" data-cursor="button">
              <Link to="/events">Browse events</Link>
            </Button>
          </div>
        </FadeReveal>

        {/* Technical annotation */}
        <FadeReveal delay={0.6}>
          <p
            className="mt-16"
            style={{
              fontFamily: "var(--font-mono)",
              fontSize: "11px",
              color: "var(--muted-fg)",
              letterSpacing: "0.08em",
              opacity: 0.5,
            }}
          >
            HTTP_STATUS · 404 · RESOURCE_NOT_FOUND
          </p>
        </FadeReveal>
      </div>
    </section>
  );
}
