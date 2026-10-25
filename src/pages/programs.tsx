import { Link } from "react-router-dom";
import { CTA, PageHead } from "@/components/page";
import { programs } from "@/data/programs";
import { usePageMeta } from "@/lib/meta";
export default function ProgramsPage() {
  usePageMeta("Programs", "Six long-term programs: fundamentals, workshops, aptitude, showcases, hackathons and CTFs.");
  return (
    <>
      <PageHead label="What we explore" a="Six ways" b="to level up." text="Choose a direction, develop practical skills, and turn curiosity into something you can demonstrate." />
      <div className="px-[var(--gutter)] pb-20">
        {programs.map((p) => (
          <article key={p.slug} id={p.slug} className="rule grid gap-6 py-9 lg:grid-cols-[1fr_2fr] lg:gap-12">
            <div><p className="font-serif text-[clamp(70px,9vw,140px)] leading-none text-accent">{p.n}</p><h2 className="font-serif text-[clamp(34px,4vw,56px)] leading-none">{p.name}</h2></div>
            <div>
              <p>{p.description}</p>
              <h3 className="label mt-5">Topics</h3><ul className="mt-1 mb-4 list-disc pl-5">{p.topics.map((t) => <li key={t}>{t}</li>)}</ul>
              <h3 className="label">Example activity · {p.availability === "planned" ? "planned" : "available"}</h3><p>{p.activities}</p>
              <p className="mt-4">{p.eventCategory ? <Link className="ulink" to={`/events?category=${p.eventCategory}`}>See related events</Link> : <Link className="ulink" to="/contact">Ask about this program</Link>}</p>
            </div>
          </article>
        ))}
      </div>
      <section className="dark section bg-ink text-paper"><h2 className="sr-only">Learning journey</h2><ol className="flex flex-col font-serif text-[clamp(30px,4.5vw,64px)] leading-none md:flex-row md:flex-wrap">{["Discover", "Learn", "Practice", "Compete", "Showcase"].map((s, i) => <li key={s} className="py-2.5 pr-5">{i > 0 && <span aria-hidden className="mr-5 hidden text-accent md:inline">→</span>}{s}</li>)}</ol></section>
      <CTA title="Start somewhere." />
    </>
  );
}
