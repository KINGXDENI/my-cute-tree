# 🌸 CuteTree SaaS - Project Blueprint (Next.js + PostgreSQL)

Dokumentasi arsitektur, skema database PostgreSQL, dan implementasi kode untuk mengubah linktree *Cute-alism* menjadi platform SaaS multi-user.

---

## 🏗️ Tech Stack Arsitektur SaaS
* **Framework:** Next.js 15+ (App Router)
* **Database:** PostgreSQL (Murni / Hosted via Supabase/Neon/Local)
* **ORM / Query Builder:** Prisma / Drizzle ORM (atau native client `pg`)
* **Styling:** Tailwind CSS v4 (Cute-alism Design System)
* **UI Library:** shadcn/ui (Optional/Ready)
* **Design Style:** **Cute-alism** (Warna pastel hangat, border tebal `#4a3e3d`, sudut *extra rounded*, dan efek *pop shadow*).

---
## 🎨 1. Konfigurasi Tema (Tailwind CSS)

Pastikan file `src/app/globals.css` sudah dikonfigurasi untuk menangkap variabel warna dan utility dekoratif khas *Cute-alism*:

```css
@import "tailwindcss";

@theme {
  /* Palet Warna Cute-alism */
  --color-cute-pink: #ffdee9;
  --color-cute-purple: #b5fffc;
  --color-cute-lavender: #e2d1f9;
  --color-cute-mint: #e8f9fd;
  --color-cute-yellow: #fef5ed;
  --color-cute-text: #4a3e3d;

  /* Border & Radius */
  --radius-cute: 24px;
  --radius-cute-sm: 16px;
  
  /* Shadows */
  --shadow-cute: 0 8px 0px 0px rgba(74, 62, 61, 0.1);
  --shadow-cute-pop: 4px 4px 0px 0px #4a3e3d;
  --shadow-cute-pop-lg: 8px 8px 0px 0px #4a3e3d;
}

body {
  background: linear-gradient(135deg, var(--color-cute-pink) 0%, var(--color-cute-lavender) 100%);
  color: var(--color-cute-text);
  font-family: Arial, Helvetica, sans-serif;
  min-height: 100vh;
  margin: 0;
  padding: 0;
}
```

## 🗄️ 2. Skema Database PostgreSQL

Berikut adalah struktur tabel relational standar untuk menghandle multi-user SaaS. Kamu bisa mengeksekusi query SQL ini langsung di PostgreSQL Anda:

```sql
-- Tabel User & Akun Authentication
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Profil/Halaman Linktree User (Kustomisasi Tema Cute-alism)
CREATE TABLE profiles (
    id SERIAL PRIMARY KEY,
    user_id INT REFERENCES users(id) ON DELETE CASCADE UNIQUE,
    display_name VARCHAR(100) NOT NULL,
    bio TEXT,
    avatar_url TEXT,
    theme_bg VARCHAR(50) DEFAULT 'linear-gradient(135deg, #ffdee9 0%, #e2d1f9 100%)',
    theme_border_color VARCHAR(20) DEFAULT '#4a3e3d',
    is_premium BOOLEAN DEFAULT FALSE,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabel Daftar Link di dalam Bio
CREATE TABLE links (
    id SERIAL PRIMARY KEY,
    profile_id INT REFERENCES profiles(id) ON DELETE CASCADE,
    title VARCHAR(100) NOT NULL,
    url TEXT NOT NULL,
    emoji VARCHAR(10) DEFAULT '✨',
    description TEXT,
    sort_order INT DEFAULT 0, -- Untuk mengatur urutan atas-bawah link
    is_active BOOLEAN DEFAULT TRUE,
    clicks_count INT DEFAULT 0, -- Simple analytics data
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);