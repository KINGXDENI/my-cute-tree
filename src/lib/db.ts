import { Pool } from "pg";

// Database configuration
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.DATABASE_URL?.includes("supabase") || process.env.DATABASE_URL?.includes("neon") 
    ? { rejectUnauthorized: false } 
    : false
});

/**
 * Execute a SQL query against the PostgreSQL database.
 */
export async function dbQuery<T = unknown>(text: string, params?: unknown[]): Promise<T[]> {
  // If we want to support in-memory for quick testing without DB:
  if (!process.env.DATABASE_URL) {
    console.warn("⚠️ DATABASE_URL not found. Running in mock mode (data will not persist).");
    return [] as T[];
  }

  try {
    const res = await pool.query(text, params);
    return res.rows;
  } catch (err) {
    console.error("Database Query Error:", err);
    throw err;
  }
}

/**
 * Check if the database is running in mock/in-memory mode.
 */
export function getDbMode() {
  return {
    isInMemory: !process.env.DATABASE_URL
  };
}

// Interfaces based on the PostgreSQL schema in GEMINI.md and actual usage in actions

export interface Profile {
  id: number;
  user_id: number;
  display_name: string;
  bio: string;
  avatar_url: string;
  theme_bg: string;
  theme_border_color: string;
  theme_font: string;
  cursor_style: string;
  click_effect: string;
  pet_type: string;
  pet_name: string;
  pet_mood: number;
  custom_domain: string | null;
  is_premium: boolean;
  updated_at: Date;
}

export interface Link {
  id: number;
  profile_id: number;
  title: string;
  url: string;
  emoji: string;
  description: string;
  sort_order: number;
  is_active: boolean;
  clicks_count: number;
  start_at?: Date | null;
  end_at?: Date | null;
  created_at?: Date;
}

export interface User {
  id: number;
  username: string;
  email: string;
  password_hash: string;
  created_at: Date;
}
