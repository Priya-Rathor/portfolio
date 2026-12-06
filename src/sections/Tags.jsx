export default function Tags({ items }) {
  return (
    <ul className="mt-3 flex flex-wrap" aria-label="Technologies used">
      {items.map((t) => (
        <li key={t} className="mr-1.5 mt-2">
          <span className="flex items-center rounded-full bg-accent/10 px-3 py-1 text-xs font-medium leading-5 text-accent">{t}</span>
        </li>
      ))}
    </ul>
  );
}
