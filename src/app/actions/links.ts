"use server";

import { dbQuery, Link, Profile } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

interface ActionResponse {
  success: boolean;
  error?: string;
  data?: Link;
}

/**
 * Get profile ID for the current authenticated user
 */
async function getAuthenticatedProfileId(userId: number): Promise<number | null> {
  const profiles = await dbQuery<Profile>("SELECT id FROM profiles WHERE user_id = $1", [userId]);
  if (profiles.length === 0) return null;
  return profiles[0].id;
}

/**
 * Fetch links for the authenticated user
 */
export async function getUserLinks(): Promise<Link[]> {
  const user = await getSessionUser();
  if (!user) return [];

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return [];

  return await dbQuery<Link>(
    "SELECT * FROM links WHERE profile_id = $1 ORDER BY sort_order ASC, id ASC",
    [profileId]
  );
}

/**
 * Add a new link to the user's profile
 */
export async function addLinkAction(
  title: string,
  url: string,
  emoji: string = "✨",
  description: string = "",
  startAt: string | null = null,
  endAt: string | null = null
): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return { success: false, error: "Profil tidak ditemukan." };

  if (!title || !url) {
    return { success: false, error: "Judul dan URL harus diisi." };
  }

  try {
    // Get max sort order to append link to the end
    const maxOrderQuery = await dbQuery<{ max_order: number | null }>(
      "SELECT MAX(sort_order) as max_order FROM links WHERE profile_id = $1",
      [profileId]
    );
    const maxOrder = maxOrderQuery[0]?.max_order !== null ? Number(maxOrderQuery[0].max_order) : -1;
    const nextSortOrder = maxOrder + 1;

    const result = await dbQuery<Link>(
      `INSERT INTO links (profile_id, title, url, emoji, description, sort_order, start_at, end_at) 
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [
        profileId, 
        title, 
        url, 
        emoji, 
        description || null, 
        nextSortOrder,
        startAt ? new Date(startAt) : null,
        endAt ? new Date(endAt) : null
      ]
    );

    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Action Error:", err);
    return { success: false, error: (err as Error).message || "Operation failed." };
  }
}

/**
 * Update an existing link's details
 */
export async function updateLinkAction(
  id: number,
  title: string,
  url: string,
  emoji: string,
  description: string,
  isActive: boolean,
  startAt: string | null = null,
  endAt: string | null = null
): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return { success: false, error: "Profil tidak ditemukan." };

  if (!title || !url) {
    return { success: false, error: "Judul dan URL harus diisi." };
  }

  try {
    const result = await dbQuery<Link>(
      `UPDATE links 
       SET title = $1, url = $2, emoji = $3, description = $4, is_active = $5, start_at = $6, end_at = $7 
       WHERE id = $8 AND profile_id = $9 RETURNING *`,
      [
        title, 
        url, 
        emoji, 
        description || null, 
        isActive, 
        startAt ? new Date(startAt) : null,
        endAt ? new Date(endAt) : null,
        id, 
        profileId
      ]
    );

    if (result.length === 0) {
      return { success: false, error: "Tautan tidak ditemukan atau bukan milik Anda." };
    }

    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Action Error:", err);
    return { success: false, error: (err as Error).message || "Operation failed." };
  }
}

/**
 * Toggle active status of a link
 */
export async function toggleLinkAction(id: number, isActive: boolean): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return { success: false, error: "Profil tidak ditemukan." };

  try {
    const result = await dbQuery<Link>(
      "UPDATE links SET is_active = $1 WHERE id = $2 AND profile_id = $3 RETURNING *",
      [isActive, id, profileId]
    );

    if (result.length === 0) {
      return { success: false, error: "Tautan tidak ditemukan atau bukan milik Anda." };
    }

    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Action Error:", err);
    return { success: false, error: (err as Error).message || "Operation failed." };
  }
}

/**
 * Delete a link
 */
export async function deleteLinkAction(id: number): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return { success: false, error: "Profil tidak ditemukan." };

  try {
    const result = await dbQuery<Link>(
      "DELETE FROM links WHERE id = $1 AND profile_id = $2 RETURNING *",
      [id, profileId]
    );

    // If using in-memory mode, RETURNING clause is simulated and returns the deleted link
    if (result.length === 0) {
      return { success: false, error: "Tautan tidak ditemukan atau bukan milik Anda." };
    }

    return { success: true };
  } catch (err) {
    console.error("Action Error:", err);
    return { success: false, error: (err as Error).message || "Operation failed." };
  }
}

/**
 * Reorder links
 */
export async function sortLinksAction(sortedIds: number[]): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) return { success: false, error: "Unauthorized" };

  const profileId = await getAuthenticatedProfileId(user.id);
  if (!profileId) return { success: false, error: "Profil tidak ditemukan." };

  try {
    // Perform updates sequentially
    for (let index = 0; index < sortedIds.length; index++) {
      const id = sortedIds[index];
      await dbQuery(
        "UPDATE links SET sort_order = $1 WHERE id = $2 AND profile_id = $3",
        [index, id, profileId]
      );
    }
    return { success: true };
  } catch (err) {
    console.error("Sort Links Action Error:", err);
    return { success: false, error: (err as Error).message || "Gagal mengurutkan tautan." };
  }
}
