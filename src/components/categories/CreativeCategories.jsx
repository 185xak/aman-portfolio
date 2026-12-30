import { useEffect, useState } from 'react';
import SectionHeading from '../common/SectionHeading.jsx';
import CategoryCard from './CategoryCard.jsx';
import { categories } from '../../data/categories.js';
import { getPublishedProjects } from '../../services/projectService.js';
import './CreativeCategories.css';

export default function CreativeCategories() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    let alive = true;
    getPublishedProjects()
      .then(data => { if (alive) setProjects(data || []); })
      .catch(() => { if (alive) setProjects([]); });
    return () => { alive = false; };
  }, []);

  return (
    <section id="categories" className="section creative-categories">
      <div className="container">
        <SectionHeading
          eyebrow="Creative Categories"
          title="Different ways I like to create"
          subtitle="From building brand identities to exploring digital interfaces and experimenting with visual ideas, here's a look at the different creative directions I work in."
        />
        <div className="cat-grid">
          {categories.map((cat, i) => {
            const matching = projects.filter(p => p.category_id === cat.id);
            return (
              <CategoryCard
                key={cat.id}
                category={cat}
                preview={matching[0]?.cover_image_url}
                count={matching.length}
                index={i}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}