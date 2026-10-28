import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { HandUnderline, HandArrow } from "@/components/ui/handdrawn";

export const PageHead = ({
  label,
  a,
  b,
  text,
}: {
  label: string;
  a: string;
  b: string;
  text?: string;
  h1?: boolean;
}) => (
  <section className="section" style={{ background: "var(--bg)" }}>
    <p className="label">{label}</p>
    <h1
      className="display mt-5"
      style={{ color: "var(--fg)" }}
    >
      {a}
      <br />
      <em style={{ fontStyle: "italic" }}>{b}</em>
    </h1>
    {text && (
      <p className="lead">{text}</p>
    )}
  </section>
);

export const CTA = ({ title = "Your next chapter starts here." }: { title?: string }) => (
  <section
    className="section relative overflow-hidden"
    style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
  >
    {/* Decorative hand-drawn arrow */}
    <div className="pointer-events-none absolute top-10 right-[var(--gutter)] hidden opacity-20 md:block" aria-hidden="true">
      <HandArrow className="h-8 w-16 rotate-45" />
    </div>

    <h2
      className="headline"
      style={{ color: "var(--fg)" }}
    >
      {title}
    </h2>

    <p className="lead">
      Learn something difficult. Build something useful. Meet people who challenge you to do better.
    </p>

    <div className="mt-8 flex flex-wrap gap-3.5">
      <Button asChild>
        <Link to="/events">Explore upcoming events</Link>
      </Button>
      <Button asChild variant="outline">
        <Link to="/contact">Get in touch</Link>
      </Button>
    </div>
  </section>
);
