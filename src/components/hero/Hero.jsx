import { ArrowRight } from 'lucide-react';
import HeroBackground from '../background/HeroBackground.jsx';
import HeroName from './HeroName.jsx';
import HeroPortrait from './HeroPortrait.jsx';
import { profile } from '../../data/profile.js';
import RotatingRole from './RotatingRole.jsx';
import './Hero.css';

export default function Hero() {
  const scrollToWorks = () => {
    document.getElementById('works')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section id="home" className="hero">
      <HeroBackground />
      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero__eyebrow">Designer • Developer • Creative Mind — Indore, India</p>
          <HeroName />
          <p className="hero__tagline">
            <RotatingRole />
          </p>
          <p className="hero__intro">{profile.intro}</p>
          <div className="hero__actions">
            <button className="hero__cta cursor-target" data-cursor-label="View work" onClick={scrollToWorks}>
              Explore My Work <ArrowRight size={18} />
            </button>
            <a className="hero__link cursor-target" data-cursor-label="About me" href="#about">
              More About Me
            </a>
          </div>
          <div className="hero__socials">
            <a className="cursor-target" data-cursor-label="Instagram" href="https://www.instagram.com/artxak" target="_blank" rel="noreferrer">Instagram</a>
            <a className="cursor-target" data-cursor-label="LinkedIn" href="https://www.linkedin.com/in/aman-kushwaha185" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="cursor-target" data-cursor-label="Email" href="mailto:amankushwaha010805@gmail.com">Email</a>
          </div>
        </div>
        <HeroPortrait />
      </div>
    </section>
  );
}