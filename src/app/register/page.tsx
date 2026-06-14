"use client";

import React, { useActionState, startTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Sparkles, Heart, ArrowLeft, User, Key, Mail, Leaf, ShieldAlert } from "lucide-react";
import { signUpAction } from "@/app/actions/auth";

export default function RegisterPage() {
  const router = useRouter();

  // React 19 useActionState
  const [state, formAction, isPending] = useActionState(
    async (prevState: { success: boolean, error?: string } | null, formData: FormData) => {
      const result = await signUpAction(prevState, formData);
      if (result.success) {
        router.push("/dashboard");
        router.refresh();
      }
      return result;
    },
    null
  );

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    startTransition(() => {
      formAction(formData);
    });
  };

  return (
    <div className="min-h-screen w-full flex flex-col md:flex-row bg-[#fef5ed] text-cute-text font-sans">
      
      {/* Left Marketing Banner - Full screen split, visible on desktop only */}
      <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-cute-pink to-cute-lavender flex-col justify-center items-center p-12 relative overflow-hidden border-r-[4px] border-[#4a3e3d]">
        <div className="absolute top-10 -left-10 w-64 h-64 rounded-full bg-cute-purple/20 blur-3xl"></div>
        <div className="absolute bottom-10 -right-10 w-80 h-80 rounded-full bg-cute-yellow/40 blur-3xl"></div>
        
        <div className="max-w-md flex flex-col gap-6 relative z-10 text-center items-center">
          <div className="w-20 h-20 rounded-full bg-white border-[3px] border-[#4a3e3d] flex items-center justify-center shadow-cute-pop animate-bounce">
            <Leaf className="w-10 h-10 text-pink-400 fill-pink-100" />
          </div>
          
          <h2 className="text-4xl font-black tracking-tight">
            CuteTree
          </h2>
          
          <p className="text-sm font-bold leading-relaxed bg-white/80 p-5 border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop-lg">
            Siram digital treehouse Anda sendiri! Atur tautan, pilih tema warna pastel, putar lofi radio, dan pantau statistik pengunjung Anda dengan mudah.
          </p>
        </div>
      </div>

      {/* Right Form Container - Full screen on mobile, 50% split on desktop */}
      <div className="w-full md:w-1/2 flex flex-col items-center justify-center p-6 sm:p-12 min-h-screen overflow-y-auto">
        
        <div className="w-full max-w-sm flex flex-col gap-5">
          {/* Back to Home Button */}
          <Link
            href="/"
            className="self-start inline-flex items-center gap-1.5 text-xs font-black bg-white px-4 py-2 border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-cute-pop active:translate-x-0 active:translate-y-0 transition-all mb-1 cursor-pointer"
          >
            <ArrowLeft className="w-4.5 h-4.5" /> Kembali ke Awal
          </Link>

          {/* Form Card */}
          <div className="w-full p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop-lg relative">
            <div className="absolute -top-4 -right-4 bg-cute-yellow p-2 border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute -rotate-12">
              <Sparkles className="w-5 h-5 text-cute-mint animate-pulse" />
            </div>

            <div className="text-center mb-6">
              <h1 className="text-2xl font-black flex items-center justify-center gap-1.5">
                Daftar CuteTree
              </h1>
              <p className="text-xs font-bold text-[#4a3e3d]/70 mt-1">Mulai buat digital treehouse Anda sendiri!</p>
            </div>

            {state && !state.success && (
              <div className="p-3 mb-4 bg-[#ffdee9] border-[2.5px] border-[#4a3e3d] rounded-cute-sm text-xs font-bold text-red-600 flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-red-600 shrink-0" />
                <span>{state.error}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="username-input" className="text-xs font-bold flex items-center gap-1">
                  <User className="w-4 h-4" /> Username
                </label>
                <input
                  id="username-input"
                  name="username"
                  type="text"
                  placeholder="e.g. kitty_cute"
                  className="w-full text-sm p-2.5 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute-sm outline-none focus:bg-cute-yellow/10 font-bold"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="email-input" className="text-xs font-bold flex items-center gap-1">
                  <Mail className="w-4 h-4" /> Email
                </label>
                <input
                  id="email-input"
                  name="email"
                  type="email"
                  placeholder="e.g. kitty@cute.com"
                  className="w-full text-sm p-2.5 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute-sm outline-none focus:bg-cute-yellow/10 font-bold"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="password-input" className="text-xs font-bold flex items-center gap-1">
                  <Key className="w-4 h-4" /> Password
                </label>
                <input
                  id="password-input"
                  name="password"
                  type="password"
                  placeholder="Minimal 6 karakter"
                  className="w-full text-sm p-2.5 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute-sm outline-none focus:bg-cute-yellow/10 font-bold"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isPending}
                className="w-full py-2.5 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-cute font-extrabold text-sm shadow-cute-pop transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 active:shadow-cute disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center justify-center gap-1.5 mt-2"
              >
                {isPending ? "Sedang mendaftar..." : "Buat Akun Sekarang"}
              </button>
            </form>

            <div className="text-center text-xs font-bold border-t-[2.5px] border-[#4a3e3d]/20 pt-4 mt-5">
              Sudah punya akun?{" "}
              <Link href="/login" className="text-pink-500 hover:underline">
                Masuk di sini
              </Link>
            </div>
          </div>

          <footer className="text-center text-[10px] font-bold text-[#4a3e3d]/60 flex items-center justify-center gap-1 mt-2">
            Made with <Heart className="w-3 h-3 fill-cute-pink text-cute-pink" /> by Deni © 2026
          </footer>
        </div>

      </div>
    </div>
  );
}
