import { SearchX } from 'lucide-react';
import WorkCard from './WorkCard.jsx';
import './WorksGallery.css';

export default function WorksGallery({ projects }) {
  if (!projects || projects.length === 0) {
    return (
      <div className="works-empty">
        <SearchX size={32} aria-hidden="true" />
        <h3>No projects match those filters</h3>
        <p>Try clearing the search or selecting a different category.</p>
      </div>
    );
  }
  return (
    <div className="works-grid">
      {projects.map(p => (
        <div key={p.id} className="works-grid__item">
          <WorkCard project={p} />
        </div>
      ))}
    </div>
  );
}