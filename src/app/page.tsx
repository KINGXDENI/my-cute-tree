import React from "react";
import Link from "next/link";
import { Sparkles, Heart, ArrowRight, Check, Zap, BarChart, Settings, Music, Leaf } from "lucide-react";
import { getSessionUser } from "@/lib/auth";

export default async function LandingPage() {
  const user = await getSessionUser();

  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-gradient-to-br from-cute-pink via-[#fdf6f6] to-cute-lavender text-cute-text font-sans pb-16 relative overflow-hidden">
      
      {/* Decorative floating cute blobs in the background */}
      <div className="absolute top-24 -left-20 w-80 h-80 rounded-full bg-cute-purple/20 blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-40 -right-20 w-96 h-96 rounded-full bg-cute-yellow/40 blur-3xl pointer-events-none"></div>

      {/* Floating Capsule Header - Rounded full, complete border, pop shadow */}
      <header className="w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-4xl mx-auto my-4 px-4 sm:px-6 py-2.5 sm:py-3.5 flex items-center justify-between border-[3px] border-[#4a3e3d] bg-white/90 backdrop-blur-md rounded-full shadow-cute-pop sticky top-4 z-40 transition-all hover:scale-[1.005]">
        <Link href="/" className="text-sm sm:text-lg font-black flex items-center gap-1 sm:gap-1.5 hover:scale-105 transition-transform duration-200">
          <Leaf className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-pink-400 fill-pink-100 shrink-0" /> CuteTree
        </Link>
        
        <nav className="flex items-center gap-2 sm:gap-3.5">
          {user ? (
            <>
              <span className="text-[10px] sm:text-xs font-black hidden sm:inline-block">Halo, @{user.username}!</span>
              <Link
                href="/dashboard"
                className="px-3 py-1.5 sm:px-4.5 sm:py-2 bg-cute-mint border-[2px] border-[#4a3e3d] rounded-full font-black text-[10px] sm:text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all"
              >
                Dashboard
              </Link>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="text-[10px] sm:text-xs font-black hover:text-pink-500 hover:underline transition-colors px-1"
              >
                Log In
              </Link>
              <Link
                href="/register"
                className="px-3 py-1.5 sm:px-4.5 sm:py-2 bg-cute-yellow border-[2px] border-[#4a3e3d] rounded-full font-black text-[10px] sm:text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all"
              >
                Sign Up
              </Link>
            </>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section className="w-full max-w-4xl px-6 py-12 sm:py-20 text-center flex flex-col items-center gap-6 relative z-10">
        
        {/* Chunkier font headings */}
        <h1 className="text-4xl sm:text-6xl font-black leading-tight tracking-tight max-w-3xl mt-2 text-[#4a3e3d]">
          Your Cute Bio Link. <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-cute-text">
            Made Simple, Made Sweet.
          </span>
        </h1>

        {/* High contrast, pop shadow description box */}
        <p className="text-sm sm:text-base font-bold leading-relaxed max-w-xl text-[#4a3e3d]/85 bg-white/95 p-5 border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop-lg transition-transform hover:scale-[1.01] duration-300">
          Ubah linktree Anda menjadi rumah pohon digital yang nyaman. Kustomisasi penuh dengan palet warna pastel khas Cute-alism, serta lengkapi dengan widget pemutar musik lofi dan tanaman peliharaan virtual!
        </p>

        {/* Improved popping CTA buttons */}
        <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full justify-center items-center">
          {user ? (
            <Link
              href="/dashboard"
              className="w-full sm:w-auto px-8 py-3.5 bg-cute-mint border-[3px] border-[#4a3e3d] rounded-cute font-black text-sm shadow-cute-pop hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              Kelola CuteTree Anda <ArrowRight className="w-4.5 h-4.5" />
            </Link>
          ) : (
            <>
              <Link
                href="/register"
                className="w-full sm:w-auto px-8 py-3.5 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-cute font-black text-sm shadow-cute-pop hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                Mulai Gratis Sekarang <ArrowRight className="w-4.5 h-4.5" />
              </Link>
              <Link
                href="/login"
                className="w-full sm:w-auto px-8 py-3.5 bg-white border-[3px] border-[#4a3e3d] rounded-cute font-black text-sm shadow-cute-pop hover:-translate-x-[3px] hover:-translate-y-[3px] hover:shadow-[7px_7px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all flex items-center justify-center cursor-pointer"
              >
                Lihat Demo
              </Link>
            </>
          )}
        </div>
      </section>

      <section className="w-full max-w-5xl px-6 py-16 flex flex-col gap-10 items-center border-t-[3px] border-[#4a3e3d]/15 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-[#4a3e3d] flex items-center gap-2">
          Fitur Menarik untuk Anda <Sparkles className="w-6 h-6 text-pink-400 inline-block" />
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
          {/* Card 1 */}
          <div className="p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#4a3e3d] transition-all flex flex-col gap-3">
            <div className="w-11 h-11 rounded-full bg-cute-pink border-[2.5px] border-[#4a3e3d] flex items-center justify-center shadow-[2px_2px_0px_0px_#4a3e3d]">
              <Settings className="w-5 h-5 text-[#4a3e3d]" />
            </div>
            <h3 className="font-black text-base text-[#4a3e3d]">Dashboard Interaktif</h3>
            <p className="text-xs font-bold text-[#4a3e3d]/70 leading-relaxed">
              Dilengkapi visual handphone live-preview secara real-time. Tambah, edit, dan urutkan tautan Anda secara instan.
            </p>
          </div>

          {/* Card 2 */}
          <div className="p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#4a3e3d] transition-all flex flex-col gap-3">
            <div className="w-11 h-11 rounded-full bg-cute-purple border-[2.5px] border-[#4a3e3d] flex items-center justify-center shadow-[2px_2px_0px_0px_#4a3e3d]">
              <Music className="w-5 h-5 text-[#4a3e3d]" />
            </div>
            <h3 className="font-black text-base text-[#4a3e3d]">Widget Cozy</h3>
            <p className="text-xs font-bold text-[#4a3e3d]/70 leading-relaxed">
              Manjakan pengunjung profil Anda dengan mendengarkan stasiun musik Lofi Radio, papan pesan sticky-notes, dan menyiram tanaman virtual.
            </p>
          </div>

          {/* Card 3 */}
          <div className="p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop hover:-translate-y-1 hover:shadow-[6px_6px_0px_0px_#4a3e3d] transition-all flex flex-col gap-3">
            <div className="w-11 h-11 rounded-full bg-cute-mint border-[2.5px] border-[#4a3e3d] flex items-center justify-center shadow-[2px_2px_0px_0px_#4a3e3d]">
              <BarChart className="w-5 h-5 text-[#4a3e3d]" />
            </div>
            <h3 className="font-black text-base text-[#4a3e3d]">Analitik Sederhana</h3>
            <p className="text-xs font-bold text-[#4a3e3d]/70 leading-relaxed">
              Pantau performa biolink Anda. Lihat jumlah klik dari masing-masing tautan secara langsung di dashboard.
            </p>
          </div>
        </div>
      </section>

      <section className="w-full max-w-4xl px-6 py-16 flex flex-col gap-10 items-center border-t-[3px] border-[#4a3e3d]/15 relative z-10">
        <h2 className="text-2xl sm:text-3xl font-black text-center text-[#4a3e3d] flex items-center gap-2">
          Harga yang Bersahabat <Heart className="w-6 h-6 text-pink-500 fill-pink-500 inline-block" />
        </h2>
        
        <div className="flex flex-col md:flex-row gap-8 w-full max-w-2xl justify-center items-stretch">
          {/* Free Plan */}
          <div className="flex-1 p-6 bg-white border-[3px] border-[#4a3e3d] rounded-cute shadow-cute flex flex-col gap-4">
            <div>
              <h3 className="font-black text-lg text-[#4a3e3d]">Free Leaf</h3>
              <p className="text-xs font-bold text-[#4a3e3d]/60 mt-1">Cocok untuk pemula</p>
            </div>
            <div className="text-3xl font-black text-[#4a3e3d] border-b-[2px] border-[#4a3e3d]/15 pb-2">
              Rp 0 <span className="text-xs font-bold text-[#4a3e3d]/60">/ selamanya</span>
            </div>
            <ul className="flex flex-col gap-2.5 text-xs font-bold text-[#4a3e3d]/80 mt-2">
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Tautan biolink tanpa batas</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> 5 Pilihan tema pastel</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Widget Lofi Radio</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Tanaman virtual standar</li>
            </ul>
            <div className="mt-auto pt-6">
              <Link
                href="/register"
                className="block text-center w-full py-2.5 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute font-black text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all"
              >
                Mulai Gratis
              </Link>
            </div>
          </div>

          {/* Premium Plan */}
          <div className="flex-1 p-6 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop relative flex flex-col gap-4">
            <div className="absolute -top-3.5 right-5 bg-cute-purple px-3 py-1 border-[2.5px] border-[#4a3e3d] rounded-full text-[9px] font-black uppercase tracking-wider flex items-center gap-1 shadow-[2px_2px_0px_0px_#4a3e3d]">
              <Zap className="w-3.5 h-3.5 fill-cute-text text-[#4a3e3d]" /> TERPOPULER
            </div>
            <div>
              <h3 className="font-black text-lg text-[#4a3e3d]">Premium Flower</h3>
              <p className="text-xs font-bold text-[#4a3e3d]/60 mt-1">Kustomisasi & analitik penuh</p>
            </div>
            <div className="text-3xl font-black text-[#4a3e3d] border-b-[2px] border-[#4a3e3d]/15 pb-2">
              Rp 39.000 <span className="text-xs font-bold text-[#4a3e3d]/60">/ bulan</span>
            </div>
            <ul className="flex flex-col gap-2.5 text-xs font-bold text-[#4a3e3d]/80 mt-2">
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Semua fitur Free Leaf</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Lencana premium di profil</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Analitik klik real-time</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Bebas iklan & kustomisasi warna</li>
              <li className="flex items-center gap-2"><Check className="w-4.5 h-4.5 text-green-500 shrink-0" /> Tanaman virtual premium (Sakura!)</li>
            </ul>
            <div className="mt-auto pt-6">
              <Link
                href="/register?plan=premium"
                className="block text-center w-full py-2.5 bg-cute-mint border-[2.5px] border-[#4a3e3d] rounded-cute font-black text-xs shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[4px_4px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 transition-all"
              >
                Langganan Sekarang
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-[calc(100%-2rem)] max-w-4xl mx-auto py-8 mt-12 border-t-[3px] border-[#4a3e3d]/20 flex items-center justify-center gap-1.5 text-xs font-bold">
        Made with <Heart className="w-3.5 h-3.5 text-cute-pink fill-cute-pink animate-pulse" /> by Deni © {new Date().getFullYear()}
      </footer>
    </div>
  );
}
