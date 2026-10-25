import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { usePageMeta } from "@/lib/meta";
export default function NotFoundPage() {
  usePageMeta("Page not found", "This page does not exist.");
  return <section className="section"><h1 className="display">Page not<br />found.</h1><p className="lead">That address doesn't lead anywhere. Head back to the start.</p><Button asChild className="mt-8"><Link to="/">Back to home</Link></Button></section>;
}
