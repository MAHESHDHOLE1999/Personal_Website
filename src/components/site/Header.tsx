import { useEffect, useRef, useState } from "react";
import { sections } from "@/data/portfolio";

export default function Header() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -54% 0px" },
    );
    ["home", ...sections.map((s) => s.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    const wide = matchMedia("(min-width: 760px)");
    const closeWhenWide = () => {
      if (wide.matches) menu.current?.close();
    };
    wide.addEventListener("change", closeWhenWide);
    return () => {
      io.disconnect();
      wide.removeEventListener("change", closeWhenWide);
    };
  }, []);

  const links = sections.map((s) => (
    <a
      key={s.id}
      href={`#${s.id}`}
      aria-current={active === s.id ? "location" : undefined}
      onClick={() => menu.current?.close()}
    >
      {s.label}
    </a>
  ));

  return (
    <header className="site-header">
      <a className="skip" href="#work">Skip to content</a>
      <div className="header-row">
        <a className="wordmark" href="#home">Mahesh Dhole</a>
        <nav className="nav-wide" aria-label="Main">{links}</nav>
        <button
          className="menu-button"
          type="button"
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => {
            menu.current?.showModal();
            setOpen(true);
          }}
        >
          Menu
        </button>
      </div>
      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <button type="button" className="menu-button" onClick={() => menu.current?.close()}>Close</button>
        <nav aria-label="Mobile">{links}</nav>
      </dialog>
    </header>
  );
}
