export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      diaries: {
        Row: {
          id: string
          user_id: string
          content: string
          created_at: string
          emotion_tags: Json | null
        }
        Insert: {
          id?: string
          user_id: string
          content: string
          created_at?: string
          emotion_tags?: Json | null
        }
        Update: {
          id?: string
          user_id?: string
          content?: string
          created_at?: string
          emotion_tags?: Json | null
        }
      }
      interview_logs: {
        Row: {
          id: string
          diary_id: string
          role: 'user' | 'assistant'
          content: string
          created_at: string
        }
        Insert: {
          id?: string
          diary_id: string
          role: 'user' | 'assistant'
          content: string
          created_at?: string
        }
        Update: {
          id?: string
          diary_id?: string
          role?: 'user' | 'assistant'
          content?: string
          created_at?: string
        }
      }
    }
  }
}

