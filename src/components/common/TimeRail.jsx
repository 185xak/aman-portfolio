import { useCallback, useEffect, useRef, useState } from 'react';
import './TimeRail.css';

const formatIST = date => {
  try {
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false
    }).format(date);
    const weekday = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short'
    }).format(date).toUpperCase();
    const day = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit'
    }).format(date);
    const month = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      month: 'short'
    }).format(date).replace(/\./g, '').toUpperCase();
    const year = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric'
    }).format(date);
    return { time, dateLine: `${weekday}, ${day} ${month} ${year}` };
  } catch {
    const pad = n => String(n).padStart(2, '0');
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    const months = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
    return {
      time: `${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`,
      dateLine: `${days[date.getDay()]}, ${pad(date.getDate())} ${months[date.getMonth()]} ${date.getFullYear()}`
    };
  }
};

const toShortTimecode = progress => {
  const totalSeconds = Math.round(progress * 120);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
};

export default function TimeRail() {
  const [progress, setProgress] = useState(0);
  const [clock, setClock] = useState(() => formatIST(new Date()));
  const barRef = useRef(null);
  const rafRef = useRef(0);

  const updateProgress = useCallback(() => {
    rafRef.current = 0;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    setProgress(prev => (Math.abs(prev - ratio) < 0.0005 ? prev : ratio));
  }, []);

  useEffect(() => {
    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(updateProgress);
    };
    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    const interval = setInterval(() => setClock(formatIST(new Date())), 1000);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      clearInterval(interval);
    };
  }, [updateProgress]);

  const jumpToRatio = ratio => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const clamped = Math.min(1, Math.max(0, ratio));
    window.scrollTo({ top: clamped * max, behavior: 'smooth' });
  };

  const onRailClick = e => {
    const el = barRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = (e.clientY - rect.top) / rect.height;
    jumpToRatio(ratio);
  };

  return (
    <aside className="time-rail" aria-label="Scroll progress timeline">
      <div className="time-rail__clock">
        <div className="time-rail__time">{clock.time}</div>
        <div className="time-rail__date">{clock.dateLine}</div>
      </div>

      <div className="time-rail__bar" ref={barRef} onClick={onRailClick}>
        <div className="time-rail__ticks" aria-hidden="true" />
        <div className="time-rail__fill" style={{ height: `${progress * 100}%` }} aria-hidden="true" />
        <div
          className="time-rail__playhead"
          style={{ top: `clamp(20px, ${progress * 100}%, calc(100% - 20px))` }}
          aria-hidden="true"
        >
          <span className="time-rail__badge">{toShortTimecode(progress)}</span>
        </div>
      </div>
    </aside>
  );
}