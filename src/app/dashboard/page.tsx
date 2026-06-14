import React from "react";
import { redirect } from "next/navigation";
import { getSessionUser } from "@/lib/auth";
import { dbQuery, getDbMode } from "@/lib/db";
import DashboardClient from "@/app/dashboard/dashboard-client";

export default async function DashboardPage() {
  const user = await getSessionUser();
  
  if (!user) {
    redirect("/login");
  }

  // Fetch user profile
  const profiles = await dbQuery("SELECT * FROM profiles WHERE user_id = $1", [user.id]);
  
  if (profiles.length === 0) {
    // If somehow a profile doesn't exist, redirect or handle. Let's create it or handle it.
    // The signup action automatically creates a profile, but if there's none, we can redirect or show error.
    redirect("/login");
  }

  const profile = profiles[0];

  // Fetch user links
  const links = await dbQuery(
    "SELECT * FROM links WHERE profile_id = $1 ORDER BY sort_order ASC, id ASC",
    [profile.id]
  );

  // Check if we are running in-memory or Postgres
  const { isInMemory } = getDbMode();

  return (
    <DashboardClient 
      initialProfile={profile} 
      initialLinks={links} 
      username={user.username}
      isInMemory={isInMemory}
    />
  );
}
