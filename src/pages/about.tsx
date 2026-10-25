import { Link } from "react-router-dom";
import { CTA } from "@/components/page";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
const principles = [["Learn in public", "Ask questions and share what you're working through."], ["Build with intent", "Make things that solve a real problem."], ["Explore responsibly", "Test only what you're authorized to test."], ["Grow together", "Teach what you learn and lift others up."]];
export default function AboutPage() {
  usePageMeta("About", "Why Reskill Campus exists and how its student community learns by doing.");
  return (
    <>
      <section className="section"><p className="label">About the community</p><h1 className="display mt-5">We are<br /><i>builders.</i></h1></section>
      <section className="dark section bg-ink text-paper"><div className="grid gap-[var(--gutter)] md:grid-cols-2"><h2 className="headline">Skills come from practice.</h2><p className="lead !mt-0">We believe technical ability grows through experimenting, getting things wrong, working with others and showing up consistently, not through slides alone.</p></div></section>
      <section className="section"><div className="grid gap-[var(--gutter)] md:grid-cols-2"><h2 className="headline">Our mission</h2><p className="lead !mt-0">Make technical education accessible with hands-on cybersecurity learning, practical problem-solving and collaboration. Everything is student-led, and every experiment is run responsibly.</p></div></section>
      <section className="section bg-muted"><h2 className="headline">Our approach</h2><ol className="mt-8 flex flex-wrap font-serif text-[clamp(30px,4.5vw,64px)] leading-none">{["Learn", "Practice", "Compete", "Build", "Share"].map((s, i) => <li key={s} className="py-2.5 pr-5">{i > 0 && <span aria-hidden className="mr-5 text-accent">→</span>}{s}</li>)}</ol></section>
      <section className="section"><h2 className="headline">Principles</h2><div className="mt-8">{principles.map(([t, d]) => <div key={t} className="rule grid gap-2 py-6 md:grid-cols-2"><h3 className="font-serif text-4xl">{t}</h3><p>{d}</p></div>)}</div></section>
      <section className="section bg-muted"><h2 className="headline">Our focus</h2><p className="lead">{programs.map((p) => p.name).join(", ")}.</p><Link to="/programs" className="ulink mt-5 inline-block">See the programs</Link></section>
      <CTA title="Come and take part." />
    </>
  );
}
