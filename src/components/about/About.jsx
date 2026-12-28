import SectionHeading from '../common/SectionHeading.jsx';
import Skills from './Skills.jsx';
import ProfileLinks from './ProfileLinks.jsx';
import { profile } from '../../data/profile.js';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <SectionHeading
          eyebrow="About Me"
          title="Designer, creator, builder"
          subtitle="I work across graphic design, digital product design, art and creative development."
        />
        <div className="about-grid">
          <div>
            <p className="about-lead">{profile.intro}</p>
            <p className="about-text">
              I'm currently pursuing B.Tech in Information Technology at SGSITS, Indore, while working on visual design,
              UI/UX and frontend projects. I enjoy moving between disciplines — a logo study, a poster series, an interface
              prototype or a small creative coding experiment.
            </p>
            <div className="about-block">
              <h3>Experience & background</h3>
              <ul className="about-list">
                <li>Graphic Design Intern at BEIYO (Beiyo Techvenn Pvt. Ltd.) — brand-consistent digital assets, social creatives and marketing materials.</li>
                <li>Software Engineering & Automation Intern at KBRIJ Engineering & Rail Solution — UI/UX and frontend contributions for a smart hotel platform.</li>
                <li>AI Intern at SARTHI (Prashikshan AI, SGSITS) — UI design and frontend work for an AI-powered interview preparation platform.</li>
                <li>Coordinator, #include SGSITS; Head of Design for HackIndore 4.0 — event visual identity, design planning and execution.</li>
                <li>Graphic Designer with Club Pratibimb — contributed to Graffathon'25, recognised by the Golden Book of World Records.</li>
                <li>Graphic Design Lead, AAROHAN 2026; design contributions to AAROHAN 2025, AAYAM 2025 and UDAAN 2025.</li>
              </ul>
            </div>
            <div className="about-block">
              <h3>Selected highlights</h3>
              <ul className="about-list">
                <li>GirlScript Summer of Code 2026 — Top 7% of 47,926 participants, leaderboard rank #3,232.</li>
                <li>LeetCode — 400+ problems solved, peak contest rating 1560+.</li>
                <li>Smart India Hackathon 2025 & 2026 internal evaluation shortlists; Bhasha Bandhu Hackathon (Microsoft, 2025); Core Nexus Hackathon 2025.</li>
                <li>JEE Main 2024 — 96.32 percentile.</li>
                <li>Certifications — Introduction to Generative AI (Google Cloud), Claude 101 (Anthropic), Figma Bootcamp (LetsUpgrade).</li>
                <li>NCC 'A' Certificate holder.</li>
              </ul>
            </div>
          </div>
          <aside className="about-side">
            <p className="eyebrow">Tools & Skills</p>
            <Skills />
            <p className="eyebrow" style={{ marginTop: '28px' }}>Profiles</p>
            <ProfileLinks />
          </aside>
        </div>
      </div>
    </section>
  );
}