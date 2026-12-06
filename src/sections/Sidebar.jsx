import { useEffect, useState } from "react";
import { profile } from "../data";
import { GitHub, LinkedIn, Mail, Doc } from "./Icons";

const sections = [
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["writing", "Writing"],
];

function useActiveSection() {
  const [active, setActive] = useState("about");
  useEffect(() => {
    const els = sections.map(([id]) => document.getElementById(id)).filter(Boolean);
    const onScroll = () => {
      const y = window.scrollY + window.innerHeight * 0.35;
      let current = els[0]?.id;
      for (const el of els) if (el.offsetTop <= y) current = el.id;
      if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) current = els[els.length - 1]?.id;
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return active;
}

export default function Sidebar() {
  const active = useActiveSection();

  return (
    <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">
          <a href="/">{profile.name}</a>
        </h1>
        <h2 className="mt-3 text-lg font-medium tracking-tight text-ink sm:text-xl">{profile.title}</h2>
        <p className="mt-4 max-w-xs leading-normal">{profile.tagline}</p>

        <a
          href={`mailto:${profile.email}`}
          className="mt-6 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent transition-colors hover:bg-accent/20"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to full-time and freelance work
        </a>

        <nav className="nav hidden lg:block" aria-label="In-page jump links">
          <ul className="mt-16 w-max">
            {sections.map(([id, label]) => {
              const on = active === id;
              return (
                <li key={id}>
                  <a className={`group flex items-center py-3 ${on ? "active" : ""}`} href={`#${id}`}>
                    <span
                      className={`mr-4 h-px transition-all motion-reduce:transition-none ${
                        on ? "w-16 bg-ink" : "w-8 bg-muted group-hover:w-16 group-hover:bg-ink"
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        on ? "text-ink" : "text-muted group-hover:text-ink"
                      }`}
                    >
                      {label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <ul className="ml-1 mt-8 flex items-center gap-5" aria-label="Social media">
        {[
          [profile.github, "GitHub", <GitHub key="g" />],
          [profile.linkedin, "LinkedIn", <LinkedIn key="l" />],
          [`mailto:${profile.email}`, "Email", <Mail key="m" />],
          [profile.resume, "Resume", <Doc key="d" />],
        ].map(([href, label, icon]) => (
          <li key={label}>
            <a
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noreferrer"
              className="block transition-colors hover:text-ink"
              aria-label={label}
              title={label}
            >
              {icon}
            </a>
          </li>
        ))}
      </ul>
    </header>
  );
}
