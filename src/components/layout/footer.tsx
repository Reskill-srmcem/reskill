import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { nav, site } from "@/data/site";
import { programs } from "@/data/programs";
import { WordmarkFooter } from "./wordmark";

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--surface)",
        borderTop: "1px solid var(--border)",
        color: "var(--fg)",
        transition: "background-color 0.22s, border-color 0.22s",
      }}
    >
      {/* Top brand strip — large editorial wordmark with video-driven atmosphere */}
      <div
        className="relative overflow-hidden px-[var(--gutter)] py-16"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {/* Ambient gradient background */}
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 20% 50%, rgba(33,75,255,0.04) 0%, transparent 70%)",
          }}
        />

        <div className="relative z-10 grid gap-10 lg:grid-cols-[1fr_auto] items-end">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Official logo in footer */}
            <div className="mb-6">
              <WordmarkFooter />
            </div>

            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(36px, 6vw, 88px)",
                lineHeight: 0.9,
                letterSpacing: "-0.03em",
                color: "var(--fg)",
              }}
            >
              Reskilll
            </p>
            <p
              className="mt-1"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(16px, 2.5vw, 32px)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                color: "var(--accent)",
                fontStyle: "italic",
              }}
            >
              Student Chapter
            </p>
            <p
              className="mt-4 max-w-[44ch]"
              style={{ color: "var(--muted-fg)", fontSize: "15px", lineHeight: 1.65 }}
            >
              {site.description}
            </p>
            <div className="mt-6">
              <Link
                to="/events"
                data-cursor="button"
                className="inline-flex items-center gap-2 px-5 py-3 no-underline text-sm font-bold uppercase tracking-widest btn-sweep relative overflow-hidden"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                Join the community
              </Link>
            </div>
          </motion.div>

          {/* College identity block */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="hidden lg:block text-right"
          >
            <p
              className="label"
              style={{ color: "var(--muted-fg)" }}
            >
              A chapter of
            </p>
            <p
              className="mt-2"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(14px, 1.4vw, 18px)",
                lineHeight: 1.3,
                color: "var(--fg)",
                maxWidth: "24ch",
                marginLeft: "auto",
              }}
            >
              {site.college}
            </p>
            <p
              className="mt-1 label"
              style={{ color: "var(--muted-fg)" }}
            >
              {site.city}
            </p>
          </motion.div>
        </div>
      </div>

      {/* Link grid */}
      <div className="grid gap-10 px-[var(--gutter)] pt-10 pb-8 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr]">
        <div>
          <p className="label" style={{ color: "var(--muted-fg)" }}>Explore</p>
          <ul className="mt-3 space-y-2" style={{ listStyle: "none", padding: 0 }}>
            {[...nav, { to: "/contact", label: "Contact" }].map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  data-cursor="link"
                  className="no-underline transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--fg)", fontSize: "15px" }}
                >
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label" style={{ color: "var(--muted-fg)" }}>Programs</p>
          <ul className="mt-3 space-y-2" style={{ listStyle: "none", padding: 0 }}>
            {programs.map((p) => (
              <li key={p.slug}>
                <Link
                  to={`/programs#${p.slug}`}
                  data-cursor="link"
                  className="no-underline transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--fg)", fontSize: "15px" }}
                >
                  {p.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label" style={{ color: "var(--muted-fg)" }}>Reach us</p>
          <ul className="mt-3 space-y-2" style={{ listStyle: "none", padding: 0, fontSize: "15px" }}>
            <li style={{ color: "var(--muted-fg)" }}>
              {site.contactEmail ? (
                <a href={`mailto:${site.contactEmail}`} style={{ color: "var(--fg)" }}>
                  {site.contactEmail}
                </a>
              ) : (
                "Contact email not yet published"
              )}
            </li>
            {site.social.map((s) => (
              <li key={s.url}>
                <a href={s.url} data-cursor="link" style={{ color: "var(--fg)", textDecoration: "none" }} className="transition-colors hover:text-[var(--accent)]">{s.label}</a>
              </li>
            ))}
            {site.social.length === 0 && (
              <li style={{ color: "var(--muted-fg)" }}>Social links to be confirmed</li>
            )}
          </ul>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="flex flex-wrap items-center justify-between gap-3 px-[var(--gutter)] py-5"
        style={{ borderTop: "1px solid var(--border)", fontSize: "13px", color: "var(--muted-fg)" }}
      >
        <p>© 2026 Reskilll Student Chapter · {site.collegeShort}, {site.city}.</p>
        <p style={{ maxWidth: "52ch", textAlign: "right" }}>{site.affiliation}</p>
      </div>
    </footer>
  );
}
