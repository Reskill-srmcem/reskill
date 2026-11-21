import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/data/site";
import { Wordmark } from "./wordmark";
import { useTheme } from "@/lib/theme";

/** Moon/Sun icon for the theme toggle */
function ThemeIcon({ isDark }: { isDark: boolean }) {
  return isDark ? (
    /* Sun icon */
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="5" />
      <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
    </svg>
  ) : (
    /* Moon icon */
    <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
    </svg>
  );
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();
  const { theme, toggle: toggleTheme } = useTheme();
  const isDark = theme === "dark";

  useEffect(() => setOpen(false), [pathname]);

  // Scroll awareness for elevated nav shadow
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    first.current?.focus();
    const k = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);

  const pillBase = "inline-flex items-center gap-1.5 px-4 py-2.5 text-[12.5px] font-extrabold uppercase tracking-[0.05em] no-underline transition-colors duration-200";

  return (
    <>
      <header
        className="sticky top-0 z-20 flex items-center justify-between py-3.5 gutter transition-shadow duration-300"
        style={{
          background: "var(--nav-bg)",
          borderBottom: "1px solid var(--nav-border)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          boxShadow: scrolled ? "0 2px 20px var(--shadow)" : "none",
          transition: "background-color 0.22s, border-color 0.22s, box-shadow 0.3s",
        }}
      >
        <Wordmark />

        {/* Desktop nav */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 md:flex">
          {nav.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className="navlink"
              data-cursor="link"
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop right actions */}
        <div className="hidden items-center gap-2 md:flex">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className={`${pillBase} rounded-none`}
            style={{
              background: "var(--surface-muted)",
              color: "var(--fg)",
              border: "1.5px solid var(--border)",
            }}
          >
            <ThemeIcon isDark={isDark} />
            <span>{isDark ? "Light" : "Dark"}</span>
          </button>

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
            to="/events"
            className={pillBase}
            style={{
              background: "var(--accent)",
              color: "#fff",
            }}
          >
            Join community
          </Link>
        </div>

        {/* Mobile hamburger */}
        <div className="flex items-center gap-2 md:hidden">
          {/* Mobile theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="flex size-10 items-center justify-center"
            style={{
              background: "var(--surface-muted)",
              border: "1.5px solid var(--border)",
              color: "var(--fg)",
            }}
          >
            <ThemeIcon isDark={isDark} />
          </button>

          <button
            ref={toggle}
            className={`${pillBase} border`}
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

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            className="fixed inset-x-0 bottom-0 z-20 flex flex-col gap-2 px-[var(--gutter)] py-10 md:hidden"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              top: "62px",
              background: "var(--nav-bg)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              borderTop: "1px solid var(--nav-border)",
            }}
          >
            {[...nav, { to: "/contact", label: "Contact" }].map((n, i) => (
              <motion.div
                key={n.to}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05, duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              >
                <NavLink
                  ref={i === 0 ? first : undefined}
                  to={n.to}
                  className="block no-underline"
                  style={{
                    fontFamily: "var(--font-serif)",
                    fontSize: "clamp(36px, 11vw, 60px)",
                    lineHeight: 1.05,
                    color: "var(--fg)",
                    transition: "color 0.15s",
                  }}
                >
                  {n.label}
                </NavLink>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.35, duration: 0.3 }}
            >
              <Link
                to="/events"
                className="mt-4 inline-flex items-center gap-2 self-start px-5 py-3 no-underline"
                style={{
                  background: "var(--accent)",
                  color: "#fff",
                  fontWeight: 800,
                  fontSize: "13px",
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                }}
              >
                Join community
              </Link>
            </motion.div>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
