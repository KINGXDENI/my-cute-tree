import { NextResponse } from "next/server";
import { dbQuery } from "@/lib/db";

/**
 * API route to increment click analytics count.
 * POST /api/click { linkId: number }
 */
export async function POST(request: Request) {
  try {
    const { linkId } = await request.json();

    if (!linkId) {
      return NextResponse.json(
        { success: false, error: "Missing linkId parameter" },
        { status: 400 }
      );
    }

    // Increment click count in db
    await dbQuery("UPDATE links SET clicks_count = clicks_count + 1 WHERE id = $1", [Number(linkId)]);

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Click API Error:", err);
    return NextResponse.json(
      { success: false, error: (err as Error).message || "Internal server error" },
      { status: 500 }
    );
  }
}
