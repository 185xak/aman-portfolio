import { useMemo, useState } from 'react';
import { Search, Pencil, Trash2, Star } from 'lucide-react';
import { categories } from '../../data/categories.js';
import './AdminProjectList.css';

export default function AdminProjectList({ projects, loading, onEdit, onDelete }) {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return projects;
    return projects.filter(p =>
      (p.title || '').toLowerCase().includes(q) ||
      (p.slug || '').toLowerCase().includes(q) ||
      (p.category_id || '').toLowerCase().includes(q)
    );
  }, [projects, search]);

  if (loading) {
    return <div className="apl-loading">Loading projects…</div>;
  }

  if (!projects || projects.length === 0) {
    return (
      <div className="apl-empty">
        <h3>No projects yet</h3>
        <p>Use the "Add Project" button above to create your first one.</p>
      </div>
    );
  }

  return (
    <>
      <div className="apl-toolbar">
        <div className="apl-search">
          <Search size={16} />
          <input
            type="search"
            placeholder="Search by title, slug or category…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            aria-label="Search projects"
          />
        </div>
        <span className="apl-count">
          {filtered.length} / {projects.length} projects
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="apl-empty">
          <h3>No matches</h3>
          <p>Try a different search term.</p>
        </div>
      ) : (
        <table className="apl-table">
          <thead>
            <tr>
              <th style={{ width: 80 }}>Cover</th>
              <th>Title</th>
              <th>Category</th>
              <th>Status</th>
              <th style={{ width: 70 }}>Featured</th>
              <th style={{ width: 100 }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map(p => {
              const category = categories.find(c => c.id === p.category_id);
              const cover = p.cover_image_url || p.images?.[0]?.image_url || '';
              return (
                <tr key={p.id}>
                  <td data-label="Cover">
                    <div className="apl-thumb">
                      {cover ? <img src={cover} alt="" /> : 'None'}
                    </div>
                  </td>
                  <td data-label="Title">
                    <div className="apl-title">{p.title}</div>
                    <div className="apl-slug">/{p.slug}</div>
                  </td>
                  <td data-label="Category" className="apl-cat">
                    {category?.name || p.category_id || '—'}
                  </td>
                  <td data-label="Status">
                    <span className={`apl-status apl-status--${p.status}`}>
                      {p.status}
                    </span>
                  </td>
                  <td data-label="Featured">
                    <Star
                      size={18}
                      className={p.is_featured ? 'apl-featured' : 'apl-featured--off'}
                      fill={p.is_featured ? 'currentColor' : 'none'}
                    />
                  </td>
                  <td data-label="Actions">
                    <div className="apl-actions">
                      <button
                        className="apl-icon-btn"
                        onClick={() => onEdit(p)}
                        title="Edit"
                        aria-label={`Edit ${p.title}`}
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        className="apl-icon-btn apl-icon-btn--danger"
                        onClick={() => onDelete(p)}
                        title="Delete"
                        aria-label={`Delete ${p.title}`}
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      )}
    </>
  );
}