import { useEffect, useState } from 'react';
import TargetCursor from '../reactbits/TargetCursor.jsx';
import Crosshair from '../reactbits/Crosshair.jsx';
import { theme } from '../../data/theme.js';

export default function CustomCursor() {
  const [fine, setFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const update = () => setFine(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  if (!fine) return null;

  return (
    <>
      {/* Low-opacity full-screen crosshair lines + readable X/Y coordinates */}
      <Crosshair
        color={theme.cursor}
        thickness={1}
        opacity={0.22}
        coordinateOpacity={0.9}
        lineStyle="solid"
        gap={10}
        fade={0.05}
        smoothing={0.28}
        showCoordinates={true}
        targetEffect="none"
        clickPulse={false}
        hideCursor={false}
        blendMode="difference"
      />

      {/* Original corner-brackets + dot + label cursor */}
      <TargetCursor
        targetSelector=".cursor-target"
        cursorColor={theme.cursor}
        cursorColorOnTarget={theme.cursorOnTarget}
        spinDuration={2.5}
        hoverDuration={0.2}
        parallaxOn={true}
        hideDefaultCursor={true}
        size={34}
        cornerSize={10}
        thickness={2}
        padding={6}
        matchRadius={true}
        dotSize={3}
        blendMode="difference"
        showLabel={true}
        clickEffect={true}
      />
    </>
  );
}