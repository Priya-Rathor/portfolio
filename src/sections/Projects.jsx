import { featured } from "../data";
import Section from "./Section";
import Tags from "./Tags";
import { ArrowUpRight, ArrowRight } from "./Icons";

export default function Projects() {
  return (
    <Section id="projects" label="Projects">
      <ul className="group/list">
        {featured.map((p) => (
          <li key={p.name} className="mb-12">
            <div className="card group relative grid gap-4 pb-1 sm:grid-cols-8 sm:gap-8 md:gap-4">
              <div className="card-bg" />
              <div className="z-10 sm:order-2 sm:col-span-6">
                <h3>
                  <a
                    className="inline-flex items-baseline font-medium leading-tight text-ink hover:text-accent focus-visible:text-accent"
                    href={p.live || p.code}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                    <span>{p.name}</span>
                    <ArrowUpRight className="ml-1 translate-y-px" />
                  </a>
                </h3>
                <p className="mt-2 text-sm leading-normal">{p.text}</p>
                <div className="relative z-20 mt-2 flex gap-4 text-sm font-medium">
                  <a href={p.code} target="_blank" rel="noreferrer" className="text-ink/80 hover:text-accent">Code</a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="text-ink/80 hover:text-accent">Live demo</a>
                  )}
                </div>
                <Tags items={p.tech} />
              </div>
              <img
                src={p.image}
                alt=""
                loading="lazy"
                width="200"
                height="100"
                className="z-10 aspect-[2/1] w-full max-w-[200px] rounded border-2 border-ink/10 object-cover transition group-hover:border-ink/30 sm:order-1 sm:col-span-2 sm:translate-y-1"
              />
            </div>
          </li>
        ))}
      </ul>
      <a className="group inline-flex items-center font-semibold leading-tight text-ink" href="/archive">
        <span className="border-b border-transparent pb-px transition group-hover:border-accent">View full project archive</span>
        <ArrowRight />
      </a>
    </Section>
  );
}
