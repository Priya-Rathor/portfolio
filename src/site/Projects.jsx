import { useMemo, useState } from "react";
import { featured, more, filters, links } from "../data";
import Reveal from "./Reveal";

function Arrow() {
  return <span aria-hidden className="inline-block transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">↗</span>;
}

function FeaturedCard({ p, i }) {
  return (
    <Reveal delay={(i % 2) * 90} className="card group flex flex-col p-7 transition-shadow duration-300 hover:shadow-[0_24px_50px_-30px_rgba(29,27,24,0.45)]">
      <div className="flex items-start justify-between gap-4">
        <div>
          <div className="label">{p.kind}</div>
          <h3 className="serif mt-2 text-[28px] font-medium leading-tight">{p.name}</h3>
        </div>
        {p.live && (
          <span className="mono shrink-0 rounded-full px-2.5 py-1 text-[11px]" style={{ background: "#dfeee7", color: "var(--leaf)" }}>
            live
          </span>
        )}
      </div>
      <p className="mt-4 flex-1 text-[16px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
        {p.blurb}
      </p>
      <div className="mt-6 flex flex-wrap gap-1.5">
        {p.stack.map((s) => (
          <span key={s} className="chip">{s}</span>
        ))}
      </div>
      <div className="mt-6 flex gap-5 border-t pt-5 text-[15px] font-medium" style={{ borderColor: "var(--line)" }}>
        <a href={p.code} target="_blank" rel="noreferrer" className="group ink-link">
          Code <Arrow />
        </a>
        {p.live && (
          <a href={p.live} target="_blank" rel="noreferrer" className="group ink-link">
            Try it <Arrow />
          </a>
        )}
      </div>
    </Reveal>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState("All");

  const shownFeatured = useMemo(
    () => featured.filter((p) => filter === "All" || p.tags.includes(filter)),
    [filter]
  );
  const shownMore = useMemo(
    () => more.filter((p) => filter === "All" || p.tags.includes(filter)),
    [filter]
  );

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="wrap">
        <Reveal className="mb-12 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <div className="label mb-4">02 · Things you can open</div>
            <h2 className="section-title max-w-[640px]">
              Side projects, hackathons and <em>late nights</em>.
            </h2>
            <p className="mt-5 max-w-[560px]" style={{ color: "var(--ink-2)" }}>
              Most of these started as "I wonder if I can…". All the code is on GitHub, and the
              ones marked live you can try right now.
            </p>
          </div>
        </Reveal>

        <div className="mb-10 flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
          {filters.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className="rounded-full border px-4 py-1.5 text-sm transition-colors"
                style={{
                  borderColor: active ? "var(--ink)" : "var(--line)",
                  background: active ? "var(--ink)" : "transparent",
                  color: active ? "var(--paper)" : "var(--ink)",
                }}
              >
                {f}
              </button>
            );
          })}
        </div>

        {shownFeatured.length > 0 && (
          <div className="grid gap-6 md:grid-cols-2">
            {shownFeatured.map((p, i) => (
              <FeaturedCard key={p.name} p={p} i={i} />
            ))}
          </div>
        )}

        {shownMore.length > 0 && (
          <div className="mt-16">
            <div className="mb-4 flex items-baseline justify-between">
              <h3 className="serif text-[26px] font-medium">More from the workbench</h3>
              <span className="label">{shownMore.length} repos</span>
            </div>
            <ul className="m-0 grid list-none gap-x-10 p-0 md:grid-cols-2">
              {shownMore.map((p) => (
                <li key={p.name} className="border-t" style={{ borderColor: "var(--line)" }}>
                  <a
                    href={p.live || p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-4 py-4 no-underline"
                  >
                    <span>
                      <span className="font-medium transition-colors group-hover:text-[color:var(--accent)]">{p.name}</span>
                      {p.live && (
                        <span className="mono ml-2 rounded-full px-2 py-0.5 text-[10px]" style={{ background: "#dfeee7", color: "var(--leaf)" }}>
                          live
                        </span>
                      )}
                      <span className="mt-0.5 block text-[15px] leading-snug" style={{ color: "var(--ink-2)" }}>
                        {p.line}
                      </span>
                    </span>
                    <span className="mt-0.5 text-lg" style={{ color: "var(--ink-3)" }}>
                      <Arrow />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        <Reveal className="mt-14 text-center">
          <a href={links.github} target="_blank" rel="noreferrer" className="btn btn-line">
            Everything else is on GitHub ↗
          </a>
        </Reveal>
      </div>
    </section>
  );
}
