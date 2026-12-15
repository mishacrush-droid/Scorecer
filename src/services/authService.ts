import type { Session, User } from '@supabase/supabase-js';
import {
  ActiveTab,
  CommentaryLanguage,
  CommentatorPersona,
  NotificationFilters,
  UserProfile,
} from '../types/scorecer';
import type { Database } from '../types/database.types';
import { DEFAULT_USER_PROFILE } from '../data/mockScorecerData';
import { supabase } from '../lib/supabaseClient';

type ProfileRow = Database['public']['Tables']['profiles']['Row'];

/**
 * Routes requiring an active authenticated Supabase session.
 * Public routes ('vision', 'match-center', 'discover') remain accessible to guests.
 */
export const PROTECTED_TABS: readonly ActiveTab[] = [
  'ai-hub',
  'social-squads',
  'o2o-local',
] as const;

export function isProtectedTab(tab: ActiveTab): boolean {
  return (PROTECTED_TABS as readonly string[]).includes(tab);
}

export interface StoredAccountRecord {
  id: string;
  username: string;
  handle: string;
  email: string;
  passwordHash: string;
  salt: string;
  createdAt: string;
  lastLoginAt: string;
  authProvider: 'email' | 'google' | 'apple';
  profile: UserProfile;
}

export interface SessionTokenPayload {
  userId: string;
  email: string;
  issuedAt: number;
  expiresAt: number;
  signature: string;
  jwt?: string;
}

const SESSION_TOKEN_KEY = 'scorecer_auth_session_token_v2';

function toDbPersona(
  persona: CommentatorPersona
): 'tactical' | 'passionate' | 'neutral' {
  if (persona === 'passionate-fan') return 'passionate';
  if (persona === 'neutral-broadcaster') return 'neutral';
  return 'tactical';
}

function fromDbPersona(raw?: string | null): CommentatorPersona {
  if (raw === 'passionate' || raw === 'passionate-fan') return 'passionate-fan';
  if (raw === 'neutral' || raw === 'neutral-broadcaster') {
    return 'neutral-broadcaster';
  }
  return 'tactical-analyst';
}

function fromDbLanguage(raw?: string | null): CommentaryLanguage {
  const valid: CommentaryLanguage[] = ['en', 'fr', 'es', 'ja', 'ar', 'pt', 'de'];
  if (raw && (valid as string[]).includes(raw)) {
    return raw as CommentaryLanguage;
  }
  return 'en';
}

function normalizeNotificationFilters(raw: unknown): NotificationFilters {
  const obj =
    raw && typeof raw === 'object' && !Array.isArray(raw)
      ? (raw as Record<string, unknown>)
      : {};
  return {
    goals: obj.goals !== false,
    redCards: obj.redCards !== false,
    tacticalShifts: obj.tacticalShifts !== false,
    xgSpikes: obj.xgSpikes !== false,
    varReviews: obj.varReviews !== false,
    fullTime: obj.fullTime !== false,
  };
}

export function mapSupabaseProfileToUser(
  authUser: User,
  row?: Partial<ProfileRow> | null
): UserProfile {
  const meta = (authUser.user_metadata ?? {}) as Record<string, unknown>;
  const fallbackName =
    (typeof meta.username === 'string' && meta.username.trim()) ||
    (typeof meta.full_name === 'string' && meta.full_name.trim()) ||
    authUser.email?.split('@')[0] ||
    'Football Fan';

  const rawHandle =
    row?.handle ||
    (typeof meta.handle === 'string' && meta.handle.trim()) ||
    `@${fallbackName.toLowerCase().replace(/[^a-z0-9_]/g, '_')}`;
  const formattedHandle = rawHandle.startsWith('@') ? rawHandle : `@${rawHandle}`;

  const clubs =
    row?.favorite_clubs && row.favorite_clubs.length > 0
      ? row.favorite_clubs
      : Array.isArray(meta.favorite_clubs) && meta.favorite_clubs.length > 0
      ? (meta.favorite_clubs as string[])
      : ['Arsenal'];

  const leagues =
    row?.favorite_leagues && row.favorite_leagues.length > 0
      ? row.favorite_leagues
      : Array.isArray(meta.favorite_leagues) && meta.favorite_leagues.length > 0
      ? (meta.favorite_leagues as string[])
      : ['UEFA Champions League'];

  return {
    ...DEFAULT_USER_PROFILE,
    id: authUser.id,
    username: row?.username || fallbackName,
    handle: formattedHandle,
    email: authUser.email || '',
    isRegistered: true,
    isPro: row?.is_pro ?? false,
    fanScore: typeof row?.fan_score === 'number' ? row.fan_score : 1700,
    favoriteClubs: clubs,
    favoriteLeagues: leagues,
    nationalSquad:
      row?.national_squad ||
      (typeof meta.national_squad === 'string' ? meta.national_squad : 'France'),
    defaultPersona: fromDbPersona(
      row?.default_persona ??
        (typeof meta.default_persona === 'string' ? meta.default_persona : null)
    ),
    defaultLanguage: fromDbLanguage(
      row?.default_language ??
        (typeof meta.default_language === 'string' ? meta.default_language : null)
    ),
    gdprZeroPartyOptIn:
      row?.gdpr_zero_party_opt_in ??
      (typeof meta.gdpr_zero_party_opt_in === 'boolean'
        ? meta.gdpr_zero_party_opt_in
        : true),
    gdprGeoOptIn:
      row?.gdpr_geo_opt_in ??
      (typeof meta.gdpr_geo_opt_in === 'boolean' ? meta.gdpr_geo_opt_in : false),
    badges:
      row?.badges && row.badges.length > 0
        ? row.badges
        : ['Verified Supabase Member', 'Early Beta Supporter'],
    notificationFilters: normalizeNotificationFilters(row?.notification_filters),
  };
}

export function buildSessionTokenFromSupabase(
  session: Session
): SessionTokenPayload {
  const expiresAt = session.expires_at
    ? session.expires_at * 1000
    : Date.now() + 3600 * 1000;
  return {
    userId: session.user.id,
    email: session.user.email || '',
    issuedAt: Date.now(),
    expiresAt,
    signature: session.access_token.slice(-32),
    jwt: session.access_token,
  };
}

/**
 * Fetches (or creates via RLS-checked upsert) the authenticated user's row in public.profiles.
 */
export async function fetchOrProvisionUserProfile(
  authUser: User
): Promise<UserProfile> {
  const { data: existing, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', authUser.id)
    .maybeSingle();

  if (!error && existing) {
    return mapSupabaseProfileToUser(authUser, existing);
  }

  const seeded = mapSupabaseProfileToUser(authUser, null);
  const { data: inserted } = await supabase
    .from('profiles')
    .upsert(
      {
        id: authUser.id,
        username: seeded.username,
        handle: seeded.handle,
        favorite_clubs: seeded.favoriteClubs,
        favorite_leagues: seeded.favoriteLeagues,
        national_squad: seeded.nationalSquad,
        default_persona: toDbPersona(seeded.defaultPersona),
        default_language: seeded.defaultLanguage,
        fan_score: seeded.fanScore,
        is_pro: seeded.isPro,
        badges: seeded.badges,
        gdpr_zero_party_opt_in: seeded.gdprZeroPartyOptIn,
        gdpr_geo_opt_in: seeded.gdprGeoOptIn,
        notification_filters:
          seeded.notificationFilters as unknown as Database['public']['Tables']['profiles']['Insert']['notification_filters'],
      },
      { onConflict: 'id' }
    )
    .select('*')
    .maybeSingle();

  return mapSupabaseProfileToUser(authUser, inserted ?? null);
}

/**
 * Syncs authenticated user profile updates back to public.profiles under RLS ((select auth.uid()) = id).
 */
export async function syncProfileToSupabase(
  profile: UserProfile
): Promise<boolean> {
  // Only persist UUID-backed Supabase authenticated users
  if (
    !profile.isRegistered ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      profile.id
    )
  ) {
    return false;
  }

  const { error } = await supabase
    .from('profiles')
    .update({
      username: profile.username,
      handle: profile.handle,
      favorite_clubs: profile.favoriteClubs,
      favorite_leagues: profile.favoriteLeagues,
      national_squad: profile.nationalSquad,
      default_persona: toDbPersona(profile.defaultPersona),
      default_language: profile.defaultLanguage,
      fan_score: profile.fanScore,
      is_pro: profile.isPro,
      badges: profile.badges,
      gdpr_zero_party_opt_in: profile.gdprZeroPartyOptIn,
      gdpr_geo_opt_in: profile.gdprGeoOptIn,
      notification_filters:
        profile.notificationFilters as unknown as Database['public']['Tables']['profiles']['Update']['notification_filters'],
    })
    .eq('id', profile.id);

  return !error;
}

// Web Crypto API SHA-256 hashing with salt (preserved for deterministic cryptographic tests)
export async function hashPasswordWithSalt(
  password: string,
  salt: string
): Promise<string> {
  const combined = `${salt}:scorecer_pepper_v2:${password}`;
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(combined);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
  }
  let h1 = 0xdeadbeef ^ combined.length;
  let h2 = 0x41c6ce57 ^ combined.length;
  for (let i = 0, ch; i < combined.length; i++) {
    ch = combined.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (
    (h2 >>> 0).toString(16).padStart(8, '0') +
    (h1 >>> 0).toString(16).padStart(8, '0')
  );
}

// Evaluate password strength (0 to 4)
export function evaluatePasswordStrength(password: string): {
  score: 0 | 1 | 2 | 3 | 4;
  labelEn: string;
  labelFr: string;
} {
  if (!password || password.length < 6) {
    return {
      score: 1,
      labelEn: 'Too short (min 6 chars)',
      labelFr: 'Trop court (min 6 car.)',
    };
  }
  let pts = 1;
  if (password.length >= 8) pts++;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) pts++;
  if (/\d/.test(password) || /[^A-Za-z0-9]/.test(password)) pts++;
  const score = Math.min(4, pts) as 0 | 1 | 2 | 3 | 4;
  const labels = {
    0: { en: 'Weak', fr: 'Faible' },
    1: { en: 'Weak', fr: 'Faible' },
    2: { en: 'Fair', fr: 'Moyen' },
    3: { en: 'Good', fr: 'Bon' },
    4: { en: 'Strong (Supabase Auth)', fr: 'Fort (Supabase Auth)' },
  }[score];
  return { score, labelEn: labels.en, labelFr: labels.fr };
}

export function clearActiveSession(): void {
  try {
    localStorage.removeItem(SESSION_TOKEN_KEY);
  } catch {
    // ignore
  }
}

export function getActiveSession(): {
  account: StoredAccountRecord;
  token: SessionTokenPayload;
} | null {
  return null;
}

function localizeSupabaseAuthError(message: string): {
  en: string;
  fr: string;
  isEmailUnconfirmed?: boolean;
} {
  const lower = message.toLowerCase();
  if (lower.includes('email not confirmed')) {
    return {
      en: 'Your email is not confirmed yet. Check your inbox (or spam folder) for the verification link, or click "Resend verification email" below.',
      fr: 'Votre adresse e-mail n’est pas encore confirmée. Vérifiez votre boîte de réception ou cliquez sur « Renvoyer l’e-mail de confirmation » ci-dessous.',
      isEmailUnconfirmed: true,
    };
  }
  if (lower.includes('invalid login credentials')) {
    return {
      en: 'Invalid email or password. Double-check your credentials or create a new account.',
      fr: 'E-mail ou mot de passe incorrect. Vérifiez vos identifiants ou créez un nouveau compte.',
    };
  }
  if (lower.includes('user already registered')) {
    return {
      en: 'An account with this email already exists. Please sign in instead.',
      fr: 'Un compte existe déjà avec cet e-mail. Veuillez vous connecter.',
    };
  }
  if (lower.includes('rate limit') || lower.includes('security purposes')) {
    return {
      en: 'Too many requests. Please wait a moment before trying again.',
      fr: 'Trop de tentatives rapprochées. Veuillez patienter quelques instants.',
    };
  }
  return {
    en: message,
    fr: message,
  };
}

/**
 * Registers a real user via Supabase Auth (triggers private.handle_new_auth_user -> public.profiles).
 */
export async function registerNewAccount(params: {
  username: string;
  handle: string;
  email: string;
  password: string;
  favoriteClubs: string[];
  favoriteLeagues: string[];
  nationalSquad: string;
  defaultPersona: CommentatorPersona;
  defaultLanguage: CommentaryLanguage;
  gdprZeroPartyOptIn: boolean;
  gdprGeoOptIn: boolean;
}): Promise<{
  ok: boolean;
  requiresEmailConfirmation?: boolean;
  infoEn?: string;
  infoFr?: string;
  errorEn?: string;
  errorFr?: string;
  profile?: UserProfile;
  token?: SessionTokenPayload;
}> {
  const cleanEmail = params.email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return {
      ok: false,
      errorEn: 'Please enter a valid email address.',
      errorFr: 'Veuillez saisir une adresse e-mail valide.',
    };
  }
  if (!params.password || params.password.length < 6) {
    return {
      ok: false,
      errorEn: 'Password must be at least 6 characters long.',
      errorFr: 'Le mot de passe doit contenir au moins 6 caractères.',
    };
  }

  const formattedHandle = params.handle.trim().startsWith('@')
    ? params.handle.trim()
    : `@${
        params.handle.trim() ||
        params.username
          .trim()
          .toLowerCase()
          .replace(/[^a-z0-9_]/g, '_') ||
        'supporter'
      }`;

  const redirectUrl =
    typeof window !== 'undefined' ? window.location.href : undefined;

  const { data, error } = await supabase.auth.signUp({
    email: cleanEmail,
    password: params.password,
    options: {
      emailRedirectTo: redirectUrl,
      data: {
        username: params.username.trim() || 'Football Fan',
        handle: formattedHandle,
        favorite_clubs: params.favoriteClubs.length
          ? params.favoriteClubs
          : ['Arsenal'],
        favorite_leagues: params.favoriteLeagues.length
          ? params.favoriteLeagues
          : ['UEFA Champions League'],
        national_squad: params.nationalSquad || 'France',
        default_persona: toDbPersona(params.defaultPersona),
        default_language: params.defaultLanguage,
        gdpr_zero_party_opt_in: params.gdprZeroPartyOptIn,
        gdpr_geo_opt_in: params.gdprGeoOptIn,
      },
    },
  });

  if (error) {
    const localized = localizeSupabaseAuthError(error.message);
    return {
      ok: false,
      errorEn: localized.en,
      errorFr: localized.fr,
    };
  }

  // Supabase obfuscated duplicate email check when email confirmations are enabled
  if (
    data.user &&
    Array.isArray(data.user.identities) &&
    data.user.identities.length === 0
  ) {
    return {
      ok: false,
      errorEn: 'An account with this email already exists. Please sign in.',
      errorFr:
        'Un compte existe déjà avec cette adresse e-mail. Veuillez vous connecter.',
    };
  }

  if (data.session && data.user) {
    const profile = await fetchOrProvisionUserProfile(data.user);
    const token = buildSessionTokenFromSupabase(data.session);
    return { ok: true, profile, token };
  }

  // Email verification required before Supabase issues a session JWT
  return {
    ok: true,
    requiresEmailConfirmation: true,
    infoEn: `Account created for ${cleanEmail}! Check your email inbox and click the confirmation link from Supabase to activate your session.`,
    infoFr: `Compte créé pour ${cleanEmail} ! Vérifiez votre boîte mail et cliquez sur le lien de confirmation Supabase pour activer votre session.`,
  };
}

/**
 * Signs in a user via Supabase Auth email/password and loads their RLS-protected profile.
 */
export async function authenticateAccount(params: {
  email: string;
  password: string;
  rememberMe?: boolean;
}): Promise<{
  ok: boolean;
  isEmailUnconfirmed?: boolean;
  errorEn?: string;
  errorFr?: string;
  profile?: UserProfile;
  token?: SessionTokenPayload;
}> {
  const cleanEmail = params.email.trim().toLowerCase();
  if (!cleanEmail || !params.password) {
    return {
      ok: false,
      errorEn: 'Please enter both your email and password.',
      errorFr: 'Veuillez saisir votre e-mail et votre mot de passe.',
    };
  }

  const { data, error } = await supabase.auth.signInWithPassword({
    email: cleanEmail,
    password: params.password,
  });

  if (error || !data.session || !data.user) {
    const localized = localizeSupabaseAuthError(
      error?.message || 'Authentication failed.'
    );
    return {
      ok: false,
      isEmailUnconfirmed: localized.isEmailUnconfirmed,
      errorEn: localized.en,
      errorFr: localized.fr,
    };
  }

  const profile = await fetchOrProvisionUserProfile(data.user);
  const token = buildSessionTokenFromSupabase(data.session);
  return { ok: true, profile, token };
}

/**
 * Resends a Supabase signup confirmation email.
 */
export async function resendSupabaseConfirmationEmail(email: string): Promise<{
  ok: boolean;
  messageEn: string;
  messageFr: string;
}> {
  const cleanEmail = email.trim().toLowerCase();
  const redirectUrl =
    typeof window !== 'undefined' ? window.location.href : undefined;

  const { error } = await supabase.auth.resend({
    type: 'signup',
    email: cleanEmail,
    options: { emailRedirectTo: redirectUrl },
  });

  if (error) {
    const localized = localizeSupabaseAuthError(error.message);
    return {
      ok: false,
      messageEn: localized.en,
      messageFr: localized.fr,
    };
  }

  return {
    ok: true,
    messageEn: `Verification email resent to ${cleanEmail}. Check your inbox!`,
    messageFr: `E-mail de vérification renvoyé à ${cleanEmail}. Vérifiez votre boîte de réception !`,
  };
}

/**
 * Initiates Supabase OAuth flow (Google / Apple) preserving current URL & intended protected route.
 */
export async function authenticateWithOAuthProvider(
  provider: 'google' | 'apple'
): Promise<{
  ok: boolean;
  errorEn?: string;
  errorFr?: string;
}> {
  const redirectTo =
    typeof window !== 'undefined' ? window.location.href : undefined;

  const { error } = await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo,
    },
  });

  if (error) {
    return {
      ok: false,
      errorEn: `Could not launch ${provider} sign-in: ${error.message}. Enable ${provider} under Supabase Dashboard → Authentication → Providers.`,
      errorFr: `Impossible de lancer la connexion ${provider} : ${error.message}. Activez ${provider} dans Supabase Dashboard → Authentication → Providers.`,
    };
  }

  return { ok: true };
}

/**
 * Sends a Supabase password recovery email or updates password when already in a recovery/authenticated session.
 */
export async function resetAccountPassword(
  email: string,
  newPassword?: string
): Promise<{ ok: boolean; messageEn: string; messageFr: string }> {
  // If user is already in a PASSWORD_RECOVERY or active session and provided a new password, update directly
  if (newPassword && newPassword.trim().length > 0) {
    if (newPassword.length < 6) {
      return {
        ok: false,
        messageEn: 'New password must be at least 6 characters.',
        messageFr:
          'Le nouveau mot de passe doit contenir au moins 6 caractères.',
      };
    }

    const { data: sessionData } = await supabase.auth.getSession();
    if (sessionData.session) {
      const { error } = await supabase.auth.updateUser({
        password: newPassword,
      });
      if (error) {
        const localized = localizeSupabaseAuthError(error.message);
        return {
          ok: false,
          messageEn: localized.en,
          messageFr: localized.fr,
        };
      }
      return {
        ok: true,
        messageEn: 'Your Supabase password has been updated!',
        messageFr: 'Votre mot de passe Supabase a été mis à jour !',
      };
    }
  }

  const cleanEmail = email.trim().toLowerCase();
  if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return {
      ok: false,
      messageEn: 'Enter your account email to receive a password reset link.',
      messageFr:
        'Saisissez l’e-mail de votre compte pour recevoir un lien de réinitialisation.',
    };
  }

  const redirectTo =
    typeof window !== 'undefined' ? window.location.origin : undefined;

  const { error } = await supabase.auth.resetPasswordForEmail(cleanEmail, {
    redirectTo,
  });

  if (error) {
    const localized = localizeSupabaseAuthError(error.message);
    return {
      ok: false,
      messageEn: localized.en,
      messageFr: localized.fr,
    };
  }

  return {
    ok: true,
    messageEn: `Password reset link sent to ${cleanEmail}. Click the link in your email to set a new password.`,
    messageFr: `Lien de réinitialisation envoyé à ${cleanEmail}. Cliquez sur le lien reçu par e-mail pour définir un nouveau mot de passe.`,
  };
}

export async function signOutSupabaseSession(): Promise<void> {
  clearActiveSession();
  await supabase.auth.signOut();
}
