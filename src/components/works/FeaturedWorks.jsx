import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowUpRight } from 'lucide-react';
import SectionHeading from '../common/SectionHeading.jsx';
import FeaturedProjectCard from './FeaturedProjectCard.jsx';
import { getFeaturedProjects, subscribeProjects } from '../../services/projectService.js';
import './FeaturedWorks.css';

const PIN_MIN_WIDTH = 1024;
const PIN_MIN_DISTANCE = 4;

export default function FeaturedWorks() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [distance, setDistance] = useState(0);

  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const distanceRef = useRef(0);
  const rafRef = useRef(0);

  const updateScroll = useCallback(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const max = distanceRef.current;
    if (!section || !track || max <= PIN_MIN_DISTANCE) return;

    const rect = section.getBoundingClientRect();
    const total = Math.max(1, section.offsetHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, -rect.top / total));
    const target = progress * max;

    if (Math.abs(track.scrollLeft - target) > 0.5) {
      track.scrollLeft = target;
    }
  }, []);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) {
      distanceRef.current = 0;
      setDistance(prev => (prev === 0 ? prev : 0));
      return;
    }

    const canPin =
      window.innerWidth >= PIN_MIN_WIDTH &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const max = canPin ? Math.max(0, track.scrollWidth - track.clientWidth) : 0;
    distanceRef.current = max;
    setDistance(prev => (prev === max ? prev : max));

    if (max <= PIN_MIN_DISTANCE) {
      track.scrollLeft = 0;
    } else {
      requestAnimationFrame(updateScroll);
    }
  }, [updateScroll]);

  useEffect(() => {
    let alive = true;
    const load = () => {
      setLoading(true);
      getFeaturedProjects()
        .then(data => { if (alive) setProjects(data || []); })
        .catch(() => { if (alive) setProjects([]); })
        .finally(() => { if (alive) setLoading(false); });
    };
    load();
    const unsub = subscribeProjects ? subscribeProjects(load) : null;
    return () => {
      alive = false;
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  useLayoutEffect(() => {
    measure();
    const track = trackRef.current;
    const ro = new ResizeObserver(() => measure());
    if (track) ro.observe(track);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [measure, projects.length, loading]);

  useEffect(() => {
    updateScroll();
  }, [distance, updateScroll]);

  useEffect(() => {
    const schedule = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        updateScroll();
      });
    };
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

  const pinned = distance > PIN_MIN_DISTANCE;

  const scrollBy = dir => {
    const track = trackRef.current;
    const section = sectionRef.current;
    if (!track) return;

    const amount = dir * Math.min(track.clientWidth * 0.8, 460);
    const max = distanceRef.current;

    if (max > PIN_MIN_DISTANCE && section) {
      const current = track.scrollLeft;
      const target = Math.min(max, Math.max(0, current + amount));
      const total = Math.max(1, section.offsetHeight - window.innerHeight);
      const sectionTop = section.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: sectionTop + (target / max) * total,
        behavior: 'smooth'
      });
    } else {
      track.scrollBy({ left: amount, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="works"
      ref={sectionRef}
      className={`section featured-works${pinned ? ' featured-works--pinned' : ''}`}
      style={pinned ? { '--fw-distance': `${distance}px` } : undefined}
    >
      <div className="fw-sticky">
        <div className="container">
          <SectionHeading
            eyebrow="Selected Works"
            title="A glimpse into what I create"
            subtitle="A collection of visual identities, graphic design, digital experiences and creative explorations. Each project is an opportunity to experiment, solve a problem and bring an idea to life."
            action={
              <div className="fw-controls">
                {projects.length > 0 ? (
                  <>
                    <button
                      className="fw-arrow cursor-target"
                      data-cursor-label="Previous"
                      aria-label="Scroll previous"
                      onClick={() => scrollBy(-1)}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button
                      className="fw-arrow cursor-target"
                      data-cursor-label="Next"
                      aria-label="Scroll next"
                      onClick={() => scrollBy(1)}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </>
                ) : null}
                <Link
                  className="fw-see-all cursor-target"
                  data-cursor-label="All works"
                  to="/works"
                >
                  See All Works <ArrowUpRight size={18} />
                </Link>
              </div>
            }
          />
          {loading ? (
            <p className="fw-empty">Loading featured work…</p>
          ) : projects.length === 0 ? (
            <p className="fw-empty">
              Featured projects are coming soon. Explore the full collection in the gallery.
            </p>
          ) : (
            <div className="fw-track" ref={trackRef}>
              {projects.map(p => (
                <FeaturedProjectCard key={p.id} project={p} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}