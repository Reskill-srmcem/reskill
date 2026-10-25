import { Link } from "react-router-dom";
import { nav, site } from "@/data/site";
import { programs } from "@/data/programs";
export function Footer() {
  return (
    <footer className="dark bg-ink px-[var(--gutter)] pt-14 pb-8 text-paper">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div><p className="font-serif text-4xl text-white">{site.name}</p><p className="mt-2 max-w-[34ch] text-[#bbb]">{site.description}</p></div>
        <div><b>Explore</b><ul className="mt-2 space-y-1.5">{[...nav, { to: "/contact", label: "Contact" }].map((n) => <li key={n.to}><Link to={n.to}>{n.label}</Link></li>)}</ul></div>
        <div><b>Programs</b><ul className="mt-2 space-y-1.5">{programs.map((p) => <li key={p.slug}><Link to={`/programs#${p.slug}`}>{p.name}</Link></li>)}</ul></div>
        <div><b>Reach us</b><ul className="mt-2 space-y-1.5">
          <li>{site.contactEmail ? <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> : "Contact email not yet published"}</li>
          {site.social.map((s) => <li key={s.url}><a href={s.url}>{s.label}</a></li>)}</ul></div>
      </div>
      <p className="mt-10 text-sm text-[#999]">© 2026 {site.name} community. {site.affiliation}</p>
    </footer>
  );
}
