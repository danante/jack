/**
 * Types de la base Supabase.
 *
 * ⚠️ Fichier maintenu À LA MAIN pour l'instant (le projet Supabase n'est pas encore
 * provisionné). Une fois le projet lié, régénérer avec :
 *   supabase gen types typescript --linked > src/types/database.ts
 * (script npm : `npm run db:types`)
 */

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

/** Champ traduit stocké en jsonb : { "fr": "...", "en": "..." }. */
export type Localized = { fr: string; en: string };

export interface Database {
  public: {
    Tables: {
      users: {
        Row: {
          id: string;
          email: string;
          full_name: string | null;
          role: string;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          email?: string;
          full_name?: string | null;
          role?: string;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      destinations: {
        Row: {
          id: string;
          slug: string;
          name: Json;
          region: Json;
          summary: Json | null;
          cover_image: string | null;
          photos: number | null;
          featured: boolean;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name?: Json;
          region?: Json;
          summary?: Json | null;
          cover_image?: string | null;
          photos?: number | null;
          featured?: boolean;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: Json;
          region?: Json;
          summary?: Json | null;
          cover_image?: string | null;
          photos?: number | null;
          featured?: boolean;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      tours: {
        Row: {
          id: string;
          slug: string;
          title: Json;
          summary: Json | null;
          travellers: Json | null;
          highlights: Json;
          duration_days: number | null;
          price_from: number | null;
          cover_image: string | null;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          title?: Json;
          summary?: Json | null;
          travellers?: Json | null;
          highlights?: Json;
          duration_days?: number | null;
          price_from?: number | null;
          cover_image?: string | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          title?: Json;
          summary?: Json | null;
          travellers?: Json | null;
          highlights?: Json;
          duration_days?: number | null;
          price_from?: number | null;
          cover_image?: string | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      reviews: {
        Row: {
          id: string;
          author: string;
          location: string | null;
          quote: Json;
          meta: Json | null;
          rating: number;
          tour_id: string | null;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          author: string;
          location?: string | null;
          quote?: Json;
          meta?: Json | null;
          rating?: number;
          tour_id?: string | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          author?: string;
          location?: string | null;
          quote?: Json;
          meta?: Json | null;
          rating?: number;
          tour_id?: string | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'reviews_tour_id_fkey';
            columns: ['tour_id'];
            referencedRelation: 'tours';
            referencedColumns: ['id'];
          },
        ];
      };
      media: {
        Row: {
          id: string;
          public_id: string;
          url: string | null;
          type: string;
          alt: Json | null;
          folder: string | null;
          width: number | null;
          height: number | null;
          sort_order: number;
          published: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          public_id: string;
          url?: string | null;
          type?: string;
          alt?: Json | null;
          folder?: string | null;
          width?: number | null;
          height?: number | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          public_id?: string;
          url?: string | null;
          type?: string;
          alt?: Json | null;
          folder?: string | null;
          width?: number | null;
          height?: number | null;
          sort_order?: number;
          published?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      settings: {
        Row: {
          key: string;
          value: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          key: string;
          value?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          key?: string;
          value?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: Record<string, never>;
    Functions: {
      is_admin: {
        Args: Record<string, never>;
        Returns: boolean;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}
