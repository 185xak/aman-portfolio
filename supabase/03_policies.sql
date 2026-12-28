-- ============================================================
-- AMAN PORTFOLIO — ROW LEVEL SECURITY
-- Run AFTER 01_schema.sql. Idempotent.
--
-- Model:
--   anon         : read published content; send contact message
--   authenticated: full read/write on all tables
-- ============================================================

alter table public.categories       enable row level security;
alter table public.projects         enable row level security;
alter table public.project_images   enable row level security;
alter table public.contact_messages enable row level security;

-- ---------- categories ----------
drop policy if exists "Categories are public readable" on public.categories;
create policy "Categories are public readable"
  on public.categories for select
  using (true);

drop policy if exists "Categories admin manage" on public.categories;
create policy "Categories admin manage"
  on public.categories for all
  to authenticated
  using (true)
  with check (true);

-- ---------- projects ----------
-- Public only sees published rows
drop policy if exists "Published projects are public readable" on public.projects;
create policy "Published projects are public readable"
  on public.projects for select
  using (status = 'published');

-- Authenticated users can do anything
drop policy if exists "Projects admin manage" on public.projects;
create policy "Projects admin manage"
  on public.projects for all
  to authenticated
  using (true)
  with check (true);

-- ---------- project_images ----------
-- Public sees images only if the parent project is published
drop policy if exists "Published project images are public readable" on public.project_images;
create policy "Published project images are public readable"
  on public.project_images for select
  using (
    exists (
      select 1 from public.projects p
      where p.id = project_images.project_id
        and p.status = 'published'
    )
  );

drop policy if exists "Project images admin manage" on public.project_images;
create policy "Project images admin manage"
  on public.project_images for all
  to authenticated
  using (true)
  with check (true);

-- ---------- contact_messages ----------
-- Anyone (including anonymous) can insert a message (contact form)
drop policy if exists "Anyone can send a contact message" on public.contact_messages;
create policy "Anyone can send a contact message"
  on public.contact_messages for insert
  to anon, authenticated
  with check (true);

-- Admin can read/delete messages
drop policy if exists "Contact messages admin read" on public.contact_messages;
create policy "Contact messages admin read"
  on public.contact_messages for select
  to authenticated
  using (true);

drop policy if exists "Contact messages admin delete" on public.contact_messages;
create policy "Contact messages admin delete"
  on public.contact_messages for delete
  to authenticated
  using (true);