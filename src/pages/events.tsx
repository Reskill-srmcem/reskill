import { useSearchParams } from "react-router-dom";
import { PageHead } from "@/components/page";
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

export default function EventsPage() {
  usePageMeta(
    "Events — Reskilll",
    "Workshops, competitions, conversations and projects from the Reskilll community."
  );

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
      <PageHead
        label="The community calendar"
        a="Things"
        b="happen here."
        text="Workshops, competitions, conversations, and projects worth showing up for."
      />

      <div
        className="px-[var(--gutter)] pb-24"
        style={{ background: "var(--bg)" }}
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
            <p
              className="lead"
              style={{ color: "var(--muted-fg)", marginTop: "32px" }}
            >
              No events match. Try a different search or clear the filters.
            </p>
          ))}
      </div>
    </>
  );
}
