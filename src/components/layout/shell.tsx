import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { ScrollProgressBar } from "@/components/ui/section-transitions";
import { FluidCursor } from "@/components/ui/fluid-cursor";
import { ThemeProvider, useTheme } from "@/lib/theme";

/**
 * ThemedCursor — isolated theme subscription so Shell itself does NOT
 * re-render on route changes that only affect the cursor color.
 */
function ThemedCursor() {
  const { theme } = useTheme();
  return <FluidCursor isDark={theme === "dark"} />;
}

/**
 * InnerShell — the actual page scaffold.
 * Lives inside ThemeProvider (which needs router context via useLocation).
 */
function InnerShell() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else { scrollTo(0, 0); main.current?.focus({ preventScroll: true }); }
  }, [pathname, hash]);

  return (
    <>
      {/* Global fluid cursor — WebGL, pointer-events:none */}
      <ThemedCursor />

      {/* Scroll progress indicator — fixed bar at top of viewport */}
      <ScrollProgressBar />

      {/* Skip to content link (accessibility) */}
      <a
        href="#main"
        className="absolute z-50 p-2 text-sm font-bold no-underline"
        style={{
          left: "-999px",
          background: "var(--accent)",
          color: "#fff",
        }}
        onFocus={(e) => { e.currentTarget.style.left = "8px"; e.currentTarget.style.top = "8px"; }}
        onBlur={(e) => { e.currentTarget.style.left = "-999px"; }}
      >
        Skip to content
      </a>

      <Navbar />

      <motion.main
        id="main"
        ref={main}
        tabIndex={-1}
        key={pathname}
        className="outline-none"
        style={{ background: "var(--bg)", minHeight: "60vh" }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Outlet />
      </motion.main>

      <Footer />
    </>
  );
}

/**
 * Shell — route-level wrapper.
 * ThemeProvider wraps InnerShell so it can call useLocation() internally.
 */
export function Shell() {
  return (
    <ThemeProvider>
      <InnerShell />
    </ThemeProvider>
  );
}
