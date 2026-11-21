import { useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import { Button } from "@/components/ui/button";
import { Input, Select } from "@/components/ui/field";
import {
  categoryLabels,
  filterEvents,
  statusLabels,
  type EventFilters,
} from "@/lib/events";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
import { LineReveal, FadeReveal } from "@/components/ui/text-reveal";
import { useTheme } from "@/lib/theme";

const cut = (name: string) => `/assets/processed/cutouts/${name}`;

export default function EventsPage() {
  usePageMeta(
    "Events — Reskilll",
    "Workshops, competitions, conversations and projects from the Reskilll community."
  );
  const { theme } = useTheme();
  const isDark = theme === "dark";

  const [sp, setSp] = useSearchParams();
  const { data, isLoading, error } = useEvents();

  const f: EventFilters = {
    q: sp.get("q") ?? "",
    category: sp.get("category") ?? "",
    status: sp.get("status") ?? "",
    sort: sp.get("sort") === "desc" ? "desc" : "asc",
  };

  const set = (k: string, v: string) =>
    setSp(
      (p) => {
        const n = new URLSearchParams(p);
        v ? n.set(k, v) : n.delete(k);
        return n;
      },
      { replace: true }
    );

  const list = filterEvents(data ?? [], f);
  const filtered = !!(f.q || f.category || f.status);

  return (
    <>
      {/* ── HERO ──────────────────────────────────────────────────── */}
      <section
        className="section-hero relative overflow-hidden"
        style={{ background: "var(--bg)" }}
        aria-label="Events"
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

        {/* Large floating sculptural object — right side */}
        <motion.img
          src={cut(isDark
            ? "Futuristic Neon Orbital Assembly.png"
            : "Orbiting Forms in Blue and Orange.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden lg:block"
          style={{
            position: "absolute",
            right: "-4%",
            top: "50%",
            transform: "translateY(-50%)",
            width: "clamp(320px, 36vw, 560px)",
            opacity: isDark ? 0.32 : 0.28,
            zIndex: 1,
          }}
          initial={{ opacity: 0, x: 60, scale: 0.9 }}
          animate={{
            opacity: isDark ? 0.32 : 0.28,
            x: 0,
            scale: 1,
            y: ["-50%", "calc(-50% - 18px)", "-50%"],
            rotate: [0, 2, 0],
          }}
          transition={{
            opacity: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            x: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            scale: { duration: 1.1, ease: [0.16, 1, 0.3, 1] },
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
            rotate: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1.1 },
          }}
          draggable={false}
        />

        {/* Small accent floating top-right corner */}
        <motion.img
          src={cut(isDark
            ? "Neon Geometric Sci-Fi Sculpture.png"
            : "Glossy Blue Ring with Chrome Sphere.png")}
          alt=""
          aria-hidden="true"
          loading="eager"
          className="pointer-events-none select-none object-contain hidden xl:block"
          style={{
            position: "absolute",
            right: "5%",
            top: "8%",
            width: "clamp(80px, 8vw, 120px)",
            opacity: isDark ? 0.5 : 0.35,
            zIndex: 2,
          }}
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{
            opacity: isDark ? 0.5 : 0.35,
            scale: 1,
            y: [0, -10, 0],
            rotate: [0, -6, 0],
          }}
          transition={{
            opacity: { duration: 0.8, delay: 0.6 },
            scale: { duration: 0.8, delay: 0.6 },
            y: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
            rotate: { duration: 5.5, repeat: Infinity, ease: "easeInOut", delay: 1.4 },
          }}
          draggable={false}
        />

        <div className="relative max-w-3xl" style={{ zIndex: 10 }}>
          <FadeReveal>
            <p className="label accent-bar">The community calendar</p>
          </FadeReveal>
          <div className="mt-6">
            <LineReveal className="display" delay={0}>
              Things
            </LineReveal>
            <LineReveal
              className="display"
              style={{ color: "var(--accent)", fontStyle: "italic" }}
              delay={0.1}
            >
              happen here.
            </LineReveal>
          </div>
          <FadeReveal delay={0.3}>
            <p className="lead" style={{ maxWidth: "54ch" }}>
              Workshops, competitions, conversations, and projects worth showing up for.
            </p>
          </FadeReveal>
        </div>
      </section>

      {/* ── FILTER + LISTING ─────────────────────────────────────── */}
      <div
        className="px-[var(--gutter)] pb-16"
        style={{ background: "var(--bg)", borderTop: "1px solid var(--border)" }}
      >
        {/* Demo notice */}
        <p className="label" style={{ color: "var(--muted-fg)" }}>
          Listings are demonstration content until confirmed.
        </p>

        {/* Filter form */}
        <form
          role="search"
          onSubmit={(e) => e.preventDefault()}
          className="mt-8 mb-3 flex flex-wrap gap-2.5"
          aria-label="Filter events"
        >
          <label htmlFor="q" className="sr-only">
            Search events by title
          </label>
          <Input
            id="q"
            type="search"
            placeholder="Search by title"
            value={f.q}
            onChange={(e) => set("q", e.target.value)}
            className="flex-1 basis-60"
            aria-label="Search events by title"
          />
          <Select
            aria-label="Filter by category"
            value={f.category}
            onChange={(e) => set("category", e.target.value)}
            className="w-auto"
          >
            <option value="">All events</option>
            {Object.entries(categoryLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
          <Select
            aria-label="Filter by status"
            value={f.status}
            onChange={(e) => set("status", e.target.value)}
            className="w-auto"
          >
            <option value="">Any status</option>
            {Object.entries(statusLabels).map(([k, v]) => (
              <option key={k} value={k}>{v}</option>
            ))}
          </Select>
          <Select
            aria-label="Sort order"
            value={f.sort}
            onChange={(e) => set("sort", e.target.value === "desc" ? "desc" : "")}
            className="w-auto"
          >
            <option value="asc">Soonest first</option>
            <option value="desc">Latest first</option>
          </Select>
          <Button
            type="button"
            variant="outline"
            onClick={() => setSp({}, { replace: true })}
          >
            Clear filters
          </Button>
        </form>

        {/* Result count */}
        <p className="label" aria-live="polite" style={{ color: "var(--muted-fg)" }}>
          {data ? `${list.length} event${list.length === 1 ? "" : "s"}` : ""}
        </p>

        {/* Results */}
        <QueryState loading={isLoading} error={error} />
        {data &&
          (list.length ? (
            list.map((e, i) =>
              i === 0 && e.featured && !filtered ? (
                <EventFeature key={e.id} e={e} />
              ) : (
                <EventRow key={e.id} e={e} />
              )
            )
          ) : (
            <div
              className="relative overflow-hidden mt-8"
              style={{
                border: "1px solid var(--border)",
                background: "var(--surface)",
                padding: "clamp(48px, 8vw, 96px) 32px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "24px",
              }}
            >
              {/* Floating sculpture in empty state */}
              <motion.img
                src={cut(isDark
                  ? "Futuristic Neon Orbital Assembly.png"
                  : "Glossy Orbital Blue Sphere Sculpture.png")}
                alt=""
                aria-hidden="true"
                loading="lazy"
                className="select-none object-contain"
                style={{ width: "clamp(100px, 14vw, 180px)", opacity: 0.5 }}
                animate={{ y: [0, -14, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                draggable={false}
              />
              <p
                className="lead"
                style={{ color: "var(--muted-fg)", marginTop: 0, textAlign: "center" }}
              >
                No events match. Try a different search or clear the filters.
              </p>
            </div>
          ))}
      </div>
    </>
  );
}
