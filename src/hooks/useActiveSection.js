import { useEffect, useState } from 'react';
import { sections } from '../data/navigation.js';

export default function useActiveSection(enabled) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!enabled) {
      setActive(0);
      return undefined;
    }

    let frame = 0;

    const compute = () => {
      frame = 0;
      const items = sections
        .map(section => ({ section, el: document.getElementById(section.id) }))
        .filter(item => item.el);

      if (items.length === 0) return;

      const doc = document.documentElement;
      const atBottom = window.innerHeight + window.scrollY >= doc.scrollHeight - 8;
      if (atBottom) {
        setActive(items.length - 1);
        return;
      }

      const referenceLine = window.innerHeight * 0.38;
      let nextIndex = 0;

      for (let i = 0; i < items.length; i++) {
        const rect = items[i].el.getBoundingClientRect();
        if (rect.top <= referenceLine) {
          nextIndex = i;
        } else {
          break;
        }
      }

      setActive(nextIndex);
    };

    const schedule = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(compute);
    };

    compute();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });

    const resizeObserver = new ResizeObserver(schedule);
    sections.forEach(section => {
      const el = document.getElementById(section.id);
      if (el) resizeObserver.observe(el);
    });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      resizeObserver.disconnect();
    };
  }, [enabled]);

  return active;
}