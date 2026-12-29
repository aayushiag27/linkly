import { Github, Instagram, Twitter } from 'lucide-react';

// Placeholders: swap in your own profile URLs.
const socials = [[Github, 'GitHub', 'https://github.com'], [Instagram, 'Instagram', 'https://instagram.com'], [Twitter, 'X', 'https://x.com']];

export default function Footer() {
  return (
    <footer id="about" className="footer">
      <svg className="worm" viewBox="0 0 600 90" aria-hidden="true">
        <path d="M10 55 Q70 0 130 55 T250 55 T370 55 T490 55" />
        <circle cx="520" cy="50" r="34" />
        <path className="face" d="M508 42v5M532 42v5M505 60q15 14 30 0" />
      </svg>
      <h2>Made for the internet. Designed for humans.</h2>
      <p>LINKLY is an independent portfolio project that turns unwieldy web addresses into ones you can actually share. Short links are created by is.gd.</p>
      <div className="socials">
        {socials.map(([Icon, name, href]) => (
          <a key={name} className="btn small" href={href} target="_blank" rel="noreferrer" aria-label={name}><Icon /></a>
        ))}
      </div>
    </footer>
  );
}
