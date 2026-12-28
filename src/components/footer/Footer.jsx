import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile.js';
import './Footer.css';

export default function Footer() {
  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <div className="footer__brand">{profile.name}</div>
          <p className="footer__copy">© {year} {profile.name}. All rights reserved.</p>
        </div>
        <div className="footer__links">
          <a className="cursor-target" data-cursor-label="Instagram" href="https://www.instagram.com/artxak" target="_blank" rel="noreferrer">Instagram</a>
          <a className="cursor-target" data-cursor-label="LinkedIn" href="https://www.linkedin.com/in/aman-kushwaha185" target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="cursor-target" data-cursor-label="GitHub" href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a>
          <a className="cursor-target" data-cursor-label="Email" href={`mailto:${profile.email}`}>Email</a>
        </div>
        <button className="footer__top cursor-target" data-cursor-label="Top" onClick={backToTop}>
          Back to top <ArrowUp size={15} />
        </button>
      </div>
    </footer>
  );
}