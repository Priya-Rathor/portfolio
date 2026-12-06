import { jobs } from "../data";
import Reveal from "./Reveal";

export default function Experience() {
  return (
    <section id="experience" className="grain border-y py-24 md:py-32" style={{ borderColor: "var(--line)", backgroundColor: "var(--paper-2)" }}>
      <div className="wrap">
        <Reveal className="mb-14">
          <div className="label mb-4">03 · Where I've worked</div>
          <h2 className="section-title max-w-[640px]">
            Two years, three teams, <em>one habit</em>: ship it, then measure it.
          </h2>
        </Reveal>

        <div>
          {jobs.map((j, i) => (
            <Reveal
              key={j.company}
              delay={i * 60}
              className="grid gap-4 border-t py-10 md:grid-cols-[240px_1fr] md:gap-12"
              style={{ borderColor: "var(--line)" }}
            >
              <div>
                <div className="mono text-sm" style={{ color: "var(--accent)" }}>{j.when}</div>
                <div className="mt-1 text-sm" style={{ color: "var(--ink-3)" }}>{j.where}</div>
              </div>
              <div>
                <h3 className="serif text-[28px] font-medium leading-tight">
                  {j.role} <span style={{ color: "var(--ink-3)" }}>at</span> {j.company}
                </h3>
                <p className="mt-2 italic" style={{ color: "var(--ink-2)" }}>{j.summary}</p>
                <ul className="mt-5 space-y-3 pl-0">
                  {j.points.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[16px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: "var(--accent)" }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
