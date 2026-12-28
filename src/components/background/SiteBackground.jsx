import DotGrid from '../reactbits/DotGrid.jsx';
import { theme } from '../../data/theme.js';
import './SiteBackground.css';

export default function SiteBackground() {
  return (
    <div className="site-bg" aria-hidden="true">
      <DotGrid
        dotSize={3.5}
        gap={22}
        baseColor={theme.dotBase}
        activeColor={theme.dotActive}
        proximity={130}
        strength={0.6}
        bounce={0.5}
        tension={0.3}
        returnDuration={0.8}
        shockRadius={280}
        shockStrength={4}
        swell={0.45}
        stretch={0.35}
        glow={0.4}
        shape="circle"
        fade={0.14}
        opacity={0.8}
        intro={true}
        mouseInteraction={true}
        clickShock={false}
        paused={false}
      />
    </div>
  );
}
