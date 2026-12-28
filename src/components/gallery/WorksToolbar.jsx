import { Search, X } from 'lucide-react';
import { categories } from '../../data/categories.js';
import './WorksToolbar.css';

export default function WorksToolbar({
  search,
  onSearchChange,
  activeCategory,
  onCategoryChange,
  counts,
  totalCount
}) {
  const filters = [
    { id: 'all', name: 'All', count: totalCount },
    ...categories.map(c => ({ id: c.slug, name: c.name, count: counts[c.id] || 0 }))
  ];

  return (
    <div className="works-toolbar">
      <div className="works-toolbar__search">
        <Search size={18} aria-hidden="true" />
        <input
          type="search"
          value={search}
          onChange={e => onSearchChange(e.target.value)}
          placeholder="Search projects by title, description or category…"
          aria-label="Search projects"
        />
        {search && (
          <button
            className="works-toolbar__clear"
            type="button"
            onClick={() => onSearchChange('')}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        )}
      </div>
      <div className="works-toolbar__filters" role="tablist" aria-label="Filter by category">
        {filters.map(f => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={activeCategory === f.id}
            className={`works-filter${activeCategory === f.id ? ' works-filter--active' : ''}`}
            onClick={() => onCategoryChange(f.id)}
          >
            <span>{f.name}</span>
            <span className="works-filter__count">{f.count}</span>
          </button>
        ))}
      </div>
    </div>
  );
}