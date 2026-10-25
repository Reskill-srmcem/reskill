import { useEffect } from "react";
import { site } from "@/data/site";
export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    document.title = title === site.name ? title : `${title} · ${site.name}`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    document.querySelector('meta[property="og:title"]')?.setAttribute("content", title);
    document.querySelector('meta[property="og:description"]')?.setAttribute("content", description);
    // Canonical is only written when a production base URL is configured.
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (site.baseUrl) {
      if (!link) { link = document.createElement("link"); link.rel = "canonical"; document.head.appendChild(link); }
      link.href = site.baseUrl + location.pathname;
    } else link?.remove();
  }, [title, description]);
}
