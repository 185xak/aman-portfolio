import { useEffect, useState } from 'react';
import HoloCard from '../reactbits/HoloCard.jsx';
import { theme } from '../../data/theme.js';

const PRIMARY = '/aman-portrait.jpg';

export default function HeroPortrait() {
  const [status, setStatus] = useState('loading'); // 'loading' | 'loaded' | 'error'
  const [ratio, setRatio] = useState(1);
  const [idle, setIdle] = useState(true);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => {
      if (!alive) return;
      const r = img.naturalWidth && img.naturalHeight
        ? img.naturalWidth / img.naturalHeight
        : 1;
      setRatio(r);
      setStatus('loaded');
    };
    img.onerror = () => {
      if (alive) setStatus('error');
    };
    img.src = PRIMARY;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIdle(fine && !reduced);
    return () => { alive = false; };
  }, []);

  return (
    <div className="hero__portrait">
      {status === 'loaded' ? (
        <HoloCard
          image={PRIMARY}
          alt="Portrait of Aman Kushwaha"
          preset="cosmos"
          intensity={0}
          scale={1}
          edgeSparkle={0}
          frame={0}
          glare={0}
          foilColor={theme.foil}
          width={420}
          radius={18}
          tiltMax={10}
          hoverScale={1.03}
          idle={idle}
          shadow={true}
          style={{ '--hc-ratio': ratio }}
        />
      ) : status === 'error' ? (
        <div className="hero__portrait-error" aria-hidden="true" />
      ) : (
        <div className="hero__portrait-skeleton" aria-hidden="true" />
      )}
    </div>
  );
}