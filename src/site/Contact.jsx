import { useState } from "react";
import { links } from "../data";
import Reveal from "./Reveal";

// Web3Forms public access key (same one the old site used).
const WEB3FORMS_KEY = "34b41a78-31c3-41da-9bef-9d070def7bae";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [state, setState] = useState({ kind: "idle", text: "" });

  const update = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function submit(e) {
    e.preventDefault();
    if (!form.name.trim() || !/\S+@\S+\.\S+/.test(form.email) || !form.message.trim()) {
      setState({ kind: "error", text: "I'll need your name, an email I can reply to, and a message." });
      return;
    }
    setState({ kind: "sending", text: "Sending…" });
    const body = new FormData();
    body.append("access_key", WEB3FORMS_KEY);
    body.append("subject", `Portfolio message from ${form.name}`);
    body.append("from_name", "priya portfolio");
    body.append("name", form.name);
    body.append("email", form.email);
    body.append("message", form.message);
    try {
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setForm({ name: "", email: "", message: "" });
        setState({ kind: "ok", text: "Got it, thank you. I usually reply within a day or two." });
      } else {
        setState({ kind: "error", text: data.message || "That didn't go through. Email me directly instead?" });
      }
    } catch {
      setState({ kind: "error", text: "That didn't go through. Email me directly instead?" });
    }
  }

  return (
    <section id="contact" className="pb-16 pt-24 md:pt-32">
      <div className="wrap">
        <div className="grid gap-14 md:grid-cols-[1.1fr_1fr] md:gap-20">
          <Reveal>
            <div className="label mb-4">05 · Get in touch</div>
            <h2 className="section-title">
              Got a process that eats <em>four hours</em> a day?
            </h2>
            <p className="mt-6 max-w-[480px] text-[18px] leading-relaxed" style={{ color: "var(--ink-2)" }}>
              Tell me about it. I'm open to full-time roles, and to freelance or contract work if
              the problem is a good one. Remote, hybrid or on-site in India all work for me.
            </p>

            <div className="mt-10 space-y-4 text-[17px]">
              <a href={`mailto:${links.email}`} className="serif block text-[26px] no-underline sm:text-[30px]">
                <span className="ink-link">{links.email}</span>
              </a>
              <div className="flex flex-wrap gap-x-6 gap-y-2 pt-2 text-[15px] font-medium">
                <a href={links.linkedin} target="_blank" rel="noreferrer" className="ink-link">LinkedIn ↗</a>
                <a href={links.github} target="_blank" rel="noreferrer" className="ink-link">GitHub ↗</a>
                <a href={links.resume} target="_blank" rel="noreferrer" className="ink-link">Resume ↗</a>
              </div>
              <p className="pt-2 text-sm" style={{ color: "var(--ink-3)" }}>
                Based in Agra, India · IST (UTC+5:30)
              </p>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8" noValidate>
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-medium">Your name</label>
                <input id="name" className="field" value={form.name} onChange={update("name")} autoComplete="name" />
              </div>
              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium">Email</label>
                <input id="email" type="email" className="field" value={form.email} onChange={update("email")} autoComplete="email" />
              </div>
              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-medium">What are you working on?</label>
                <textarea
                  id="message"
                  rows={5}
                  className="field resize-y"
                  value={form.message}
                  onChange={update("message")}
                  placeholder="A few lines is plenty."
                />
              </div>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <button type="submit" className="btn btn-dark" disabled={state.kind === "sending"}>
                  {state.kind === "sending" ? "Sending…" : "Send message"}
                </button>
                {state.text && state.kind !== "sending" && (
                  <span
                    role="status"
                    className="text-sm"
                    style={{ color: state.kind === "ok" ? "var(--leaf)" : "var(--accent)" }}
                  >
                    {state.text}
                  </span>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
