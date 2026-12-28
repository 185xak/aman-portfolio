import { isSupabaseConfigured, supabase } from './supabase.js';
import * as localStore from './localProjectStore.js';

const subscribers = new Set();

export const subscribeProjects = fn => {
  subscribers.add(fn);
  return () => subscribers.delete(fn);
};

const notify = () => {
  subscribers.forEach(fn => { try { fn(); } catch (err) { console.error(err); } });
};

const sortImages = images => {
  return (images || [])
    .map((img, i) => ({
      id: img.id || `img-${i}`,
      image_url: img.image_url || img.url || '',
      display_order: img.display_order ?? img.order ?? i
    }))
    .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0));
};

const mapRow = row => {
  const images = sortImages(row.project_images || row.images);
  return {
    ...row,
    images,
    cover_image_url: row.cover_image_url || images[0]?.image_url || ''
  };
};

// ---------- Public read API ----------

export async function getPublishedProjects() {
  if (!isSupabaseConfigured) return localStore.getPublished();
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .eq('status', 'published')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []).map(mapRow);
}

export async function getFeaturedProjects() {
  if (!isSupabaseConfigured) return localStore.getFeatured();
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .eq('status', 'published')
    .eq('is_featured', true)
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []).map(mapRow);
}

export async function getProjectBySlug(slug) {
  if (!isSupabaseConfigured) return localStore.getBySlug(slug);
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data);
}

// ---------- Admin CRUD ----------

export async function getAllProjects() {
  if (!isSupabaseConfigured) return localStore.getAll();
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .order('created_at', { ascending: false });
  if (error) throw error;
  return (data || []).map(mapRow);
}

export async function getProjectById(id) {
  if (!isSupabaseConfigured) return localStore.getById(id);
  const { data, error } = await supabase
    .from('projects')
    .select('*, project_images(*)')
    .eq('id', id)
    .maybeSingle();
  if (error || !data) return null;
  return mapRow(data);
}

export async function createProject(payload) {
  if (!isSupabaseConfigured) {
    const created = localStore.create(payload);
    notify();
    return created;
  }
  const { images = [], ...rest } = payload;
  const insert = {
    title: rest.title,
    slug: rest.slug,
    description: rest.description || '',
    category_id: rest.category_id || null,
    cover_image_url: rest.cover_image_url || images[0]?.image_url || null,
    year: rest.year || null,
    tools: rest.tools || null,
    project_url: rest.project_url || null,
    is_featured: Boolean(rest.is_featured),
    status: rest.status === 'draft' ? 'draft' : 'published'
  };
  const { data: created, error } = await supabase.from('projects').insert(insert).select('*').single();
  if (error) throw error;
  if (images.length) {
    const rows = images.map((img, i) => ({
      project_id: created.id,
      image_url: img.image_url,
      display_order: img.display_order ?? i
    }));
    const { error: imgErr } = await supabase.from('project_images').insert(rows);
    if (imgErr) throw imgErr;
  }
  notify();
  return getProjectById(created.id);
}

export async function updateProject(id, patch) {
  if (!isSupabaseConfigured) {
    const updated = localStore.update(id, patch);
    notify();
    return updated;
  }
  const { images, ...rest } = patch;
  const update = { ...rest };
  if (update.is_featured !== undefined) update.is_featured = Boolean(update.is_featured);
  if (update.status !== undefined) update.status = update.status === 'draft' ? 'draft' : 'published';
  Object.keys(update).forEach(k => { if (update[k] === undefined) delete update[k]; });
  if (images !== undefined && update.cover_image_url === undefined) {
    update.cover_image_url = images[0]?.image_url || null;
  }
  const { error } = await supabase.from('projects').update(update).eq('id', id);
  if (error) throw error;
  if (images !== undefined) {
    await supabase.from('project_images').delete().eq('project_id', id);
    if (images.length) {
      const rows = images.map((img, i) => ({
        project_id: id,
        image_url: img.image_url,
        display_order: img.display_order ?? i
      }));
      const { error: imgErr } = await supabase.from('project_images').insert(rows);
      if (imgErr) throw imgErr;
    }
  }
  notify();
  return getProjectById(id);
}

export async function deleteProject(id) {
  if (!isSupabaseConfigured) {
    localStore.remove(id);
    notify();
    return;
  }
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;
  notify();
}

// ---------- Demo helpers ----------

export const isLocalDemoMode = () => !isSupabaseConfigured;

export async function resetDemoData() {
  if (!isSupabaseConfigured) {
    localStore.resetToSample();
    notify();
    return;
  }
  throw new Error('Reset demo data is only available in local demo mode.');
}