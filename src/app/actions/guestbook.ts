"use server";

import { dbQuery } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";

interface ActionResponse {
  success: boolean;
  error?: string;
  data?: unknown;
}

/**
 * Get all guestbook entries for a profile
 */
export async function getGuestbookEntriesAction(profileId: number): Promise<unknown[]> {
  try {
    const entries = await dbQuery(
      "SELECT * FROM guestbook WHERE profile_id = $1 ORDER BY id DESC",
      [profileId]
    );
    return entries;
  } catch (err) {
    console.error("Get Guestbook Entries Error:", err);
    return [];
  }
}

/**
 * Add a new guestbook entry
 */
export async function addGuestbookEntryAction(
  profileId: number,
  name: string,
  message: string,
  color: string,
  rotation: string
): Promise<ActionResponse> {
  if (!name.trim() || !message.trim()) {
    return { success: false, error: "Nama dan pesan harus diisi." };
  }

  try {
    const result = await dbQuery(
      `INSERT INTO guestbook (profile_id, name, message, color, rotation) 
       VALUES ($1, $2, $3, $4, $5) RETURNING *`,
      [profileId, name.trim(), message.trim(), color, rotation]
    );

    return { success: true, data: result[0] };
  } catch (err) {
    console.error("Add Guestbook Entry Error:", err);
    return { success: false, error: (err as Error).message || "Gagal mengirim pesan." };
  }
}

/**
 * Delete a guestbook entry (Only the owner of the profile can delete)
 */
export async function deleteGuestbookEntryAction(id: number, profileId: number): Promise<ActionResponse> {
  const user = await getSessionUser();
  if (!user) {
    return { success: false, error: "Unauthorized" };
  }

  try {
    // Verify that the profile belongs to the current user
    const profile = await dbQuery(
      "SELECT id FROM profiles WHERE id = $1 AND user_id = $2",
      [profileId, user.id]
    );

    if (profile.length === 0) {
      return { success: false, error: "Anda tidak memiliki akses untuk menghapus pesan di profil ini." };
    }

    await dbQuery(
      "DELETE FROM guestbook WHERE id = $1 AND profile_id = $2",
      [id, profileId]
    );

    return { success: true };
  } catch (err) {
    console.error("Delete Guestbook Entry Error:", err);
    return { success: false, error: (err as Error).message || "Gagal menghapus pesan." };
  }
}
