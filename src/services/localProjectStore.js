import { sampleProjects } from '../data/projects.js';

const STORAGE_KEY = 'aman-portfolio.projects.v1';
const listeners = new Set();
let cache = null;

const nowISO = () => new Date().toISOString();

export const slugify = text =>
  String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80);

const normalize = project => ({
  id: project.id || `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  title: project.title || 'Untitled',
  slug: project.slug || slugify(project.title) || `project-${Date.now()}`,
  description: project.description || '',
  category_id: project.category_id || '',
  cover_image_url: project.cover_image_url || '',
  year: project.year || '',
  tools: project.tools || '',
  project_url: project.project_url || '',
  is_featured: Boolean(project.is_featured),
  status: project.status === 'draft' ? 'draft' : 'published',
  images: Array.isArray(project.images)
    ? project.images.map((img, i) => ({
        id: img.id || `img-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 8)}`,
        image_url: img.image_url || '',
        display_order: img.display_order ?? i
      }))
    : [],
  created_at: project.created_at || nowISO(),
  updated_at: project.updated_at || nowISO()
});

const seed = () => sampleProjects.map(p => normalize(p));

const load = () => {
  if (cache) return cache;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    cache = raw ? JSON.parse(raw).map(normalize) : seed();
    if (!raw) {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cache)); } catch (_) { /* ignore */ }
    }
  } catch (err) {
    console.warn('[localProjectStore] load failed, reseeding', err);
    cache = seed();
  }
  return cache;
};

const persist = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
  } catch (err) {
    console.error('[localProjectStore] persist failed', err);
    throw new Error('Local storage is full. Delete some projects or reduce image sizes.');
  }
};

const emit = () => {
  listeners.forEach(fn => { try { fn(); } catch (err) { console.error(err); } });
};

export const subscribe = fn => {
  listeners.add(fn);
  return () => listeners.delete(fn);
};

const clone = p => ({ ...p, images: (p.images || []).map(i => ({ ...i })) });

const uniqueSlug = (base, excludeId) => {
  const arr = load();
  const taken = new Set(arr.filter(p => p.id !== excludeId).map(p => p.slug));
  const clean = base || `project-${Date.now()}`;
  if (!taken.has(clean)) return clean;
  let n = 2;
  while (taken.has(`${clean}-${n}`)) n++;
  return `${clean}-${n}`;
};

export const getAll = () => load().map(clone);
export const getPublished = () => load().filter(p => p.status === 'published').map(clone);
export const getFeatured = () => load().filter(p => p.status === 'published' && p.is_featured).map(clone);

export const getById = id => {
  const found = load().find(p => p.id === id);
  return found ? clone(found) : null;
};

export const getBySlug = slug => {
  const found = load().find(p => p.slug === slug && p.status === 'published');
  return found ? clone(found) : null;
};

export const getBySlugAdmin = slug => {
  const found = load().find(p => p.slug === slug);
  return found ? clone(found) : null;
};

export const create = data => {
  load();
  const baseSlug = data.slug ? slugify(data.slug) : slugify(data.title);
  const project = normalize({
    ...data,
    id: data.id || `local-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    slug: uniqueSlug(baseSlug, null),
    created_at: nowISO(),
    updated_at: nowISO()
  });
  if (!project.cover_image_url && project.images[0]) {
    project.cover_image_url = project.images[0].image_url;
  }
  cache.unshift(project);
  persist();
  emit();
  return clone(project);
};

export const update = (id, patch) => {
  load();
  const idx = cache.findIndex(p => p.id === id);
  if (idx < 0) throw new Error('Project not found');
  const existing = cache[idx];
  const merged = {
    ...existing,
    ...patch,
    id: existing.id,
    updated_at: nowISO()
  };
  if (patch.images !== undefined) {
    merged.images = patch.images;
  }
  if (patch.slug !== undefined && patch.slug !== existing.slug) {
    merged.slug = uniqueSlug(slugify(patch.slug) || existing.slug, id);
  } else if (patch.title !== undefined && patch.title !== existing.title && patch.slug === undefined) {
    merged.slug = uniqueSlug(slugify(patch.title) || existing.slug, id);
  }
  if (merged.images && merged.images.length && !patch.cover_image_url) {
    merged.cover_image_url = merged.cover_image_url || merged.images[0].image_url;
  }
  cache[idx] = normalize(merged);
  persist();
  emit();
  return clone(cache[idx]);
};

export const remove = id => {
  load();
  const idx = cache.findIndex(p => p.id === id);
  if (idx < 0) throw new Error('Project not found');
  cache.splice(idx, 1);
  persist();
  emit();
};

export const resetToSample = () => {
  cache = seed();
  persist();
  emit();
};

export const clearAll = () => {
  cache = [];
  persist();
  emit();
};