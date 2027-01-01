import { isSupabaseConfigured, supabase } from './supabase.js';
import * as localStore from './localProjectStore.js';
import { uploadProjectImages, deleteProjectImages } from './supabaseStorage.js';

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

const sameImageList = (a, b) => {
  const au = (a || []).map(i => i.image_url).filter(Boolean);
  const bu = (b || []).map(i => i.image_url).filter(Boolean);
  if (au.length !== bu.length) return false;
  for (let i = 0; i < au.length; i++) if (au[i] !== bu[i]) return false;
  return true;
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
  const slug = rest.slug || `project-${Date.now()}`;

  const uploaded = await uploadProjectImages(images, slug);

  const insert = {
    title: rest.title,
    slug,
    description: rest.description || '',
    category_id: rest.category_id || null,
    cover_image_url: uploaded[0]?.image_url || rest.cover_image_url || null,
    year: rest.year || null,
    tools: rest.tools || null,
    project_url: rest.project_url || null,
    is_featured: Boolean(rest.is_featured),
    status: rest.status === 'draft' ? 'draft' : 'published'
  };

  const { data: created, error } = await supabase
    .from('projects')
    .insert(insert)
    .select('*')
    .single();
  if (error) throw error;

  if (uploaded.length) {
    const rows = uploaded.map((img, i) => ({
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

  const existing = await getProjectById(id);
  if (!existing) {
    throw new Error('Project not found, or your admin session expired. Sign out and sign in again.');
  }

  const { images, ...rest } = patch;
  const update = { ...rest };

  if (update.is_featured !== undefined) update.is_featured = Boolean(update.is_featured);
  if (update.status !== undefined) update.status = update.status === 'draft' ? 'draft' : 'published';
  Object.keys(update).forEach(k => { if (update[k] === undefined) delete update[k]; });

  const imagesChanged = images !== undefined && !sameImageList(images, existing.images);

  let uploaded = null;
  if (imagesChanged) {
    const slugForPath = update.slug || existing.slug;
    uploaded = await uploadProjectImages(images, slugForPath);
    update.cover_image_url = uploaded[0]?.image_url || null;

    const newUrls = new Set(uploaded.map(i => i.image_url));
    const removed = (existing.images || []).filter(
      img => img.image_url && !newUrls.has(img.image_url)
    );
    if (removed.length) await deleteProjectImages(removed);
  }

  const { data: updatedRows, error } = await supabase
    .from('projects')
    .update(update)
    .eq('id', id)
    .select('id');
  if (error) throw error;
  if (!updatedRows || updatedRows.length === 0) {
    throw new Error('Update was blocked — your admin session may have expired. Sign out and sign in again.');
  }

  if (imagesChanged) {
    const { error: delErr } = await supabase
      .from('project_images')
      .delete()
      .eq('project_id', id);
    if (delErr) throw delErr;

    if (uploaded && uploaded.length) {
      const rows = uploaded.map((img, i) => ({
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

  const existing = await getProjectById(id);
  const { error } = await supabase.from('projects').delete().eq('id', id);
  if (error) throw error;

  if (existing?.images?.length) {
    await deleteProjectImages(existing.images);
  }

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