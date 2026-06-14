"use client";

import React, { useState, useRef, useEffect } from "react";
import { Play, Pause, SkipForward, Volume2, Music, Radio } from "lucide-react";
import { cn } from "@/lib/utils";

interface Track {
  title: string;
  artist: string;
  url: string;
}

const tracks: Track[] = [
  {
    title: "Chilly Morning",
    artist: "Lofi Cafe",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
  },
  {
    title: "Summer Rain",
    artist: "Cute Beats",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
  },
  {
    title: "Bedtime Stars",
    artist: "Dreamy Slumber",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
  },
];

export default function LofiPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = tracks[currentTrackIndex];

  // Initialize audio object once on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const audio = new Audio();
      audio.loop = true;
      audioRef.current = audio;
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Update volume whenever it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Track isPlaying state in a ref to avoid dependency array reload issues in source effect
  const isPlayingRef = useRef(isPlaying);
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Handle source changes when currentTrackIndex updates
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const wasPlaying = isPlayingRef.current;
    audio.pause();
    audio.src = currentTrack.url;
    audio.load();

    if (wasPlaying) {
      audio.play().catch((err) => console.log("Audio play error: ", err));
    }
  }, [currentTrack.url]); // Depend on currentTrack.url to track transitions

  // Separate play/pause trigger to prevent effect feedback loops
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      audio.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.log("Audio play error: ", err);
          // Fallback visual simulation
          setIsPlaying(true);
        });
    }
  };

  // Skip track
  const skipTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % tracks.length);
  };

  // Change volume handler
  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
  };

  return (
    <div className="w-full p-4 bg-white/70 backdrop-blur-md border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop flex flex-col gap-3">
      {/* Header */}
      <div className="flex justify-between items-center border-b-[2px] border-[#4a3e3d] pb-2">
        <span className="text-xs font-bold text-[#4a3e3d] uppercase tracking-wider flex items-center gap-1.5">
          <Radio className="w-4 h-4 text-[#4a3e3d]" /> Retro Player
        </span>
        {/* Equalizer simulation */}
        <div className="flex gap-[2px] h-3 items-end">
          <div
            className={cn(
              "w-[3px] bg-[#4a3e3d] rounded-t-sm",
              isPlaying ? "animate-bounce" : "h-[3px]"
            )}
            style={{ animationDuration: "0.6s" }}
          />
          <div
            className={cn(
              "w-[3px] bg-[#4a3e3d] rounded-t-sm",
              isPlaying ? "animate-bounce" : "h-[6px]"
            )}
            style={{ animationDuration: "0.8s", animationDelay: "0.15s" }}
          />
          <div
            className={cn(
              "w-[3px] bg-[#4a3e3d] rounded-t-sm",
              isPlaying ? "animate-bounce" : "h-[4px]"
            )}
            style={{ animationDuration: "0.5s", animationDelay: "0.3s" }}
          />
          <div
            className={cn(
              "w-[3px] bg-[#4a3e3d] rounded-t-sm",
              isPlaying ? "animate-bounce" : "h-[5px]"
            )}
            style={{ animationDuration: "0.7s", animationDelay: "0.05s" }}
          />
        </div>
      </div>

      {/* Cassette Graphic */}
      <div className="bg-cute-yellow/40 border-[3px] border-[#4a3e3d] rounded-cute-sm p-3 flex flex-col items-center justify-center relative overflow-hidden">
        {/* Cassette SVG */}
        <svg viewBox="0 0 120 70" className="w-40 h-24">
          {/* Cassette Body */}
          <rect x="5" y="5" width="110" height="60" rx="6" fill="#fef5ed" stroke="#4a3e3d" strokeWidth="3" />
          {/* Inner Label */}
          <rect x="15" y="12" width="90" height="28" rx="3" fill="#e2d1f9" stroke="#4a3e3d" strokeWidth="2" />
          {/* Audio Reel Windows */}
          <rect x="35" y="20" width="50" height="15" rx="2" fill="#4a3e3d" />
          
          {/* Reels */}
          <g className={cn("origin-[45px_27.5px]", isPlaying && "animate-spin")} style={{ animationDuration: "4s" }}>
            <circle cx="45" cy="27.5" r="8" fill="#e8f9fd" stroke="#4a3e3d" strokeWidth="2" />
            <line x1="45" y1="20.5" x2="45" y2="34.5" stroke="#4a3e3d" strokeWidth="2" />
            <line x1="38" y1="27.5" x2="52" y2="27.5" stroke="#4a3e3d" strokeWidth="2" />
          </g>

          <g className={cn("origin-[75px_27.5px]", isPlaying && "animate-spin")} style={{ animationDuration: "4s" }}>
            <circle cx="75" cy="27.5" r="8" fill="#e8f9fd" stroke="#4a3e3d" strokeWidth="2" />
            <line x1="75" y1="20.5" x2="75" y2="34.5" stroke="#4a3e3d" strokeWidth="2" />
            <line x1="68" y1="27.5" x2="82" y2="27.5" stroke="#4a3e3d" strokeWidth="2" />
          </g>
          
          {/* Trapezoid bottom piece */}
          <path d="M35 52 L85 52 L80 62 L40 62 Z" fill="#b5fffc" stroke="#4a3e3d" strokeWidth="2" />
          <circle cx="45" cy="57" r="1.5" fill="#4a3e3d" />
          <circle cx="75" cy="57" r="1.5" fill="#4a3e3d" />
        </svg>
        
        {/* Style tag for spinning animation if not present */}
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .animate-spin {
            animation: spin 3s linear infinite;
          }
        `}} />
      </div>

      {/* Song Details */}
      <div className="text-center px-1">
        <h4 className="font-bold text-sm text-[#4a3e3d] truncate flex items-center justify-center gap-1.5">
          <Music className="w-3.5 h-3.5" />
          {currentTrack.title}
        </h4>
        <p className="text-xs text-[#4a3e3d]/70 mt-0.5">{currentTrack.artist}</p>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between gap-2 mt-1 px-2">
        {/* Volume controls */}
        <div className="flex items-center gap-1.5 w-24">
          <Volume2 className="w-4 h-4 text-[#4a3e3d]" />
          <input
            id="volume-slider"
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={handleVolumeChange}
            className="w-full h-1.5 bg-[#4a3e3d]/20 rounded-lg appearance-none cursor-pointer accent-[#4a3e3d]"
            aria-label="Volume Slider"
          />
        </div>

        {/* Playback Buttons */}
        <div className="flex gap-2">
          <button
            id="play-btn"
            onClick={togglePlay}
            className="p-2.5 bg-cute-pink border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop transition-all cursor-pointer hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 active:shadow-cute"
            title={isPlaying ? "Pause" : "Play"}
            aria-label={isPlaying ? "Pause track" : "Play track"}
          >
            {isPlaying ? (
              <Pause className="w-4 h-4 text-[#4a3e3d] fill-[#4a3e3d]" />
            ) : (
              <Play className="w-4 h-4 text-[#4a3e3d] fill-[#4a3e3d]" />
            )}
          </button>

          <button
            id="skip-btn"
            onClick={skipTrack}
            className="p-2.5 bg-cute-purple border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop transition-all cursor-pointer hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[5px_5px_0px_0px_#4a3e3d]"
            title="Next Track"
            aria-label="Skip to next track"
          >
            <SkipForward className="w-4 h-4 text-[#4a3e3d] fill-[#4a3e3d]" />
          </button>
        </div>
      </div>
    </div>
  );
}
