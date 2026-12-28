import TargetCursor from '../reactbits/TargetCursor.jsx';
import { theme } from '../../data/theme.js';

export default function CustomCursor() {
  return (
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
  );
}