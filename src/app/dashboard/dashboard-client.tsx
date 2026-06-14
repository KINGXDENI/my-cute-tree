"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import { 
  LogOut, 
  Copy, 
  Check, 
  Plus, 
  Trash2, 
  Sparkles,
  Globe, 
  X,
  Zap,
  Camera,
  Menu,
  Smartphone,
  MessageCircle,
  Upload,
  GripVertical,
  Smile,
  Pencil,
  Save as SaveIcon,
  ExternalLink,
  Heart
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Profile, Link as LinkType } from "@/lib/db";
import { logoutAction } from "@/app/actions/auth";
import { 
  addLinkAction, 
  deleteLinkAction, 
  toggleLinkAction,
  sortLinksAction,
  updateLinkAction 
} from "@/app/actions/links";
import { updateProfileAction } from "@/app/actions/profile";
import ThemeSelector, { ThemeType } from "@/components/ThemeSelector";
import VirtualPet from "@/components/VirtualPet";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface DashboardClientProps {
  initialProfile: Profile;
  initialLinks: LinkType[];
  username: string;
  isInMemory: boolean;
}

type TabType = "links" | "appearance" | "stats" | "widgets";

const CuteTreeLogo = ({ className = "w-10 h-10" }) => (
  <div className={cn("bg-cute-pink rounded-full border-[2.5px] border-[#4a3e3d] flex items-center justify-center shadow-cute", className)}>
     <Sparkles className="w-1/2 h-1/2 text-[#4a3e3d]" />
  </div>
);

export default function DashboardClient({ 
  initialProfile, 
  initialLinks, 
  username,
  isInMemory 
}: DashboardClientProps) {
  const [activeTab, setActiveTab] = useState<TabType>("links");
  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [links, setLinks] = useState<LinkType[]>(initialLinks);
  const [isLoading, setIsLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [newLink, setNewLink] = useState({ title: "", url: "", emoji: "✨" });
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editForm, setEditForm] = useState({ title: "", url: "", emoji: "" });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const publicUrl = `${typeof window !== 'undefined' ? window.location.origin : ''}/${username}`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(publicUrl);
    setCopied(true);
    toast.success("Link profil disalin! 🎀");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleAddLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLink.title || !newLink.url) {
      toast.error("Judul dan URL harus diisi.");
      return;
    }
    setIsLoading(true);
    const res = await addLinkAction(newLink.title, newLink.url, newLink.emoji);
    setIsLoading(false);
    if (res.success && res.data) {
      setLinks([...links, res.data]);
      setNewLink({ title: "", url: "", emoji: "✨" });
      toast.success("Tautan berhasil ditanam! 🌱");
    } else {
      toast.error(res.error || "Gagal menambah tautan.");
    }
  };

  const handleToggleLink = async (id: number, active: boolean) => {
    const res = await toggleLinkAction(id, active);
    if (res.success) {
      setLinks(links.map(l => l.id === id ? { ...l, is_active: active } : l));
      toast.info(active ? "Tautan diaktifkan ✨" : "Tautan dinonaktifkan 🌙");
    }
  };

  const handleDeleteLink = async (id: number) => {
    const res = await deleteLinkAction(id);
    if (res.success) {
      setLinks(links.filter(l => l.id !== id));
      toast.success("Tautan dicabut.");
    } else {
      toast.error("Gagal menghapus tautan.");
    }
  };

  const startEditing = (link: LinkType) => {
    setEditingId(link.id);
    setEditForm({ title: link.title, url: link.url, emoji: link.emoji });
  };

  const saveEdit = async (id: number) => {
    if (!editForm.title || !editForm.url) return;
    setIsLoading(true);
    const res = await updateLinkAction(id, editForm.title, editForm.url, editForm.emoji, "", true);
    setIsLoading(false);
    if (res.success && res.data) {
      setLinks(links.map(l => l.id === id ? res.data! : l));
      setEditingId(null);
      toast.success("Tautan diperbarui! ✨");
    }
  };

  const onDragEnd = async (result: DropResult) => {
    if (!result.destination) return;
    
    const sourceIndex = result.source.index;
    const destIndex = result.destination.index;
    
    if (sourceIndex === destIndex) return;

    const newLinks = [...links];
    const [removed] = newLinks.splice(sourceIndex, 1);
    newLinks.splice(destIndex, 0, removed);
    
    setLinks(newLinks);
    
    const res = await sortLinksAction(newLinks.map(l => l.id));
    if (res.success) {
      toast.success("Urutan disimpan! 🔄");
    } else {
      toast.error("Gagal menyimpan urutan.");
    }
  };

  const handleUpdateProfile = async (e?: React.FormEvent<HTMLFormElement>, customData?: Partial<Profile>) => {
    if (e) e.preventDefault();
    setIsLoading(true);
    let formData = new FormData();
    if (e) {
      formData = new FormData(e.currentTarget);
      if (!formData.get("avatar_url")) formData.set("avatar_url", profile.avatar_url || "");
    } else if (customData) {
      Object.keys(customData).forEach(key => {
        const val = customData[key as keyof Partial<Profile>];
        formData.append(key, val !== undefined && val !== null ? String(val) : "");
      });
    }
    const res = await updateProfileAction(formData);
    setIsLoading(false);
    if (res.success && res.data) {
      setProfile(res.data as Profile);
      if (!customData) toast.success("Pohon Anda diperbarui! ✨");
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 4 * 1024 * 1024) { toast.error("File terlalu besar (max 4MB)."); return; }
    const reader = new FileReader();
    const loadToast = toast.loading("Mengunggah foto...");
    reader.onloadend = () => {
      handleUpdateProfile(undefined, { ...profile, avatar_url: reader.result as string }).then(() => {
        toast.dismiss(loadToast);
        toast.success("Foto profil diperbarui! 📸");
      });
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="min-h-screen bg-[#fdf6f6] text-[#4a3e3d] font-sans selection:bg-cute-pink selection:text-[#4a3e3d]">
      
      {/* Mobile Top Bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 h-16 bg-white border-b-[3px] border-[#4a3e3d] z-[60] flex items-center justify-between px-6 shadow-sm">
        <Link href="/" className="font-black text-lg flex items-center gap-2">
           <CuteTreeLogo className="w-8 h-8" /> <span>CuteTree</span>
        </Link>
        <button onClick={() => setIsSidebarOpen(!isSidebarOpen)} className="p-2 border-[2.5px] border-[#4a3e3d] rounded-cute bg-cute-yellow shadow-cute-pop active:translate-x-0 active:translate-y-0 -translate-x-0.5 -translate-y-0.5">
          {isSidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      <aside className={cn("fixed left-0 top-0 bottom-0 w-64 bg-white border-r-[3px] border-[#4a3e3d] z-50 flex flex-col py-8 px-4 gap-8 transition-transform duration-300 lg:translate-x-0", isSidebarOpen ? "translate-x-0" : "-translate-x-full")}>
        <Link href="/" className="font-black text-xl flex items-center gap-2 px-2"><CuteTreeLogo /><span>CuteTree</span></Link>
        <nav className="flex flex-col gap-3 flex-1">
          {[{ id: "links", label: "Links" }, { id: "appearance", label: "Appearance" }, { id: "widgets", label: "Widgets" }, { id: "stats", label: "Stats" }].map(tab => (
            <button key={tab.id} onClick={() => { setActiveTab(tab.id as TabType); setIsSidebarOpen(false); }} className={cn("flex items-center gap-3 p-3 rounded-cute border-[2.5px] transition-all font-black text-sm text-left", activeTab === tab.id ? "bg-cute-yellow border-[#4a3e3d] shadow-cute-pop -translate-x-1 -translate-y-1" : "bg-transparent border-transparent hover:bg-cute-yellow/20")}><span className="w-2 h-2 rounded-full bg-[#4a3e3d]" /> {tab.label}</button>
          ))}
        </nav>
        <button onClick={() => logoutAction()} className="flex items-center gap-3 p-3 rounded-cute border-[2.5px] border-transparent hover:bg-red-50 hover:border-red-200 text-red-500 font-black text-sm transition-all"><LogOut className="w-5 h-5" /> <span>Sign Out</span></button>
      </aside>

      {isSidebarOpen && <div className="lg:hidden fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={() => setIsSidebarOpen(false)} />}

      <main className="lg:pl-64 pt-16 lg:pt-0 min-h-screen flex flex-col xl:flex-row">
        <div className="flex-1 p-6 lg:p-10 max-w-4xl mx-auto xl:mx-0 flex flex-col gap-8 w-full">
          <header className="flex flex-col gap-2">
            <h1 className="text-3xl font-black capitalize">{activeTab}</h1>
            <div className="flex items-center flex-wrap gap-2 text-xs font-bold text-[#4a3e3d]/50">
              <Globe className="w-3.5 h-3.5" /> cutetree.me/{username} 
              <button onClick={handleCopyLink} className="p-1.5 bg-white border-[2px] border-[#4a3e3d] rounded-full hover:bg-cute-yellow transition-all">{copied ? <Check className="w-3 h-3 text-green-500" /> : <Copy className="w-3 h-3" />}</button>
              <Link href={`/${username}`} target="_blank" className="ml-auto lg:ml-0 flex items-center gap-1.5 px-3 py-1 bg-cute-mint border-[2px] border-[#4a3e3d] rounded-full shadow-cute-pop hover:-translate-x-0.5 hover:-translate-y-0.5 transition-all text-[#4a3e3d]"><Smartphone className="w-3.5 h-3.5" /> Preview Site</Link>
            </div>
          </header>

          {isInMemory && <div className="bg-amber-50 border-[2.5px] border-amber-200 p-3 rounded-cute text-[10px] font-bold text-amber-700 flex items-center gap-2"><span className="w-2 h-2 bg-amber-500 rounded-full animate-pulse" /> DATABASE_URL belum diset. Data sementara.</div>}

          {activeTab === "links" && (
            <div className="flex flex-col gap-8 animate-in fade-in duration-500">
               <div className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute-pop">
                 <h2 className="text-lg font-black mb-6 flex items-center gap-2"><Plus className="w-6 h-6 p-1 bg-cute-yellow border-2 border-[#4a3e3d] rounded-full" /> Tambah Link</h2>
                 <form onSubmit={handleAddLink} className="flex flex-col gap-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                      <div className="flex flex-col gap-2"><label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2">Judul</label><input type="text" value={newLink.title} onChange={e => setNewLink({...newLink, title: e.target.value})} placeholder="Instagram" className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none focus:bg-white" /></div>
                      <div className="flex flex-col gap-2"><label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2">URL</label><input type="text" value={newLink.url} onChange={e => setNewLink({...newLink, url: e.target.value})} placeholder="https://..." className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none focus:bg-white" /></div>
                      <div className="flex flex-col gap-2"><label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2">Icon / Emoji</label><div className="relative"><input type="text" value={newLink.emoji} onChange={e => setNewLink({...newLink, emoji: e.target.value})} placeholder="✨ atau 📸" className="w-full bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none focus:bg-white" /><div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none opacity-40"><Smile className="w-4 h-4" /></div></div></div>
                    </div>
                    <button disabled={isLoading} className="w-full py-4 bg-cute-yellow border-[3px] border-[#4a3e3d] rounded-full font-black text-sm shadow-cute-pop hover:-translate-x-1 hover:-translate-y-1 transition-all">Tambah Link 🌳</button>
                 </form>
               </div>

               <DragDropContext onDragEnd={onDragEnd}>
                 <Droppable droppableId="links">
                   {(provided) => (
                     <div 
                       {...provided.droppableProps}
                       ref={provided.innerRef}
                       className="flex flex-col gap-4"
                     >
                       {links.map((link, index) => (
                         <Draggable key={link.id} draggableId={link.id.toString()} index={index} isDragDisabled={editingId === link.id}>
                           {(provided, snapshot) => (
                             <div 
                               ref={provided.innerRef}
                               {...provided.draggableProps}
                               className={cn(
                                 "bg-white border-[3px] border-[#4a3e3d] rounded-cute p-4 lg:p-5 shadow-cute transition-all", 
                                 editingId !== link.id && !snapshot.isDragging && "hover:-translate-y-1",
                                 snapshot.isDragging && "shadow-cute-pop-lg -rotate-1 z-50",
                                 !link.is_active && "opacity-50"
                               )}
                             >
                                {editingId === link.id ? (
                                  <div className="flex flex-col gap-4 w-full">
                                     <div className="flex items-center justify-between border-b-2 border-dashed border-[#4a3e3d]/10 pb-2"><span className="text-[10px] font-black uppercase text-[#4a3e3d]/40">Edit Link</span><button onClick={() => setEditingId(null)} className="p-1 hover:bg-cute-pink/20 rounded-full"><X className="w-4 h-4" /></button></div>
                                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                        <div className="flex flex-col gap-1.5"><label className="text-[9px] font-black uppercase text-[#4a3e3d]/60 ml-1">Judul</label><input type="text" value={editForm.title} onChange={e => setEditForm({...editForm, title: e.target.value})} className="bg-gray-50 border-[2.5px] border-[#4a3e3d] rounded-cute px-3 py-1.5 text-xs font-bold" /></div>
                                        <div className="flex flex-col gap-1.5"><label className="text-[9px] font-black uppercase text-[#4a3e3d]/60 ml-1">URL</label><input type="text" value={editForm.url} onChange={e => setEditForm({...editForm, url: e.target.value})} className="bg-gray-50 border-[2.5px] border-[#4a3e3d] rounded-cute px-3 py-1.5 text-xs font-bold" /></div>
                                        <div className="flex flex-col gap-1.5"><label className="text-[9px] font-black uppercase text-[#4a3e3d]/60 ml-1">Icon</label><input type="text" value={editForm.emoji} onChange={e => setEditForm({...editForm, emoji: e.target.value})} className="bg-gray-50 border-[2.5px] border-[#4a3e3d] rounded-cute px-3 py-1.5 text-xs font-bold" /></div>
                                     </div>
                                     <div className="flex gap-2 justify-end mt-2"><button onClick={() => setEditingId(null)} className="px-4 py-2 border-[2.5px] border-[#4a3e3d] rounded-full text-[10px] font-black hover:bg-gray-100">Batal</button><button onClick={() => saveEdit(link.id)} className="px-6 py-2 bg-cute-mint border-[2.5px] border-[#4a3e3d] rounded-full text-[10px] font-black shadow-cute hover:-translate-x-0.5 transition-all"><SaveIcon className="w-3.5 h-3.5 inline mr-1" /> Simpan</button></div>
                                  </div>
                                ) : (
                                  <div className="flex items-center gap-4">
                                    <div {...provided.dragHandleProps} className="p-2 bg-cute-yellow/20 rounded-lg border-2 border-dashed border-[#4a3e3d]/10 cursor-grab active:cursor-grabbing"><GripVertical className="w-5 h-5 text-[#4a3e3d]/30" /></div>
                                    <div className="flex-1 min-w-0"><div className="flex items-center gap-2 mb-1"><span className="text-xl flex-shrink-0">{link.emoji}</span><h3 className="font-black text-sm truncate">{link.title}</h3></div><p className="text-[10px] font-bold text-[#4a3e3d]/40 truncate">{link.url}</p></div>
                                    <div className="flex items-center gap-2 lg:gap-3">
                                      <button onClick={() => startEditing(link)} className="p-2 hover:bg-cute-yellow/20 text-[#4a3e3d]/40 rounded-cute-sm transition-colors"><Pencil className="w-4 h-4" /></button>
                                      <button onClick={() => handleToggleLink(link.id, !link.is_active)} className={cn("w-10 lg:w-12 h-6 lg:h-7 rounded-full border-[2px] border-[#4a3e3d] relative transition-all", link.is_active ? "bg-cute-mint" : "bg-gray-200")}><div className={cn("absolute top-0.5 lg:top-1 w-4 h-4 rounded-full bg-white border border-[#4a3e3d] transition-all", link.is_active ? "left-[18px] lg:left-6" : "left-0.5 lg:left-1")} /></button>
                                      
                                      <AlertDialog>
                                        <AlertDialogTrigger>
                                          <button className="p-2 hover:bg-red-50 text-red-400 rounded-cute-sm transition-colors" title="Hapus"><Trash2 className="w-4 h-4" /></button>
                                        </AlertDialogTrigger>
                                        <AlertDialogContent>
                                          <AlertDialogHeader>
                                            <AlertDialogTitle>Cabut Tautan? 🥀</AlertDialogTitle>
                                            <AlertDialogDescription>
                                              Tautan ini akan dihapus permanen dari pohon Anda. Tindakan ini tidak bisa dibatalkan.
                                            </AlertDialogDescription>
                                          </AlertDialogHeader>
                                          <AlertDialogFooter>
                                            <AlertDialogCancel>Batal</AlertDialogCancel>
                                            <AlertDialogAction onClick={() => handleDeleteLink(link.id)}>Hapus Tautan</AlertDialogAction>
                                          </AlertDialogFooter>
                                        </AlertDialogContent>
                                      </AlertDialog>
                                    </div>
                                  </div>
                                )}
                             </div>
                           )}
                         </Draggable>
                       ))}
                       {provided.placeholder}
                     </div>
                   )}
                 </Droppable>
               </DragDropContext>
            </div>
          )}

          {activeTab === "appearance" && (
            <div className="flex flex-col gap-8 animate-in fade-in duration-500">
               <form onSubmit={handleUpdateProfile} className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute-pop flex flex-col gap-8">
                  <div className="flex flex-col md:flex-row gap-8 items-center md:items-start">
                    <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                      <div className="w-32 h-32 rounded-full border-[4px] border-[#4a3e3d] bg-cute-pink flex-shrink-0 relative overflow-hidden shadow-cute">{profile.avatar_url ? <img src={profile.avatar_url} alt="Avatar" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-5xl font-black">?</div>}<div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"><Upload className="w-8 h-8 text-white" /></div></div>
                      <div className="absolute bottom-0 right-0 p-2.5 bg-white border-[2.5px] border-[#4a3e3d] rounded-full shadow-cute hover:bg-cute-yellow transition-all"><Camera className="w-4 h-4" /></div>
                      <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                    </div>
                    <div className="flex-1 flex flex-col gap-5 w-full">
                       <div className="flex flex-col gap-2"><label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2">Display Name</label><input name="display_name" defaultValue={profile.display_name} className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none focus:bg-white" /></div>
                       <div className="flex flex-col gap-2"><label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2">Bio</label><textarea name="bio" defaultValue={profile.bio || ""} rows={3} className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none resize-none focus:bg-white" /></div>
                       <div className="flex flex-col gap-2">
                          <label className="text-[10px] font-black uppercase text-[#4a3e3d]/40 ml-2 flex items-center gap-1.5">
                            <Globe className="w-3 h-3" /> Custom Domain
                          </label>
                          <div className="relative">
                            <input 
                              name="custom_domain" 
                              defaultValue={profile.custom_domain || ""} 
                              placeholder="bio.domainanda.com" 
                              className="w-full bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none focus:bg-white" 
                            />
                            {!profile.custom_domain && (
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 group">
                                <Zap className="w-4 h-4 text-cute-pink animate-pulse cursor-help" />
                                <div className="absolute bottom-full right-0 mb-2 w-48 p-2 bg-[#4a3e3d] text-white text-[8px] rounded-lg opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 font-bold leading-tight">
                                  Arahkan CNAME domain Anda ke tree.empty.my.id untuk mengaktifkan!
                                </div>
                              </div>
                            )}
                          </div>
                       </div>
                    </div>
                  </div>
                  <ThemeSelector currentTheme={"lavender" as ThemeType} onChangeTheme={(t) => { const grads: Record<string, string> = {lavender: "linear-gradient(135deg, #ffdee9 0%, #e2d1f9 100%)", mint: "linear-gradient(135deg, #e8f9fd 0%, #b5fffc 100%)", yellow: "linear-gradient(135deg, #fef5ed 0%, #ffdee9 100%)", sakura: "linear-gradient(135deg, #ffdee9 0%, #fef5ed 100%)"}; handleUpdateProfile(undefined, {...profile, theme_bg: grads[t]}); }} />
                  <button className="w-full py-4 bg-cute-mint border-[3px] border-[#4a3e3d] rounded-full font-black text-sm shadow-cute-pop hover:-translate-x-1 hover:-translate-y-1 transition-all">Update Profil ✨</button>
               </form>
            </div>
          )}

          {activeTab === "widgets" && (
            <div className="flex flex-col gap-8 animate-in fade-in duration-500">
               <div className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute-pop">
                  <h2 className="text-lg font-black mb-6 flex items-center gap-2">Virtual Buddy</h2>
                  <div className="flex flex-col md:flex-row gap-8 items-center">
                     <div className="w-40 h-40 bg-cute-mint/10 border-[3px] border-[#4a3e3d] rounded-[2rem] flex items-center justify-center text-5xl shadow-inner">{profile.pet_type === "cat" ? "🐱" : profile.pet_type === "rabbit" ? "🐰" : profile.pet_type === "slime" ? "💧" : "🥚"}</div>
                     <div className="flex-1 w-full flex flex-col gap-4">
                        <select className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none" defaultValue={profile.pet_type} onChange={(e) => handleUpdateProfile(undefined, { ...profile, pet_type: e.target.value })}><option value="none">No Pet</option><option value="cat">Cozy Cat</option><option value="rabbit">White Rabbit</option><option value="slime">Blue Slime</option></select>
                        <input placeholder="Name your pet..." className="bg-cute-yellow/5 border-[3px] border-[#4a3e3d] rounded-cute px-5 py-3 text-sm font-bold outline-none" defaultValue={profile.pet_name} onBlur={(e) => handleUpdateProfile(undefined, { ...profile, pet_name: e.target.value })} />
                     </div>
                  </div>
               </div>
               <div className="bg-white border-[3px] border-[#4a3e3d] rounded-cute p-6 shadow-cute flex flex-col gap-3">
                  <div className="flex items-center gap-3"><div className="p-2 bg-cute-pink rounded-full border-2 border-[#4a3e3d]"><MessageCircle className="w-5 h-5" /></div><h3 className="font-black text-sm">Guestbook Board</h3></div>
                  <p className="text-[10px] font-bold text-[#4a3e3d]/50">Izinkan pengunjung meninggalkan pesan lucu di pohon Anda.</p>
               </div>
            </div>
          )}

          {activeTab === "stats" && (
            <div className="flex flex-col gap-8 animate-in fade-in duration-500">
               <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute-pop flex flex-col"><span className="text-[10px] font-black uppercase text-[#4a3e3d]/40">Klik Link</span><div className="text-4xl font-black mt-2">{links.reduce((a, b) => a + b.clicks_count, 0)}</div></div>
                  <div className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute-pop flex flex-col justify-center"><span className="text-[10px] font-black uppercase text-[#4a3e3d]/40">Status</span><div className="flex items-center gap-2 mt-2"><div className="w-3 h-3 bg-green-500 rounded-full animate-pulse border border-[#4a3e3d]" /><span className="text-sm font-black uppercase">Live</span></div></div>
               </div>
               <div className="bg-white border-[3px] border-[#4a3e3d] rounded-[2rem] p-6 lg:p-8 shadow-cute overflow-hidden">
                  <h3 className="font-black text-sm mb-6 uppercase tracking-widest text-[#4a3e3d]/40">Leaderboard Klik</h3>
                  <div className="flex flex-col gap-4">
                    {links.sort((a,b) => b.clicks_count - a.clicks_count).map(l => (
                      <div key={l.id} className="flex items-center justify-between p-4 bg-cute-yellow/5 rounded-cute border-2 border-[#4a3e3d]/10"><span className="text-xs font-black truncate mr-2">{l.emoji} {l.title}</span><span className="text-sm font-black flex-shrink-0">{l.clicks_count} <span className="text-[9px] opacity-40 uppercase">Klik</span></span></div>
                    ))}
                  </div>
               </div>
            </div>
          )}
        </div>

        {/* PREVIEW SIDE (Exact Match to ProfileClient) */}
        <div className="hidden xl:flex w-[480px] bg-[#4a3e3d]/5 border-l-[3px] border-[#4a3e3d] sticky top-0 h-screen items-center justify-center p-8">
           <div className="w-full max-w-[340px] aspect-[9/19] bg-white border-[8px] border-[#4a3e3d] rounded-[3.5rem] shadow-cute-pop-lg relative overflow-hidden flex flex-col">
              {/* Speaker Bar */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-7 bg-[#4a3e3d] rounded-b-[1.2rem] z-30 flex items-center justify-center">
                 <div className="w-10 h-1 bg-white/10 rounded-full" />
              </div>
              
              {/* Actual Preview Content */}
              <div 
                className="flex-1 overflow-y-auto hide-scrollbar flex flex-col items-center gap-8 py-12 px-5 transition-all duration-500"
                style={{ background: profile.theme_bg }}
              >
                 {/* Profile Hero */}
                 <div className="flex flex-col items-center gap-4 text-center">
                    <div className="relative">
                      <div className="absolute inset-0 bg-cute-yellow rounded-full border-[2px] border-[#4a3e3d] translate-x-1 translate-y-1 -z-10" />
                      <div className="w-24 h-24 rounded-full border-[3px] border-[#4a3e3d] bg-white overflow-hidden shadow-cute">
                         {profile.avatar_url ? <img src={profile.avatar_url} alt="Profile Preview" className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-3xl font-black bg-cute-pink">{profile.display_name.charAt(0)}</div>}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-black text-base text-[#4a3e3d]">{profile.display_name}</h4>
                      <p className="text-[9px] font-bold opacity-40 px-3 py-0.5 bg-[#4a3e3d]/5 rounded-full border border-[#4a3e3d]/5">@{username}</p>
                    </div>
                    {profile.bio && <p className="text-[10px] font-bold text-[#4a3e3d]/80 bg-white/40 border-[2px] border-[#4a3e3d] rounded-cute px-4 py-3 leading-relaxed shadow-sm">{profile.bio}</p>}
                 </div>

                 {/* Links List */}
                 <div className="w-full flex flex-col gap-3">
                   {links.filter(l => l.is_active).map((l, idx) => {
                     const colors = ["bg-cute-yellow", "bg-cute-mint", "bg-cute-lavender", "bg-cute-pink"];
                     return (
                       <div key={l.id} className={cn("w-full p-3.5 border-[2.5px] border-[#4a3e3d] rounded-[1.2rem] shadow-cute flex items-center gap-3", colors[idx % 4])}>
                         {l.emoji && l.emoji.trim() !== "" && <span className="text-lg">{l.emoji}</span>}
                         <div className="flex-1 text-center font-black text-[10px]">{l.title}</div>
                         <ExternalLink className="w-3.5 h-3.5 opacity-20" />
                       </div>
                     );
                   })}
                 </div>

                 {/* Virtual Pet */}
                 {profile.pet_type !== "none" && (
                   <div className="w-full transform scale-[0.8] origin-top">
                     <VirtualPet profile={profile} />
                   </div>
                 )}

                 {/* Guestbook Board Placeholder */}
                 <div className="w-full opacity-60 pointer-events-none">
                    <div className="flex items-center gap-2 mb-2 ml-2"><MessageCircle className="w-3 h-3" /><span className="text-[8px] font-black uppercase">Treehouse Board</span></div>
                    <div className="p-3 bg-white/50 border-[2px] border-dashed border-[#4a3e3d]/20 rounded-cute text-center text-[8px] font-bold italic">Visitor messages appear here...</div>
                 </div>

                 <div className="mt-4 text-[8px] font-black uppercase text-[#4a3e3d]/30 tracking-widest flex items-center gap-1.5"><Heart className="w-2.5 h-2.5" /> Made with CuteTree</div>
              </div>
           </div>
        </div>

      </main>

      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}
