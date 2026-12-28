-- ============================================================
-- AMAN PORTFOLIO — SCHEMA
-- Run in Supabase SQL Editor. Idempotent — safe to re-run.
-- ============================================================

-- Enable UUID generation
create extension if not exists "uuid-ossp";

-- ---------- categories ----------
-- Mirrors src/data/categories.js: id === slug
create table if not exists public.categories (
  id text primary key,
  name text not null,
  slug text not null unique,
  description text,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- projects ----------
create table if not exists public.projects (
  id uuid primary key default uuid_generate_v4(),
  title text not null,
  slug text not null unique,
  description text,
  category_id text references public.categories(id) on delete set null,
  cover_image_url text,
  year text,
  tools text,
  project_url text,
  is_featured boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_status_idx     on public.projects(status);
create index if not exists projects_featured_idx   on public.projects(is_featured) where status = 'published';
create index if not exists projects_category_idx   on public.projects(category_id);
create index if not exists projects_created_idx    on public.projects(created_at desc);
create index if not exists projects_slug_idx       on public.projects(slug);

-- ---------- project_images ----------
create table if not exists public.project_images (
  id uuid primary key default uuid_generate_v4(),
  project_id uuid not null references public.projects(id) on delete cascade,
  image_url text not null,
  display_order int not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists project_images_project_idx on public.project_images(project_id);
create index if not exists project_images_order_idx   on public.project_images(project_id, display_order);

-- ---------- contact_messages ----------
create table if not exists public.contact_messages (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  email text not null,
  project_type text,
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists contact_messages_created_idx on public.contact_messages(created_at desc);

-- ---------- updated_at trigger for projects ----------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

-- ---------- seed categories (mirrors src/data/categories.js) ----------
insert into public.categories (id, name, slug, description, display_order) values
  ('logos',                'Logos',                 'logos',                 'Brand marks and identity systems.',            0),
  ('posters',              'Posters',               'posters',               'Event and campaign posters.',                  1),
  ('instagram-posts',      'Instagram Posts',       'instagram-posts',       'Social media creatives.',                      2),
  ('branding',             'Branding',              'branding',              'Visual identity and brand systems.',           3),
  ('marketing-designs',    'Marketing Designs',     'marketing-designs',     'Promotional and marketing materials.',         4),
  ('ui-ux',                'UI/UX',                 'ui-ux',                 'Product interfaces and prototypes.',           5),
  ('artwork',              'Artwork',               'artwork',               'Personal and fine-art pieces.',                6),
  ('illustrations',        'Illustrations',         'illustrations',         'Custom illustrations and sketches.',           7),
  ('creative-experiments', 'Creative Experiments',  'creative-experiments',  'Code, motion and creative experiments.',       8)
on conflict (id) do update set
  name          = excluded.name,
  slug          = excluded.slug,
  description   = excluded.description,
  display_order = excluded.display_order;