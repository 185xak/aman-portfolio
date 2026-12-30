import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteBackground from '../components/background/SiteBackground.jsx';
import CustomCursor from '../components/common/CustomCursor.jsx';
import OptionWheelNav from '../components/navigation/OptionWheelNav.jsx';
import MobileNav from '../components/navigation/MobileNav.jsx';
import TimeRail from '../components/common/TimeRail.jsx';
import useActiveSection from '../hooks/useActiveSection.js';
import { sections } from '../data/navigation.js';

const forceTop = () => {
  window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
};

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const homeActive = useActiveSection(isHome);
  const worksIndex = sections.findIndex(s => s.id === 'works');
  const activeIndex = isHome ? homeActive : (worksIndex >= 0 ? worksIndex : 0);
  const isInitialMount = useRef(true);

  useLayoutEffect(() => {
    if (isInitialMount.current) {
      isInitialMount.current = false;

      // On a page refresh, always start at the top — ignore any leftover hash
      // and remove it from the URL so the browser doesn't re-jump later.
      if (location.hash) {
        window.history.replaceState(null, '', location.pathname + location.search);
      }

      forceTop();
      const raf = requestAnimationFrame(forceTop);
      const t1 = setTimeout(forceTop, 80);
      const t2 = setTimeout(forceTop, 260);

      return () => {
        cancelAnimationFrame(raf);
        clearTimeout(t1);
        clearTimeout(t2);
      };
    }

    if (!location.hash) {
      forceTop();
      return undefined;
    }

    const id = location.hash.replace('#', '');
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(t);
  }, [location.pathname, location.search, location.hash]);

  useEffect(() => {
    const onPageShow = () => {
      if (isInitialMount.current) forceTop();
    };
    window.addEventListener('pageshow', onPageShow);
    return () => window.removeEventListener('pageshow', onPageShow);
  }, []);

  return (
    <>
      <SiteBackground />
      <CustomCursor />
      <OptionWheelNav activeIndex={activeIndex} />
      <MobileNav />
      <TimeRail />
      <div className="app-main">
        <Outlet />
      </div>
    </>
  );
}