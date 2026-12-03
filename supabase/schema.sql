-- NEXDROP Phase 2/3 Supabase PostgreSQL Schema & Row-Level Security Blueprint
-- Covers: downloads, categories, tags, download_tags, collections, collection_items,
--         profiles, favorites, reviews, download_events, broken_link_reports

create extension if not exists pgcrypto;

-- 1. Categories
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  type text not null check (type in ('Game', 'Software')),
  description text not null default '',
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. Profiles (linked 1:1 to auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique,
  display_name text,
  avatar_url text,
  role text not null default 'user' check (role in ('user', 'moderator', 'admin')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 3. Downloads
create table if not exists public.downloads (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  type text not null check (type in ('Game', 'Software')),
  category_id uuid not null references public.categories(id) on delete restrict,
  license text not null default 'Freeware',
  short_description text not null,
  description text not null,
  version text not null,
  file_size text not null,
  developer text not null,
  publisher text not null,
  platforms text[] not null default '{}',
  release_year int not null,
  release_date date not null,
  updated_at timestamptz not null default now(),
  cover_image text not null default '',
  screenshots text[] not null default '{}',
  download_url text check (download_url is null or download_url ~ '^https://'),
  source_name text not null,
  featured boolean not null default false,
  trending boolean not null default false,
  popular boolean not null default false,
  status text not null default 'draft' check (status in ('draft', 'published', 'archived')),
  requirements jsonb not null default '{}'::jsonb,
  changelog jsonb not null default '[]'::jsonb,
  created_by uuid references public.profiles(id) on delete set null,
  created_at timestamptz not null default now()
);

create index if not exists idx_downloads_status_type on public.downloads(status, type);
create index if not exists idx_downloads_category on public.downloads(category_id);
create index if not exists idx_downloads_featured_trending on public.downloads(featured, trending) where status = 'published';
create index if not exists idx_downloads_updated_at on public.downloads(updated_at desc);

-- 4. Tags & Join Table
create table if not exists public.tags (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null unique
);

create table if not exists public.download_tags (
  download_id uuid not null references public.downloads(id) on delete cascade,
  tag_id uuid not null references public.tags(id) on delete cascade,
  primary key (download_id, tag_id)
);

-- 5. Curated Collections & Items
create table if not exists public.collections (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null default '',
  description text not null default '',
  cover_image text not null default '',
  is_published boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.collection_items (
  collection_id uuid not null references public.collections(id) on delete cascade,
  download_id uuid not null references public.downloads(id) on delete cascade,
  position int not null default 0,
  primary key (collection_id, download_id)
);

-- 6. Favorites (User Saved Listings)
create table if not exists public.favorites (
  user_id uuid not null references public.profiles(id) on delete cascade,
  download_id uuid not null references public.downloads(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, download_id)
);

-- 7. Ratings & Reviews
create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  download_id uuid not null references public.downloads(id) on delete cascade,
  user_id uuid not null references public.profiles(id) on delete cascade,
  rating smallint not null check (rating between 1 and 5),
  title text not null default '',
  body text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (download_id, user_id)
);

create index if not exists idx_reviews_download on public.reviews(download_id, created_at desc);

-- 8. Download Click Analytics Events
create table if not exists public.download_events (
  id uuid primary key default gen_random_uuid(),
  download_id uuid not null references public.downloads(id) on delete cascade,
  user_id uuid references public.profiles(id) on delete set null,
  referrer text not null default '',
  clicked_at timestamptz not null default now()
);

create index if not exists idx_download_events_download_time on public.download_events(download_id, clicked_at desc);

-- 9. Broken Link Reports
create table if not exists public.broken_link_reports (
  id uuid primary key default gen_random_uuid(),
  download_id uuid not null references public.downloads(id) on delete cascade,
  reporter_id uuid references public.profiles(id) on delete set null,
  reason text not null,
  details text not null default '',
  status text not null default 'open' check (status in ('open', 'reviewing', 'resolved', 'dismissed')),
  created_at timestamptz not null default now(),
  resolved_at timestamptz
);

create index if not exists idx_broken_reports_status on public.broken_link_reports(status, created_at desc);

-- Helper function for Admin RLS checks
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role = 'admin'
  );
$$;

-- Enable Row Level Security across all tables
alter table public.categories enable row level security;
alter table public.profiles enable row level security;
alter table public.downloads enable row level security;
alter table public.tags enable row level security;
alter table public.download_tags enable row level security;
alter table public.collections enable row level security;
alter table public.collection_items enable row level security;
alter table public.favorites enable row level security;
alter table public.reviews enable row level security;
alter table public.download_events enable row level security;
alter table public.broken_link_reports enable row level security;

-- Public Read Policies (Published Catalog Only)
create policy "Public read published downloads" on public.downloads
  for select using (status = 'published' or public.is_admin());

create policy "Public read categories" on public.categories
  for select using (true);

create policy "Public read tags" on public.tags
  for select using (true);

create policy "Public read download_tags" on public.download_tags
  for select using (true);

create policy "Public read published collections" on public.collections
  for select using (is_published = true or public.is_admin());

create policy "Public read collection_items" on public.collection_items
  for select using (true);

create policy "Public read reviews" on public.reviews
  for select using (true);

-- User Self-Service Policies
create policy "Users manage own profile" on public.profiles
  for all using (auth.uid() = id) with check (auth.uid() = id);

create policy "Users manage own favorites" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Authenticated users write own reviews" on public.reviews
  for insert with check (auth.uid() = user_id);

create policy "Users update or delete own reviews" on public.reviews
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Users delete own reviews" on public.reviews
  for delete using (auth.uid() = user_id or public.is_admin());

create policy "Insert download events" on public.download_events
  for insert with check (user_id is null or auth.uid() = user_id);

create policy "Insert broken link reports" on public.broken_link_reports
  for insert with check (reporter_id is null or auth.uid() = reporter_id);

-- Admin Write & Analytics Policies
create policy "Admins manage downloads" on public.downloads
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage categories" on public.categories
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage tags" on public.tags
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage download_tags" on public.download_tags
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage collections" on public.collections
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins manage collection_items" on public.collection_items
  for all using (public.is_admin()) with check (public.is_admin());

create policy "Admins view download events" on public.download_events
  for select using (public.is_admin());

create policy "Admins manage broken link reports" on public.broken_link_reports
  for all using (public.is_admin()) with check (public.is_admin());
