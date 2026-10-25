import { CTA, PageHead } from "@/components/page";
import { Reveal } from "@/components/ui/reveal";
import { ResponsiveImage } from "@/components/ui/image";
import { team } from "@/data/team";
import { usePageMeta } from "@/lib/meta";
import { cn } from "@/lib/utils";
export default function TeamPage() {
  usePageMeta("Core team", "Meet the five-person leadership team behind Reskill Campus.");
  return (
    <>
      <PageHead label="The people behind the community" a="Five roles." b="One community." text="Meet the team building the spaces, experiences, and opportunities that help students learn by doing." />
      <div className="grid gap-x-6 gap-y-14 px-[var(--gutter)] pb-24 lg:grid-cols-12">
        {team.map((m, i) => (
          <Reveal key={m.role} className={cn("group", m.className, i % 2 && "max-lg:ml-[12vw]")}>
            <article className="rule pt-3.5">
              <ResponsiveImage src={m.photo?.src} alt={m.photo?.alt ?? `Portrait of ${m.name ?? m.role}`} ratio={m.ratio} label={m.name?.[0] ?? "?"} />
              <p className="label mt-3">{m.role}</p>
              <h2 className="mt-1 font-serif text-[clamp(36px,4.5vw,64px)] leading-none">{m.name ?? "Name awaiting confirmation"}</h2>
              <ul className="mt-2.5 list-disc pl-5 text-sec">{m.responsibilities.map((r) => <li key={r}>{r}</li>)}</ul>
            </article>
          </Reveal>
        ))}
      </div>
      <CTA title="Join in." />
    </>
  );
}
