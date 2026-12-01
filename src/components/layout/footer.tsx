import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { COORDINATOR_FORM_URL, nav, site, trustedPartners, type PartnerItem } from "@/data/site";
import { COMMUNITY_PLATFORMS, COMMUNITY_ROUTE } from "@/data/community";
import { PlatformIcon } from "@/components/ui/social-icons";
import { programs } from "@/data/programs";
import { WordmarkFooter } from "./wordmark";

/** Per-logo optical sizing & plaque padding so logos with different internal margins look balanced */
const PARTNER_FRAME_STYLES: Record<
  PartnerItem["id"],
  { plaque: string; img: string; clip?: string }
> = {
  unstop: {
    plaque: "px-4 sm:px-5",
    img: "h-[24px] sm:h-[28px] w-auto",
  },
  xyz: {
    plaque: "px-2.5 sm:px-3",
    img: "h-[44px] sm:h-[50px] w-auto",
  },
  osen: {
    plaque: "px-2.5 sm:px-3",
    img: "h-[38px] sm:h-[44px] w-auto",
    clip: "inset(0 2px 0 0)",
  },
};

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
        className="relative overflow-hidden px-[var(--gutter)] py-10 sm:py-12"
        style={{ borderBottom: "1px solid var(--border)" }}
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 20% 50%, rgba(85,112,255,0.08) 0%, transparent 70%)",
          }}
        />

        <div className="section-inner relative z-10 grid gap-8 lg:grid-cols-[1fr_auto] items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-4">
              <WordmarkFooter />
            </div>

            <p
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(34px, 5vw, 68px)",
                lineHeight: 0.92,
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
                fontSize: "clamp(16px, 2vw, 26px)",
                lineHeight: 1.1,
                letterSpacing: "-0.01em",
                color: "var(--accent-text, var(--accent))",
                fontStyle: "italic",
              }}
            >
              Student Chapter
            </p>
            <p
              className="mt-3 max-w-[46ch]"
              style={{ color: "var(--muted-fg)", fontSize: "15px", lineHeight: 1.6 }}
            >
              {site.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to={COMMUNITY_ROUTE}
                data-cursor="button"
                className="inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 no-underline text-xs font-bold uppercase tracking-widest btn-sweep relative overflow-hidden"
                style={{ background: "var(--accent)", color: "#fff" }}
              >
                Join the community
              </Link>
              <a
                href={COORDINATOR_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                aria-label="Apply for Coordinator Recruitment (opens Google Form in a new tab)"
                className="group inline-flex min-h-[42px] items-center gap-2 px-5 py-2.5 no-underline text-xs font-bold uppercase tracking-widest border transition-colors duration-200 hover:border-[#7C92FF] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                style={{
                  borderColor: "var(--border-strong, rgba(255,255,255,0.22))",
                  color: "var(--fg)",
                  background: "rgba(255,255,255,0.03)",
                }}
              >
                <span>Become a Coordinator</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </a>
            </div>
          </motion.div>

          <div className="lg:text-right">
            <p className="label" style={{ color: "var(--muted-fg)" }}>
              A chapter of
            </p>
            <p
              className="mt-1.5"
              style={{
                fontFamily: "var(--font-serif)",
                fontSize: "clamp(15px, 1.4vw, 18px)",
                lineHeight: 1.3,
                color: "var(--fg)",
                maxWidth: "26ch",
              }}
            >
              {site.college}
            </p>
            <p className="mt-1 label" style={{ color: "var(--muted-fg)" }}>
              {site.city}
            </p>
          </div>
        </div>
      </div>

      {/* Link grid */}
      <div className="section-inner grid gap-8 px-[var(--gutter)] py-8 sm:grid-cols-2 lg:grid-cols-3">
        <div>
          <p className="label" style={{ color: "var(--muted-fg)" }}>Explore</p>
          <ul className="mt-3 space-y-2" style={{ listStyle: "none", padding: 0 }}>
            {[...nav, { to: COMMUNITY_ROUTE, label: "Community" }, { to: "/contact", label: "Contact" }].map((n) => (
              <li key={n.to}>
                <Link
                  to={n.to}
                  data-cursor="link"
                  className="inline-flex min-h-[32px] items-center no-underline transition-colors hover:text-[var(--accent)]"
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
                  className="inline-flex min-h-[32px] items-center no-underline transition-colors hover:text-[var(--accent)]"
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
            {COMMUNITY_PLATFORMS.map((platform) => (
              <li key={platform.id}>
                <a
                  href={platform.url}
                  target={platform.target}
                  rel={platform.rel}
                  aria-label={platform.ariaLabel}
                  data-cursor="link"
                  style={{ color: "var(--fg)", textDecoration: "none" }}
                  className="group inline-flex min-h-[34px] items-center gap-2.5 transition-colors hover:text-[var(--accent-text,var(--accent))] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--focus-ring)]"
                >
                  <PlatformIcon
                    id={platform.id}
                    className="size-4 shrink-0 text-[var(--muted-fg)] transition-colors group-hover:text-[var(--accent-text,var(--accent))]"
                  />
                  <span>{platform.footerLabel}</span>
                  <span
                    aria-hidden="true"
                    className="text-xs opacity-60 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  >
                    ↗
                  </span>
                </a>
              </li>
            ))}
            {site.contactEmail && (
              <li className="pt-1" style={{ color: "var(--muted-fg)" }}>
                <a href={`mailto:${site.contactEmail}`} style={{ color: "var(--fg)" }}>
                  {site.contactEmail}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      {/* Trusted By — Partner Showcase */}
      <div
        aria-labelledby="footer-partners-heading"
        style={{
          borderTop: "1px solid var(--border)",
          background:
            "linear-gradient(180deg, rgba(85,112,255,0.035) 0%, rgba(11,12,16,0.35) 100%)",
        }}
      >
        <div className="section-inner px-[var(--gutter)] py-7 sm:py-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="shrink-0">
              <p
                id="footer-partners-heading"
                className="label accent-bar"
                style={{ color: "var(--muted-fg)" }}
              >
                Trusted By
              </p>
              <p
                className="mt-1.5 text-sm"
                style={{ color: "var(--muted-fg)", maxWidth: "36ch", lineHeight: 1.5 }}
              >
                Ecosystem platforms &amp; communities backing our student chapter.
              </p>
            </div>

            <ul
              className="flex flex-wrap items-center gap-3 sm:gap-4"
              style={{ listStyle: "none", padding: 0, margin: 0 }}
              aria-label="Trusted chapter partners"
            >
              {trustedPartners.map((partner) => {
                const frame = PARTNER_FRAME_STYLES[partner.id];
                return (
                  <li key={partner.id}>
                    <div
                      className={`inline-flex h-[50px] sm:h-[58px] items-center justify-center rounded-[6px] bg-white border border-white/15 shadow-[0_8px_24px_rgba(0,0,0,0.28)] transition-all duration-300 hover:-translate-y-0.5 hover:border-[#7C92FF]/75 hover:shadow-[0_12px_30px_rgba(85,112,255,0.16)] ${frame.plaque}`}
                    >
                      <picture className="inline-flex items-center justify-center">
                        {partner.webp && (
                          <source srcSet={partner.webp} type="image/webp" />
                        )}
                        <img
                          src={partner.src}
                          alt={partner.alt}
                          width={partner.width}
                          height={partner.height}
                          loading="eager"
                          decoding="sync"
                          draggable={false}
                          className={`${frame.img} object-contain select-none`}
                          style={frame.clip ? { clipPath: frame.clip } : undefined}
                        />
                      </picture>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div style={{ borderTop: "1px solid var(--border)" }}>
        <div
          className="section-inner flex flex-wrap items-center justify-between gap-3 px-[var(--gutter)] py-5"
          style={{ fontSize: "13px", color: "var(--muted-fg)" }}
        >
          <p>© 2026 Reskilll Student Chapter · {site.collegeShort}, {site.city}.</p>
          <p className="text-left lg:text-right" style={{ maxWidth: "52ch" }}>{site.affiliation}</p>
        </div>
      </div>
    </footer>
  );
}
