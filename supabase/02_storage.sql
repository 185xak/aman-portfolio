-- ============================================================
-- AMAN PORTFOLIO — STORAGE
-- Run AFTER 01_schema.sql. Idempotent.
-- ============================================================

-- Create / update the project-images bucket
-- 5 MB file-size cap per object; JPEG/PNG/WebP/GIF only
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'project-images',
  'project-images',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp', 'image/gif']
)
on conflict (id) do update set
  public             = excluded.public,
  file_size_limit    = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- ---------- Storage object policies ----------
-- Public can read any object in the bucket (needed for /works and /project/:slug)
drop policy if exists "Public read project images" on storage.objects;
create policy "Public read project images"
  on storage.objects for select
  using (bucket_id = 'project-images');

-- Authenticated users can upload / update / delete
drop policy if exists "Authenticated upload project images" on storage.objects;
create policy "Authenticated upload project images"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'project-images');

drop policy if exists "Authenticated update project images" on storage.objects;
create policy "Authenticated update project images"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'project-images');

drop policy if exists "Authenticated delete project images" on storage.objects;
create policy "Authenticated delete project images"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'project-images');