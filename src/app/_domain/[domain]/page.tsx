import React from "react";
import { dbQuery } from "@/lib/db";
import PublicProfilePage from "../../[username]/page";
import { notFound } from "next/navigation";

interface DomainPageProps {
  params: Promise<{ domain: string }>;
}

export default async function CustomDomainPage(props: DomainPageProps) {
  const { domain } = await props.params;

  // Cari profil yang memiliki custom_domain ini
  const profiles = await dbQuery<{ username: string }>(
    "SELECT p.*, u.username FROM profiles p JOIN users u ON p.user_id = u.id WHERE p.custom_domain = $1",
    [domain]
  );

  if (!profiles || profiles.length === 0) {
    return notFound();
  }

  const profile = profiles[0];

  // Re-use komponen halaman profil yang sudah ada
  // Kita inject username dari hasil query database
  return <PublicProfilePage params={Promise.resolve({ username: profile.username })} />;
}
