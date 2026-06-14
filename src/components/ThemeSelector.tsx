"use client";

import React from "react";
import { Palette, Check } from "lucide-react";
import { cn } from "@/lib/utils";

export type ThemeType = "lavender" | "mint" | "yellow" | "sakura";

interface ThemeSelectorProps {
  currentTheme: ThemeType;
  onChangeTheme: (theme: ThemeType) => void;
}

const themes: { id: ThemeType; name: string; class: string; preview: string }[] = [
  {
    id: "lavender",
    name: "Lavender Dream",
    class: "from-cute-pink to-cute-lavender",
    preview: "bg-gradient-to-br from-[#ffdee9] to-[#e2d1f9]",
  },
  {
    id: "mint",
    name: "Mint Fresh",
    class: "from-cute-mint to-cute-purple",
    preview: "bg-gradient-to-br from-[#e8f9fd] to-[#b5fffc]",
  },
  {
    id: "yellow",
    name: "Yellow Peach",
    class: "from-cute-yellow to-cute-pink",
    preview: "bg-gradient-to-br from-[#fef5ed] to-[#ffdee9]",
  },
  {
    id: "sakura",
    name: "Sakura Sweet",
    class: "from-cute-pink to-cute-yellow",
    preview: "bg-gradient-to-br from-[#ffdee9] to-[#fef5ed]",
  },
];

export default function ThemeSelector({ currentTheme, onChangeTheme }: ThemeSelectorProps) {
  return (
    <div className="flex flex-col items-center gap-2 w-full p-4 bg-white/70 backdrop-blur-md border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop">
      <span className="text-sm font-bold tracking-wide text-[#4a3e3d] flex items-center gap-1.5">
        <Palette className="w-4 h-4" /> Choose Vibe
      </span>
      <div className="flex justify-center gap-3 mt-1">
        {themes.map((theme) => {
          const isActive = currentTheme === theme.id;
          return (
            <button
              key={theme.id}
              id={`theme-btn-${theme.id}`}
              onClick={() => onChangeTheme(theme.id)}
              className={cn(
                "w-10 h-10 rounded-full border-[3px] border-[#4a3e3d] transition-all duration-150 cursor-pointer relative",
                theme.preview,
                isActive
                  ? "translate-x-[2px] translate-y-[2px] shadow-[2px_2px_0px_0px_#4a3e3d] scale-95"
                  : "shadow-cute-pop hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#4a3e3d]"
              )}
              title={theme.name}
              aria-label={`Switch theme to ${theme.name}`}
            >
              {isActive && (
                <span className="absolute inset-0 flex items-center justify-center text-xs">
                  <Check className="w-4 h-4 text-[#4a3e3d]" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
