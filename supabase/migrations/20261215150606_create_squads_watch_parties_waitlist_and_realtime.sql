-- Squads, Watch Parties, Pro Waitlist, Voice Notes Storage & Realtime Publication
-- Applied on project gntxvmokfhjemyabjrtq (migration 20261215150606)

create table public.squads (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  club_tag text not null default 'UEFA Champions League',
  invite_code text not null unique,
  created_by uuid references auth.users(id) on delete set null,
  is_public boolean not null default false,
  active_match_id text,
  created_at timestamptz not null default now(),
  constraint squads_name_len check (char_length(name) >= 2)
);

create index squads_created_by_idx on public.squads (created_by);

create table public.squad_members (
  id uuid primary key default gen_random_uuid(),
  squad_id uuid not null references public.squads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role text not null default 'member',
  joined_at timestamptz not null default now(),
  constraint squad_members_role_check check (role in ('captain', 'member')),
  constraint squad_members_unique_member unique (squad_id, user_id)
);

create index squad_members_squad_id_idx on public.squad_members (squad_id);
create index squad_members_user_id_idx on public.squad_members (user_id);

create table public.squad_messages (
  id uuid primary key default gen_random_uuid(),
  squad_id uuid not null references public.squads(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  author_name text not null,
  author_handle text not null,
  avatar_color text not null default '#B8FF01',
  sub_channel text not null default 'match-day-thread',
  content text not null default '',
  voice_note_url text,
  voice_duration_sec integer,
  widget_payload jsonb,
  created_at timestamptz not null default now(),
  constraint squad_messages_sub_channel_check check (
    sub_channel in ('match-day-thread', 'general-banter', 'pinned-widgets')
  )
);

create index squad_messages_squad_id_idx on public.squad_messages (squad_id);
create index squad_messages_user_id_idx on public.squad_messages (user_id);

create table public.tactical_predictions (
  id uuid primary key default gen_random_uuid(),
  prediction_key text not null,
  match_id text not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  choice text not null,
  created_at timestamptz not null default now(),
  constraint tactical_predictions_choice_check check (choice in ('yes', 'no')),
  constraint tactical_predictions_unique_vote unique (prediction_key, user_id)
);

create index tactical_predictions_user_id_idx on public.tactical_predictions (user_id);
create index tactical_predictions_match_id_idx on public.tactical_predictions (match_id);

create table public.watch_parties (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  venue_name text not null,
  city text not null,
  address text not null default '',
  event_type text not null default 'watch-party',
  club_focus text not null default 'UEFA Champions League',
  event_date_label text not null default 'Tonight · Live',
  latitude double precision not null,
  longitude double precision not null,
  capacity integer not null default 60,
  base_attendees integer not null default 18,
  is_certified_host boolean not null default false,
  perks text[] not null default array['Live Scorecer xG Second Screen']::text[],
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  constraint watch_parties_type_check check (
    event_type in ('watch-party', 'pickup-game', 'supporters-pub')
  ),
  constraint watch_parties_capacity_positive check (capacity > 0)
);

create index watch_parties_created_by_idx on public.watch_parties (created_by);

create table public.watch_party_rsvps (
  id uuid primary key default gen_random_uuid(),
  watch_party_id uuid not null references public.watch_parties(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint watch_party_rsvps_unique unique (watch_party_id, user_id)
);

create index watch_party_rsvps_party_id_idx on public.watch_party_rsvps (watch_party_id);
create index watch_party_rsvps_user_id_idx on public.watch_party_rsvps (user_id);

create table public.pro_waitlist (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  user_id uuid references auth.users(id) on delete set null,
  favorite_club text,
  locale text not null default 'en',
  created_at timestamptz not null default now(),
  constraint pro_waitlist_email_valid check (
    char_length(email) >= 5 and position('@' in email) > 1
  )
);

create index pro_waitlist_user_id_idx on public.pro_waitlist (user_id);
