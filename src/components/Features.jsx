import { Zap, ClipboardCheck, History } from 'lucide-react';

const items = [
  [Zap, 'QUICK AS A FLASH', 'Shorten lengthy URLs in seconds.', 'yellow'],
  [ClipboardCheck, 'ONE-CLICK COPY', 'Copy your shortened links instantly.', 'pink'],
  [History, 'LINK HISTORY', 'Keep track of your recently shortened links.', 'sky'],
];

export default function Features() {
  return (
    <section id="features" className="section">
      <h2>Small links.<br />Big talents.</h2>
      <div className="cards">
        {items.map(([Icon, title, text, color]) => (
          <article key={title} className={`card clay ${color}`}>
            <span className="icon clay"><Icon size={34} strokeWidth={2.5} aria-hidden="true" /></span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
