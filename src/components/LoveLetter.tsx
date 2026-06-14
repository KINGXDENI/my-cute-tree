"use client";

import React, { useState } from "react";
import { Mail, Heart, Send, CheckCircle2 } from "lucide-react";
import { subscribeEmailAction } from "@/app/actions/profile";

export default function LoveLetter({ profileId }: { profileId: number }) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setStatus("loading");
    const result = await subscribeEmailAction(profileId, email);
    
    if (result.success) {
      setStatus("success");
      setEmail("");
      setTimeout(() => setStatus("idle"), 5000);
    } else {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <div className="w-full mt-4 flex flex-col items-center gap-4">
      <div 
        className={`w-full max-w-sm p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop transition-all duration-500 overflow-hidden relative ${isOpen ? 'h-auto' : 'h-20 cursor-pointer'}`}
        onClick={() => !isOpen && setIsOpen(true)}
      >
        {!isOpen ? (
          <div className="flex items-center justify-between w-full h-full">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cute-pink rounded-full border-[2px] border-[#4a3e3d]">
                <Mail className="w-5 h-5 text-[#4a3e3d]" />
              </div>
              <span className="text-sm font-black text-[#4a3e3d]">Kirim Surat Cinta (Newsletter)</span>
            </div>
            <Heart className="w-5 h-5 text-cute-pink fill-cute-pink animate-pulse" />
          </div>
        ) : (
          <div className="animate-fade-in-up flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-[#4a3e3d] flex items-center gap-2">
                <Mail className="w-5 h-5" /> Newsletter Box
              </h3>
              <button 
                onClick={(e) => { e.stopPropagation(); setIsOpen(false); }}
                className="text-xs font-bold hover:underline"
              >
                Tutup
              </button>
            </div>
            
            <p className="text-xs font-bold text-[#4a3e3d]/70 leading-relaxed italic">
              &quot;Masukkan email kamu untuk menerima surat cinta dan update terbaru dari pohon digital ini! 💌&quot;
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-3 relative">
              <input
                type="email"
                placeholder="emailkamu@lucu.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full p-3 bg-cute-yellow/20 border-[2.5px] border-[#4a3e3d] rounded-cute-sm text-xs outline-none font-bold focus:bg-white"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                className={`py-2.5 bg-cute-pink border-[3px] border-[#4a3e3d] rounded-cute font-black text-xs shadow-cute-pop transition-all flex items-center justify-center gap-2 cursor-pointer ${status === "loading" ? 'opacity-50' : 'hover:-translate-x-[2px] hover:-translate-y-[2px]'}`}
              >
                {status === "success" ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Berhasil Terkirim!
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Kirim Surat
                  </>
                )}
              </button>
            </form>
          </div>
        )}

        {/* Decorative corner stamp */}
        <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-cute-yellow border-[2px] border-[#4a3e3d] rounded-full rotate-12 flex items-center justify-center shadow-cute opacity-50">
          <Heart className="w-4 h-4 text-cute-pink fill-cute-pink" />
        </div>
      </div>
    </div>
  );
}
