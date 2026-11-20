import { useSearchParams } from "react-router-dom";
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
        className="section relative overflow-hidden"
        style={{ background: "var(--bg)" }}
        aria-label="Events"
      >
        <div className="pointer-events-none absolute inset-0 tech-grid" aria-hidden="true" />

        {/* Background sculptural element */}
        <div
          className="pointer-events-none absolute right-0 top-0 h-full w-1/3 opacity-[0.06] hidden lg:block"
          aria-hidden="true"
        >
          <img
            src={
              isDark
                ? "/assests/Futuristic Neon Orbital Assembly.png"
                : "/assests/Orbiting Forms in Blue and Orange.png"
            }
            alt=""
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="relative z-10 max-w-3xl">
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
        className="px-[var(--gutter)] pb-24"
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
              className="border p-10 text-center mt-8"
              style={{ borderColor: "var(--border)", background: "var(--surface)" }}
            >
              <div className="flex justify-center mb-4" aria-hidden="true">
                <img
                  src={
                    isDark
                      ? "/assests/Futuristic Neon Orbital Assembly.png"
                      : "/assests/Glossy Orbital Blue Sphere Sculpture.png"
                  }
                  alt=""
                  loading="lazy"
                  className="h-24 object-contain opacity-40"
                />
              </div>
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
