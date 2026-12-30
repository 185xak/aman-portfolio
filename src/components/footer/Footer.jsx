import { ArrowUp, Instagram, Linkedin, Github, Mail } from 'lucide-react';
import { profile } from '../../data/profile.js';
import { socialLinks } from '../../data/socialLinks.js';
import flamesUrl from '../../assets/images/footer-flames.svg';
import './Footer.css';

const ICONS = {
  Instagram,
  LinkedIn: Linkedin,
  GitHub: Github,
  Email: Mail
};

export default function Footer() {
  const backToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const year = new Date().getFullYear();

  const accounts = [
    {
      label: 'Instagram',
      href: socialLinks.find(l => l.label === 'Instagram')?.href || 'https://www.instagram.com/artxak'
    },
    {
      label: 'LinkedIn',
      href: socialLinks.find(l => l.label === 'LinkedIn')?.href || 'https://www.linkedin.com/in/aman-kushwaha185'
    },
    {
      label: 'GitHub',
      href: socialLinks.find(l => l.label === 'GitHub')?.href || 'https://github.com/185xak'
    },
    {
      label: 'Email',
      href: `mailto:${profile.email}`
    }
  ];

  return (
    <footer className="footer">
      <img
        className="footer__flames"
        src={flamesUrl}
        alt=""
        aria-hidden="true"
        draggable={false}
      />

      <div className="footer__content">
        <div className="container footer__inner">
          <div className="footer__brand-block">
            <div className="footer__brand">{profile.name}</div>
            <p className="footer__copy">
              © {year} {profile.name}. All rights reserved.
            </p>
          </div>

          <div className="footer__links" aria-label="Social links">
            {accounts.map(item => {
              const Icon = ICONS[item.label] || Mail;
              const isMail = item.label === 'Email';
              return (
                <a
                  key={item.label}
                  className="footer__social cursor-target"
                  data-cursor-label={item.label}
                  href={item.href}
                  target={isMail ? undefined : '_blank'}
                  rel={isMail ? undefined : 'noreferrer'}
                >
                  <Icon size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{item.label}</span>
                </a>
              );
            })}
          </div>

          <button
            className="footer__top cursor-target"
            data-cursor-label="Top"
            onClick={backToTop}
            type="button"
          >
            Back to Top <ArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}