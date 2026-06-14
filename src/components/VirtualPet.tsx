"use client";

import React, { useState } from "react";
import { Heart, Utensils, Smile, Sparkles } from "lucide-react";
import { Profile } from "@/lib/db";
import { updatePetMoodAction } from "@/app/actions/profile";
import { cn } from "@/lib/utils";

interface VirtualPetProps {
  profile: Profile;
}

export default function VirtualPet({ profile }: VirtualPetProps) {
  const [mood, setMood] = useState(profile.pet_mood || 100);
  const [isAnimating, setIsAnimating] = useState(false);
  const [actionType, setActionType] = useState<"none" | "feed" | "play">("none");
  const [showParticle, setShowParticle] = useState(false);

  const handleInteraction = async (type: "feed" | "play") => {
    if (isAnimating) return;
    
    setIsAnimating(true);
    setActionType(type);
    setShowParticle(true);

    const moodDelta = type === "feed" ? 5 : 10;
    const res = await updatePetMoodAction(profile.id, moodDelta);
    
    if (res.success) {
      setMood(res.data.pet_mood);
    }

    setTimeout(() => {
      setIsAnimating(false);
      setActionType("none");
      setShowParticle(false);
    }, 1500);
  };

  if (profile.pet_type === "none") return null;

  const renderPet = () => {
    const isHappy = mood > 70;
    const isSad = mood < 30;

    switch (profile.pet_type) {
      case "cat":
        return (
          <g className={cn(isAnimating && "animate-bounce")}>
            <ellipse cx="50" cy="65" rx="20" ry="15" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="3" />
            <circle cx="50" cy="45" r="18" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="3" />
            {/* Ears */}
            <path d="M35 35 L30 20 L45 32 Z" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="3" />
            <path d="M65 35 L70 20 L55 32 Z" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="3" />
            {/* Eyes */}
            {isAnimating || isHappy ? (
              <>
                <path d="M42 45 Q45 42 48 45" fill="none" stroke="#4a3e3d" strokeWidth="2" strokeLinecap="round" />
                <path d="M52 45 Q55 42 58 45" fill="none" stroke="#4a3e3d" strokeWidth="2" strokeLinecap="round" />
              </>
            ) : isSad ? (
              <>
                <circle cx="45" cy="45" r="2" fill="#4a3e3d" />
                <circle cx="55" cy="45" r="2" fill="#4a3e3d" />
              </>
            ) : (
              <>
                <circle cx="45" cy="45" r="2.5" fill="#4a3e3d" />
                <circle cx="55" cy="45" r="2.5" fill="#4a3e3d" />
              </>
            )}
            {/* Nose & Mouth */}
            <path d="M48 50 L52 50 L50 52 Z" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="1" />
            <path d="M47 54 Q50 56 53 54" fill="none" stroke="#4a3e3d" strokeWidth="1.5" strokeLinecap="round" />
          </g>
        );
      case "rabbit":
        return (
          <g className={cn(isAnimating && "animate-bounce")}>
            <ellipse cx="50" cy="68" rx="22" ry="15" fill="#ffffff" stroke="#4a3e3d" strokeWidth="3" />
            <circle cx="50" cy="48" r="16" fill="#ffffff" stroke="#4a3e3d" strokeWidth="3" />
            {/* Ears */}
            <ellipse cx="42" cy="25" rx="5" ry="18" fill="#ffffff" stroke="#4a3e3d" strokeWidth="3" transform="rotate(-10 42 25)" />
            <ellipse cx="58" cy="25" rx="5" ry="18" fill="#ffffff" stroke="#4a3e3d" strokeWidth="3" transform="rotate(10 58 25)" />
            {/* Eyes */}
            <circle cx="45" cy="48" r="2" fill="#4a3e3d" />
            <circle cx="55" cy="48" r="2" fill="#4a3e3d" />
            {/* Nose */}
            <circle cx="50" cy="52" r="2" fill="#ffdee9" stroke="#4a3e3d" strokeWidth="1" />
          </g>
        );
      case "slime":
        return (
          <g className={cn(isAnimating && "animate-pulse")}>
            <path d="M30 75 Q30 45 50 40 Q70 45 70 75 Q70 85 50 85 Q30 85 30 75 Z" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="3" />
            <circle cx="45" cy="65" r="2.5" fill="#4a3e3d" />
            <circle cx="55" cy="65" r="2.5" fill="#4a3e3d" />
            <path d="M47 72 Q50 75 53 72" fill="none" stroke="#4a3e3d" strokeWidth="1.5" strokeLinecap="round" />
            <circle cx="40" cy="55" r="4" fill="white" opacity="0.4" />
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full p-6 bg-white/80 backdrop-blur-sm border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop flex flex-col items-center relative overflow-hidden">
      <div className="absolute top-3 right-3 flex items-center gap-1.5 px-2 py-1 bg-cute-yellow/50 border-[2px] border-[#4a3e3d] rounded-full">
        <Heart className={cn("w-3.5 h-3.5", mood > 50 ? "text-pink-500 fill-pink-500" : "text-gray-400")} />
        <span className="text-[10px] font-black">{mood}%</span>
      </div>

      <h3 className="text-sm font-black text-[#4a3e3d] mb-4">
        {profile.pet_name || "Virtual Buddy"}
      </h3>

      <div className="w-32 h-32 relative mb-4">
        {showParticle && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
            <div className="animate-ping">
              {actionType === "feed" ? <Utensils className="w-8 h-8 text-cute-mint" /> : <Sparkles className="w-8 h-8 text-cute-purple" />}
            </div>
          </div>
        )}
        
        <svg viewBox="0 0 100 100" className="w-full h-full">
          {renderPet()}
        </svg>

        {/* Shadow */}
        <ellipse cx="50" cy="88" rx="25" ry="4" fill="#4a3e3d" opacity="0.1" />
      </div>

      <div className="grid grid-cols-2 gap-3 w-full">
        <button
          onClick={() => handleInteraction("feed")}
          disabled={isAnimating}
          className="flex items-center justify-center gap-2 py-2.5 bg-cute-mint border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 transition-all disabled:opacity-50"
        >
          <Utensils className="w-4 h-4" />
          <span className="text-xs font-black">Feed</span>
        </button>
        <button
          onClick={() => handleInteraction("play")}
          disabled={isAnimating}
          className="flex items-center justify-center gap-2 py-2.5 bg-cute-pink border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop hover:-translate-x-1 hover:-translate-y-1 active:translate-x-0 active:translate-y-0 transition-all disabled:opacity-50"
        >
          <Smile className="w-4 h-4" />
          <span className="text-xs font-black">Play</span>
        </button>
      </div>

      <p className="mt-4 text-[10px] font-bold text-[#4a3e3d]/50 italic text-center">
        {mood > 80 ? "Feeling super cute and happy!" : mood > 40 ? "Just hanging out..." : "A bit lonely, need some love!"}
      </p>

      <style jsx global>{`
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
        .animate-bounce { animation: bounce 0.6s infinite; }
        .animate-pulse { animation: pulse 1s infinite; }
      `}</style>
    </div>
  );
}
