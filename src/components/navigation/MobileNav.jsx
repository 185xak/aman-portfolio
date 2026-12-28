import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { sections } from '../../data/navigation.js';

export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isHome = location.pathname === '/';

  const go = id => {
    setOpen(false);
    if (isHome) {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      navigate('/#' + id);
    }
  };

  return (
    <>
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