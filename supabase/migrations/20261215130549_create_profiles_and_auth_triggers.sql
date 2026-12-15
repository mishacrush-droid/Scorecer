create schema if not exists private;

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text not null default 'Football Fan',
  handle text not null default '@supporter',
  favorite_clubs text[] not null default array['Arsenal']::text[],
  favorite_leagues text[] not null default array['UEFA Champions League']::text[],
  national_squad text not null default 'France',
  default_persona text not null default 'tactical',
  default_language text not null default 'en',
  fan_score integer not null default 1700,
  is_pro boolean not null default false,
  badges text[] not null default array['Verified Scorecer Member', 'Early Beta Supporter']::text[],
  gdpr_zero_party_opt_in boolean not null default true,
  gdpr_geo_opt_in boolean not null default false,
  notification_filters jsonb not null default '{"goals": true, "redCards": true, "xgSpikes": true, "tacticalShifts": true, "varReviews": true, "squadMentions": true}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint profiles_persona_check check (default_persona in ('tactical', 'passionate', 'neutral')),
  constraint profiles_fan_score_nonnegative check (fan_score >= 0)
);

grant usage on schema public to authenticated;
grant select, insert, update on table public.profiles to authenticated;

alter table public.profiles enable row level security;

create policy "Users can view their own profile"
  on public.profiles
  for select
  to authenticated
  using ((select auth.uid()) = id);

create policy "Users can insert their own profile"
  on public.profiles
  for insert
  to authenticated
  with check ((select auth.uid()) = id);

create policy "Users can update their own profile"
  on public.profiles
  for update
  to authenticated
  using ((select auth.uid()) = id)
  with check ((select auth.uid()) = id);

create function private.handle_profiles_updated_at()
returns trigger
language plpgsql
security invoker
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

grant usage on schema private to authenticated;
grant execute on function private.handle_profiles_updated_at() to authenticated;

create trigger set_profiles_updated_at
  before update on public.profiles
  for each row
  execute function private.handle_profiles_updated_at();

create function private.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  meta_username text;
  meta_handle text;
  meta_clubs text[];
  meta_leagues text[];
begin
  meta_username := coalesce(
    nullif(pg_catalog.btrim(new.raw_user_meta_data->>'username'), ''),
    nullif(pg_catalog.btrim(new.raw_user_meta_data->>'full_name'), ''),
    nullif(pg_catalog.split_part(coalesce(new.email, ''), '@', 1), ''),
    'Football Fan'
  );

  meta_handle := coalesce(
    nullif(pg_catalog.btrim(new.raw_user_meta_data->>'handle'), ''),
    '@' || pg_catalog.regexp_replace(pg_catalog.lower(meta_username), '[^a-z0-9_]', '_', 'g')
  );

  if pg_catalog.left(meta_handle, 1) <> '@' then
    meta_handle := '@' || meta_handle;
  end if;

  if jsonb_typeof(new.raw_user_meta_data->'favorite_clubs') = 'array' then
    select coalesce(pg_catalog.array_agg(elem), array['Arsenal']::text[])
      into meta_clubs
      from jsonb_array_elements_text(new.raw_user_meta_data->'favorite_clubs') as elem;
  else
    meta_clubs := array['Arsenal']::text[];
  end if;

  if jsonb_typeof(new.raw_user_meta_data->'favorite_leagues') = 'array' then
    select coalesce(pg_catalog.array_agg(elem), array['UEFA Champions League']::text[])
      into meta_leagues
      from jsonb_array_elements_text(new.raw_user_meta_data->'favorite_leagues') as elem;
  else
    meta_leagues := array['UEFA Champions League']::text[];
  end if;

  insert into public.profiles (
    id,
    username,
    handle,
    favorite_clubs,
    favorite_leagues,
    national_squad,
    default_persona,
    default_language,
    gdpr_zero_party_opt_in,
    gdpr_geo_opt_in
  )
  values (
    new.id,
    meta_username,
    meta_handle,
    meta_clubs,
    meta_leagues,
    coalesce(nullif(new.raw_user_meta_data->>'national_squad', ''), 'France'),
    case
      when (new.raw_user_meta_data->>'default_persona') in ('tactical', 'passionate', 'neutral')
      then new.raw_user_meta_data->>'default_persona'
      else 'tactical'
    end,
    coalesce(nullif(new.raw_user_meta_data->>'default_language', ''), 'en'),
    coalesce((new.raw_user_meta_data->>'gdpr_zero_party_opt_in')::boolean, true),
    coalesce((new.raw_user_meta_data->>'gdpr_geo_opt_in')::boolean, false)
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row
  execute function private.handle_new_auth_user();
