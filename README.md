# 🌸 CuteTree SaaS 🌳

**CuteTree** adalah platform "Link-in-Bio" SaaS yang mengusung estetika **Cute-alism**. Platform ini memungkinkan pengguna untuk membuat halaman profil pribadi yang estetik dengan warna pastel, border tebal, dan elemen interaktif seperti pemutar lofi, hewan peliharaan virtual, dan buku tamu.

![Next.js](https://img.shields.io/badge/Next.js-15+-000000?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=for-the-badge&logo=tailwind-css)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Managed-336791?style=for-the-badge&logo=postgresql)

---

## ✨ Fitur Utama

- 🎨 **Cute-alism Design System**: Antarmuka yang hangat dengan palet warna pastel, border tebal (`#4a3e3d`), dan efek *pop shadow*.
- 🔗 **Link Management**: Kelola tautan sosial media Anda dengan mudah melalui dashboard yang intuitif.
- 🐾 **Virtual Pet**: Temani pengunjung profil Anda dengan hewan peliharaan digital yang interaktif.
- 📻 **Lofi Radio Player**: Putar musik lofi langsung di halaman profil untuk menciptakan suasana santai.
- 📖 **Guestbook**: Biarkan pengunjung meninggalkan pesan manis di profil Anda.
- 📊 **Analytics Dasar**: Pantau jumlah klik pada setiap tautan yang Anda bagikan.
- 🌓 **Theme Selector**: Kustomisasi warna latar belakang dan elemen profil sesuai selera.

---

## 🚀 Teknologi yang Digunakan

- **Frontend**: Next.js 15+ (App Router), React 19, TypeScript.
- **Styling**: Tailwind CSS v4 dengan konfigurasi tema khusus di `globals.css`.
- **Backend**: Next.js Server Actions & API Routes.
- **Database**: PostgreSQL (Native `pg` client).
- **Icons**: Lucide React.
- **UI Components**: Shadcn/ui (Customized for Cute-alism) & Base UI.

---

## 🛠️ Persiapan & Instalasi

### 1. Prasyarat
- Node.js 20.x atau lebih baru.
- Database PostgreSQL (Lokal atau Cloud seperti Supabase/Neon).

### 2. Kloning Repositori
```bash
git clone https://github.com/KINGXDENI/my-cute-tree.git
cd my-cute-tree
```

### 3. Instalasi Dependensi
```bash
npm install
```

### 4. Konfigurasi Environment Variables
Buat file `.env` di direktori root dan tambahkan konfigurasi berikut:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/cutetree
JWT_SECRET=rahasia_super_cute_anda
```

### 5. Jalankan Aplikasi
```bash
npm run dev
```
Buka [http://localhost:3000](http://localhost:3000) untuk melihat hasilnya.

---

## 📂 Struktur Proyek

- `src/app`: Logika routing dan halaman utama (Login, Register, Dashboard, Profile).
- `src/components`: Komponen UI interaktif (VirtualPet, LofiPlayer, Guestbook, dll).
- `src/app/actions`: Server Actions untuk menangani logika database (Auth, Links, Profile).
- `src/lib`: Utilitas database dan fungsi bantuan lainnya.

---

## 🎨 Filosofi Desain (Cute-alism)

Aplikasi ini menggunakan variabel CSS khusus yang didefinisikan di `src/app/globals.css`:
- **Warna Teks**: `#4a3e3d` (Coklat gelap hangat).
- **Background**: Gradien pastel (`#ffdee9` ke `#e2d1f9`).
- **Shadow**: `shadow-cute-pop` (Efek bayangan retro tebal).
- **Radius**: `24px` (Sangat membulat untuk kesan lembut).

---

## 📝 Kontribusi

Kontribusi selalu diterima! Silakan buka *issue* atau kirimkan *pull request* untuk meningkatkan fitur atau memperbaiki bug.

---

Made with ❤️ by **Deni** © 2026
