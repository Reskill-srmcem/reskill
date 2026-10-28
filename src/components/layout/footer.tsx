import { Link } from "react-router-dom";
import { nav, site } from "@/data/site";
import { programs } from "@/data/programs";
import { CrayonNetwork } from "@/components/ui/handdrawn";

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
      {/* Top brand strip */}
      <div
        className="relative overflow-hidden px-[var(--gutter)] py-14"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        {/* Decorative network in dark mode */}
        <div
          className="pointer-events-none absolute right-[var(--gutter)] top-8 opacity-0 dark:opacity-30"
          aria-hidden="true"
        >
          <CrayonNetwork className="h-20 w-32" />
        </div>

        <p
          style={{
            fontFamily: "var(--font-serif)",
            fontSize: "clamp(44px, 8vw, 108px)",
            lineHeight: 0.9,
            letterSpacing: "-0.03em",
            color: "var(--fg)",
          }}
        >
          Reskilll
        </p>
        <p
          className="mt-3 max-w-[40ch]"
          style={{ color: "var(--muted-fg)", fontSize: "16px" }}
        >
          {site.description}
        </p>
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
                  className="no-underline transition-colors"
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
                  className="no-underline transition-colors"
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
                <a href={s.url} style={{ color: "var(--fg)" }}>{s.label}</a>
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
        <p>© 2026 Reskilll community.</p>
        <p style={{ maxWidth: "50ch", textAlign: "right" }}>{site.affiliation}</p>
      </div>
    </footer>
  );
}
