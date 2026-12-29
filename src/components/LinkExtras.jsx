import { useState } from 'react';
import { QrCode, Share2, ChartColumn } from 'lucide-react';

export default function LinkExtras({ link }) {
  const [qr, setQr] = useState(false);
  const code = new URL(link.short).pathname.slice(1);
  const image = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&margin=10&data=${encodeURIComponent(link.short)}`;
  const share = () => navigator.share({ url: link.short }).catch(() => {});
  return (
    <div className="extras">
      <button type="button" className="btn small sky" onClick={() => setQr(!qr)} aria-expanded={qr}><QrCode size={17} /> QR code</button>
      {navigator.share && <button type="button" className="btn small" onClick={share}><Share2 size={17} /> Share</button>}
      <a className="btn small" href={`https://is.gd/stats.php?url=${code}`} target="_blank" rel="noreferrer"><ChartColumn size={17} /> Click stats</a>
      {qr && <a className="qr" href={image} target="_blank" rel="noreferrer"><img src={image} width="200" height="200" alt={`QR code for ${link.short}`} />Open full image</a>}
    </div>
  );
}
