import { Link } from 'react-router-dom';
import { categories } from '../../data/categories.js';

export default function FeaturedProjectCard({ project }) {
  const category = categories.find(c => c.id === project.category_id);
  return (
    <Link
      to={`/project/${project.slug}`}
      className="fw-card cursor-target"
      data-cursor-label="View project"
    >
      <div className="fw-card__media">
        <img
          src={project.cover_image_url}
          alt={project.title}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="fw-card__body">
        <span className="fw-card__cat">{category?.name || project.category_id}</span>
        <h3 className="fw-card__title">{project.title}</h3>
        <p className="fw-card__desc">{project.description}</p>
      </div>
    </Link>
  );
}