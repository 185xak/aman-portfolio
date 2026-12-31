import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { sections } from '../../data/navigation.js';

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';
  const isWorksPage =
    location.pathname.startsWith('/works') || location.pathname.startsWith('/project');

  const go = id => {
    setOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (id === 'home') {
      navigate('/');
    } else {
      navigate('/#' + id);
    }
  };

  return (
    <>
      {/* Fixed horizontal top navbar — mobile only (<=767px via CSS) */}
      <nav className="mobile-top-nav" aria-label="Mobile navigation">
        {sections.map(s => {
          const isWorksLink = s.id === 'works';
          const isAboutLike = s.id === 'about' || s.id === 'contact' || s.id === 'categories';
          const active = isWorksLink
            ? isWorksPage
            : s.id === 'home'
              ? isHome
              : isHome && isAboutLike
                ? false
                : false;
          return (
            <button
              key={s.id}
              type="button"
              className={`mobile-top-nav__link${active ? ' mobile-top-nav__link--active' : ''}`}
              onClick={() => go(s.id)}
            >
              {s.label}
            </button>
          );
        })}
      </nav>

      {/* Tablet hamburger + drawer — stays intact on 768–1023px */}
      <button
        className="mobile-nav-toggle cursor-target"
        aria-label="Open navigation"
        data-cursor-label="Menu"
        onClick={() => setOpen(true)}
      >
        <Menu size={22} />
      </button>
      {open && (
        <div className="mobile-nav-overlay" onClick={() => setOpen(false)}>
          <div className="mobile-nav-drawer" onClick={e => e.stopPropagation()}>
            <button
              className="mobile-nav-close cursor-target"
              aria-label="Close navigation"
              onClick={() => setOpen(false)}
            >
              <X size={22} />
            </button>
            <ul className="mobile-nav-list">
              {sections.map(s => (
                <li key={s.id}>
                  <button className="mobile-nav-item" onClick={() => go(s.id)}>
                    {s.label}
                  </button>
                </li>
              ))}
            </ul>
            <div className="mobile-nav-links">
              <Link to="/works" onClick={() => setOpen(false)}>All Works</Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}