export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.4"
  }
  public: {
    Tables: {
      players: {
        Row: {
          all_outs: number | null
          created_at: string | null
          empty_raid: number | null
          green_cards: number | null
          id: string
          name: string
          photo_url: string | null
          red_cards: number | null
          role: string | null
          success_raids: number | null
          success_tackles: number | null
          super_raids: number | null
          tackle_success_rate: number | null
          team_id: string | null
          total_matches: number | null
          total_raids: number | null
          total_tackles: number | null
          unsuccess_raids: number | null
          unsuccessful_tackles: number | null
          updated_at: string | null
          yellow_cards: number | null
        }
        Insert: {
          all_outs?: number | null
          created_at?: string | null
          empty_raid?: number | null
          green_cards?: number | null
          id?: string
          name: string
          photo_url?: string | null
          red_cards?: number | null
          role?: string | null
          success_raids?: number | null
          success_tackles?: number | null
          super_raids?: number | null
          tackle_success_rate?: number | null
          team_id?: string | null
          total_matches?: number | null
          total_raids?: number | null
          total_tackles?: number | null
          unsuccess_raids?: number | null
          unsuccessful_tackles?: number | null
          updated_at?: string | null
          yellow_cards?: number | null
        }
        Update: {
          all_outs?: number | null
          created_at?: string | null
          empty_raid?: number | null
          green_cards?: number | null
          id?: string
          name?: string
          photo_url?: string | null
          red_cards?: number | null
          role?: string | null
          success_raids?: number | null
          success_tackles?: number | null
          super_raids?: number | null
          tackle_success_rate?: number | null
          team_id?: string | null
          total_matches?: number | null
          total_raids?: number | null
          total_tackles?: number | null
          unsuccess_raids?: number | null
          unsuccessful_tackles?: number | null
          updated_at?: string | null
          yellow_cards?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "players_team_id_fkey"
            columns: ["team_id"]
            isOneToOne: false
            referencedRelation: "teams"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["app_role"] | null
          updated_at: string | null
          username: string | null
        }
        Insert: {
          created_at?: string | null
          id: string
          role?: Database["public"]["Enums"]["app_role"] | null
          updated_at?: string | null
          username?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["app_role"] | null
          updated_at?: string | null
          username?: string | null
        }
        Relationships: []
      }
      teams: {
        Row: {
          all_outs: number | null
          created_at: string | null
          draws: number | null
          empty_raid: number | null
          green_cards: number | null
          id: string
          logo_url: string | null
          losses: number | null
          name: string
          red_cards: number | null
          success_raids: number | null
          success_tackles: number | null
          super_raids: number | null
          super_tackles: number | null
          tackle_success_rate: number | null
          total_matches: number | null
          total_raids: number | null
          total_tackles: number | null
          unsuccess_raids: number | null
          unsuccessful_tackles: number | null
          updated_at: string | null
          wins: number | null
          yellow_cards: number | null
        }
        Insert: {
          all_outs?: number | null
          created_at?: string | null
          draws?: number | null
          empty_raid?: number | null
          green_cards?: number | null
          id?: string
          logo_url?: string | null
          losses?: number | null
          name: string
          red_cards?: number | null
          success_raids?: number | null
          success_tackles?: number | null
          super_raids?: number | null
          super_tackles?: number | null
          tackle_success_rate?: number | null
          total_matches?: number | null
          total_raids?: number | null
          total_tackles?: number | null
          unsuccess_raids?: number | null
          unsuccessful_tackles?: number | null
          updated_at?: string | null
          wins?: number | null
          yellow_cards?: number | null
        }
        Update: {
          all_outs?: number | null
          created_at?: string | null
          draws?: number | null
          empty_raid?: number | null
          green_cards?: number | null
          id?: string
          logo_url?: string | null
          losses?: number | null
          name?: string
          red_cards?: number | null
          success_raids?: number | null
          success_tackles?: number | null
          super_raids?: number | null
          super_tackles?: number | null
          tackle_success_rate?: number | null
          total_matches?: number | null
          total_raids?: number | null
          total_tackles?: number | null
          unsuccess_raids?: number | null
          unsuccessful_tackles?: number | null
          updated_at?: string | null
          wins?: number | null
          yellow_cards?: number | null
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      get_user_role: {
        Args: { user_id: string }
        Returns: Database["public"]["Enums"]["app_role"]
      }
    }
    Enums: {
      app_role: "admin" | "user"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "user"],
    },
  },
} as const
