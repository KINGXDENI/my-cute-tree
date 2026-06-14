"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import { Sparkles, Heart, Star, Cloud } from "lucide-react";

type CursorStyle = "default" | "magic-wand" | "cat-paw" | "star-dust";
type ClickEffect = "none" | "hearts" | "leaves" | "stars";

interface CursorContextType {
  style: CursorStyle;
  effect: ClickEffect;
}

const CursorContext = createContext<CursorContextType>({
  style: "default",
  effect: "none",
});

export const useCursor = () => useContext(CursorContext);

export default function CursorProvider({
  children,
  style = "default",
  effect = "none",
}: {
  children: React.ReactNode;
  style?: CursorStyle;
  effect?: ClickEffect;
}) {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isPointer, setIsPointer] = useState(false);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; type: string; tx: string; ty: string }[]>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
      const target = e.target as HTMLElement;
      setIsPointer(window.getComputedStyle(target).cursor === "pointer");
    };

    const handleClick = (e: MouseEvent) => {
      if (effect === "none") return;

      const newParticles = Array.from({ length: 6 }).map((_, i) => ({
        id: Date.now() + i,
        x: e.clientX,
        y: e.clientY,
        type: effect === "hearts" ? "heart" : effect === "leaves" ? "leaf" : "star",
        tx: `${(Math.random() - 0.5) * 100}px`,
        ty: `${(Math.random() - 0.5) * 100}px`,
      }));

      setParticles((prev) => [...prev, ...newParticles]);
      setTimeout(() => {
        setParticles((prev) => prev.filter((p) => !newParticles.find((np) => np.id === p.id)));
      }, 1000);
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
    };
  }, [effect]);

  const renderCursor = () => {
    if (style === "default") return null;

    let CursorIcon = Sparkles;
    let color = "text-cute-pink";

    if (style === "magic-wand") {
      CursorIcon = Sparkles;
      color = "text-cute-purple";
    } else if (style === "cat-paw") {
      CursorIcon = Cloud; // Fallback for paw
      color = "text-cute-pink";
    } else if (style === "star-dust") {
      CursorIcon = Star;
      color = "text-cute-yellow";
    }

    return (
      <div
        className={`fixed pointer-events-none z-[9999] transition-transform duration-100 ease-out ${color}`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          transform: `translate(-50%, -50%) scale(${isPointer ? 1.5 : 1})`,
        }}
      >
        <CursorIcon className="w-6 h-6 fill-current stroke-[#4a3e3d] stroke-[2px]" />
      </div>
    );
  };

  return (
    <CursorContext.Provider value={{ style, effect }}>
      <style dangerouslySetInnerHTML={{ __html: `
        ${style !== 'default' ? 'body, a, button, [role="button"] { cursor: none !important; }' : ''}
        @keyframes particleFloat {
          0% { transform: translate(-50%, -50%) scale(0.5); opacity: 1; }
          100% { transform: translate(calc(-50% + var(--tx)), calc(-50% + var(--ty))) scale(1.2); opacity: 0; }
        }
      `}} />
      
      {children}
      {renderCursor()}

      {particles.map((p) => (
        <div
          key={p.id}
          className="fixed pointer-events-none z-[9998] select-none"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            "--tx": p.tx,
            "--ty": p.ty,
            animation: "particleFloat 1s forwards ease-out",
          } as React.CSSProperties}
        >
          {p.type === "heart" && <Heart className="w-4 h-4 text-cute-pink fill-cute-pink stroke-[#4a3e3d] stroke-[1px]" />}
          {p.type === "leaf" && <div className="w-3 h-3 bg-green-300 rounded-full border border-[#4a3e3d]" />}
          {p.type === "star" && <Star className="w-4 h-4 text-cute-yellow fill-cute-yellow stroke-[#4a3e3d] stroke-[1px]" />}
        </div>
      ))}
    </CursorContext.Provider>
  );
}
