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
      pro_waitlist: {
        Row: {
          created_at: string;
          email: string;
          favorite_club: string | null;
          id: string;
          locale: string;
          user_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          email: string;
          favorite_club?: string | null;
          id?: string;
          locale?: string;
          user_id?: string | null;
        };
        Update: {
          created_at?: string;
          email?: string;
          favorite_club?: string | null;
          id?: string;
          locale?: string;
          user_id?: string | null;
        };
        Relationships: [];
      };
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
      squad_members: {
        Row: {
          id: string;
          joined_at: string;
          role: string;
          squad_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          id?: string;
          joined_at?: string;
          role?: string;
          squad_id: string;
          user_id: string;
        };
        Update: {
          id?: string;
          joined_at?: string;
          role?: string;
          squad_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'squad_members_squad_id_fkey';
            columns: ['squad_id'];
            isOneToOne: false;
            referencedRelation: 'squads';
            referencedColumns: ['id'];
          }
        ];
      };
      squad_messages: {
        Row: {
          author_handle: string;
          author_name: string;
          avatar_color: string;
          content: string;
          created_at: string;
          id: string;
          squad_id: string;
          sub_channel: string;
          user_id: string;
          voice_duration_sec: number | null;
          voice_note_url: string | null;
          widget_payload: Json | null;
        };
        ComputedFields: never;
        Insert: {
          author_handle: string;
          author_name: string;
          avatar_color?: string;
          content?: string;
          created_at?: string;
          id?: string;
          squad_id: string;
          sub_channel?: string;
          user_id: string;
          voice_duration_sec?: number | null;
          voice_note_url?: string | null;
          widget_payload?: Json | null;
        };
        Update: {
          author_handle?: string;
          author_name?: string;
          avatar_color?: string;
          content?: string;
          created_at?: string;
          id?: string;
          squad_id?: string;
          sub_channel?: string;
          user_id?: string;
          voice_duration_sec?: number | null;
          voice_note_url?: string | null;
          widget_payload?: Json | null;
        };
        Relationships: [
          {
            foreignKeyName: 'squad_messages_squad_id_fkey';
            columns: ['squad_id'];
            isOneToOne: false;
            referencedRelation: 'squads';
            referencedColumns: ['id'];
          }
        ];
      };
      squads: {
        Row: {
          active_match_id: string | null;
          club_tag: string;
          created_at: string;
          created_by: string | null;
          id: string;
          invite_code: string;
          is_public: boolean;
          name: string;
        };
        ComputedFields: never;
        Insert: {
          active_match_id?: string | null;
          club_tag?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          invite_code: string;
          is_public?: boolean;
          name: string;
        };
        Update: {
          active_match_id?: string | null;
          club_tag?: string;
          created_at?: string;
          created_by?: string | null;
          id?: string;
          invite_code?: string;
          is_public?: boolean;
          name?: string;
        };
        Relationships: [];
      };
      tactical_predictions: {
        Row: {
          choice: string;
          created_at: string;
          id: string;
          match_id: string;
          prediction_key: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          choice: string;
          created_at?: string;
          id?: string;
          match_id: string;
          prediction_key: string;
          user_id: string;
        };
        Update: {
          choice?: string;
          created_at?: string;
          id?: string;
          match_id?: string;
          prediction_key?: string;
          user_id?: string;
        };
        Relationships: [];
      };
      watch_parties: {
        Row: {
          address: string;
          base_attendees: number;
          capacity: number;
          city: string;
          club_focus: string;
          created_at: string;
          created_by: string | null;
          event_date_label: string;
          event_type: string;
          id: string;
          is_certified_host: boolean;
          latitude: number;
          longitude: number;
          perks: string[];
          title: string;
          venue_name: string;
        };
        ComputedFields: never;
        Insert: {
          address?: string;
          base_attendees?: number;
          capacity?: number;
          city: string;
          club_focus?: string;
          created_at?: string;
          created_by?: string | null;
          event_date_label?: string;
          event_type?: string;
          id?: string;
          is_certified_host?: boolean;
          latitude: number;
          longitude: number;
          perks?: string[];
          title: string;
          venue_name: string;
        };
        Update: {
          address?: string;
          base_attendees?: number;
          capacity?: number;
          city?: string;
          club_focus?: string;
          created_at?: string;
          created_by?: string | null;
          event_date_label?: string;
          event_type?: string;
          id?: string;
          is_certified_host?: boolean;
          latitude?: number;
          longitude?: number;
          perks?: string[];
          title?: string;
          venue_name?: string;
        };
        Relationships: [];
      };
      watch_party_rsvps: {
        Row: {
          created_at: string;
          id: string;
          user_id: string;
          watch_party_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: string;
          user_id: string;
          watch_party_id: string;
        };
        Update: {
          created_at?: string;
          id?: string;
          user_id?: string;
          watch_party_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'watch_party_rsvps_watch_party_id_fkey';
            columns: ['watch_party_id'];
            isOneToOne: false;
            referencedRelation: 'watch_parties';
            referencedColumns: ['id'];
          }
        ];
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
