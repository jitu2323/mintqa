-- MintQA Phase 2: user-owned website project records.
-- Apply only to the dedicated MintQA Supabase project.
-- Website URLs are stored as metadata; this migration does not enable scanning.

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 2 and 80),
  website_url text not null check (
    website_url ~* '^https?://'
    and char_length(website_url) <= 2048
  ),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists projects_owner_created_at_idx
  on public.projects (owner_id, created_at desc);

alter table public.projects enable row level security;

revoke all on table public.projects from anon, public;
grant usage on schema public to authenticated;
grant select, insert, update, delete on table public.projects to authenticated;

drop policy if exists "Users can read their own projects" on public.projects;
create policy "Users can read their own projects"
  on public.projects
  for select
  to authenticated
  using ((select auth.uid()) = owner_id);

drop policy if exists "Users can create their own projects" on public.projects;
create policy "Users can create their own projects"
  on public.projects
  for insert
  to authenticated
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can update their own projects" on public.projects;
create policy "Users can update their own projects"
  on public.projects
  for update
  to authenticated
  using ((select auth.uid()) = owner_id)
  with check ((select auth.uid()) = owner_id);

drop policy if exists "Users can delete their own projects" on public.projects;
create policy "Users can delete their own projects"
  on public.projects
  for delete
  to authenticated
  using ((select auth.uid()) = owner_id);
