import { useEffect } from "react";
import { site } from "@/data/site";

type Meta = { title: string; description: string; path: string };

const setMeta = (selector: string, attr: "content" | "href", value: string) => {
  document.head.querySelector(selector)?.setAttribute(attr, value);
};

/** Keeps the title, description, canonical URL and social tags in step with the current page. */
export function usePageMeta({ title, description, path }: Meta) {
  useEffect(() => {
    const url = `${site.url}${path}`;
    document.title = title;
    setMeta('meta[name="description"]', "content", description);
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", url);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);
}
