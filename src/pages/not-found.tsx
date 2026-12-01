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
      style={{ background: "var(--bg)", minHeight: "70vh" }}
    >
      <div
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 select-none"
        aria-hidden="true"
      >
        <motion.img
          src="/assets/processed/cutouts/Futuristic Neon Orbital Assembly.png"
          alt=""
          className="h-full w-full object-contain object-right"
          loading="eager"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.08, scale: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>

      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(var(--fg) 1px, transparent 1px), linear-gradient(90deg, var(--fg) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="section-inner relative z-10">
        <p className="label" style={{ color: "var(--muted-fg)" }}>
          <span style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--accent)" }}>
            404
          </span>{" "}
          · Page not found
        </p>

        <div className="mt-3" aria-label="Page not found.">
          <LineReveal immediate className="display" style={{ color: "var(--fg)" }} delay={0.04}>
            Page not
          </LineReveal>
          <LineReveal immediate className="display" style={{ color: "var(--accent)", fontStyle: "italic" }} delay={0.1}>
            found.
          </LineReveal>
        </div>

        <FadeReveal immediate delay={0.16}>
          <p className="lead" style={{ maxWidth: "520px" }}>
            That address doesn&apos;t lead anywhere. Head back to the start and explore from there.
          </p>
        </FadeReveal>

        <FadeReveal immediate delay={0.22}>
          <div className="mt-7 flex flex-wrap gap-3.5">
            <Button asChild data-cursor="button">
              <Link to="/">Back to home</Link>
            </Button>
            <Button asChild variant="outline" data-cursor="button">
              <Link to="/events">Browse events</Link>
            </Button>
          </div>
        </FadeReveal>
      </div>
    </section>
  );
}
