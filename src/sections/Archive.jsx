import { archive, profile } from "../data";
import { ArrowUpRight } from "./Icons";

export default function Archive() {
  return (
    <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-24 lg:py-24">
      <a href="/" className="group mb-2 inline-flex items-center font-semibold leading-tight text-accent">
        <span className="mr-1 inline-block transition-transform group-hover:-translate-x-2 motion-reduce:transition-none">←</span>
        {profile.name}
      </a>
      <h1 className="text-4xl font-bold tracking-tight text-ink sm:text-5xl">All projects</h1>
      <p className="mt-4 max-w-xl">
        Everything I've built that's worth a look, newest first. Two of them are private, so you'll
        only find them here and on my résumé.
      </p>

      <table className="mt-12 w-full border-collapse text-left">
        <thead className="sticky top-0 z-10 border-b border-ink/10 bg-navy/75 px-6 py-5 backdrop-blur">
          <tr>
            <th className="py-4 pr-8 text-sm font-semibold text-ink">Year</th>
            <th className="py-4 pr-8 text-sm font-semibold text-ink">Project</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-ink lg:table-cell">Made at</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-ink lg:table-cell">Built with</th>
            <th className="hidden py-4 pr-8 text-sm font-semibold text-ink sm:table-cell">Link</th>
          </tr>
        </thead>
        <tbody>
          {archive.map((p) => {
            const href = p.live || p.code;
            return (
              <tr key={p.name} className="border-b border-ink/10 last:border-none">
                <td className="py-4 pr-4 align-top text-sm">{p.year}</td>
                <td className="py-4 pr-4 align-top font-semibold leading-snug text-ink">
                  <span className="hidden sm:inline">{p.name}</span>
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-baseline hover:text-accent sm:hidden">
                      {p.name} <ArrowUpRight className="ml-1" />
                    </a>
                  ) : (
                    <span className="sm:hidden">{p.name}</span>
                  )}
                </td>
                <td className="hidden py-4 pr-4 align-top text-sm lg:table-cell">{p.made}</td>
                <td className="hidden py-4 pr-4 align-top lg:table-cell">
                  <ul className="flex -translate-y-1.5 flex-wrap">
                    {p.tech.map((t) => (
                      <li key={t} className="my-1 mr-1.5">
                        <span className="flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium leading-5 text-accent">{t}</span>
                      </li>
                    ))}
                  </ul>
                </td>
                <td className="hidden py-4 align-top sm:table-cell">
                  {href ? (
                    <a href={href} target="_blank" rel="noreferrer" className="group inline-flex items-baseline text-sm font-medium hover:text-accent">
                      {p.live ? "Live demo" : "GitHub"} <ArrowUpRight className="ml-1" />
                    </a>
                  ) : (
                    <span className="text-sm text-muted">Private</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
