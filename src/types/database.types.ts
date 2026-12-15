export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  __InternalSupabase: {
    PostgrestVersion: '17.1';
  };
  public: {
    Tables: {
      profiles: {
        Row: {
          badges: string[];
          created_at: string;
          default_language: string;
          default_persona: string;
          fan_score: number;
          favorite_clubs: string[];
          favorite_leagues: string[];
          gdpr_geo_opt_in: boolean;
          gdpr_zero_party_opt_in: boolean;
          handle: string;
          id: string;
          is_pro: boolean;
          national_squad: string;
          notification_filters: NonNullable<Json>;
          updated_at: string;
          username: string;
        };
        ComputedFields: never;
        Insert: {
          badges?: string[];
          created_at?: string;
          default_language?: string;
          default_persona?: string;
          fan_score?: number;
          favorite_clubs?: string[];
          favorite_leagues?: string[];
          gdpr_geo_opt_in?: boolean;
          gdpr_zero_party_opt_in?: boolean;
          handle?: string;
          id: string;
          is_pro?: boolean;
          national_squad?: string;
          notification_filters?: NonNullable<Json>;
          updated_at?: string;
          username?: string;
        };
        Update: {
          badges?: string[];
          created_at?: string;
          default_language?: string;
          default_persona?: string;
          fan_score?: number;
          favorite_clubs?: string[];
          favorite_leagues?: string[];
          gdpr_geo_opt_in?: boolean;
          gdpr_zero_party_opt_in?: boolean;
          handle?: string;
          id?: string;
          is_pro?: boolean;
          national_squad?: string;
          notification_filters?: NonNullable<Json>;
          updated_at?: string;
          username?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};
