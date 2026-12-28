import { socialLinks } from '../../data/socialLinks.js';

export default function ProfileLinks() {
  return (
    <div className="profile-links">
      {socialLinks.map(link => (
        <a
          key={link.label}
          href={link.href}
          target={link.href.startsWith('mailto:') ? undefined : '_blank'}
          rel="noreferrer"
          className="profile-link cursor-target"
          data-cursor-label={link.label}
        >
          <span className="profile-link__label">{link.label}</span>
          <span className="profile-link__handle">{link.handle}</span>
        </a>
      ))}
    </div>
  );
}