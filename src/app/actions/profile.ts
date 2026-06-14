"use server";

import { dbQuery, Profile } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

interface ActionResponse {
  success: boolean;
  error?: string;
  data?: unknown;
}

/**
 * Get profile and username for a specific username (Public page fetch)
 */
export async function getProfileAction(username: string): Promise<(Profile & { username: string, email: string }) | null> {
  try {
    const profiles = await dbQuery<Profile & { username: string, email: string }>(
      `SELECT p.*, u.username, u.email 
       FROM profiles p 
       JOIN users u ON p.user_id = u.id 
       WHERE u.username = $1`,
      [username.toLowerCase()]
    );

    if (profiles.length === 0) {
      return null;
    }

    return profiles[0];
  } catch (err) {
    console.error("Get Profile Action Error:", err);
    return null;
  }
}

/**
 * Update user's profile details
 */
export async function updateProfileAction(formData: FormData): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  const displayName = formData.get("display_name") as string;
  const bio = formData.get("bio") as string;
  const avatarUrl = formData.get("avatar_url") as string;
  const themeBg = formData.get("theme_bg") as string;
  const themeBorderColor = formData.get("theme_border_color") as string;
  const themeFont = (formData.get("theme_font") as string) || "cozy";
  const cursorStyle = (formData.get("cursor_style") as string) || "default";
  const clickEffect = (formData.get("click_effect") as string) || "none";
  const petType = (formData.get("pet_type") as string) || "none";
  const petName = (formData.get("pet_name") as string) || "Unnamed Pet";
  const customDomain = formData.get("custom_domain") as string;

  if (!displayName) {
    return { success: false, error: "Nama Tampilan harus diisi." };
  }

  try {
    // Check if profile exists, if not create one, else update
    const existing = await dbQuery<Profile>("SELECT id FROM profiles WHERE user_id = $1", [user.id]);
    
    let result;
    if (existing.length === 0) {
      result = await dbQuery<Profile>(
        `INSERT INTO profiles (user_id, display_name, bio, avatar_url, theme_bg, theme_border_color, theme_font, cursor_style, click_effect, pet_type, pet_name, pet_mood, custom_domain) 
         VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13) RETURNING *`,
        [
          user.id,
          displayName,
          bio || "",
          avatarUrl || "",
          themeBg || "linear-gradient(135deg, #ffdee9 0%, #e2d1f9 100%)",
          themeBorderColor || "#4a3e3d",
          themeFont,
          cursorStyle,
          clickEffect,
          petType,
          petName,
          100, // Initial mood
          customDomain || null,
        ]
      );
    } else {
      result = await dbQuery<Profile>(
        `UPDATE profiles 
         SET display_name = $1, bio = $2, avatar_url = $3, theme_bg = $4, theme_border_color = $5, theme_font = $6, cursor_style = $7, click_effect = $8, pet_type = $9, pet_name = $10, custom_domain = $11, updated_at = CURRENT_TIMESTAMP
         WHERE user_id = $12 RETURNING *`,
        [
          displayName,
          bio || "",
          avatarUrl || "",
          themeBg || "linear-gradient(135deg, #ffdee9 0%, #e2d1f9 100%)",
          themeBorderColor || "#4a3e3d",
          themeFont,
          cursorStyle,
          clickEffect,
          petType,
          petName,
          customDomain || null,
          user.id,
        ]
      );
    }

    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Action Error:", err);
    return { success: false, error: (err as Error).message || "Operation failed." };
  }
}

/**
 * Subscribe to profile newsletter
 */
export async function subscribeEmailAction(profileId: number, email: string): Promise<ActionResponse> {
  if (!email || !email.includes("@")) {
    return { success: false, error: "Email tidak valid." };
  }

  try {
    await dbQuery(
      "INSERT INTO subscribers (profile_id, email) VALUES ($1, $2) RETURNING *",
      [profileId, email.toLowerCase()]
    );
    return { success: true };
  } catch (err) {
    if ((err as Error).message.includes("unique constraint")) {
      return { success: true }; // Already subscribed
    }
    console.error("Subscribe Action Error:", err);
    return { success: false, error: "Gagal mendaftar newsletter." };
  }
}

/**
 * Update pet mood (when visitor interacts)
 */
export async function updatePetMoodAction(profileId: number, moodDelta: number): Promise<ActionResponse> {
  try {
    const result = await dbQuery<Profile>(
      "UPDATE profiles SET pet_mood = LEAST(100, GREATEST(0, pet_mood + $1)) WHERE id = $2 RETURNING pet_mood",
      [moodDelta, profileId]
    );
    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Update Pet Mood Error:", err);
    return { success: false, error: "Gagal memperbarui pet." };
  }
}
