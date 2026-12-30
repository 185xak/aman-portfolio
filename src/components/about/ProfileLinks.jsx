import { Instagram, Linkedin, Github, ArrowUpRight } from 'lucide-react';
import { socialLinks } from '../../data/socialLinks.js';

const PLATFORMS = {
  Instagram: {
    Icon: Instagram,
    color: '#F472B6',
    bg: 'rgba(225, 48, 108, 0.14)',
    border: 'rgba(225, 48, 108, 0.38)',
    glow: 'rgba(225, 48, 108, 0.18)'
  },
  LinkedIn: {
    Icon: Linkedin,
    color: '#60A5FA',
    bg: 'rgba(10, 102, 194, 0.2)',
    border: 'rgba(96, 165, 250, 0.38)',
    glow: 'rgba(10, 102, 194, 0.2)'
  },
  GitHub: {
    Icon: Github,
    color: '#F2EFE9',
    bg: 'rgba(242, 239, 233, 0.09)',
    border: 'rgba(242, 239, 233, 0.25)',
    glow: 'rgba(242, 239, 233, 0.1)'
  }
};

const FALLBACK = {
  Icon: ArrowUpRight,
  color: '#FF6A3D',
  bg: 'rgba(255, 106, 61, 0.14)',
  border: 'rgba(255, 106, 61, 0.38)',
  glow: 'rgba(255, 106, 61, 0.18)'
};

const splitTitle = link => {
  const raw = String(link.title || link.label || '').trim();
  const parts = raw.split(/\s*—\s*/);
  const brand = (parts[0] || link.label || '').trim();
  const subtitle = parts.slice(1).join(' — ').trim();
  return { brand, subtitle };
};

export default function ProfileLinks() {
  return (
    <div className="profile-links">
      {socialLinks.map(link => {
        const platform = PLATFORMS[link.label] || FALLBACK;
        const Icon = platform.Icon;
        const { brand, subtitle } = splitTitle(link);

        return (
          <a
            key={link.href}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="profile-link cursor-target"
            data-cursor-label={link.label}
            style={{
              '--brand': platform.color,
              '--brand-bg': platform.bg,
              '--brand-border': platform.border,
              '--brand-glow': platform.glow
            }}
          >
            <div className="profile-link__head">
              <div className="profile-link__identity">
                <span className="profile-link__icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2.1} />
                </span>
                <div className="profile-link__titles">
                  <span className="profile-link__brand">{brand}</span>
                  {subtitle ? (
                    <span className="profile-link__subtitle">{subtitle}</span>
                  ) : null}
                </div>
              </div>
              <span className="profile-link__arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </div>

            {link.description ? (
              <p className="profile-link__desc">{link.description}</p>
            ) : null}

            <div className="profile-link__foot">
              <span className="profile-link__handle">{link.handle}</span>
              <span className="profile-link__visit">View profile</span>
            </div>
          </a>
        );
      })}
    </div>
  );
}