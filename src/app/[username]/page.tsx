import React from "react";
import Link from "next/link";
import { Sparkles, AlertCircle } from "lucide-react";
import { getProfileAction } from "@/app/actions/profile";
import { dbQuery } from "@/lib/db";
import { getSessionUser } from "@/lib/auth";
import ProfileClient from "./profile-client";

interface PageProps {
  params: Promise<{ username: string }>;
}

/**
 * Dynamic SEO Metadata Generation
 */
export async function generateMetadata(props: PageProps) {
  const { username } = await props.params;
  const profile = await getProfileAction(username);

  if (!profile) {
    return {
      title: "Treehouse Tidak Ditemukan - CuteTree",
      description: "Digital treehouse ini belum ditanam atau dikonfigurasi.",
    };
  }

  return {
    title: `${profile.display_name} (@${username}) | CuteTree`,
    description: profile.bio || `Selamat datang di digital treehouse milik ${profile.display_name}! Hubungi dan ikuti tautan terbarunya di sini.`,
  };
}

export default async function PublicProfilePage(props: PageProps) {
  const { username } = await props.params;
  const profile = await getProfileAction(username);

  // If user profile is not found, show a beautiful Cute-alism 404 page
  if (!profile) {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center bg-gradient-to-br from-cute-pink to-cute-lavender text-cute-text p-4 font-sans text-center">
        <div className="w-full max-w-sm p-8 bg-white/85 border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop flex flex-col items-center gap-5">
          <div className="w-16 h-16 rounded-full bg-cute-pink border-[2.5px] border-[#4a3e3d] flex items-center justify-center">
            <AlertCircle className="w-8 h-8 text-[#4a3e3d]" />
          </div>
          
          <h1 className="text-xl font-extrabold flex items-center gap-1.5 justify-center">
            Treehouse Kosong!
          </h1>
          
          <p className="text-xs font-bold text-[#4a3e3d]/70 leading-relaxed bg-cute-yellow/40 border-[2px] border-[#4a3e3d] rounded-cute-sm p-4">
            Digital treehouse untuk username <span className="underline">@{username}</span> belum ditanam atau sedang dalam perbaikan. Apakah Anda ingin menanam pohon digital Anda sendiri?
          </p>

          <Link
            href="/register"
            className="w-full py-2.5 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-cute font-extrabold text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-1.5 cursor-pointer mt-2"
          >
            <Sparkles className="w-4 h-4 text-cute-purple animate-pulse" /> Buat CuteTree Baru
          </Link>
          
          <Link href="/" className="text-xs font-bold hover:underline">
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  // Fetch active links with scheduling check
  const now = new Date();
  const links = await dbQuery(
    `SELECT * FROM links 
     WHERE profile_id = $1 
     AND is_active = true 
     AND (start_at IS NULL OR start_at <= $2)
     AND (end_at IS NULL OR end_at >= $2)
     ORDER BY sort_order ASC, id ASC`,
    [profile.id, now]
  );

  // Fetch persistent guestbook notes
  const guestbook = await dbQuery(
    "SELECT * FROM guestbook WHERE profile_id = $1 ORDER BY id DESC",
    [profile.id]
  );

  // Check if session user is the owner
  const currentUser = await getSessionUser();
  const isOwner = currentUser ? currentUser.id === profile.user_id : false;

  return (
    <ProfileClient 
      profile={profile} 
      links={links} 
      username={username} 
      isOwner={isOwner}
      initialGuestbook={guestbook}
    />
  );
}
