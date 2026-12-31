import { useEffect, useState } from 'react';
import TextLoop from '../reactbits/TextLoop.jsx';
import { theme } from '../../data/theme.js';
import './Marquee.css';

const VIEW_W = 1200;
const VIEW_CY = 260;
const EXTEND = 320;

const DISCIPLINES =
  'Graphic Design ✦ Visual Art ✦ UI/UX ✦ Branding ✦ Illustration ✦ Creative Development ✦ Motion';

function buildWavePath(ripples, height) {
  const period = VIEW_W / ripples;
  const half = period / 2;
  const ctrl = height * 2;
  const start = -Math.ceil(EXTEND / half) * half;
  const end = VIEW_W + EXTEND;

  let d = `M ${start} ${VIEW_CY}`;
  let x = start;
  let sign = -1;
  while (x < end) {
    const nx = x + half;
    const cx = (x + nx) / 2;
    d += ` Q ${cx.toFixed(2)} ${(VIEW_CY + sign * ctrl).toFixed(2)} ${nx.toFixed(2)} ${VIEW_CY}`;
    x = nx;
    sign = -sign;
  }
  return d;
}

// Desktop/tablet: exact previous wave (4 ripples, height 34) — unchanged
const WAVE_PATH = buildWavePath(4, 34);
// Mobile: 3 wider ripples with taller amplitude so ribbon + big text fit cleanly
const WAVE_PATH_MOBILE = buildWavePath(3, 68);

export default function Marquee() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const update = () => setIsMobile(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return (
    <section className="marquee" aria-label="Creative disciplines">
      <div className="marquee__bleed">
        <div className="marquee__loop">
          <TextLoop
            text={DISCIPLINES}
            path={isMobile ? WAVE_PATH_MOBILE : WAVE_PATH}
            shape="wave"
            speed={58}
            direction="forward"
            separator="✦"
            fontSize={isMobile ? 46 : 14}
            fontWeight={800}
            letterSpacing={isMobile ? 2 : 1.2}
            uppercase={true}
            color={theme.bgPrimary}
            ribbon={true}
            ribbonColor={theme.accent}
            ribbonWidth={isMobile ? 72 : 32}
            edgeFade={0.12}
            pauseOnHover={true}
            cross={false}
            draggable={true}
            scrollBoost={0.5}
          />
        </div>
      </div>
    </section>
  );
}