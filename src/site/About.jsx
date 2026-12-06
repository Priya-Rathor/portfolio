import { toolkit, quirks, education, certs, posts, links } from "../data";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="py-24 md:py-32">
      <div className="wrap">
        <div className="grid gap-14 md:grid-cols-[1fr_1fr] md:gap-20">
          <Reveal>
            <div className="label mb-4">04 · A bit about me</div>
            <h2 className="section-title">
              Maths first, <em>code</em> second.
            </h2>
            <div className="mt-7 space-y-4 text-[17px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              <p>
                I studied maths at DBRAU before doing my MCA at AKTU, and I think that's why I
                still like problems with a right answer. Grading a student's answer. Ranking
                a resume against a job. Finding the one paragraph in a 300-page document that
                actually answers the question.
              </p>
              <p>
                The work I enjoy most starts with someone saying "this eats four hours of my
                day". I'd rather build something small that a team uses every morning than
                something clever that only works in a demo.
              </p>
              <p>
                Outside of work I write on LinkedIn about what I'm learning, mostly the
                fundamentals that people skip when they jump straight to LLMs.
              </p>
            </div>

            <div className="card mt-10 p-6">
              <div className="label mb-3">Known bugs</div>
              <ul className="m-0 list-none space-y-2.5 p-0">
                {quirks.map((q) => (
                  <li key={q} className="flex gap-3 text-[16px]">
                    <span className="mono text-sm" style={{ color: "var(--accent)" }}>!</span>
                    {q}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="label mb-5">What I reach for</div>
            <dl className="m-0">
              {toolkit.map((t) => (
                <div key={t.group} className="grid grid-cols-[150px_1fr] gap-4 border-t py-3.5 sm:grid-cols-[190px_1fr]" style={{ borderColor: "var(--line)" }}>
                  <dt className="font-medium">{t.group}</dt>
                  <dd className="m-0 text-[16px]" style={{ color: "var(--ink-2)" }}>{t.items}</dd>
                </div>
              ))}
            </dl>

            <div className="label mb-4 mt-12">Education</div>
            {education.map((e) => (
              <div key={e.title} className="flex items-baseline justify-between gap-4 border-t py-3.5" style={{ borderColor: "var(--line)" }}>
                <div>
                  <span className="font-medium">{e.title}</span>
                  <span style={{ color: "var(--ink-2)" }}> · {e.place}</span>
                </div>
                {e.detail && <span className="mono text-sm" style={{ color: "var(--ink-3)" }}>{e.detail}</span>}
              </div>
            ))}

            <div className="label mb-4 mt-10">Certificates</div>
            <ul className="m-0 list-none p-0">
              {certs.map((c) => (
                <li key={c} className="border-t py-3 text-[16px]" style={{ borderColor: "var(--line)", color: "var(--ink-2)" }}>
                  {c}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal className="mt-24">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="label mb-3">Writing</div>
              <h3 className="serif text-[34px] font-medium leading-tight">Recent posts on LinkedIn</h3>
            </div>
            <a href={links.linkedinPosts} target="_blank" rel="noreferrer" className="ink-link text-[15px] font-medium">
              Read them all ↗
            </a>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {posts.map((p, i) => (
              <a
                key={p.title}
                href={links.linkedinPosts}
                target="_blank"
                rel="noreferrer"
                className="card group block p-6 no-underline transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="mono text-xs" style={{ color: "var(--ink-3)" }}>Post {String(i + 1).padStart(2, "0")}</div>
                <div className="serif mt-3 text-[21px] font-medium leading-snug group-hover:text-[color:var(--accent)]">{p.title}</div>
                <p className="mt-3 text-[15px] leading-snug" style={{ color: "var(--ink-2)" }}>{p.line}</p>
              </a>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
