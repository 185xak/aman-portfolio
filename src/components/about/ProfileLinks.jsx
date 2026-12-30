import { socialLinks } from '../../data/socialLinks.js';

export default function ProfileLinks() {
  return (
    <div className="profile-links">
      {socialLinks.map(link => (
        <a
          key={link.href}
          href={link.href}
          target="_blank"
          rel="noreferrer"
          className="profile-link cursor-target"
          data-cursor-label={link.label}
        >
          <span className="profile-link__body">
            <span className="profile-link__label">{link.title || link.label}</span>
            {link.description ? (
              <span className="profile-link__desc">{link.description}</span>
            ) : null}
          </span>
          <span className="profile-link__handle">{link.handle}</span>
        </a>
      ))}
    </div>
  );
}