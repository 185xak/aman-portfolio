import SectionHeading from '../common/SectionHeading.jsx';
import Skills from './Skills.jsx';
import ProfileLinks from './ProfileLinks.jsx';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Always curious, always creating."
        />
        <div className="about-grid">
          <div>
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

            <div className="about-block">
              <h3>Experience & Involvement</h3>
              <p className="about-text">Places I've learned, contributed and created.</p>
              <ul className="about-list">
                <li>
                  <strong>BEIYO : Graphic Design Intern</strong><br />
                  Worked on brand-consistent digital creatives, social media designs and marketing materials.
                </li>
                <li>
                  <strong>KBRIJ Engineering & Rail Solution : Software Engineering & Automation Intern</strong><br />
                  Contributed to UI/UX design and frontend development for a smart hotel management platform.
                </li>
                <li>
                  <strong>Prashikshan AI / SARTHI : AI Intern</strong><br />
                  Worked on UI design and frontend development for an AI-powered interview preparation platform.
                </li>
                <li>
                  <strong>HackIndore 4.0 : Head of Design</strong><br />
                  Led visual design planning and execution for the event.
                </li>
                <li>
                  <strong>Club Pratibimb : Graphic Designer</strong><br />
                  Contributed to creative work for Graffathon'25, recognised by the Golden Book of World Records.
                </li>
                <li>
                  <strong>AAROHAN 2026 : Graphic Design Lead</strong><br />
                  Led graphic design contributions, alongside design work for AAROHAN 2025, AAYAM 2025 and UDAAN 2025.
                </li>
              </ul>
            </div>
          </div>
          <aside className="about-side">
            <p className="eyebrow">Tools & Skills</p>
            <Skills />
            <p className="eyebrow" style={{ marginTop: '28px' }}>Find Me Online</p>
            <ProfileLinks />
          </aside>
        </div>
      </div>
    </section>
  );
}