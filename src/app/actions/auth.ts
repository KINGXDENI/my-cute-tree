"use server";

import { dbQuery, User, Profile } from "@/lib/db";
import { hashPassword, comparePassword, signJWT } from "@/lib/auth";
import { cookies } from "next/headers";

interface ActionResponse {
  success: boolean;
  error?: string;
}

/**
 * Handle user registration (Sign Up)
 */
export async function signUpAction(prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {
  const usernameRaw = formData.get("username") as string;
  const emailRaw = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!usernameRaw || !emailRaw || !password) {
    return { success: false, error: "Semua field harus diisi." };
  }

  // Normalize inputs
  const username = usernameRaw.trim().toLowerCase();
  const email = emailRaw.trim().toLowerCase();

  // Validate username format
  const usernameRegex = /^[a-zA-Z0-9_-]+$/;
  if (!usernameRegex.test(username)) {
    return { success: false, error: "Username hanya boleh huruf, angka, underscore (_) dan dash (-)." };
  }

  if (username.length < 3 || username.length > 20) {
    return { success: false, error: "Username harus antara 3 sampai 20 karakter." };
  }

  if (password.length < 6) {
    return { success: false, error: "Password minimal 6 karakter." };
  }

  try {
    // Check if username already exists
    const existingUser = await dbQuery<User>("SELECT id FROM users WHERE username = $1", [username]);
    if (existingUser.length > 0) {
      return { success: false, error: "Username sudah digunakan." };
    }

    // Check if email already exists
    const existingEmail = await dbQuery<User>("SELECT id FROM users WHERE email = $1", [email]);
    if (existingEmail.length > 0) {
      return { success: false, error: "Email sudah digunakan." };
    }

    // Hash password
    const hashed = await hashPassword(password);

    // Create user
    const users = await dbQuery<User>(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING *",
      [username, email, hashed]
    );
    const user = users[0];

    // Create default profile for the user
    const displayName = usernameRaw.charAt(0).toUpperCase() + usernameRaw.slice(1);
    const profiles = await dbQuery<Profile>(
      "INSERT INTO profiles (user_id, display_name, bio, avatar_url) VALUES ($1, $2, $3, $4) RETURNING *",
      [user.id, displayName, "Welcome to my digital treehouse!", ""]
    );
    const profile = profiles[0];

    // Create starter links
    await dbQuery(
      "INSERT INTO links (profile_id, title, url, emoji, sort_order) VALUES ($1, $2, $3, $4, $5)",
      [profile.id, "My Portfolio", "https://porto.example.com", "✨", 0]
    );
    await dbQuery(
      "INSERT INTO links (profile_id, title, url, emoji, sort_order) VALUES ($1, $2, $3, $4, $5)",
      [profile.id, "Contact Me", "mailto:" + email, "✉️", 1]
    );

    // Sign JWT
    const token = await signJWT({ id: user.id, username: user.username, email: user.email });

    // Set cookie (Async cookies API in Next.js 16)
    const cookieStore = await cookies();
    cookieStore.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
      sameSite: "lax",
    });

    return { success: true };
  } catch (err) {
    console.error("Sign Up Action Error:", err);
    return { success: false, error: (err as Error).message || "Terjadi kesalahan saat pendaftaran." };
  }
}

/**
 * Handle user authentication (Log In)
 */
export async function loginAction(prevState: ActionResponse | null, formData: FormData): Promise<ActionResponse> {
  const identifierRaw = formData.get("identifier") as string;
  const password = formData.get("password") as string;

  if (!identifierRaw || !password) {
    return { success: false, error: "Semua field harus diisi." };
  }

  const identifier = identifierRaw.trim().toLowerCase();

  try {
    // Find user by username or email
    let userQuery = await dbQuery<User>("SELECT * FROM users WHERE username = $1", [identifier]);
    if (userQuery.length === 0) {
      userQuery = await dbQuery<User>("SELECT * FROM users WHERE email = $1", [identifier]);
    }

    if (userQuery.length === 0) {
      return { success: false, error: "Username/Email atau password salah." };
    }

    const user = userQuery[0];

    // Verify password
    const isPasswordValid = await comparePassword(password, user.password_hash);
    if (!isPasswordValid) {
      return { success: false, error: "Username/Email atau password salah." };
    }

    // Sign JWT
    const token = await signJWT({ id: user.id, username: user.username, email: user.email });

    // Set cookie (Async cookies API in Next.js 16)
    const cookieStore = await cookies();
    cookieStore.set("session_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60 * 24, // 1 day
      path: "/",
      sameSite: "lax",
    });

    return { success: true };
  } catch (err) {
    console.error("Login Action Error:", err);
    return { success: false, error: (err as Error).message || "Terjadi kesalahan saat masuk." };
  }
}

/**
 * Handle user logout
 */
export async function logoutAction(): Promise<ActionResponse> {
  try {
    const cookieStore = await cookies();
    cookieStore.delete("session_token");
    return { success: true };
  } catch (err) {
    console.error("Logout Action Error:", err);
    return { success: false, error: "Gagal mengeluarkan sesi." };
  }
}
