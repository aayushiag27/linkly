import { useState } from 'react';
import { Trash2, Download } from 'lucide-react';
import LinkExtras from './LinkExtras';
import CopyButton from './CopyButton';

export default function Recent({ links, onDelete }) {
  const [query, setQuery] = useState('');
  const shown = links.filter((l) => `${l.long} ${l.short}`.toLowerCase().includes(query.toLowerCase()));
  const saved = links.reduce((sum, l) => sum + Math.max(0, l.long.length - l.short.length), 0);
  const exportCsv = () => {
    const cell = (v) => `"${String(v).replace(/^[=+@-]/, "'$&").replace(/"/g, '""')}"`;
    const rows = [['Original', 'Short', 'Created'], ...links.map((l) => [l.long, l.short, new Date(l.created).toISOString()])];
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([rows.map((r) => r.map(cell).join(',')).join('\n')], { type: 'text/csv' }));
    a.download = 'linkly-history.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  return (
    <section className="section recent">
      <h2>Your tiny collection</h2>
      {links.length > 0 && (
        <div className="tools">
          <p className="stat yellow"><b>{links.length}</b> links saved</p>
          <p className="stat sky"><b>{saved}</b> characters squished</p>
          <input type="search" aria-label="Search history" placeholder="Search your links" value={query} onChange={(e) => setQuery(e.target.value)} />
          <button type="button" className="btn small orange" onClick={exportCsv}><Download size={17} /> Export CSV</button>
        </div>
      )}
      {links.length > 0 && shown.length === 0 && <p className="empty">No links match that search.</p>}
      {links.length === 0 ? (
        <p className="empty">Nothing here yet. <a href="#home">Shorten your first link</a> and it will land here. History stays in this browser.</p>
      ) : (
        <ul>
          {shown.map((l) => (
            <li key={l.id} className="row clay">
              <div>
                <a className="short" href={l.short} target="_blank" rel="noreferrer">{l.short}</a>
                <p className="long" title={l.long}>{l.long}</p>
                <time dateTime={new Date(l.created).toISOString()}>
                  {new Date(l.created).toLocaleDateString(undefined, { dateStyle: 'medium' })}
                </time>
              </div>
              <CopyButton text={l.short} />
              <button className="btn small" onClick={() => onDelete(l.id)} aria-label={`Delete ${l.short}`}>
                <Trash2 size={17} aria-hidden="true" /> Delete
              </button>
              <LinkExtras link={l} />
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
