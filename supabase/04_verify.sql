-- ============================================================
-- AMAN PORTFOLIO — VERIFY
-- Optional: run after 01/02/03 to confirm setup.
-- ============================================================

-- Row counts
select 'categories'       as table_name, count(*) as rows from public.categories
union all
select 'projects',                          count(*)            from public.projects
union all
select 'project_images',                    count(*)            from public.project_images
union all
select 'contact_messages',                  count(*)            from public.contact_messages;

-- RLS enabled on all 4 tables? All rows must show rowsecurity = true
select schemaname, tablename, rowsecurity
from pg_tables
where schemaname = 'public'
  and tablename in ('categories', 'projects', 'project_images', 'contact_messages')
order by tablename;

-- Bucket exists with public = true?
select id, name, public, file_size_limit, allowed_mime_types
from storage.buckets
where id = 'project-images';

-- Count policies per table (should be 2 for projects, 2 for project_images, 2 for categories, 3 for contact_messages)
select tablename, count(*) as policy_count
from pg_policies
where schemaname = 'public'
  and tablename in ('categories', 'projects', 'project_images', 'contact_messages')
group by tablename
order by tablename;