import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { CTA } from "@/components/page";
import { EventFeature, EventRow, QueryState } from "@/components/events";
import { programs } from "@/data/programs";
import { team } from "@/data/team";
import { useEvents } from "@/lib/queries";
import { usePageMeta } from "@/lib/meta";
const line = { hidden: { opacity: 0, y: 40 }, show: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] as const } }) };
export default function HomePage() {
  usePageMeta("Reskill Campus", "A student-led technology community learning cybersecurity, building projects and competing together.");
  const { data, isLoading, error } = useEvents();
  const upcoming = (data ?? []).filter((e) => e.status !== "done" && e.status !== "cancelled");
  return (
    <>
      <section className="section relative flex min-h-[calc(100svh-70px)] flex-col justify-center">
        <div aria-hidden className="sticker absolute top-[8%] right-[var(--gutter)] grid aspect-square w-[clamp(96px,14vw,190px)] rotate-12 place-items-center rounded-full bg-accent text-center text-[clamp(11px,1.3vw,16px)] leading-tight font-extrabold text-white">BUILT<br />TO<br />EXPLORE</div>
        <p className="label">Student-led technology community</p>
        <h1 className="display mt-5">
          {["Learn", "what's", "next."].map((w, i) => <motion.span key={w} custom={i} variants={line} initial="hidden" animate="show" className={`block ${i === 1 ? "ml-[.6em] italic" : ""}`}>{w}</motion.span>)}
        </h1>
        <p className="lead">From cybersecurity fundamentals to competitive CTFs and ambitious hackathons, build practical skills with a community that learns by doing.</p>
        <div className="mt-8 flex flex-wrap items-center gap-3.5">
          <Button asChild><Link to="/events">Explore Events</Link></Button>
          <Button asChild variant="outline"><Link to="/programs">Discover Our Programs</Link></Button>
          <Link to="/team" className="ulink">Meet the community</Link>
        </div>
      </section>
      <section className="dark section bg-ink text-paper"><div className="grid gap-[var(--gutter)] lg:grid-cols-[5fr_4fr]">
        <h2 className="headline">The classroom is only the start.</h2>
        <p className="lead !mt-0">Students here learn by building, experimenting in authorized environments, solving problems and collaborating on technical projects. Nobody needs to be an expert to begin.</p></div></section>
      <section className="section"><p className="label">What we explore</p>
        <div className="mt-5">{programs.map((p) => (
          <Reveal key={p.slug}><Link to={`/programs#${p.slug}`} className={`rule grid grid-cols-[60px_1fr] items-baseline gap-6 py-6 no-underline md:grid-cols-[clamp(70px,12vw,170px)_1fr_auto] md:gap-12 ${p.n % 2 === 0 ? "md:pl-[8vw]" : ""}`}>
            <span className="font-serif text-[clamp(48px,8vw,120px)] leading-[.9] text-accent">{p.n}</span>
            <div><h3 className="font-serif text-[clamp(28px,3.6vw,52px)] leading-none">{p.name}</h3><p className="mt-2 max-w-[50ch] text-sec">{p.description}</p></div>
            <span className="ulink col-start-2 w-fit md:col-start-auto">See program</span></Link></Reveal>))}</div></section>
      <section className="section bg-muted"><p className="label">Coming up · demonstration listings</p>
        <div className="mt-5"><QueryState loading={isLoading} error={error} />
          {upcoming[0] && <EventFeature e={upcoming[0]} />}{upcoming.slice(1, 4).map((e) => <EventRow key={e.id} e={e} />)}</div>
        <Link to="/events" className="ulink mt-6 inline-block">All events</Link></section>
      <section className="section"><h2 className="headline">Explore. Participate. Show what you build.</h2>
        <div className="mt-12 grid gap-10 md:grid-cols-3">{[["Explore", "Discover a program or event."], ["Participate", "Join a workshop, challenge, or project."], ["Show what you build", "Share your work and learn from the community."]].map(([t, d], i) => (
          <div key={t} style={{ marginTop: i * 60 }} className="max-md:!mt-0"><b className="block font-serif text-[clamp(48px,7vw,96px)] leading-none text-accent">{i + 1}</b><h3 className="font-serif text-4xl">{t}</h3><p className="text-sec">{d}</p></div>))}</div></section>
      <section className="section bg-muted"><p className="label">The core team</p><h2 className="headline my-3.5">Five roles, one community.</h2>
        <div className="flex flex-wrap gap-x-10 gap-y-2">{team.map((t) => <div key={t.role}><p className="font-serif text-[clamp(30px,4vw,56px)] leading-none">{t.name ?? "To be announced"}</p><span className="label">{t.role}</span></div>)}</div>
        <Link to="/team" className="ulink mt-7 inline-block">Meet the team</Link></section>
      <CTA />
    </>
  );
}
