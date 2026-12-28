import TechHeading from './TechHeading.jsx';
import './SectionHeading.css';

export default function SectionHeading({ eyebrow, title, subtitle, action }) {
  return (
    <div className="section-heading">
      <div className="section-heading__copy">
        {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
        <TechHeading as="h2" text={title} size="md" className="section-heading__title" />
        {subtitle ? <p className="section-heading__sub">{subtitle}</p> : null}
      </div>
      {action ? <div className="section-heading__action">{action}</div> : null}
    </div>
  );
}