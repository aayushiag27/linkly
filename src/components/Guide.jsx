const steps = [
  ['Paste it', 'Drop in any web address, even the monster ones full of tracking codes.', 'yellow'],
  ['Make it yours', 'Pick a custom alias or add campaign tags, if you like.', 'pink'],
  ['Send it out', 'Copy, share or print the QR code. Then check how many people clicked.', 'sky'],
];
const uses = ['Resumes', 'Posters', 'Instagram bios', 'Event invites', 'Class notes', 'Product packaging'];
const faqs = [
  ['Is LINKLY free?', 'Yes. There is no account or sign-up.'],
  ['Where is my history kept?', 'Only in this browser. Clearing site data removes it.'],
  ['Does deleting a link switch it off?', 'No. It only removes it from your history; the short link keeps working.'],
  ['Should I shorten private links?', 'No. Anyone with a short link can open it, and the address is sent to is.gd.'],
  ['Why was my alias rejected?', 'Someone may already have it. Try a more unusual one.'],
];

export default function Guide() {
  return (
    <>
      <section id="how" className="section">
        <h2>Three squishes and done</h2>
        <ol className="cards">
          {steps.map(([title, text, color]) => <li key={title} className={`card clay ${color}`}><h3>{title}</h3><p>{text}</p></li>)}
        </ol>
      </section>
      <div className="ticker">{uses.map((u) => <span key={u}>✦ {u}</span>)}</div>
      <section id="faq" className="section faq">
        <h2>Fair questions</h2>
        {faqs.map(([q, a]) => <details key={q} className="clay"><summary>{q}</summary><p>{a}</p></details>)}
      </section>
    </>
  );
}
