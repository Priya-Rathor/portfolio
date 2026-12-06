import { profile } from "../data";

export default function Footer() {
  return (
    <footer className="max-w-md pb-16 text-sm sm:pb-0">
      <p>
        Want to talk about a project or a role? Email me at{" "}
        <a href={`mailto:${profile.email}`} className="font-medium text-ink hover:text-accent">{profile.email}</a>.
        I usually reply within a day.
      </p>
      <p className="mt-4 text-muted">
        Built with React and Tailwind, deployed on Vercel. Layout loosely inspired by{" "}
        <a href="https://brittanychiang.com" target="_blank" rel="noreferrer" className="font-medium text-ink/80 hover:text-accent">Brittany Chiang</a>'s
        site.
      </p>
    </footer>
  );
}
