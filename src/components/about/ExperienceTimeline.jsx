import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import SectionHeading from '../common/SectionHeading.jsx';
import './ExperienceTimeline.css';

const ITEMS = [
  {
    org: 'AAROHAN 2026',
    role: 'Graphic Design Lead',
    description: "Led graphic design contributions, alongside design work for AAROHAN 2025, AAYAM 2025 and UDAAN 2025."
  },
  {
    org: 'Club Pratibimb',
    role: 'Graphic Designer',
    description: "Contributed to creative work for Graffathon'25, recognised by the Golden Book of World Records."
  },
  {
    org: 'HackIndore 4.0',
    role: 'Head of Design',
    description: 'Led visual design planning and execution for the event.'
  },
  {
    org: '#include SGSITS',
    role: 'Coordinator',
    description: 'Contributed to community coordination and activities.'
  },
  {
    org: 'Prashikshan AI / SARTHI',
    role: 'AI Intern',
    description: 'Worked on UI design and frontend development for an AI-powered interview preparation platform.'
  },
  {
    org: 'KBRIJ Engineering & Rail Solution',
    role: 'Software Engineering & Automation Intern',
    description: 'Contributed to UI/UX design and frontend development for a smart hotel management platform.'
  },
  {
    org: 'BEIYO',
    role: 'Graphic Design Intern',
    description: 'Worked on brand-consistent digital creatives, social media designs and marketing materials.'
  }
];

const PIN_MIN_WIDTH = 901;
const PIN_MIN_DISTANCE = 4;

export default function ExperienceTimeline() {
  const sectionRef = useRef(null);
  const viewportRef = useRef(null);
  const trackRef = useRef(null);
  const distanceRef = useRef(0);
  const rafRef = useRef(0);
  const [distance, setDistance] = useState(0);
  const [pinned, setPinned] = useState(false);

  const updateScroll = useCallback(() => {
    rafRef.current = 0;
    const section = sectionRef.current;
    const track = trackRef.current;
    const max = distanceRef.current;
    if (!section || !track || max <= PIN_MIN_DISTANCE) return;

    const rect = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const shift = progress * max;
    track.style.transform = `translate3d(-${shift}px, 0, 0)`;
  }, []);

  const measure = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) {
      distanceRef.current = 0;
      setDistance(0);
      setPinned(false);
      return;
    }

    const canPin =
      window.innerWidth >= PIN_MIN_WIDTH &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const max = canPin ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0;
    distanceRef.current = max;
    setDistance(prev => (prev === max ? prev : max));
    setPinned(max > PIN_MIN_DISTANCE);

    if (max <= PIN_MIN_DISTANCE) {
      track.style.transform = '';
    } else {
      requestAnimationFrame(updateScroll);
    }
  }, [updateScroll]);

  useLayoutEffect(() => {
    measure();
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    window.addEventListener('resize', measure);
    if (document.fonts?.ready) {
      document.fonts.ready.then(measure).catch(() => {});
    }
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure]);

  useEffect(() => {
    const schedule = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(updateScroll);
    };
    updateScroll();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule, { passive: true });
    return () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [updateScroll]);

  useEffect(() => {
    if (pinned) {
      requestAnimationFrame(updateScroll);
    } else if (trackRef.current) {
      trackRef.current.style.transform = '';
    }
  }, [pinned, distance, updateScroll]);

  return (
    <div
      ref={sectionRef}
      className={`et-section${pinned ? ' et-section--pinned' : ''}`}
      style={pinned ? { height: `calc(100vh + ${distance}px)` } : undefined}
    >
      <div className="et-sticky">
        <div className="container et-head">
          <SectionHeading
            eyebrow="Experience & Involvement"
            title="Let's go back in time"
            subtitle="Places I've learned, contributed and created."
          />
        </div>
        <div className="container et-viewport" ref={viewportRef}>
          <div className="et-track" ref={trackRef}>
            <div className="et-line" aria-hidden="true" />
            {ITEMS.map((item, i) => (
              <article className="et-item" key={`${item.org}-${i}`}>
                <div className={`et-card et-card--${i % 2 === 0 ? 'up' : 'down'}`}>
                  <span className="et-index">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="et-role">{item.role}</h3>
                  <div className="et-org">{item.org}</div>
                  <p className="et-desc">{item.description}</p>
                </div>
                <span className="et-node" aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}