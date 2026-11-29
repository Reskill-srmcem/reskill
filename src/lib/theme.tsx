/**
 * RESKILLL — ROUTE-BASED THEME SYSTEM
 *
 * Global theme toggle has been removed.
 * Each route has a fixed, immutable theme determined by its path.
 * No user preference is stored. No localStorage is used.
 * The theme applies immediately on route change with zero React rerender overhead.
 */

import { createContext, useContext, useEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

type Theme = "light" | "dark";

/** Page theme map — route prefix → fixed theme */
const PAGE_THEME_MAP: Record<string, Theme> = {
  "/":          "dark",
  "/about":     "light",
  "/team":      "light",
  "/events":    "light",
  "/programs":  "dark",
  "/contact":   "light",
};

/** Resolve theme for a given pathname.
 *  Exact match first, then prefix match (longest wins), then default light. */
function resolveTheme(pathname: string): Theme {
  if (PAGE_THEME_MAP[pathname]) return PAGE_THEME_MAP[pathname];

  // Prefix match — e.g. /events/some-slug → "light"
  let best: Theme = "light";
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

const Ctx = createContext<ThemeCtx>({ theme: "light" });

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const theme = resolveTheme(pathname);

  useEffect(() => {
    const root = document.documentElement;
    // Apply class synchronously — no transition delay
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
