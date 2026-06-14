"use client";

import React, { useState, useEffect } from "react";
import { 
  Share2, 
  Sparkles, 
  Heart, 
  ArrowLeft, 
  Leaf, 
  QrCode, 
  X,
  ExternalLink,
  MessageCircle,
  Gamepad2
} from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import VirtualPet from "@/components/VirtualPet";
import Guestbook from "@/components/Guestbook";
import CursorProvider from "@/components/CursorProvider";
import { Profile, Link as DbLink } from "@/lib/db";
import { QRCodeSVG } from "qrcode.react";
import { toast } from "sonner";

interface ProfileClientProps {
  profile: Profile;
  links: DbLink[];
  username: string;
  isOwner?: boolean;
  initialGuestbook?: unknown[];
}

export default function ProfileClient({ 
  profile, 
  links, 
  username,
  isOwner = false,
  initialGuestbook = []
}: ProfileClientProps) {
  const [showQRCode, setShowQRCode] = useState(false);
  const [clickParticles, setClickParticles] = useState<{ id: number; x: number; y: number; type: "heart" | "leaf" | "sparkle" }[]>([]);

  useEffect(() => {
    document.title = `${profile.display_name} (@${username}) | CuteTree`;
  }, [profile.display_name, username]);

  const handlePageClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    if (target.closest("button") || target.closest("a") || target.closest("input") || target.closest("textarea")) return;

    const newParticles = Array.from({ length: 3 }).map((_, i) => ({
      id: Date.now() + i + Math.random(),
      x: e.clientX,
      y: e.clientY,
      type: ["heart", "leaf", "sparkle"][Math.floor(Math.random() * 3)] as "heart" | "leaf" | "sparkle"
    }));

    setClickParticles((prev) => [...prev, ...newParticles]);
    setTimeout(() => {
      setClickParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1000);
  };

  const handleShare = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link disalin! 🎀");
    }
  };

  const handleLinkClick = async (linkId: number) => {
    fetch("/api/click", {
      method: "POST",
      body: JSON.stringify({ linkId }),
    }).catch(() => {});
  };

  return (
    <CursorProvider 
      style={profile.cursor_style as "default" | "magic-wand" | "cat-paw" | "star-dust" || "default"} 
      effect={profile.click_effect as "none" | "hearts" | "leaves" | "stars" || "none"}
    >
      <div
        onClick={handlePageClick}
        className={cn(
          "min-h-screen w-full py-12 px-4 flex flex-col items-center gap-8 transition-all duration-700 selection:bg-cute-pink selection:text-[#4a3e3d]",
          profile.theme_font === "playful" ? "font-serif" : "font-sans"
        )}
        style={{ background: profile.theme_bg }}
      >
        {/* Click Particles */}
        {clickParticles.map((p) => (
          <span
            key={p.id}
            className="fixed pointer-events-none z-50 animate-float-up-fade"
            style={{ top: p.y, left: p.x, transform: "translate(-50%, -50%)" }}
          >
            {p.type === "heart" && <Heart className="w-6 h-6 text-cute-pink fill-cute-pink stroke-[#4a3e3d] stroke-[2px]" />}
            {p.type === "leaf" && <Leaf className="w-6 h-6 text-cute-mint fill-cute-mint stroke-[#4a3e3d] stroke-[2px]" />}
            {p.type === "sparkle" && <Sparkles className="w-6 h-6 text-cute-yellow fill-cute-yellow stroke-[#4a3e3d] stroke-[2px]" />}
          </span>
        ))}

        <style dangerouslySetInnerHTML={{__html: `
          @keyframes float-up-fade {
            0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
            100% { transform: translate(-50%, -120px) scale(1.2); opacity: 0; }
          }
          .animate-float-up-fade { animation: float-up-fade 0.8s forwards ease-out; }
          .hide-scrollbar::-webkit-scrollbar { display: none; }
        `}} />

        {/* QR Code Overlay */}
        {showQRCode && (
          <div className="fixed inset-0 z-[100] bg-[#4a3e3d]/40 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in duration-300">
            <div className="bg-white p-8 border-[4px] border-[#4a3e3d] rounded-[2rem] shadow-cute-pop-lg max-w-sm w-full flex flex-col items-center gap-6 relative">
              <button onClick={() => setShowQRCode(false)} className="absolute top-4 right-4 p-2 hover:bg-cute-pink/20 rounded-full transition-colors">
                <X className="w-6 h-6" />
              </button>
              
              <div className="text-center">
                <h3 className="text-xl font-black mb-1">Scan My Treehouse! 🌳</h3>
                <p className="text-[10px] font-bold text-[#4a3e3d]/50 uppercase tracking-widest">@{username}</p>
              </div>

              <div className="p-4 bg-cute-yellow/20 border-[3px] border-[#4a3e3d] rounded-cute shadow-inner">
                <QRCodeSVG value={typeof window !== "undefined" ? window.location.href : ""} size={200} level="H" includeMargin={true} />
              </div>

              <button
                onClick={handleShare}
                className="w-full py-3 bg-cute-mint border-[3px] border-[#4a3e3d] rounded-full font-black text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] transition-all flex items-center justify-center gap-2"
              >
                <Share2 className="w-4 h-4" /> Salin Link Profil
              </button>
            </div>
          </div>
        )}

        {/* Header Navigation */}
        <div className="w-full max-w-2xl flex justify-between items-center px-2">
          <Link href="/" className="px-4 py-2 bg-white/80 border-[2.5px] border-[#4a3e3d] rounded-full text-[10px] font-black shadow-cute-pop hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all flex items-center gap-1.5">
            <ArrowLeft className="w-3.5 h-3.5" /> <Sparkles className="w-3.5 h-3.5 text-pink-400" /> CuteTree
          </Link>
          
          <div className="flex gap-2">
            <button onClick={() => setShowQRCode(true)} className="p-2.5 bg-white/80 border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute-pop hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all">
              <QrCode className="w-4.5 h-4.5" />
            </button>
            <button onClick={handleShare} className="p-2.5 bg-white/80 border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute-pop hover:-translate-x-[1px] hover:-translate-y-[1px] transition-all">
              <Share2 className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>

        <main className="w-full max-w-[480px] flex flex-col gap-8 items-center">
          {/* Profile Section */}
          <section className="w-full flex flex-col items-center">
             <div className="relative group mb-6">
                <div className="absolute inset-0 bg-cute-yellow rounded-full border-[3px] border-[#4a3e3d] translate-x-2 translate-y-2 -z-10 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" />
                <div className="w-32 h-32 rounded-full border-[4px] border-[#4a3e3d] bg-white overflow-hidden shadow-cute relative">
                   {profile.avatar_url ? (
                     <img src={profile.avatar_url} alt={profile.display_name} className="w-full h-full object-cover" />
                   ) : (
                     <div className="w-full h-full flex items-center justify-center text-4xl font-black bg-cute-pink">
                       {profile.display_name.charAt(0)}
                     </div>
                   )}
                </div>
                {profile.is_premium && (
                  <div className="absolute -bottom-2 -right-2 bg-cute-purple px-3 py-1 border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute-pop animate-bounce-subtle">
                    <Sparkles className="w-4 h-4 text-[#4a3e3d]" />
                  </div>
                )}
             </div>

             <div className="text-center flex flex-col items-center gap-2">
                <h1 className="text-3xl font-black text-[#4a3e3d] tracking-tight">{profile.display_name}</h1>
                <p className="text-xs font-bold text-[#4a3e3d]/50 bg-white/40 px-3 py-1 rounded-full border border-[#4a3e3d]/10">@{username}</p>
                {profile.bio && (
                  <p className="mt-4 text-sm font-bold leading-relaxed text-[#4a3e3d]/80 bg-white/50 backdrop-blur-sm border-[3px] border-[#4a3e3d] rounded-cute p-5 shadow-cute transition-transform hover:scale-[1.02]">
                    {profile.bio}
                  </p>
                )}
             </div>
          </section>

          {/* Links Section */}
          <div className="w-full flex flex-col gap-3.5">
            {links.filter(l => l.is_active).map((link, idx) => {
              const colors = ["bg-cute-yellow", "bg-cute-mint", "bg-cute-lavender", "bg-cute-pink"];
              const color = colors[idx % colors.length];
              
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => handleLinkClick(link.id)}
                  className={cn(
                    "w-full p-4 border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop transition-all flex items-center gap-4 hover:-translate-x-[4px] hover:-translate-y-[4px] hover:shadow-[8px_8px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0",
                    color
                  )}
                >
                  {link.emoji && link.emoji.trim() !== "" && (
                    <span className="text-2xl drop-shadow-[2px_2px_0px_#4a3e3d20]">{link.emoji}</span>
                  )}
                  <div className="flex-1 text-center">
                    <h3 className="text-sm font-black leading-none">{link.title}</h3>
                  </div>
                  <ExternalLink className="w-4 h-4 opacity-30" />
                </a>
              );
            })}
          </div>

          {/* Virtual Pet Section */}
          {profile.pet_type !== "none" && (
            <div className="w-full animate-in slide-in-from-bottom duration-500">
              <div className="flex items-center gap-2 mb-2 ml-4">
                <Gamepad2 className="w-4 h-4 text-[#4a3e3d]/40" />
                <span className="text-[10px] font-black uppercase tracking-widest text-[#4a3e3d]/40">Virtual Buddy</span>
              </div>
              <VirtualPet profile={profile} />
            </div>
          )}

          {/* Guestbook Section */}
          <div className="w-full pt-4 border-t-[3px] border-[#4a3e3d]/10">
            <div className="flex items-center gap-2 mb-2 ml-4">
              <MessageCircle className="w-4 h-4 text-[#4a3e3d]/40" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#4a3e3d]/40">Treehouse Board</span>
            </div>
            <Guestbook 
              profileId={profile.id}
              isOwner={isOwner}
              initialEntries={initialGuestbook}
            />
          </div>
        </main>

        <footer className="mt-12 py-8 text-center flex flex-col items-center gap-4">
           <div className="flex items-center gap-1.5 text-xs font-black text-[#4a3e3d]">
              Made with <Heart className="w-4 h-4 text-pink-400 fill-pink-400 animate-pulse" /> by {profile.display_name}
           </div>
           <Link href="/register" className="text-[9px] font-black uppercase tracking-[0.2em] text-[#4a3e3d]/30 hover:text-pink-500 transition-colors">
              Create Your Own CuteTree ➜
           </Link>
        </footer>
      </div>
    </CursorProvider>
  );
}
