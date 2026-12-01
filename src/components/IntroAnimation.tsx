import { useEffect, useState } from 'react';

const GIF_URL = '/africagua-gota-1920.gif';
const FALLBACK_GIF_URL =
  'https://firebasestorage.googleapis.com/v0/b/africagua-eb795.firebasestorage.app/o/gif%2Fafricagua-gota-1920.gif?alt=media&token=b69c3cd5-8ca8-4114-b345-856dd80ea7af';
const MAX_WAIT_MS = 8000;
const FADE_MS = 600;

// Un GIF no expone su duración, así que se lee de sus fotogramas.
function parseGifDuration(buffer: ArrayBuffer): number | null {
  const data = new Uint8Array(buffer);
  if (data[0] !== 0x47 || data[1] !== 0x49) return null;
  let i = 13;
  let total = 0;
  let frames = 0;
  while (i < data.length) {
    const block = data[i];
    if (block === 0x21) {
      const label = data[i + 1];
      const size = data[i + 2];
      if (label === 0xf9 && i + 6 < data.length) {
        const delay = data[i + 4] | (data[i + 5] << 8);
        total += Math.max(delay, 2) / 100;
        frames++;
      }
      i += 3 + size;
      while (i < data.length && data[i] !== 0) i += data[i] + 1;
      i++;
    } else if (block === 0x2c) {
      const flags = data[i + 9];
      i += 10;
      if (flags & 0x80) i += 3 * (1 << ((flags & 7) + 1));
      i++;
      while (i < data.length && data[i] !== 0) i += data[i] + 1;
      i++;
    } else {
      break;
    }
  }
  return frames > 0 ? total : null;
}

export default function IntroAnimation() {
  const [gifSrc, setGifSrc] = useState<string | null>(null);
  const [fading, setFading] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    let finishTimeout: number | undefined;
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      setFading(true);
    };

    const safetyTimeout = window.setTimeout(finish, MAX_WAIT_MS);

    fetch(GIF_URL)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.arrayBuffer();
      })
      .then((buffer) => {
        const duration = parseGifDuration(buffer) ?? 4;
        setGifSrc(URL.createObjectURL(new Blob([buffer], { type: 'image/gif' })));
        finishTimeout = window.setTimeout(finish, duration * 1000 + 100);
      })
      .catch(() => {
        setGifSrc(FALLBACK_GIF_URL);
        finishTimeout = window.setTimeout(finish, 4000);
      });

    return () => {
      window.clearTimeout(finishTimeout);
      window.clearTimeout(safetyTimeout);
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    if (!fading) return;
    const timeout = window.setTimeout(() => {
      setVisible(false);
      document.body.style.overflow = '';
    }, FADE_MS);
    return () => window.clearTimeout(timeout);
  }, [fading]);

  if (!visible) return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-white transition-opacity duration-[600ms] ease-out ${
        fading ? 'opacity-0' : 'opacity-100'
      }`}
    >
      {gifSrc && (
        <img
          src={gifSrc}
          alt="Africagua"
          className="h-full w-full object-cover"
          draggable={false}
        />
      )}
    </div>
  );
}
