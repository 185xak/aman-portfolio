import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import SiteBackground from '../components/background/SiteBackground.jsx';
import CustomCursor from '../components/common/CustomCursor.jsx';
import OptionWheelNav from '../components/navigation/OptionWheelNav.jsx';
import MobileNav from '../components/navigation/MobileNav.jsx';
import useActiveSection from '../hooks/useActiveSection.js';
import { sections } from '../data/navigation.js';

export default function MainLayout() {
  const location = useLocation();
  const isHome = location.pathname === '/';
  const homeActive = useActiveSection(isHome);
  const worksIndex = sections.findIndex(s => s.id === 'works');
  const activeIndex = isHome ? homeActive : (worksIndex >= 0 ? worksIndex : 0);

  // On route mount / path change without a hash, always start at the top.
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo(0, 0);
  }, [location.pathname]);

  useEffect(() => {
    if (!location.hash) return;
    const id = location.hash.replace('#', '');
    const t = setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 120);
    return () => clearTimeout(t);
  }, [location]);

  return (
    <>
      <SiteBackground />
      <CustomCursor />
      <OptionWheelNav activeIndex={activeIndex} />
      <MobileNav />
      <div className="app-main">
        <Outlet />
      </div>
    </>
  );
}