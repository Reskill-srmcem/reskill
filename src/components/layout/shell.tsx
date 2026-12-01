import { useEffect, useRef } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { Navbar } from "./navbar";
import { Footer } from "./footer";
import { ScrollProgressBar } from "@/components/ui/section-transitions";
import { FluidCursor } from "@/components/ui/fluid-cursor";
import { ThemeProvider, useTheme } from "@/lib/theme";

function ThemedCursor() {
  const { theme } = useTheme();
  return <FluidCursor isDark={theme === "dark"} />;
}

function InnerShell() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      main.current?.focus({ preventScroll: true });
      return;
    }

    const id = hash.slice(1);
    const tryScroll = (attempts = 0) => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView();
      } else if (attempts < 10) {
        window.setTimeout(() => tryScroll(attempts + 1), 60);
      }
    };
    tryScroll();
  }, [pathname, hash]);

  return (
    <>
      <ThemedCursor />
      <ScrollProgressBar />

      <a
        href="#main"
        className="absolute z-50 p-2 text-sm font-bold no-underline"
        style={{
          left: "-999px",
          background: "var(--accent)",
          color: "#fff",
        }}
        onFocus={(e) => {
          e.currentTarget.style.left = "8px";
          e.currentTarget.style.top = "8px";
        }}
        onBlur={(e) => {
          e.currentTarget.style.left = "-999px";
        }}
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
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.22, ease: [0.2, 0.7, 0.2, 1] }}
      >
        <Outlet />
      </motion.main>

      <Footer />
    </>
  );
}

export function Shell() {
  return (
    <ThemeProvider>
      <InnerShell />
    </ThemeProvider>
  );
}
