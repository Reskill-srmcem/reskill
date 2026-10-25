import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
export function Shell() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else { scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }
  }, [pathname, hash]);
  return (
    <>
      <a href="#main" className="absolute -left-[999px] z-50 bg-white p-2 text-ink focus:left-2 focus:top-2">Skip to content</a>
      <Navbar />
      <motion.main id="main" ref={main} tabIndex={-1} key={pathname} className="outline-none" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.25 }}>
        <Outlet />
      </motion.main>
      <Footer />
    </>
  );
}
