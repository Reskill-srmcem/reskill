import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/meta";

export default function NotFoundPage() {
  usePageMeta("Page not found — Reskilll", "This page does not exist.");
  return (
    <section
      className="section"
      style={{ background: "var(--bg)", minHeight: "60vh" }}
    >
      <p className="label" style={{ color: "var(--muted-fg)" }}>404</p>
      <h1
        className="display mt-4"
        style={{ color: "var(--fg)" }}
        aria-label="Page not found."
      >
        Page not
        <br />
        <em style={{ color: "var(--accent)" }}>found.</em>
      </h1>
      <p className="lead">
        That address doesn't lead anywhere. Head back to the start.
      </p>
      <Button asChild className="mt-8">
        <Link to="/">Back to home</Link>
      </Button>
    </section>
  );
}
