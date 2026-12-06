import { links, numbers } from "../data";
import Reveal from "./Reveal";

export default function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-[120px] md:pt-[150px]">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.35fr_1fr]">
        <div>
          <Reveal>
            <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border px-3.5 py-1.5 text-sm" style={{ borderColor: "var(--line)", background: "var(--card)" }}>
              <span className="dot-live" />
              Open to full-time, freelance and contract work
            </div>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="serif text-[44px] font-medium leading-[1.02] sm:text-[60px] md:text-[72px]">
              I build AI that takes the <em className="italic" style={{ color: "var(--accent)" }}>boring</em> work off people's plates.
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-[560px] text-[19px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Hi, I'm Priya. I'm a GenAI engineer at WebBee Global in Agra. For the last two
              years I've been building RAG pipelines, agents and voice bots that real teams
              open every morning, not demos that live in a notebook.
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap gap-3">
              <a href="#work" className="btn btn-dark">
                See what I've built <span aria-hidden>↓</span>
              </a>
              <a href={`mailto:${links.email}`} className="btn btn-line">
                Say hello
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal delay={200} className="relative mx-auto w-full max-w-[300px] md:max-w-[360px]">
          <figure
            className="card relative rotate-[2.5deg] p-3 pb-5 shadow-[0_30px_60px_-30px_rgba(29,27,24,0.45)] transition-transform duration-500 hover:rotate-0"
          >
            <img
              src={links.avatar}
              alt="Priya Rathor"
              width="480"
              height="480"
              className="aspect-square w-full rounded-[12px] object-cover"
              style={{ background: "var(--paper-2)" }}
            />
            <figcaption className="serif mt-4 text-center text-[22px] italic" style={{ color: "var(--ink-2)" }}>
              Agra, usually with chai
            </figcaption>
          </figure>

          <div
            className="card relative mx-auto mt-6 w-[260px] -rotate-[2deg] p-4 text-sm shadow-[0_20px_40px_-25px_rgba(29,27,24,0.5)] md:absolute md:-left-20 md:-top-12 md:mt-0 md:w-[230px] md:-rotate-[4deg]"
          >
            <div className="label mb-1.5">Right now</div>
            Building the hiring pipeline at WebBee: resume scoring, voice interviews, the lot.
          </div>
        </Reveal>
      </div>

      <div className="wrap mt-24 md:mt-28">
        <hr className="rule" />
        <div className="grid grid-cols-2 md:grid-cols-4">
          {numbers.map((n, i) => (
            <Reveal
              key={n.value}
              delay={i * 70}
              className="border-b py-7 pr-4 md:border-b-0 md:py-9"
              style={{ borderColor: "var(--line)" }}
            >
              <div className="serif text-[40px] font-medium leading-none md:text-[48px]">{n.value}</div>
              <div className="mt-3 max-w-[220px] text-[15px] leading-snug" style={{ color: "var(--ink-2)" }}>
                {n.label}
              </div>
            </Reveal>
          ))}
        </div>
        <hr className="rule" />
      </div>
    </section>
  );
}
