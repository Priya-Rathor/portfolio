import { useEffect, useState } from "react";
import { links } from "../data";

const items = [
  ["Work", "#work"],
  ["Projects", "#projects"],
  ["Experience", "#experience"],
  ["About", "#about"],
  ["Contact", "#contact"],
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className="fixed inset-x-0 top-0 z-50 transition-all duration-300"
      style={{
        background: scrolled || open ? "rgba(244,239,230,0.92)" : "transparent",
        backdropFilter: scrolled || open ? "blur(10px)" : "none",
        borderBottom: scrolled ? "1px solid var(--line)" : "1px solid transparent",
      }}
    >
      <nav className="wrap flex h-[68px] items-center justify-between">
        <a href="#top" className="flex items-center gap-2 no-underline" onClick={() => setOpen(false)}>
          <span
            className="serif grid h-9 w-9 place-items-center rounded-full text-[17px] font-semibold"
            style={{ background: "var(--ink)", color: "var(--paper)" }}
          >
            pr
          </span>
          <span className="font-medium tracking-tight">Priya Rathor</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {items.map(([label, href]) => (
            <a key={href} href={href} className="text-[15px] no-underline transition-colors hover:text-[color:var(--accent)]">
              {label}
            </a>
          ))}
          <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-dark !py-2 !px-4 text-sm">
            Resume
          </a>
        </div>

        <button
          className="md:hidden rounded-full border px-4 py-1.5 text-sm"
          style={{ borderColor: "var(--ink)" }}
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label="Menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </nav>

      {open && (
        <div className="wrap pb-6 md:hidden">
          <div className="flex flex-col gap-1 border-t pt-4" style={{ borderColor: "var(--line)" }}>
            {items.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="serif py-2 text-3xl no-underline"
              >
                {label}
              </a>
            ))}
            <a href={links.resume} target="_blank" rel="noreferrer" className="btn btn-dark mt-3 self-start">
              Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
