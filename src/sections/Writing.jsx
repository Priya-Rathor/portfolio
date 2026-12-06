import { posts, profile } from "../data";
import Section from "./Section";
import { ArrowUpRight } from "./Icons";

export default function Writing() {
  return (
    <Section id="writing" label="Writing">
      <p className="mb-8 text-sm">
        I post on LinkedIn every so often, mostly the fundamentals people skip when they jump
        straight to LLMs.
      </p>
      <ul className="group/list">
        {posts.map((p) => (
          <li key={p.title} className="mb-10">
            <div className="card group relative grid sm:grid-cols-8 sm:gap-8 md:gap-4">
              <div className="card-bg" />
              <p className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-muted sm:col-span-2">{p.tag}</p>
              <h3 className="z-10 sm:col-span-6">
                <a
                  className="inline-flex items-baseline font-medium leading-tight text-ink hover:text-accent focus-visible:text-accent"
                  href={profile.posts}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                  <span>{p.title} <ArrowUpRight className="ml-0.5" /></span>
                </a>
              </h3>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
