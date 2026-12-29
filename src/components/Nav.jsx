import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import Logo from './Logo';

export default function Nav() {
  const [open, setOpen] = useState(false);
  const tryIt = () => {
    setOpen(false);
    document.getElementById('url')?.focus();
  };
  return (
    <header className="nav clay">
      <Logo />
      <button className="btn small menu" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Toggle menu">
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? 'open' : ''}>
        {[['Home', 'home'], ['Features', 'features'], ['How it works', 'how'], ['FAQ', 'faq'], ['About', 'about']].map(([n, id]) => (
          <a key={n} href={`#${id}`} onClick={() => setOpen(false)}>{n}</a>
        ))}
        <button className="btn small orange" onClick={tryIt}>Try Linkly</button>
      </nav>
    </header>
  );
}
