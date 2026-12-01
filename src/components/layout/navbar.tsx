import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/data/site";
import { COMMUNITY_ROUTE } from "@/data/community";
import { Wordmark } from "./wordmark";
import { useTheme } from "@/lib/theme";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();
  const { theme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = open ? "hidden" : prevOverflow;
    if (!open) return;
    first.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const pillBase =
    "inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-2 text-[12px] font-extrabold uppercase tracking-[0.06em] no-underline transition-all duration-200";

  return (
    <>
      <header
        className="sticky top-0 z-30 flex items-center justify-between gutter transition-all duration-300"
        style={{
          height: "var(--nav-h)",
          background: scrolled
            ? isDark
              ? "rgba(12,13,16,0.95)"
              : "rgba(255,255,255,0.95)"
            : isDark
              ? "rgba(12,13,16,0.82)"
              : "rgba(255,255,255,0.86)",
          borderBottom: scrolled
            ? "1px solid var(--nav-border)"
            : "1px solid transparent",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: scrolled ? "0 2px 24px var(--shadow)" : "none",
        }}
      >
        <Wordmark />

        <nav aria-label="Main navigation" className="hidden items-center gap-1 md:flex">
          {nav.map((n) => (
            <NavLink key={n.to} to={n.to} className="navlink" data-cursor="link">
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link
            to="/contact"
            className={pillBase}
            style={{
              background: "var(--surface-muted)",
              color: "var(--fg)",
              border: "1.5px solid var(--border)",
            }}
          >
            Contact
          </Link>

          <Link
            to={COMMUNITY_ROUTE}
            className={`${pillBase} btn-sweep relative overflow-hidden`}
            style={{
              background: "var(--accent)",
              color: "#fff",
            }}
          >
            Join community
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            ref={toggle}
            type="button"
            className={pillBase}
            style={{
              background: "var(--surface-muted)",
              color: "var(--fg)",
              border: "1.5px solid var(--border)",
            }}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 z-30 flex flex-col justify-between overflow-y-auto px-[var(--gutter)] py-8 md:hidden"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            style={{
              top: "var(--nav-h)",
              background: isDark ? "rgba(12,13,16,0.98)" : "rgba(255,255,255,0.98)",
              backdropFilter: "blur(18px)",
              WebkitBackdropFilter: "blur(18px)",
              borderTop: "1px solid var(--nav-border)",
            }}
          >
            <div>
              <div className="mb-5 pb-4" style={{ borderBottom: "1px solid var(--border)" }}>
                <Wordmark compact />
              </div>

              <div className="flex flex-col gap-2">
                {[...nav, { to: "/contact", label: "Contact" }].map((n, i) => (
                  <NavLink
                    key={n.to}
                    ref={i === 0 ? first : undefined}
                    to={n.to}
                    className="flex min-h-[48px] items-center justify-between py-1 no-underline border-b border-[var(--border)]/50"
                    style={({ isActive }) => ({
                      fontFamily: "var(--font-serif)",
                      fontSize: "clamp(30px, 8vw, 44px)",
                      lineHeight: 1.1,
                      color: isActive ? "var(--accent)" : "var(--fg)",
                    })}
                  >
                    <span>{n.label}</span>
                    <span className="font-mono text-xs opacity-50">0{i + 1}</span>
                  </NavLink>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <Link
                to={COMMUNITY_ROUTE}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 px-5 py-3 no-underline btn-sweep relative overflow-hidden"
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.06em",
                }}
              >
                Join community
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
