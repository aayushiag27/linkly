import { useState } from 'react';
import { Link2, LoaderCircle } from 'lucide-react';
import { shorten } from '../services/shortener';
import { normalizeUrl } from '../services/validate';
import CopyButton from './CopyButton';
import LinkExtras from './LinkExtras';

export default function Shortener({ onCreated }) {
  const [value, setValue] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);
  const [alias, setAlias] = useState('');
  const [campaign, setCampaign] = useState({ utm_source: '', utm_medium: '', utm_campaign: '' });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    setResult(null);
    try {
      const tagged = new URL(normalizeUrl(value));
      Object.entries(campaign).forEach(([k, v]) => v.trim() && tagged.searchParams.set(k, v.trim()));
      const long = tagged.href;
      if (alias && !/^\w{5,30}$/.test(alias)) throw new Error('Alias needs 5 to 30 letters, numbers or underscores.');
      setBusy(true);
      const short = await shorten(long, alias);
      const link = { id: `${Date.now()}`, long, short, created: Date.now() };
      setResult(link);
      onCreated(link);
      setValue('');
      setAlias('');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="machine clay">
      <form onSubmit={submit} noValidate>
        <label htmlFor="url">Drop your loooong link here</label>
        <div className="field">
          <Link2 aria-hidden="true" />
          <input id="url" type="url" value={value} disabled={busy} autoComplete="off"
            placeholder="https://example.com/a/very/long/path"
            aria-invalid={!!error} aria-describedby="url-error"
            onChange={(e) => { setValue(e.target.value); setError(''); }} />
          <button className="btn pink" disabled={busy}>
            {busy ? <><LoaderCircle className="spin" /> Squishing…</> : 'SHORTEN IT!'}
          </button>
        </div>
        <details className="options">
          <summary>Custom alias and campaign tags</summary>
          <div>
            <label>Alias<input value={alias} placeholder="my_portfolio" onChange={(e) => setAlias(e.target.value)} /></label>
            {Object.keys(campaign).map((k) => (
              <label key={k}>{k.replace('utm_', 'UTM ')}<input value={campaign[k]} onChange={(e) => setCampaign({ ...campaign, [k]: e.target.value })} /></label>
            ))}
          </div>
        </details>
        <p id="url-error" className="error" role="alert">{error}</p>
      </form>
      {result && (
        <div className="result clay" key={result.id} role="status">
          <strong className="pow">Tiny! Your link is ready.</strong>
          <a className="short" href={result.short} target="_blank" rel="noreferrer">{result.short}</a>
          <CopyButton text={result.short} />
          <LinkExtras link={result} />
          <p className="long">From: {result.long}</p>
        </div>
      )}
    </div>
  );
}
