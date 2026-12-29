import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

export default function CopyButton({ text }) {
  const [state, setState] = useState('idle');
  useEffect(() => {
    if (state === 'idle') return;
    const t = setTimeout(() => setState('idle'), 1800);
    return () => clearTimeout(t);
  }, [state]);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('done');
    } catch {
      setState('failed');
    }
  };
  const Icon = { idle: Copy, done: Check, failed: X }[state];
  return (
    <button type="button" className={`btn small copy ${state}`} onClick={copy}>
      <Icon size={17} aria-hidden="true" />
      <span aria-live="polite">{{ idle: 'Copy', done: 'Copied!', failed: 'Copy failed' }[state]}</span>
    </button>
  );
}
