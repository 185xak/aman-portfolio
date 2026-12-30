import SectionHeading from '../common/SectionHeading.jsx';
import Skills from './Skills.jsx';
import ProfileLinks from './ProfileLinks.jsx';
import ExperienceTimeline from './ExperienceTimeline.jsx';
import './About.css';

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="section about-top-section">
        <div className="container">
          <SectionHeading
            eyebrow="About Me"
            title="Always curious, always creating."
          />
          <div className="about-top-grid">
            <div className="about-copy">
              <p className="about-lead">
                I'm Aman, an Information Technology student at SGSITS, Indore, with a strong interest in visual design and creative technology.
              </p>
              <p className="about-text">
                My journey revolves around exploring different ways to create. Sometimes it's designing a visual identity, sometimes building a digital interface, sketching something from imagination or experimenting with code.
              </p>
              <p className="about-text">
                I enjoy moving between design and technology, learning through hands-on projects and turning ideas into things people can actually experience.
              </p>
              <p className="about-text">
                I'm still exploring, learning and figuring out what I can create next.
              </p>
            </div>

            <aside className="about-links">
              <p className="eyebrow">Find Me Online</p>
              <ProfileLinks />
            </aside>
          </div>
        </div>
      </div>

      <div className="about-skills-section">
        <div className="container">
          <p className="eyebrow">Tools & Skills</p>
          <Skills />
        </div>
      </div>

      <ExperienceTimeline />
    </section>
  );
}