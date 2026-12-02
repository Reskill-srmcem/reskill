import { useEffect } from "react";
import { site } from "@/data/site";

function setMetaContent(selector: string, content: string) {
  document.querySelector(selector)?.setAttribute("content", content);
}

export function usePageMeta(title: string, description: string) {
  useEffect(() => {
    const fullTitle = title === site.name ? title : `${title} · ${site.name}`;
    document.title = fullTitle;
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:title"]', title);
    setMetaContent('meta[name="twitter:description"]', description);

    // Canonical & absolute OG URLs are only written when a production base URL is configured.
    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (site.baseUrl) {
      const canonicalHref = site.baseUrl + location.pathname;
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonicalHref;

      if (!ogUrl) {
        ogUrl = document.createElement("meta");
        ogUrl.setAttribute("property", "og:url");
        document.head.appendChild(ogUrl);
      }
      ogUrl.content = canonicalHref;

      const absImg = `${site.baseUrl}/media/posters/cyber-network.jpg`;
      setMetaContent('meta[property="og:image"]', absImg);
      setMetaContent('meta[name="twitter:image"]', absImg);
    } else {
      link?.remove();
      ogUrl?.remove();
      setMetaContent('meta[property="og:image"]', "/media/posters/cyber-network.jpg");
      setMetaContent('meta[name="twitter:image"]', "/media/posters/cyber-network.jpg");
    }
  }, [title, description]);
}
