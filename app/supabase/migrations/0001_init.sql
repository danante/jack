-- =====================================================================
-- 0001_init.sql — Schéma initial · Mada Jack's Safari
-- Tables : users, destinations, tours, reviews, media, settings
-- + created_at / updated_at, published, sort_order, RLS (admin-only writes,
--   lecture publique du contenu publié).
-- =====================================================================

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------
-- Fonctions utilitaires
-- ---------------------------------------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- ---------------------------------------------------------------------
-- users — profils (liés à auth.users)
-- ---------------------------------------------------------------------
create table if not exists public.users (
  id          uuid primary key references auth.users(id) on delete cascade,
  email       text not null unique,
  full_name   text,
  role        text not null default 'admin' check (role in ('admin', 'editor')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- is_admin() : true si l'utilisateur courant est admin.
-- SECURITY DEFINER pour contourner la RLS de `users` (évite la récursion de policy).
create or replace function public.is_admin()
returns boolean
language sql
security definer
stable
set search_path = public
as $$
  select exists (
    select 1 from public.users u
    where u.id = auth.uid() and u.role = 'admin'
  );
$$;

-- ---------------------------------------------------------------------
-- destinations
-- ---------------------------------------------------------------------
create table if not exists public.destinations (
  id          uuid primary key default gen_random_uuid(),
  slug        text not null unique,
  name        jsonb not null default '{}'::jsonb,   -- { "fr": "...", "en": "..." }
  region      jsonb not null default '{}'::jsonb,
  summary     jsonb,
  cover_image text,                                  -- Cloudinary public_id
  photos      integer default 0,
  featured    boolean not null default false,
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- tours
-- ---------------------------------------------------------------------
create table if not exists public.tours (
  id            uuid primary key default gen_random_uuid(),
  slug          text not null unique,
  title         jsonb not null default '{}'::jsonb,
  summary       jsonb,
  travellers    jsonb,
  highlights    jsonb not null default '[]'::jsonb,  -- [ { "fr": "...", "en": "..." }, ... ]
  duration_days integer,
  price_from    numeric(10, 2),
  cover_image   text,
  sort_order    integer not null default 0,
  published     boolean not null default false,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- reviews
-- ---------------------------------------------------------------------
create table if not exists public.reviews (
  id          uuid primary key default gen_random_uuid(),
  author      text not null,
  location    text,
  quote       jsonb not null default '{}'::jsonb,
  meta        jsonb,
  rating      smallint not null default 5 check (rating between 1 and 5),
  tour_id     uuid references public.tours(id) on delete set null,
  sort_order  integer not null default 0,
  published   boolean not null default false,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- media (références Cloudinary)
-- ---------------------------------------------------------------------
create table if not exists public.media (
  id          uuid primary key default gen_random_uuid(),
  public_id   text not null,                         -- Cloudinary public_id
  url         text,
  type        text not null default 'image' check (type in ('image', 'video')),
  alt         jsonb,
  folder      text,
  width       integer,
  height      integer,
  sort_order  integer not null default 0,
  published   boolean not null default true,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- settings (clé / valeur)
-- ---------------------------------------------------------------------
create table if not exists public.settings (
  key         text primary key,
  value       jsonb not null default '{}'::jsonb,
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);

-- ---------------------------------------------------------------------
-- Index
-- ---------------------------------------------------------------------
create index if not exists idx_destinations_published on public.destinations (published);
create index if not exists idx_destinations_sort      on public.destinations (sort_order);
create index if not exists idx_tours_published        on public.tours (published);
create index if not exists idx_tours_sort             on public.tours (sort_order);
create index if not exists idx_reviews_published      on public.reviews (published);
create index if not exists idx_reviews_sort           on public.reviews (sort_order);
create index if not exists idx_media_published        on public.media (published);

-- ---------------------------------------------------------------------
-- Triggers updated_at
-- ---------------------------------------------------------------------
create trigger trg_users_updated        before update on public.users        for each row execute function public.set_updated_at();
create trigger trg_destinations_updated before update on public.destinations for each row execute function public.set_updated_at();
create trigger trg_tours_updated        before update on public.tours        for each row execute function public.set_updated_at();
create trigger trg_reviews_updated      before update on public.reviews      for each row execute function public.set_updated_at();
create trigger trg_media_updated        before update on public.media        for each row execute function public.set_updated_at();
create trigger trg_settings_updated     before update on public.settings     for each row execute function public.set_updated_at();

-- =====================================================================
-- Row Level Security
-- =====================================================================
alter table public.users        enable row level security;
alter table public.destinations enable row level security;
alter table public.tours        enable row level security;
alter table public.reviews      enable row level security;
alter table public.media        enable row level security;
alter table public.settings     enable row level security;

-- Admin : accès complet (lecture + écriture) sur toutes les tables.
create policy "admin_all_users"        on public.users        for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_all_destinations" on public.destinations for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_all_tours"        on public.tours        for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_all_reviews"      on public.reviews      for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_all_media"        on public.media        for all using (public.is_admin()) with check (public.is_admin());
create policy "admin_all_settings"     on public.settings     for all using (public.is_admin()) with check (public.is_admin());

-- Lecture publique (anon + authenticated) du CONTENU PUBLIÉ uniquement
-- (le site vitrine pourra consommer ces tables ; `users` et `settings` restent admin-only).
create policy "public_read_published_destinations" on public.destinations for select using (published = true);
create policy "public_read_published_tours"        on public.tours        for select using (published = true);
create policy "public_read_published_reviews"      on public.reviews      for select using (published = true);
create policy "public_read_published_media"        on public.media        for select using (published = true);

-- =====================================================================
-- Amorçage du premier admin (À EXÉCUTER MANUELLEMENT)
-- 1) Créer l'utilisateur via Supabase Auth (dashboard ou invite).
-- 2) Récupérer son UUID (auth.users) puis :
--    insert into public.users (id, email, role)
--    values ('<auth-user-uuid>', 'jack@madajacks-safari.mg', 'admin');
-- =====================================================================
