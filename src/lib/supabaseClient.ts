import { createClient } from '@supabase/supabase-js';
import type { Database } from '../types/database.types';

const DEFAULT_SUPABASE_URL = 'https://gntxvmokfhjemyabjrtq.supabase.co';
const DEFAULT_SUPABASE_PUBLISHABLE_KEY =
  'sb_publishable_AKtnLCsBBLUOjvtOvSeG0Q_OUWHtxzF';

const envObj =
  (import.meta as unknown as { env?: Record<string, string | undefined> }).env ??
  {};

export const SUPABASE_PROJECT_URL =
  envObj.VITE_SUPABASE_URL?.trim() || DEFAULT_SUPABASE_URL;

export const SUPABASE_PUBLISHABLE_KEY =
  envObj.VITE_SUPABASE_PUBLISHABLE_KEY?.trim() ||
  envObj.VITE_SUPABASE_ANON_KEY?.trim() ||
  DEFAULT_SUPABASE_PUBLISHABLE_KEY;

const isBrowser = typeof window !== 'undefined';

export const supabase = createClient<Database>(
  SUPABASE_PROJECT_URL,
  SUPABASE_PUBLISHABLE_KEY,
  {
    auth: {
      autoRefreshToken: isBrowser,
      persistSession: isBrowser,
      detectSessionInUrl: isBrowser,
    },
  }
);
