import { useEffect, useState } from 'react';
import HoloCard from '../reactbits/HoloCard.jsx';
import { theme } from '../../data/theme.js';

const PRIMARY = '/aman-portrait.jpg';
const FALLBACK = '/placeholders/portrait-fallback.svg';

export default function HeroPortrait() {
  const [src, setSrc] = useState(FALLBACK);
  const [idle, setIdle] = useState(true);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setSrc(PRIMARY);
    img.onerror = () => setSrc(FALLBACK);
    img.src = PRIMARY;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIdle(fine && !reduced);
  }, []);

  return (
    <div className="hero__portrait">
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
    </div>
  );
}