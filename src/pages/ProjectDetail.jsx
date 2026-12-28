import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Calendar, Wrench, Tag } from 'lucide-react';
import { categories } from '../data/categories.js';
import TechHeading from '../components/common/TechHeading.jsx';
import { getProjectBySlug } from '../services/projectService.js';
import './ProjectDetail.css';

export default function ProjectDetail() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    setNotFound(false);
    setProject(null);
    getProjectBySlug(slug)
      .then(data => {
        if (!alive) return;
        if (!data) setNotFound(true);
        else setProject(data);
      })
      .catch(err => {
        console.error(err);
        if (alive) setNotFound(true);
      })
      .finally(() => { if (alive) setLoading(false); });
    return () => { alive = false; };
  }, [slug]);

  if (loading) {
    return (
      <main className="page page-project">
        <div className="container">
          <p className="pd-state">Loading project…</p>
        </div>
      </main>
    );
  }

  if (notFound || !project) {
    return (
      <main className="page page-project">
        <div className="container">
          <div className="pd-notfound">
            <p className="eyebrow">Not found</p>
            <TechHeading as="h1" text="That project doesn't exist" size="lg" className="pd-notfound__title" />
            <p className="pd-notfound__sub">
              It may have been removed, set to draft, or the link is incorrect.
            </p>
            <Link to="/works" className="pd-back cursor-target" data-cursor-label="Back">
              <ArrowLeft size={18} /> Back to all works
            </Link>
          </div>
        </div>
      </main>
    );
  }

  const category = categories.find(c => c.id === project.category_id);
  const images = (project.images || [])
    .slice()
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
  const heroImage = images[0]?.image_url || project.cover_image_url;
  const gallery = images.length > 1 ? images.slice(1) : [];

  return (
    <main className="page page-project">
      <section className="section pd-head">
        <div className="container">
          <Link to="/works" className="pd-back cursor-target" data-cursor-label="Back">
            <ArrowLeft size={18} /> Back to all works
          </Link>
          <div className="pd-head__top">
            <p className="eyebrow">
              {category?.name || project.category_id || 'Project'}
            </p>
            <TechHeading as="h1" text={project.title} size="lg" className="pd-title" />
            {project.description && (
              <p className="pd-desc">{project.description}</p>
            )}
            <div className="pd-meta">
              {project.year && (
                <span className="pd-meta__item">
                  <Calendar size={14} /> {project.year}
                </span>
              )}
              {project.tools && (
                <span className="pd-meta__item">
                  <Wrench size={14} /> {project.tools}
                </span>
              )}
              {category?.name && (
                <span className="pd-meta__item">
                  <Tag size={14} /> {category.name}
                </span>
              )}
              {project.project_url && (
                <a
                  className="pd-meta__link cursor-target"
                  data-cursor-label="Open"
                  href={project.project_url}
                  target="_blank"
                  rel="noreferrer"
                >
                  View live project <ExternalLink size={14} />
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {heroImage && (
        <section className="section pd-hero">
          <div className="container">
            <div className="pd-hero__frame">
              <img src={heroImage} alt={project.title} />
            </div>
          </div>
        </section>
      )}

      {gallery.length > 0 && (
        <section className="section pd-gallery">
          <div className="container">
            <TechHeading as="h2" text="More from this project" size="md" className="pd-gallery__title" />
            <div className="pd-gallery__grid">
              {gallery.map(img => (
                <figure key={img.id} className="pd-gallery__item">
                  <img
                    src={img.image_url}
                    alt={`${project.title} — detail`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>
              ))}
            </div>
          </div>
        </section>
      )}

      {!heroImage && gallery.length === 0 && (
        <section className="section pd-hero">
          <div className="container">
            <div className="pd-hero__placeholder">
              No images for this project yet.
            </div>
          </div>
        </section>
      )}
    </main>
  );
}