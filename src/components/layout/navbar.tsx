import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "@/data/site";
import { Wordmark } from "./wordmark";
const pill = "bg-white px-3.5 py-2.5 text-[13px] font-extrabold uppercase text-ink no-underline";
export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const first = useRef<HTMLAnchorElement>(null);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    first.current?.focus();
    const k = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } };
    addEventListener("keydown", k);
    return () => removeEventListener("keydown", k);
  }, [open]);
  return (
    <header className="sticky top-0 z-20 flex items-center justify-between bg-gradient-to-b from-bg from-70% to-transparent py-3.5 gutter">
      <Wordmark />
      <nav aria-label="Main" className="hidden gap-1.5 bg-white px-4.5 py-2.5 text-ink md:flex">
        {nav.map((n) => <NavLink key={n.to} to={n.to} className="navlink no-underline">{n.label}</NavLink>)}
      </nav>
      <div className="flex items-center gap-2">
        <Link to="/contact" className={`${pill} hidden md:block`}>Contact</Link>
        <Link to="/events" className={`${pill} hidden !bg-accent !text-white md:block`}>Join the community</Link>
        <button ref={toggle} className={`${pill} md:hidden`} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((o) => !o)}>{open ? "Close" : "Menu"}</button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 top-16 bottom-0 z-20 flex flex-col gap-4 bg-white px-[var(--gutter)] py-8 text-ink md:hidden">
          {[...nav, { to: "/contact", label: "Contact" }].map((n, i) => (
            <NavLink key={n.to} ref={i === 0 ? first : undefined} to={n.to} className="font-serif text-[clamp(40px,12vw,64px)] leading-none no-underline">{n.label}</NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}
