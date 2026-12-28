import { useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import OptionWheel from '../reactbits/OptionWheel.jsx';
import { sections } from '../../data/navigation.js';
import { theme } from '../../data/theme.js';

export default function OptionWheelNav({ activeIndex = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();
  const labels = useMemo(() => sections.map(s => s.label), []);
  const [displayIndex, setDisplayIndex] = useState(activeIndex);
  const lockRef = useRef(false);
  const unlockTimerRef = useRef(null);
  const latestActiveRef = useRef(activeIndex);

  latestActiveRef.current = activeIndex;

  useEffect(() => {
    if (!lockRef.current) {
      setDisplayIndex(activeIndex);
    }
  }, [activeIndex]);

  useEffect(() => () => {
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
  }, []);

  const releaseLock = () => {
    lockRef.current = false;
    if (unlockTimerRef.current) {
      clearTimeout(unlockTimerRef.current);
      unlockTimerRef.current = null;
    }
    setDisplayIndex(latestActiveRef.current);
  };

  const goTo = index => {
    const section = sections[index];
    if (!section) return;

    // Keep the wheel on the clicked item while the smooth scroll runs,
    // so intermediate sections don't snap the wheel back mid-scroll.
    lockRef.current = true;
    setDisplayIndex(index);
    if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current);
    unlockTimerRef.current = setTimeout(releaseLock, 900);

    if (location.pathname === '/') {
      const el = document.getElementById(section.id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/#' + section.id);
    }
  };

  return (
    <div className="option-wheel-nav">
      <OptionWheel
        items={labels}
        selected={displayIndex}
        onChange={goTo}
        side="left"
        fontSize={1.65}
        spacing={1.75}
        curve={0.6}
        tilt={4}
        blur={1}
        fade={0.38}
        minOpacity={0.12}
        smoothing={220}
        inset={32}
        loop={false}
        draggable={true}
        textColor={theme.textSecondary}
        activeColor={theme.textPrimary}
      />
    </div>
  );
}