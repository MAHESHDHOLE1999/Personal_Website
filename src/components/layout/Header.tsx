import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import gsap from "gsap";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { nav, site } from "@/data/site";
import { cn } from "@/lib/utils";
import { EASE, prefersReducedMotion } from "@/lib/motion";

const navFor: Record<string, string> = { expertise: "work", process: "experience" };

export default function Header() {
  const { pathname } = useLocation();
  const home = pathname === "/";
  const [active, setActive] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const indicator = useRef<HTMLSpanElement>(null);
  const placed = useRef(false);
  const navigate = useNavigate();
  // Case studies belong to Work, so it stays lit there.
  const lit = home ? active : pathname.startsWith("/work/") ? "work" : null;

  // The accent line glides to the lit item. Measured from layout, so it follows font loading and resizes.
  useLayoutEffect(() => {
    const ul = list.current;
    const bar = indicator.current;
    if (!ul || !bar) return;
    const place = () => {
      const a = lit ? ul.querySelector<HTMLElement>(`[data-id="${lit}"]`) : null;
      if (!a) return void (bar.style.opacity = "0");
      const inset = 12; // matches the link's horizontal padding
      // The first placement jumps into position; after that it glides.
      if (!placed.current) bar.style.transition = "none";
      bar.style.opacity = "1";
      bar.style.transform = `translateX(${a.offsetLeft + inset}px) scaleX(${a.offsetWidth - inset * 2})`;
      if (!placed.current) {
        void bar.offsetWidth;
        bar.style.transition = "";
        placed.current = true;
      }
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(ul);
    return () => ro.disconnect();
  }, [lit]);

  // Background appears once the page moves under the header.
  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 8);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Active section: whichever section crosses the middle band of the viewport.
  // Sections without their own nav item light up the item they belong with.
  useEffect(() => {
    if (!home) return;
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(navFor[e.target.id] ?? e.target.id)),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    [...nav, { id: "expertise" }, { id: "process" }].forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [home]);

  // The full-screen menu is for small screens only.
  useEffect(() => {
    const wide = matchMedia("(min-width: 1024px)");
    const close = () => wide.matches && menu.current?.open && menu.current.close();
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);

  // The menu fades and its links rise in; closing fades out first. Reduced motion: instant.
  const openMenu = () => {
    const d = menu.current!;
    d.showModal();
    setOpen(true);
    if (prefersReducedMotion()) return;
    gsap.fromTo(d, { opacity: 0 }, { opacity: 1, duration: 0.35, ease: "power2.out" });
    gsap.fromTo(d.querySelectorAll("[data-menu-item]"), { y: 24, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: EASE, stagger: 0.04, delay: 0.05 });
  };
  const closeMenu = (then?: () => void) => {
    const d = menu.current!;
    const done = () => {
      d.close();
      gsap.set(d, { clearProps: "opacity" });
      then?.();
    };
    if (!d.open || prefersReducedMotion()) return done();
    gsap.to(d, { opacity: 0, duration: 0.22, ease: "power2.in", onComplete: done });
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        scrolled ? "border-line bg-bg/80 backdrop-blur-md" : "border-transparent bg-transparent",
      )}
    >
      <a
        href="#main"
        className="btn btn-primary fixed left-3 top-3 z-[60] -translate-y-24 focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="shell flex h-[var(--header-h)] items-center gap-6">
        <Link to="/#home" className="group mr-auto flex min-h-11 items-center gap-2 font-display">
          <span className="text-[1.05rem] font-semibold uppercase tracking-[0.08em]">Mahesh Dhole</span>
          <span className="hidden text-sm text-muted sm:inline">/ {site.role}</span>
          <span className="sr-only">(home)</span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul ref={list} className="relative flex items-center gap-1">
            {nav.map(({ id, label }) => {
              const current = home && active === id;
              return (
                <li key={id}>
                  <Link
                    to={`/#${id}`}
                    data-id={id}
                    aria-current={current ? "location" : undefined}
                    className={cn(
                      "nav-link relative inline-flex min-h-11 items-center px-3 font-display text-[0.9rem] transition-colors duration-300",
                      lit === id ? "text-fg" : "text-muted hover:text-fg",
                    )}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
            <span ref={indicator} className="nav-indicator" aria-hidden="true" />
          </ul>
        </nav>

        <Link to="/#contact" className="btn btn-primary hidden min-h-11 px-5 text-sm lg:inline-flex" data-magnetic>
          Let's Talk <ArrowUpRight size={16} aria-hidden="true" />
        </Link>

        <button
          type="button"
          className="btn btn-ghost min-h-11 px-4 text-sm lg:hidden"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={openMenu}
        >
          <Menu size={18} aria-hidden="true" /> Menu
        </button>
      </div>

      <dialog
        ref={menu}
        aria-label="Site menu"
        onClose={() => setOpen(false)}
        onCancel={(e) => {
          // Escape: animate out instead of vanishing.
          e.preventDefault();
          closeMenu();
        }}
        className="m-0 h-[100dvh] max-h-none w-full max-w-none bg-bg p-0 text-fg backdrop:bg-bg"
      >
        <div className="shell flex h-full flex-col pb-8">
          <div className="flex h-[var(--header-h)] items-center justify-between">
            <span className="font-display text-[1.05rem] font-semibold uppercase tracking-[0.08em]">Mahesh Dhole</span>
            <button type="button" className="btn btn-ghost min-h-11 px-4 text-sm" onClick={() => closeMenu()}>
              <X size={18} aria-hidden="true" /> Close
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 border-t border-line">
            <ul>
              {nav.map(({ id, label }, i) => (
                <li key={id} className="border-b border-line" data-menu-item>
                  <Link
                    to={`/#${id}`}
                    onClick={(e) => {
                      // Close first, then navigate: the page behind is inert while the menu is open,
                      // so focus can only move to the section once it has gone.
                      e.preventDefault();
                      closeMenu(() => navigate(`/#${id}`));
                    }}
                    aria-current={home && active === id ? "location" : undefined}
                    className="flex items-baseline gap-4 py-4 font-display text-[clamp(1.9rem,8vw,2.6rem)] font-medium tracking-tight aria-[current]:text-accent"
                  >
                    <span className="w-8 text-sm text-muted">0{i + 1}</span>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto pt-8" data-menu-item>
            <Link
              to="/#contact"
              onClick={(e) => {
                e.preventDefault();
                closeMenu(() => navigate("/#contact"));
              }}
              className="btn btn-primary w-full"
            >
              Let's Talk <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-muted">
              <span className="dot" aria-hidden="true" /> {site.availability}
            </p>
          </div>
        </div>
      </dialog>
    </header>
  );
}
