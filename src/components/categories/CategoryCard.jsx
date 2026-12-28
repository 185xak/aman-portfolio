import { Link } from 'react-router-dom';

export default function CategoryCard({ category, preview, count, index }) {
  return (
    <Link
      to={`/works?category=${category.slug}`}
      className="cat-card cursor-target"
      data-cursor-label="Explore"
    >
      <div className="cat-card__media">
        {preview ? (
          <img src={preview} alt="" loading="lazy" decoding="async" />
        ) : (
          <div className="cat-card__placeholder" />
        )}
      </div>
      <div className="cat-card__top">
        <span className="cat-card__num">{String(index + 1).padStart(2, '0')}</span>
        <span className="cat-card__count">{count} {count === 1 ? 'work' : 'works'}</span>
      </div>
      <h3 className="cat-card__title">{category.name}</h3>
      <p className="cat-card__desc">{category.description}</p>
    </Link>
  );
}