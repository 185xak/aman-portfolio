import { supabase, isSupabaseConfigured } from './supabase.js';

const BUCKET = 'project-images';

const isDataUrl = url => typeof url === 'string' && url.startsWith('data:image/');

const dataUrlToBlob = async dataUrl => {
  const res = await fetch(dataUrl);
  return res.blob();
};

const safeSlug = text =>
  String(text || 'project')
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 60) || 'project';

const makeFilename = (slug, index) => {
  const stamp = Date.now();
  const rand = Math.random().toString(36).slice(2, 8);
  return `${safeSlug(slug)}/${stamp}-${index}-${rand}.jpg`;
};

export const uploadImage = async (url, projectSlug, index = 0) => {
  if (!isSupabaseConfigured) return url;
  if (!isDataUrl(url)) return url;

  const blob = await dataUrlToBlob(url);
  const filename = makeFilename(projectSlug, index);

  const { error } = await supabase.storage
    .from(BUCKET)
    .upload(filename, blob, {
      contentType: blob.type || 'image/jpeg',
      upsert: false,
      cacheControl: '31536000'
    });

  if (error) throw new Error(`Image upload failed: ${error.message}`);

  const { data } = supabase.storage.from(BUCKET).getPublicUrl(filename);
  return data.publicUrl;
};

export const uploadProjectImages = async (images, projectSlug) => {
  if (!isSupabaseConfigured) return images || [];
  const next = [];
  for (let i = 0; i < (images || []).length; i++) {
    const img = images[i];
    const url = await uploadImage(img.image_url, projectSlug, i);
    next.push({ ...img, image_url: url, display_order: i });
  }
  return next;
};

const storagePathFromUrl = url => {
  if (!url || !isSupabaseConfigured) return null;
  const marker = `/storage/v1/object/public/${BUCKET}/`;
  const idx = String(url).indexOf(marker);
  if (idx < 0) return null;
  return decodeURIComponent(String(url).slice(idx + marker.length).split('?')[0]);
};

export const deleteProjectImages = async images => {
  if (!isSupabaseConfigured) return;
  const paths = (images || [])
    .map(img => storagePathFromUrl(img.image_url))
    .filter(Boolean);
  if (paths.length === 0) return;
  const { error } = await supabase.storage.from(BUCKET).remove(paths);
  if (error) {
    console.warn('[supabaseStorage] could not delete images:', error.message);
  }
};