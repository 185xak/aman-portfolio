import TextLoop from '../reactbits/TextLoop.jsx';
import { theme } from '../../data/theme.js';
import './Marquee.css';

const VIEW_W = 1200;
const VIEW_CY = 260;
const EXTEND = 320;
const RIPPLES = 4;          // 4 full waves across the visible 1200-unit width
const RIPPLE_HEIGHT = 34;   // peak deviation from centreline, viewBox units

const DISCIPLINES =
  'Graphic Design ✦ Visual Art ✦ UI/UX ✦ Branding ✦ Illustration ✦ Creative Development ✦ Motion';

function buildWavePath() {
  const period = VIEW_W / RIPPLES;
  const half = period / 2;
  const ctrl = RIPPLE_HEIGHT * 2; // Q control offset → actual peak = ctrl/2
  const start = -Math.ceil(EXTEND / half) * half;
  const end = VIEW_W + EXTEND;

  let d = `M ${start} ${VIEW_CY}`;
  let x = start;
  let sign = -1; // start with an upward crest
  while (x < end) {
    const nx = x + half;
    const cx = (x + nx) / 2;
    d += ` Q ${cx.toFixed(2)} ${(VIEW_CY + sign * ctrl).toFixed(2)} ${nx.toFixed(2)} ${VIEW_CY}`;
    x = nx;
    sign = -sign;
  }
  return d;
}

const WAVE_PATH = buildWavePath();

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Creative disciplines">
      <div className="marquee__bleed">
        <div className="marquee__loop">
          <TextLoop
            text={DISCIPLINES}
            path={WAVE_PATH}
            shape="wave"
            speed={58}
            direction="forward"
            separator="✦"
            fontSize={14}
            fontWeight={800}
            letterSpacing={1.2}
            uppercase={true}
            color={theme.bgPrimary}
            ribbon={true}
            ribbonColor={theme.accent}
            ribbonWidth={32}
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