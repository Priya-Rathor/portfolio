import { pipeline } from "../data";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="night mt-24 py-24 md:mt-32 md:py-32">
      <div className="wrap">
        <Reveal className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <div className="label mb-4">01 · In production</div>
            <h2 className="section-title max-w-[720px]">
              The thing I'm proudest of runs <em>every day</em> and nobody outside the company can see it.
            </h2>
          </div>
        </Reveal>

        <Reveal className="grid gap-10 md:grid-cols-[1fr_1.1fr] md:gap-16">
          <div>
            <h3 className="serif text-[30px] font-medium leading-tight">Recruitment automation at WebBee</h3>
            <p className="label mt-2">Internal tool · private repo · 2026</p>
            <p className="mt-6 text-[17px] leading-relaxed text-[#cfc6b8]">
              Our recruiters used to read every resume and chase every candidate by hand. I built
              the system that does the first pass for them. An LLM scores each applicant against
              the job using vector search and writes down <span className="text-white">why</span>,
              so a recruiter can overrule it in seconds. A voice agent runs the first screening
              call, and an auto-scored test covers the technical round.
            </p>
            <p className="mt-4 text-[17px] leading-relaxed text-[#cfc6b8]">
              The hard part wasn't the model. It was making scores people trust, calls that
              don't sound robotic, and a pipeline that doesn't fall over when a big batch of applications
              lands at once.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["LangChain", "Vector DB", "STT + TTS", "FastAPI", "n8n", "Webhooks"].map((t) => (
                <span key={t} className="chip !border-[color:var(--night-line)] !bg-[color:var(--night-2)] !text-[#d9d0c2]">
                  {t}
                </span>
              ))}
            </div>
            <div className="mt-10 flex items-baseline gap-4 border-t pt-6" style={{ borderColor: "var(--night-line)" }}>
              <span className="serif text-[56px] font-medium leading-none" style={{ color: "#f0a07e" }}>~70%</span>
              <span className="max-w-[220px] text-[15px] text-[#cfc6b8]">less manual work for the hiring team</span>
            </div>
          </div>

          <ol className="relative m-0 list-none p-0">
            <span className="absolute bottom-6 left-[15px] top-6 w-px" style={{ background: "var(--night-line)" }} aria-hidden />
            {pipeline.map((p, i) => (
              <li key={p.step} className="relative flex gap-5 py-3">
                <span
                  className="mono relative z-10 grid h-8 w-8 shrink-0 place-items-center rounded-full text-xs"
                  style={{
                    background: i === pipeline.length - 1 ? "#f0a07e" : "var(--night-2)",
                    color: i === pipeline.length - 1 ? "var(--night)" : "#d9d0c2",
                    border: "1px solid var(--night-line)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="flex-1 rounded-xl border px-5 py-3.5" style={{ borderColor: "var(--night-line)", background: "var(--night-2)" }}>
                  <div className="font-medium text-white">{p.step}</div>
                  <div className="text-[15px] text-[#a39a8b]">{p.note}</div>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className="mt-20 grid gap-6 md:grid-cols-2">
          <Reveal className="rounded-2xl border p-7 md:p-8" style={{ borderColor: "var(--night-line)", background: "var(--night-2)" }}>
            <p className="label">OMR India · 2024–25</p>
            <h3 className="serif mt-3 text-[26px] font-medium">RAG services that stayed up</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-[#cfc6b8]">
              Search over large document sets in under a second, built on LangChain, FAISS and
              Weaviate. Every chain traced in LangSmith, four services on AWS behind FastAPI and
              Docker, and 99%+ uptime.
            </p>
          </Reveal>
          <Reveal delay={100} className="rounded-2xl border p-7 md:p-8" style={{ borderColor: "var(--night-line)", background: "var(--night-2)" }}>
            <p className="label">Side project · not public yet</p>
            <h3 className="serif mt-3 text-[26px] font-medium">QRT Studio</h3>
            <p className="mt-3 text-[16px] leading-relaxed text-[#cfc6b8]">
              Text-to-video and text-to-image on self-hosted LTX-2 and FLUX, with a local
              Mistral-7B that turns a rough idea into a shot-by-shot script. Getting it to fit
              cut GPU memory by about 35%, and video work now takes roughly 80% less time.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
