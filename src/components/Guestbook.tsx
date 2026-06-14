"use client";

import React, { useState } from "react";
import { Trash2, Pin } from "lucide-react";
import { cn } from "@/lib/utils";
import { addGuestbookEntryAction, deleteGuestbookEntryAction } from "@/app/actions/guestbook";

interface GuestbookEntry {
  id: number;
  name: string;
  message: string;
  color: string;
  rotation: string;
  created_at: string;
}

const NOTE_COLORS = [
  { name: "Yellow", value: "bg-cute-yellow" },
  { name: "Pink", value: "bg-cute-pink" },
  { name: "Mint", value: "bg-cute-mint" },
  { name: "Lavender", value: "bg-cute-lavender" },
];

const ROTATIONS = [
  "rotate-0",
  "rotate-1",
  "-rotate-1",
  "rotate-2",
  "-rotate-2",
];

interface GuestbookProps {
  profileId: number;
  isOwner?: boolean;
  initialEntries?: GuestbookEntry[];
}

export default function Guestbook({ 
  profileId, 
  isOwner = false, 
  initialEntries = [] 
}: GuestbookProps) {
  const [entries, setEntries] = useState<GuestbookEntry[]>(initialEntries);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [selectedColor, setSelectedColor] = useState("bg-cute-yellow");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (!name.trim() || !message.trim()) return;

    const rotation = ROTATIONS[Math.floor(Math.random() * ROTATIONS.length)];

    const result = await addGuestbookEntryAction(
      profileId,
      name.trim(),
      message.trim(),
      selectedColor,
      rotation
    );

    if (result.success && result.data) {
      setEntries((prev) => [result.data as GuestbookEntry, ...prev]);
      setName("");
      setMessage("");
    } else {
      setErrorMessage(result.error || "Gagal mengirim pesan.");
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Apakah Anda yakin ingin menghapus pesan memo ini?")) return;

    const result = await deleteGuestbookEntryAction(id, profileId);
    if (result.success) {
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } else {
      alert(result.error || "Gagal menghapus pesan.");
    }
  };

  return (
    <div className="w-full p-5 bg-white/70 backdrop-blur-md border-[3px] border-[#4a3e3d] rounded-cute shadow-cute-pop flex flex-col gap-4">
      {/* Title */}
      <h3 className="text-lg font-bold text-[#4a3e3d] flex items-center gap-1.5 border-b-[2px] border-[#4a3e3d] pb-2">
        <Pin className="w-4 h-4 text-[#4a3e3d]" /> Message Board
      </h3>

      {/* Form */}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor="name-input" className="text-xs font-bold text-[#4a3e3d]">
            Your Name
          </label>
          <input
            id="name-input"
            type="text"
            placeholder="e.g. Kitty"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full text-sm p-2 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute-sm outline-none focus:ring-2 focus:ring-[#4a3e3d]/20"
            maxLength={20}
            required
          />
        </div>

        <div className="flex flex-col gap-1">
          <label htmlFor="message-input" className="text-xs font-bold text-[#4a3e3d]">
            Cute Message
          </label>
          <textarea
            id="message-input"
            placeholder="Write a sweet note..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full text-sm p-2 bg-white border-[2.5px] border-[#4a3e3d] rounded-cute-sm outline-none h-16 resize-none focus:ring-2 focus:ring-[#4a3e3d]/20"
            maxLength={100}
            required
          />
        </div>

        {/* Color picker */}
        <div className="flex flex-col gap-1">
          <span className="text-xs font-bold text-[#4a3e3d]">Note Color</span>
          <div className="flex gap-2.5 mt-1">
            {NOTE_COLORS.map((col) => (
              <button
                key={col.value}
                type="button"
                id={`note-color-${col.name.toLowerCase()}`}
                onClick={() => setSelectedColor(col.value)}
                className={cn(
                  "w-6 h-6 rounded-md border-[2px] border-[#4a3e3d] transition-all cursor-pointer",
                  col.value,
                  selectedColor === col.value
                    ? "scale-110 ring-2 ring-[#4a3e3d]"
                    : "hover:scale-105"
                )}
                aria-label={`Select ${col.name} note color`}
              />
            ))}
          </div>
        </div>

        {errorMessage && (
          <div className="p-2 bg-[#ffdee9] border-[2px] border-[#4a3e3d] rounded-cute-sm text-[10px] font-bold text-red-600">
            {errorMessage}
          </div>
        )}

        <button
          type="submit"
          id="pin-note-btn"
          className="w-full py-2 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-cute-sm font-bold text-sm text-[#4a3e3d] shadow-cute-pop transition-all hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-[6px_6px_0px_0px_#4a3e3d] active:translate-x-0 active:translate-y-0 active:shadow-cute flex items-center justify-center gap-1.5 cursor-pointer mt-1"
        >
          <Pin className="w-4 h-4" /> Pin Memo
        </button>
      </form>

      {/* Message Grid / Sticky Notes */}
      <div className="flex flex-col gap-3 max-h-60 overflow-y-auto pr-1 border-t-[2px] border-[#4a3e3d] pt-3">
        {entries.length === 0 ? (
          <p className="text-center text-xs text-[#4a3e3d]/60 italic py-4">
            No memos pinned yet. Be the first!
          </p>
        ) : (
          entries.map((entry) => (
            <div
              key={entry.id}
              className={cn(
                "p-3 border-[2.5px] border-[#4a3e3d] rounded-cute-sm shadow-[3px_3px_0px_0px_#4a3e3d] relative transition-transform duration-300",
                entry.color,
                entry.rotation
              )}
            >
              {/* Delete button - only show if owner */}
              {isOwner && (
                <button
                  onClick={() => handleDelete(entry.id)}
                  className="absolute top-1.5 right-1.5 p-1 text-[#4a3e3d]/60 hover:text-red-500 rounded hover:bg-black/5 transition-colors cursor-pointer"
                  title="Delete Memo"
                  aria-label="Delete Memo"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}

              <div className="pr-5">
                <span className="font-extrabold text-xs text-[#4a3e3d]">
                  {entry.name}
                </span>
                <p className="text-xs text-[#4a3e3d] mt-1 break-words leading-relaxed font-sans">
                  {entry.message}
                </p>
                <span className="block text-[9px] text-[#4a3e3d]/60 mt-2 text-right">
                  {new Date(entry.created_at).toLocaleDateString("id-ID")}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
