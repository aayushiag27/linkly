import Nav from './components/Nav';
import Shortener from './components/Shortener';
import Features from './components/Features';
import Recent from './components/Recent';
import Guide from './components/Guide';
import Footer from './components/Footer';
import { useLinkHistory } from './hooks/useLinkHistory';

export default function App() {
  const { links, add, remove } = useLinkHistory();
  return (
    <>
      <Nav />
      <main>
        <section id="home" className="hero">
          <span className="star one" aria-hidden="true" />
          <span className="star two" aria-hidden="true" />
          <h1>Long links?<br /><em>BIG NO.</em></h1>
          <div className="aside">
            <span className="sticker">LESS LINK,<br />MORE VIBE</span>
            <p>Make your links tiny, tidy and totally shareable.</p>
            <svg className="arrow" viewBox="0 0 120 80" aria-hidden="true">
              <path d="M100 5C115 45 75 70 20 62M38 46L18 62l24 14" />
            </svg>
          </div>
          <Shortener onCreated={add} />
        </section>
        <Features />
        <Guide />
        <Recent links={links} onDelete={remove} />
      </main>
      <Footer />
    </>
  );
}
