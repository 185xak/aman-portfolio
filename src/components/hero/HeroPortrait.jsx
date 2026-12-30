import { useEffect, useState } from 'react';
import HoloCard from '../reactbits/HoloCard.jsx';
import { theme } from '../../data/theme.js';

const PRIMARY = '/aman-portrait.jpg';
const FALLBACK = '/placeholders/portrait-fallback.svg';

export default function HeroPortrait() {
  const [src, setSrc] = useState(null); // null = loading skeleton
  const [idle, setIdle] = useState(true);

  useEffect(() => {
    let alive = true;
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => { if (alive) setSrc(PRIMARY); };
    img.onerror = () => { if (alive) setSrc(FALLBACK); };
    img.src = PRIMARY;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIdle(fine && !reduced);
    return () => { alive = false; };
  }, []);

  return (
    <div className="hero__portrait">
      {src ? (
        <HoloCard
          image={src}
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
        />
      ) : (
        <div className="hero__portrait-skeleton" aria-hidden="true" />
      )}
    </div>
  );
}