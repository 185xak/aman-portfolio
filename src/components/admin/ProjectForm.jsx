import { useEffect, useState } from 'react';
import { Save, X } from 'lucide-react';
import { categories } from '../../data/categories.js';
import ImageUploader from './ImageUploader.jsx';
import { slugify } from '../../services/localProjectStore.js';
import './ProjectForm.css';

const EMPTY = {
  title: '',
  slug: '',
  description: '',
  category_id: categories[0]?.id || '',
  year: '',
  tools: '',
  project_url: '',
  is_featured: false,
  status: 'draft',
  images: []
};

export default function ProjectForm({ project, onSave, onCancel }) {
  const isEdit = Boolean(project && project.id);
  const [values, setValues] = useState(() => ({
    ...EMPTY,
    ...(project || {}),
    images: (project?.images || []).map((img, i) => ({
      id: img.id || `img-${i}`,
      image_url: img.image_url,
      display_order: img.display_order ?? i
    }))
  }));
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState('');
  const [slugTouched, setSlugTouched] = useState(isEdit);

  useEffect(() => {
    if (!isEdit && !slugTouched) {
      setValues(v => ({ ...v, slug: slugify(v.title) }));
    }
  }, [values.title, isEdit, slugTouched]);

  const setField = (key, value) => {
    setValues(v => ({ ...v, [key]: value }));
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!values.title.trim()) next.title = 'Title is required.';
    if (!values.category_id) next.category_id = 'Pick a category.';
    if (values.project_url && !/^https?:\/\//i.test(values.project_url.trim())) {
      next.project_url = 'URL must start with http:// or https://';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = async e => {
    e.preventDefault();
    if (saving) return;
    if (!validate()) return;
    setSaving(true);
    setSaveError('');

    const images = (values.images || []).map((img, i) => ({
      id: img.id,
      image_url: img.image_url,
      display_order: i
    }));

    const payload = {
      title: values.title.trim(),
      slug: values.slug.trim() || slugify(values.title),
      description: values.description.trim(),
      category_id: values.category_id,
      year: values.year ? String(values.year).trim() : '',
      tools: values.tools.trim(),
      project_url: values.project_url.trim(),
      is_featured: Boolean(values.is_featured),
      status: values.status === 'draft' ? 'draft' : 'published',
      cover_image_url: images[0]?.image_url || '',
      images
    };

    try {
      await Promise.race([
        onSave(payload),
        new Promise((_, reject) =>
          setTimeout(
            () => reject(new Error('Save timed out after 45s. Check your connection, or sign out and sign in again.')),
            45000
          )
        )
      ]);
    } catch (err) {
      console.error(err);
      setSaveError(err.message || 'Could not save the project.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="pf" onSubmit={onSubmit} noValidate>
      <h2 className="pf__title">{isEdit ? `Edit project` : 'New project'}</h2>

      {saveError ? <div className="pf__save-error">{saveError}</div> : null}

      <div className="pf__section">
        <div className="pf__section-title">Basic info</div>
        <div className="pf__grid">
          <div className="pf__row pf__row--full">
            <label htmlFor="pf-title">Title <span className="pf__req">*</span></label>
            <input
              id="pf-title"
              type="text"
              value={values.title}
              onChange={e => setField('title', e.target.value)}
              placeholder="e.g. Festival Poster Series"
            />
            {errors.title ? <span className="pf__error">{errors.title}</span> : null}
          </div>
          <div className="pf__row pf__row--full">
            <label htmlFor="pf-slug">Slug</label>
            <input
              id="pf-slug"
              type="text"
              value={values.slug}
              onChange={e => { setSlugTouched(true); setField('slug', e.target.value); }}
              placeholder="auto-generated from title"
            />
            <span className="pf__hint">Used in the URL: /project/&lt;slug&gt;</span>
          </div>
          <div className="pf__row pf__row--full">
            <label htmlFor="pf-desc">Description</label>
            <textarea
              id="pf-desc"
              value={values.description}
              onChange={e => setField('description', e.target.value)}
              placeholder="Short description shown on the gallery and detail pages."
            />
          </div>
        </div>
      </div>

      <div className="pf__section">
        <div className="pf__section-title">Details</div>
        <div className="pf__grid">
          <div className="pf__row">
            <label htmlFor="pf-category">Category <span className="pf__req">*</span></label>
            <select
              id="pf-category"
              value={values.category_id}
              onChange={e => setField('category_id', e.target.value)}
            >
              {categories.map(c => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
            {errors.category_id ? <span className="pf__error">{errors.category_id}</span> : null}
          </div>
          <div className="pf__row">
            <label htmlFor="pf-year">Year</label>
            <input
              id="pf-year"
              type="text"
              value={values.year}
              onChange={e => setField('year', e.target.value)}
              placeholder="e.g. 2025"
            />
          </div>
          <div className="pf__row">
            <label htmlFor="pf-tools">Tools</label>
            <input
              id="pf-tools"
              type="text"
              value={values.tools}
              onChange={e => setField('tools', e.target.value)}
              placeholder="e.g. Figma, Illustrator"
            />
          </div>
          <div className="pf__row">
            <label htmlFor="pf-url">External link</label>
            <input
              id="pf-url"
              type="url"
              value={values.project_url}
              onChange={e => setField('project_url', e.target.value)}
              placeholder="https://…"
            />
            {errors.project_url ? <span className="pf__error">{errors.project_url}</span> : null}
          </div>
        </div>
      </div>

      <div className="pf__section">
        <div className="pf__section-title">Visibility</div>
        <div className="pf__grid">
          <div className="pf__row pf__row--full">
            <label className="pf__checkbox">
              <input
                type="checkbox"
                checked={Boolean(values.is_featured)}
                onChange={e => setField('is_featured', e.target.checked)}
              />
              <span>
                <span className="pf__checkbox-title">Feature on homepage</span>
                <span className="pf__checkbox-sub">Shows in the Featured Works carousel on the home page.</span>
              </span>
            </label>
          </div>
          <div className="pf__row pf__row--full">
            <label>Status</label>
            <div className="pf__status-group">
              <label className={`pf__status-option${values.status === 'published' ? ' pf__status-option--active' : ''}`}>
                <input
                  type="radio"
                  name="status"
                  value="published"
                  checked={values.status === 'published'}
                  onChange={() => setField('status', 'published')}
                />
                <div className="pf__status-option-title">Published</div>
                <div className="pf__status-option-sub">Visible on the public site</div>
              </label>
              <label className={`pf__status-option${values.status === 'draft' ? ' pf__status-option--active' : ''}`}>
                <input
                  type="radio"
                  name="status"
                  value="draft"
                  checked={values.status === 'draft'}
                  onChange={() => setField('status', 'draft')}
                />
                <div className="pf__status-option-title">Draft</div>
                <div className="pf__status-option-sub">Only visible in admin</div>
              </label>
            </div>
          </div>
        </div>
      </div>

      <div className="pf__section">
        <div className="pf__section-title">Images</div>
        <ImageUploader
          images={values.images}
          onChange={next => setField('images', next)}
          disabled={saving}
        />
      </div>

      <div className="pf__actions">
        <button
          type="button"
          className="admin-btn admin-btn--ghost"
          onClick={onCancel}
          disabled={saving}
        >
          <X size={16} /> Cancel
        </button>
        <button
          type="submit"
          className="admin-btn admin-btn--primary"
          disabled={saving}
        >
          <Save size={16} /> {saving ? 'Saving…' : (isEdit ? 'Save changes' : 'Create project')}
        </button>
      </div>
    </form>
  );
}