import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const JWT_SECRET = process.env.JWT_SECRET || "cute-tree-secret-key-change-me-in-production";
const key = new TextEncoder().encode(JWT_SECRET);

/**
 * Hash password using bcryptjs.
 */
export async function hashPassword(password: string): Promise<string> {
  return await bcrypt.hash(password, 10);
}

/**
 * Compare plain text password with hashed password.
 */
export async function comparePassword(password: string, hash: string): Promise<boolean> {
  return await bcrypt.compare(password, hash);
}

/**
 * Sign user details into a JWT token using jose.
 */
export async function signJWT(payload: { id: number; username: string; email: string }) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("24h")
    .sign(key);
}

/**
 * Verify JWT token and return payload, or null if invalid.
 */
export async function verifyJWT(token: string) {
  try {
    const { payload } = await jwtVerify(token, key, {
      algorithms: ["HS256"],
    });
    return payload as { id: number; username: string; email: string };
  } catch {
    return null;
  }
}

/**
 * Retrieve current logged-in user from session cookie.
 * Uses Next.js 16 async cookies API.
 */
export async function getSessionUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;
  if (!token) return null;
  return await verifyJWT(token);
}
