import { Link } from 'react-router-dom';
import { categories } from '../../data/categories.js';

export default function WorkCard({ project }) {
  const category = categories.find(c => c.id === project.category_id);
  const cover = project.cover_image_url || project.images?.[0]?.image_url || '';
  return (
    <Link
      to={`/project/${project.slug}`}
      className="work-card cursor-target"
      data-cursor-label="View project"
    >
      <div className="work-card__media">
        {cover ? (
          <img src={cover} alt={project.title} loading="lazy" decoding="async" />
        ) : (
          <div className="work-card__placeholder" aria-hidden="true">No image</div>
        )}
      </div>
      <div className="work-card__body">
        <span className="work-card__cat">
          {category?.name || project.category_id || 'Project'}
        </span>
        <h3 className="work-card__title">{project.title}</h3>
        {project.description && (
          <p className="work-card__desc">{project.description}</p>
        )}
        {(project.year || project.tools) && (
          <div className="work-card__meta">
            {project.year && <span>{project.year}</span>}
            {project.tools && <span>{project.tools}</span>}
          </div>
        )}
      </div>
    </Link>
  );
}