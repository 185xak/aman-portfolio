import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import TechHeading from '../components/common/TechHeading.jsx';
import { categories } from '../data/categories.js';
import { getPublishedProjects, subscribeProjects } from '../services/projectService.js';
import WorksToolbar from '../components/gallery/WorksToolbar.jsx';
import WorksGallery from '../components/gallery/WorksGallery.jsx';
import './Works.css';

const ALL = 'all';

export default function Works() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState('');
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || ALL;

  const reload = () => {
    setLoading(true);
    getPublishedProjects()
      .then(data => { setProjects(data || []); setError(null); })
      .catch(err => { console.error(err); setError('Could not load projects.'); setProjects([]); })
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    reload();
    const unsub = subscribeProjects(reload);
    return unsub;
  }, []);

  const setCategory = slug => {
    const next = new URLSearchParams(searchParams);
    if (slug === ALL) next.delete('category');
    else next.set('category', slug);
    setSearchParams(next, { replace: true });
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter(p => {
      if (activeCategory !== ALL) {
        const cat = categories.find(c => c.slug === activeCategory);
        const matchesDirect = p.category_id === activeCategory;
        const matchesByCategory = cat && (p.category_id === cat.id || p.category_id === cat.slug);
        if (!matchesDirect && !matchesByCategory) return false;
      }
      if (!q) return true;
      const catName = (categories.find(c => c.id === p.category_id)?.name || '').toLowerCase();
      return (
        (p.title || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q) ||
        catName.includes(q)
      );
    });
  }, [projects, activeCategory, search]);

  const counts = useMemo(() => {
    const map = { [ALL]: projects.length };
    projects.forEach(p => {
      map[p.category_id] = (map[p.category_id] || 0) + 1;
    });
    return map;
  }, [projects]);

  return (
    <main className="page page-works">
      <section className="section works-header">
        <div className="container">
          <p className="eyebrow">Gallery</p>
            <TechHeading as="h1" text="All Works" size="lg" className="works-title" />
          <p className="works-sub">
            A living archive of design, branding, product and experimental projects.
            Search, filter, or just scroll.
          </p>
        </div>
      </section>
      <section className="section works-body">
        <div className="container">
          <WorksToolbar
            search={search}
            onSearchChange={setSearch}
            activeCategory={activeCategory}
            onCategoryChange={setCategory}
            counts={counts}
            totalCount={projects.length}
          />
          {loading ? (
            <p className="works-state">Loading projects…</p>
          ) : error ? (
            <p className="works-state works-state--error">{error}</p>
          ) : (
            <WorksGallery projects={filtered} />
          )}
        </div>
      </section>
    </main>
  );
}