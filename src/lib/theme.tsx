/**
 * RESKILLL — ROUTE-BASED THEME SYSTEM
 *
 * Global theme toggle has been removed.
 * Each route has a fixed, immutable theme determined by its path.
 * No user preference is stored. No localStorage is used.
 * The theme applies immediately on route change with zero React rerender overhead.
 */

import { createContext, useContext, useLayoutEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

type Theme = "light" | "dark";

/** Page theme map — route prefix → fixed theme */
const PAGE_THEME_MAP: Record<string, Theme> = {
  "/":          "dark",
  "/about":     "dark",
  "/team":      "dark",
  "/events":    "dark",
  "/programs":  "dark",
  "/community": "dark",
  "/contact":   "dark",
};

/** Resolve theme for a given pathname.
 *  Exact match first, then prefix match (longest wins), then default dark. */
function resolveTheme(pathname: string): Theme {
  if (PAGE_THEME_MAP[pathname]) return PAGE_THEME_MAP[pathname];

  // Prefix match — e.g. /events/some-slug → "dark"
  let best: Theme = "dark";
  let bestLen = 0;
  for (const [prefix, theme] of Object.entries(PAGE_THEME_MAP)) {
    if (prefix !== "/" && pathname.startsWith(prefix) && prefix.length > bestLen) {
      best = theme;
      bestLen = prefix.length;
    }
  }
  return best;
}

interface ThemeCtx {
  theme: Theme;
}

const Ctx = createContext<ThemeCtx>({ theme: "dark" });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const theme = resolveTheme(pathname);

  useLayoutEffect(() => {
    const root = document.documentElement;
    // Apply class synchronously before paint — no transition delay or light flash
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    // Set data attribute for any CSS [data-theme] selectors
    root.setAttribute("data-theme", theme);
  }, [theme]);

  return <Ctx.Provider value={{ theme }}>{children}</Ctx.Provider>;
}

/** Read the current fixed page theme. No toggle exposed. */
export function useTheme() {
  return useContext(Ctx);
}

/** Utility: resolve theme for a pathname without React context */
export { resolveTheme };
