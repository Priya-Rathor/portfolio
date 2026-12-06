import { links } from "../data";

export default function Footer() {
  return (
    <footer className="wrap pb-10 pt-6">
      <hr className="rule" />
      <div className="flex flex-col gap-3 pt-6 text-sm sm:flex-row sm:items-center sm:justify-between" style={{ color: "var(--ink-3)" }}>
        <span>Designed and built by Priya Rathor in Agra. Updated December 2026.</span>
        <span className="flex gap-5">
          <a href={links.github} target="_blank" rel="noreferrer" className="hover:text-[color:var(--ink)]">GitHub</a>
          <a href={links.linkedin} target="_blank" rel="noreferrer" className="hover:text-[color:var(--ink)]">LinkedIn</a>
          <a href="#top" className="hover:text-[color:var(--ink)]">Back to top ↑</a>
        </span>
      </div>
    </footer>
  );
}
