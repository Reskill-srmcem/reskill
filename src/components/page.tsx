import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
export const PageHead = ({ label, a, b, text, h1 }: { label: string; a: string; b: string; text?: string; h1?: boolean }) => (
  <section className="section">
    <p className="label">{label}</p>
    <h1 className="display mt-5">{a}<br />{b}</h1>
    {text && <p className="lead">{text}</p>}
  </section>
);
export const CTA = ({ title = "Your next chapter starts here." }: { title?: string }) => (
  <section className="dark section bg-ink text-paper">
    <h2 className="headline">{title}</h2>
    <p className="lead">Learn something difficult. Build something useful. Meet people who challenge you to do better.</p>
    <div className="mt-8 flex flex-wrap gap-3.5">
      <Button asChild variant="pink"><Link to="/events">Explore upcoming events</Link></Button>
      <Button asChild variant="outline"><Link to="/contact">Get in touch</Link></Button>
    </div>
  </section>
);
