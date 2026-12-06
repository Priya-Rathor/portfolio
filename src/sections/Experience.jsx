import { jobs, profile } from "../data";
import Section from "./Section";
import { ArrowUpRight } from "./Icons";
import Tags from "./Tags";

export default function Experience() {
  return (
    <Section id="experience" label="Experience">
      <ol className="group/list">
        {jobs.map((j) => (
          <li key={j.company} className="mb-12">
            <div className="card group relative grid pb-1 sm:grid-cols-8 sm:gap-8 md:gap-4">
              <div className="card-bg" />
              <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:col-span-2" aria-label={j.when}>
                {j.when}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-ink">
                  <span className="group-hover:text-accent">{j.role} · {j.company}</span>
                  <span className="block text-sm font-normal text-muted">{j.place}</span>
                </h3>
                <p className="mt-2 text-sm leading-normal">{j.text}</p>
                <Tags items={j.tech} />
              </div>
            </div>
          </li>
        ))}
      </ol>
      <a
        className="group inline-flex items-baseline font-semibold leading-tight text-ink"
        href={profile.resume}
        target="_blank"
        rel="noreferrer"
      >
        <span className="border-b border-transparent pb-px transition group-hover:border-accent">View full résumé</span>
        <ArrowUpRight className="ml-1" />
      </a>
    </Section>
  );
}
