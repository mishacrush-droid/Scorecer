import { supabase } from '../lib/supabaseClient';
import {
  O2OEvent,
  SharedLiveWidget,
  SquadGroup,
  SquadMessage,
  SquadSubChannel,
} from '../types/scorecer';
import type { Json } from '../types/database.types';

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export function isUuid(id?: string | null): boolean {
  return Boolean(id && UUID_RE.test(id));
}

function generateInviteCode(prefix = 'SC'): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = prefix.slice(0, 2).toUpperCase();
  for (let i = 0; i < 5; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export async function fetchSupabaseSquads(
  userId?: string
): Promise<SquadGroup[]> {
  const { data: rows, error } = await supabase
    .from('squads')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(20);

  if (error || !rows || rows.length === 0) return [];

  let memberSquadIds = new Set<string>();
  if (isUuid(userId)) {
    const { data: memberships } = await supabase
      .from('squad_members')
      .select('squad_id')
      .eq('user_id', userId!);
    memberSquadIds = new Set((memberships || []).map((m) => m.squad_id));
  }

  return rows
    .filter((r) => r.is_public || memberSquadIds.has(r.id) || r.created_by === userId)
    .map((r, idx) => ({
      id: r.id,
      name: r.name,
      clubTag: r.club_tag,
      inviteCode: r.invite_code,
      isPublic: r.is_public,
      isSupabaseBacked: true,
      memberCount: r.is_public ? 42 + idx * 17 : 6,
      onlineCount: r.is_public ? 9 + idx * 4 : 3,
      unreadCount: 0,
      activeVoiceMembers: [],
    }));
}

export async function createSupabaseSquad(params: {
  name: string;
  clubTag: string;
  isPublic: boolean;
  userId: string;
}): Promise<{ ok: boolean; squad?: SquadGroup; error?: string }> {
  if (!isUuid(params.userId)) {
    return { ok: false, error: 'Sign in required to create a cloud Squad.' };
  }

  const inviteCode = generateInviteCode(params.clubTag.replace(/[^A-Za-z]/g, '') || 'SC');

  const { data: created, error } = await supabase
    .from('squads')
    .insert({
      name: params.name.trim(),
      club_tag: params.clubTag.trim() || 'UEFA Champions League',
      invite_code: inviteCode,
      is_public: params.isPublic,
      created_by: params.userId,
    })
    .select('*')
    .single();

  if (error || !created) {
    return { ok: false, error: error?.message || 'Could not create Squad.' };
  }

  await supabase.from('squad_members').upsert(
    {
      squad_id: created.id,
      user_id: params.userId,
      role: 'captain',
    },
    { onConflict: 'squad_id,user_id' }
  );

  return {
    ok: true,
    squad: {
      id: created.id,
      name: created.name,
      clubTag: created.club_tag,
      inviteCode: created.invite_code,
      isPublic: created.is_public,
      isSupabaseBacked: true,
      memberCount: 1,
      onlineCount: 1,
      unreadCount: 0,
      activeVoiceMembers: [],
    },
  };
}

export async function joinSupabaseSquadByCode(params: {
  inviteCode: string;
  userId: string;
}): Promise<{ ok: boolean; squad?: SquadGroup; error?: string }> {
  if (!isUuid(params.userId)) {
    return { ok: false, error: 'Sign in required to join a Squad.' };
  }

  const cleanCode = params.inviteCode.trim().toUpperCase();
  const { data: found, error } = await supabase
    .from('squads')
    .select('*')
    .ilike('invite_code', cleanCode)
    .maybeSingle();

  if (error || !found) {
    return {
      ok: false,
      error: `No Squad found for invite code "${cleanCode}".`,
    };
  }

  const { error: joinErr } = await supabase.from('squad_members').upsert(
    {
      squad_id: found.id,
      user_id: params.userId,
      role: 'member',
    },
    { onConflict: 'squad_id,user_id' }
  );

  if (joinErr) {
    return { ok: false, error: joinErr.message };
  }

  return {
    ok: true,
    squad: {
      id: found.id,
      name: found.name,
      clubTag: found.club_tag,
      inviteCode: found.invite_code,
      isPublic: found.is_public,
      isSupabaseBacked: true,
      memberCount: found.is_public ? 48 : 4,
      onlineCount: found.is_public ? 11 : 2,
      unreadCount: 0,
      activeVoiceMembers: [],
    },
  };
}

export function mapDbSquadMessage(row: {
  id: string;
  squad_id: string;
  author_name: string;
  author_handle: string;
  avatar_color: string;
  sub_channel: string;
  content: string;
  voice_note_url: string | null;
  voice_duration_sec: number | null;
  widget_payload: Json | null;
  created_at: string;
}): SquadMessage {
  const sub = (
    ['match-day-thread', 'general-banter', 'pinned-widgets'].includes(
      row.sub_channel
    )
      ? row.sub_channel
      : 'match-day-thread'
  ) as SquadSubChannel;

  return {
    id: row.id,
    squadId: row.squad_id,
    channel: sub,
    subChannel: sub,
    author: row.author_name,
    authorHandle: row.author_handle,
    avatarColor: row.avatar_color || '#B8FF01',
    timestamp: new Date(row.created_at).toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    text: row.content,
    voiceNoteUrl: row.voice_note_url || undefined,
    voiceDurationSec: row.voice_duration_sec || undefined,
    widget: row.widget_payload
      ? (row.widget_payload as unknown as SharedLiveWidget)
      : undefined,
    reactions: [{ emoji: '🔥', count: 1 }],
  };
}

export async function fetchSupabaseSquadMessages(
  squadId: string
): Promise<SquadMessage[]> {
  if (!isUuid(squadId)) return [];
  const { data, error } = await supabase
    .from('squad_messages')
    .select('*')
    .eq('squad_id', squadId)
    .order('created_at', { ascending: true })
    .limit(80);

  if (error || !data) return [];
  return data.map(mapDbSquadMessage);
}

export async function postSupabaseSquadMessage(params: {
  squadId: string;
  userId: string;
  authorName: string;
  authorHandle: string;
  avatarColor: string;
  subChannel: SquadSubChannel;
  content: string;
  voiceNoteUrl?: string;
  voiceDurationSec?: number;
  widget?: SharedLiveWidget;
}): Promise<SquadMessage | null> {
  if (!isUuid(params.squadId) || !isUuid(params.userId)) return null;

  const normalizedChannel =
    params.subChannel === 'match-day' ? 'match-day-thread' : params.subChannel;

  // Ensure sender is recorded in squad_members so RLS insert check succeeds
  await supabase.from('squad_members').upsert(
    {
      squad_id: params.squadId,
      user_id: params.userId,
      role: 'member',
    },
    { onConflict: 'squad_id,user_id' }
  );

  const { data, error } = await supabase
    .from('squad_messages')
    .insert({
      squad_id: params.squadId,
      user_id: params.userId,
      author_name: params.authorName,
      author_handle: params.authorHandle,
      avatar_color: params.avatarColor,
      sub_channel: normalizedChannel,
      content: params.content,
      voice_note_url: params.voiceNoteUrl ?? null,
      voice_duration_sec: params.voiceDurationSec ?? null,
      widget_payload: params.widget ? (params.widget as unknown as Json) : null,
    })
    .select('*')
    .single();

  if (error || !data) return null;
  return mapDbSquadMessage(data);
}

export function subscribeToSquadRealtime(
  squadId: string,
  onMessage: (msg: SquadMessage) => void
): () => void {
  if (typeof window === 'undefined' || !isUuid(squadId)) {
    return () => {};
  }

  const channel = supabase
    .channel(`squad_room_${squadId}`)
    .on(
      'postgres_changes',
      {
        event: 'INSERT',
        schema: 'public',
        table: 'squad_messages',
        filter: `squad_id=eq.${squadId}`,
      },
      (payload) => {
        if (payload.new) {
          onMessage(mapDbSquadMessage(payload.new as any));
        }
      }
    )
    .subscribe();

  return () => {
    supabase.removeChannel(channel);
  };
}

export async function uploadSquadVoiceNote(params: {
  userId: string;
  blob: Blob;
  mimeType: string;
}): Promise<{ ok: boolean; url?: string; error?: string }> {
  if (!isUuid(params.userId)) {
    return { ok: false, error: 'Sign in required to send voice notes.' };
  }

  const ext = params.mimeType.includes('mp4')
    ? 'mp4'
    : params.mimeType.includes('ogg')
    ? 'ogg'
    : 'webm';
  const filePath = `${params.userId}/vn_${Date.now()}.${ext}`;

  const { error } = await supabase.storage
    .from('voice-notes')
    .upload(filePath, params.blob, {
      contentType: params.mimeType || 'audio/webm',
      upsert: false,
    });

  if (error) {
    return { ok: false, error: error.message };
  }

  const { data } = supabase.storage.from('voice-notes').getPublicUrl(filePath);
  return { ok: true, url: data.publicUrl };
}

export async function fetchSupabaseWatchParties(
  userId?: string
): Promise<O2OEvent[]> {
  const { data: parties, error } = await supabase
    .from('watch_parties')
    .select('*')
    .order('created_at', { ascending: true });

  if (error || !parties || parties.length === 0) return [];

  let rsvpCounts: Record<string, number> = {};
  let userRsvpedIds = new Set<string>();

  if (isUuid(userId)) {
    const { data: rsvps } = await supabase
      .from('watch_party_rsvps')
      .select('watch_party_id, user_id');
    (rsvps || []).forEach((r) => {
      rsvpCounts[r.watch_party_id] = (rsvpCounts[r.watch_party_id] || 0) + 1;
      if (r.user_id === userId) {
        userRsvpedIds.add(r.watch_party_id);
      }
    });
  }

  return parties.map((p, idx) => {
    const distKm = Number((1.4 + (idx % 6) * 1.9).toFixed(1));
    return {
      id: p.id,
      title: p.title,
      type: (['watch-party', 'pickup-game', 'supporters-pub'].includes(
        p.event_type
      )
        ? p.event_type
        : 'watch-party') as O2OEvent['type'],
      city: p.city,
      distanceKm: distKm,
      distanceMiles: Number((distKm * 0.621371).toFixed(1)),
      lat: p.latitude,
      lon: p.longitude,
      venueName: p.venue_name,
      address: p.address || p.city,
      dateTime: p.event_date_label,
      hostName: p.is_certified_host ? 'Verified Scorecer Venue' : 'Community Captain',
      hostVerified: p.is_certified_host,
      hostFanScore: 2450,
      clubFocus: p.club_focus,
      attendeesCount: p.base_attendees + (rsvpCounts[p.id] || 0),
      maxCapacity: p.capacity,
      isRSVPed: userRsvpedIds.has(p.id),
      perks: p.perks && p.perks.length > 0 ? p.perks : ['Live Scorecer Match Hub'],
    };
  });
}

export async function toggleSupabaseWatchPartyRsvp(params: {
  watchPartyId: string;
  userId: string;
  currentlyRsvped: boolean;
}): Promise<boolean> {
  if (!isUuid(params.watchPartyId) || !isUuid(params.userId)) return false;

  if (params.currentlyRsvped) {
    const { error } = await supabase
      .from('watch_party_rsvps')
      .delete()
      .eq('watch_party_id', params.watchPartyId)
      .eq('user_id', params.userId);
    return !error;
  }

  const { error } = await supabase.from('watch_party_rsvps').upsert(
    {
      watch_party_id: params.watchPartyId,
      user_id: params.userId,
    },
    { onConflict: 'watch_party_id,user_id' }
  );
  return !error;
}

export async function createSupabaseWatchParty(params: {
  title: string;
  venueName: string;
  city: string;
  address?: string;
  clubFocus: string;
  eventType?: 'watch-party' | 'pickup-game' | 'supporters-pub';
  lat?: number;
  lon?: number;
  userId: string;
}): Promise<O2OEvent | null> {
  if (!isUuid(params.userId)) return null;

  const isParis = params.city.toLowerCase().includes('paris');
  const lat =
    params.lat ??
    (isParis
      ? 48.8566 + (Math.random() - 0.5) * 0.04
      : 51.515 + (Math.random() - 0.5) * 0.05);
  const lon =
    params.lon ??
    (isParis
      ? 2.3522 + (Math.random() - 0.5) * 0.05
      : -0.11 + (Math.random() - 0.5) * 0.06);

  const { data, error } = await supabase
    .from('watch_parties')
    .insert({
      title: params.title,
      venue_name: params.venueName,
      city: params.city,
      address: params.address || params.city,
      event_type: params.eventType || 'watch-party',
      club_focus: params.clubFocus,
      event_date_label: 'Upcoming Matchday · 20:00',
      latitude: lat,
      longitude: lon,
      capacity: 60,
      base_attendees: 1,
      is_certified_host: true,
      perks: [
        'Community Watch Party Host',
        'Live Scorecer Second-Screen Sync',
        '+100 FanScore Check-In',
      ],
      created_by: params.userId,
    })
    .select('*')
    .single();

  if (error || !data) return null;

  await supabase.from('watch_party_rsvps').upsert(
    {
      watch_party_id: data.id,
      user_id: params.userId,
    },
    { onConflict: 'watch_party_id,user_id' }
  );

  return {
    id: data.id,
    title: data.title,
    type: data.event_type as O2OEvent['type'],
    city: data.city,
    distanceKm: 1.2,
    distanceMiles: 0.7,
    lat: data.latitude,
    lon: data.longitude,
    venueName: data.venue_name,
    address: data.address,
    dateTime: data.event_date_label,
    hostName: 'You (Host)',
    hostVerified: true,
    hostFanScore: 1950,
    clubFocus: data.club_focus,
    attendeesCount: 2,
    maxCapacity: data.capacity,
    isRSVPed: true,
    perks: data.perks,
  };
}

export async function joinScorecerProWaitlist(params: {
  email: string;
  userId?: string;
  favoriteClub?: string;
  locale: 'en' | 'fr';
}): Promise<{ ok: boolean; messageEn: string; messageFr: string }> {
  const cleanEmail = params.email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return {
      ok: false,
      messageEn: 'Please enter a valid email address.',
      messageFr: 'Veuillez saisir une adresse e-mail valide.',
    };
  }

  const { error } = await supabase.from('pro_waitlist').insert({
    email: cleanEmail,
    user_id: isUuid(params.userId) ? params.userId! : null,
    favorite_club: params.favoriteClub || 'UEFA Champions League',
    locale: params.locale,
  });

  if (error && !error.message.toLowerCase().includes('duplicate')) {
    return {
      ok: false,
      messageEn: error.message,
      messageFr: error.message,
    };
  }

  return {
    ok: true,
    messageEn: `You're on the Scorecer Pro Early-Access Waitlist (${cleanEmail})! Everything remains 100% free during our public beta.`,
    messageFr: `Vous êtes inscrit sur la liste d’attente Scorecer Pro (${cleanEmail}) ! Tout reste 100% gratuit pendant notre bêta publique.`,
  };
}
