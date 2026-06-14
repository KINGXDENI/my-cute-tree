"use client";

import React, { useState } from "react";
import { Sprout, Droplet, RotateCcw } from "lucide-react";
import { cn } from "@/lib/utils";

interface WaterParticle {
  id: number;
  x: number;
  y: number;
  type: "water" | "heart";
}

export default function VirtualTree() {
  const [growth, setGrowth] = useState<number>(() => {
    if (typeof window !== "undefined") {
      const savedGrowth = localStorage.getItem("cute-tree-growth");
      if (savedGrowth) return Number(savedGrowth);
    }
    return 0;
  });
  const [particles, setParticles] = useState<WaterParticle[]>([]);
  const [message, setMessage] = useState<string>("Water me to help me grow!");
  const [isAnimating, setIsAnimating] = useState(false);

  const handleWater = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 500);

    setGrowth((prev) => {
      const next = Math.min(prev + 5, 100);
      localStorage.setItem("cute-tree-growth", String(next));
      
      // Select appropriate message without emojis
      if (next >= 100) {
        setMessage("I am fully grown! Thank you for the love!");
      } else if (next >= 75) {
        setMessage("Wow, look at my beautiful pink blossoms!");
      } else if (next >= 50) {
        setMessage("I'm becoming a strong little tree!");
      } else if (next >= 25) {
        setMessage("I grew some cute little leaves!");
      } else {
        setMessage("Yum! Thanks for the water!");
      }
      return next;
    });

    // Generate water/heart particles rising from the button position
    const newParticles = Array.from({ length: 6 }).map((_, i) => ({
      id: Date.now() + i,
      x: (Math.random() - 0.5) * 80 + 60, // scatter horizontally
      y: 80 + Math.random() * 20, // initial vertical height
      type: Math.random() > 0.5 ? ("water" as const) : ("heart" as const),
    }));

    setParticles((prev) => [...prev, ...newParticles]);

    // Clean up particles after animation completes
    setTimeout(() => {
      setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
    }, 1200);
  };

  const resetTree = () => {
    setGrowth(0);
    localStorage.setItem("cute-tree-growth", "0");
    setMessage("Let's start growing again!");
  };

  return (
    <div className="w-full p-5 bg-white/70 backdrop-blur-md border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop flex flex-col items-center relative overflow-hidden">
      {/* Header */}
      <h3 className="text-lg font-bold text-[#4a3e3d] mb-1 flex items-center gap-1.5">
        <Sprout className="w-5 h-5 text-[#4a3e3d]" /> My Virtual Tree
      </h3>
      
      {/* Progress Bar */}
      <div className="w-full bg-cute-yellow/50 border-[2px] border-[#4a3e3d] rounded-full h-4 overflow-hidden mb-4 relative">
        <div
          className="bg-cute-purple border-r-[2px] border-[#4a3e3d] h-full transition-all duration-300"
          style={{ width: `${growth}%` }}
        />
        <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-[#4a3e3d]">
          Growth: {growth}%
        </span>
      </div>

      {/* SVG Tree Display Container */}
      <div className="w-32 h-32 flex items-center justify-center bg-cute-mint/40 border-[3px] border-[#4a3e3d] rounded-cute-sm relative mb-4">
        {/* Floating particles */}
        {particles.map((p) => (
          <span
            key={p.id}
            className="absolute pointer-events-none animate-ping duration-1000 ease-out"
            style={{
              bottom: `${p.y}%`,
              left: `${p.x}%`,
              transform: "translate(-50%, 0)",
              animation: "floatUp 1.2s forwards ease-out",
            }}
          >
            {p.type === "water" ? (
              <svg viewBox="0 0 10 10" className="w-4 h-4 fill-[#b5fffc] stroke-[#4a3e3d] stroke-[1.5px]">
                <path d="M5,1 Q8,5 8,7 A3,3 0 0,1 2,7 Q2,5 5,1 Z" />
              </svg>
            ) : (
              <svg viewBox="0 0 10 10" className="w-4 h-4 fill-[#ffdee9] stroke-[#4a3e3d] stroke-[1.5px]">
                <path d="M5,3 Q6,1 7,2 A1.5,1.5 0 0,1 7,4.5 L5,7.5 L3,4.5 A1.5,1.5 0 0,1 3,2 Q4,1 5,3 Z" />
              </svg>
            )}
          </span>
        ))}

        {/* CSS Keyframes inline style for floatUp animation */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes floatUp {
            0% { transform: translateY(0) scale(0.6); opacity: 1; }
            100% { transform: translateY(-70px) scale(1.1); opacity: 0; }
          }
        `}} />

        {/* Custom Cute SVG Tree drawing depending on phase */}
        <svg viewBox="0 0 100 100" className="w-24 h-24">
          {/* Pot/Cup */}
          <path d="M35 75 L65 75 L60 90 L40 90 Z" fill="#e2d1f9" stroke="#4a3e3d" strokeWidth="3" />
          <line x1="37" y1="80" x2="63" y2="80" stroke="#4a3e3d" strokeWidth="2" />
          
          {/* Growth Stage Renderings */}
          {growth < 25 && (
            // Phase 1: Small Seedling Sprout
            <g className="animate-bounce" style={{ animationDuration: "2s" }}>
              <path d="M50 75 Q48 60 48 55 Q55 52 50 48 Q45 52 48 55 Q48 60 50 75" fill="#4a3e3d" stroke="#4a3e3d" strokeWidth="1" />
              <path d="M48 55 Q35 48 45 42 Q48 48 48 55" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="2.5" />
              <path d="M50 52 Q65 48 55 42 Q52 48 50 52" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="2.5" />
              {/* Cute Eyes */}
              <circle cx="45" cy="83" r="2" fill="#4a3e3d" />
              <circle cx="55" cy="83" r="2" fill="#4a3e3d" />
              <path d="M48 86 Q50 88 52 86" fill="none" stroke="#4a3e3d" strokeWidth="1" />
            </g>
          )}

          {growth >= 25 && growth < 50 && (
            // Phase 2: Growing Sapling
            <g>
              {/* Stem */}
              <path d="M50 75 Q47 50 52 40" fill="none" stroke="#4a3e3d" strokeWidth="4" strokeLinecap="round" />
              {/* Leaves */}
              <path d="M52 40 Q40 30 46 22 Q52 30 52 40" fill="#e8f9fd" stroke="#4a3e3d" strokeWidth="2.5" />
              <path d="M49 55 Q62 50 58 40 Q50 48 49 55" fill="#e8f9fd" stroke="#4a3e3d" strokeWidth="2.5" />
              <path d="M48 62 Q35 60 38 50 Q45 56 48 62" fill="#e8f9fd" stroke="#4a3e3d" strokeWidth="2.5" />
              {/* Eyes on pot */}
              <circle cx="45" cy="83" r="2.5" fill="#4a3e3d" />
              <circle cx="55" cy="83" r="2.5" fill="#4a3e3d" />
              <path d="M48 86 Q50 89 52 86" fill="none" stroke="#4a3e3d" strokeWidth="1.5" />
              {/* Cute Blush */}
              <ellipse cx="41" cy="85" rx="1.5" ry="1" fill="#ffdee9" />
              <ellipse cx="59" cy="85" rx="1.5" ry="1" fill="#ffdee9" />
            </g>
          )}

          {growth >= 50 && growth < 75 && (
            // Phase 3: Big leafy tree
            <g>
              {/* Trunk */}
              <path d="M50 75 L50 45" fill="none" stroke="#4a3e3d" strokeWidth="6" strokeLinecap="round" />
              <path d="M50 55 Q35 50 40 40" fill="none" stroke="#4a3e3d" strokeWidth="4" strokeLinecap="round" />
              <path d="M50 50 Q65 45 60 35" fill="none" stroke="#4a3e3d" strokeWidth="4" strokeLinecap="round" />
              {/* Foliage */}
              <circle cx="50" cy="30" r="16" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="3" />
              <circle cx="38" cy="38" r="12" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="3" />
              <circle cx="62" cy="34" r="12" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="3" />
              {/* Face on foliage */}
              <circle cx="45" cy="30" r="2" fill="#4a3e3d" />
              <circle cx="53" cy="30" r="2" fill="#4a3e3d" />
              <path d="M47 34 Q49 36 51 34" fill="none" stroke="#4a3e3d" strokeWidth="1" />
            </g>
          )}

          {growth >= 75 && (
            // Phase 4: Sakura Blossom Tree
            <g>
              {/* Trunk */}
              <path d="M50 75 L50 40" fill="none" stroke="#4a3e3d" strokeWidth="7" strokeLinecap="round" />
              <path d="M50 55 Q30 50 35 40" fill="none" stroke="#4a3e3d" strokeWidth="4" strokeLinecap="round" />
              <path d="M50 48 Q70 42 63 32" fill="none" stroke="#4a3e3d" strokeWidth="4" strokeLinecap="round" />
              {/* Sakura Foliage */}
              <circle cx="50" cy="26" r="18" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="3" />
              <circle cx="34" cy="36" r="14" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="3" />
              <circle cx="64" cy="30" r="14" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="3" />
              {/* Blinking eyes */}
              <path d="M43 26 Q46 24 46 26" fill="none" stroke="#4a3e3d" strokeWidth="2" strokeLinecap="round" />
              <path d="M54 26 Q57 24 57 26" fill="none" stroke="#4a3e3d" strokeWidth="2" strokeLinecap="round" />
              <path d="M48 29 Q50 32 52 29" fill="none" stroke="#4a3e3d" strokeWidth="1.5" />
              {/* Cheerful Blush */}
              <circle cx="40" cy="29" r="2" fill="#fef5ed" opacity="0.8" />
              <circle cx="59" cy="29" r="2" fill="#fef5ed" opacity="0.8" />
              {/* Custom SVG flowers drawn directly instead of text emojis */}
              <g transform="translate(32, 28)">
                <circle cx="0" cy="0" r="1.5" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="0" cy="-1.8" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="1.8" cy="0" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="0" cy="1.8" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="-1.8" cy="0" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
              </g>
              <g transform="translate(62, 22)">
                <circle cx="0" cy="0" r="1.5" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="0" cy="-1.8" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="1.8" cy="0" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="0" cy="1.8" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
                <circle cx="-1.8" cy="0" r="1" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="0.5" />
              </g>
              {/* Little sparkles drawn as path */}
              <path d="M 48,12 L 49,14 L 51,15 L 49,16 L 48,18 L 47,16 L 45,15 L 47,14 Z" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="0.75" />
            </g>
          )}
        </svg>
      </div>

      {/* Message Balloon */}
      <div className="w-full text-center py-1.5 px-3 bg-cute-yellow border-[2px] border-[#4a3e3d] rounded-cute-sm text-xs font-bold text-[#4a3e3d] shadow-cute mb-4">
        {message}
      </div>

      {/* Buttons */}
      <div className="flex gap-2 w-full justify-center">
        <button
          id="water-btn"
          onClick={handleWater}
          className={cn(
            "flex items-center gap-1.5 py-2 px-5 bg-cute-mint border-[3px] border-[#4a3e3d] rounded-cute-sm font-bold text-sm text-[#4a3e3d] transition-all cursor-pointer shadow-cute-pop",
            isAnimating
              ? "translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#4a3e3d]"
              : "hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#4a3e3d]"
          )}
          disabled={growth >= 100}
        >
          <Droplet className="w-4 h-4 text-[#4a3e3d]" /> Water Tree
        </button>

        <button
          id="reset-tree-btn"
          onClick={resetTree}
          className="flex items-center gap-1 py-2 px-3 bg-cute-pink border-[3px] border-[#4a3e3d] rounded-cute-sm font-bold text-xs text-[#4a3e3d] transition-all cursor-pointer shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#4a3e3d]"
          title="Reset Growth"
          aria-label="Reset Growth"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset
        </button>
      </div>
    </div>
  );
}
