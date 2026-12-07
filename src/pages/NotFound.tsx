import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { usePageMeta } from "@/hooks/usePageMeta";

export default function NotFound() {
  usePageMeta({
    title: "Page not found | Mahesh Dhole",
    description: "This page doesn't exist or has moved.",
    path: "/404",
  });
  // Unknown URLs are served with status 200 by the SPA fallback: keep them out of search results.
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex";
    document.head.append(meta);
    return () => meta.remove();
  }, []);
  return (
    <section aria-labelledby="nf-title" className="shell flex min-h-[80svh] flex-col justify-center pt-[var(--header-h)]">
      <p className="eyebrow"><b>404</b> <span aria-hidden="true">/</span> Not found</p>
      <h1 id="nf-title" className="h-display mt-6 max-w-[14ch]">This page doesn't exist.</h1>
      <p className="lede mt-6">It may have moved, or the link may be mistyped.</p>
      <div className="mt-10">
        <Link to="/" className="btn btn-primary"><ArrowLeft size={18} aria-hidden="true" /> Back to the homepage</Link>
      </div>
    </section>
  );
}
