export default function Ticker({ items, label }: { items: string[]; label: string }) {
  const group = (hidden: boolean, k: number) => (
    <ul className="ticker-group" aria-hidden={hidden || undefined} key={k}>
      {items.map((t, i) => (
        <li key={i} className="ticker-item">
          {t}
        </li>
      ))}
    </ul>
  );
  return (
    <section className="ticker" aria-label={label} data-ticker>
      <div className="ticker-track" data-ticker-track>
        {group(false, 0)}
        {group(true, 1)}
        {group(true, 2)}
      </div>
    </section>
  );
}
