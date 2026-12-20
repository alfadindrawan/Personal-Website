# Personal Website — Alfad Indrawan

Website portofolio dan resume satu halaman (*single-page*) yang dibangun menggunakan **React**, **TypeScript**, **Tailwind CSS v4**, dan **Vite**.

---

## 1. Tech Stack

- **UI Library**: React `^19.3.1` & React DOM `^19.3.1`
- **Bahasa**: TypeScript `~6.0.3`
- **Styling**: Tailwind CSS `^4.3.5` (`@tailwindcss/vite`)
- **Build Tool**: Vite `^8.4.3` (`@vitejs/plugin-react`)
- **Linter**: ESLint `^10.17.0` + `typescript-eslint`
- **Tipografi**: Google Font **Space Grotesk** (dimuat di `index.html`)

---

## 2. Struktur Folder

```text
personal-website/
├── index.html                        # Entry HTML & pemuatan font Space Grotesk
├── package.json                      # Daftar dependensi dan script npm
├── vite.config.ts                    # Konfigurasi Vite + React + Tailwind CSS
├── tsconfig.app.json                 # Konfigurasi TypeScript untuk folder src/
├── public/
│   └── picture/
│       └── Foto.png                  # Foto profil lokal untuk bagian Hero
└── src/
    ├── main.tsx                      # Mount React ke #root
    ├── App.tsx                       # Komponen root yang merender LandingPage
    ├── index.css                     # Impor global Tailwind CSS
    └── landing-page/
        ├── landing-page.tsx          # Seluruh komponen, data, & logika halaman utama
        └── landing-page.css          # Base style & animasi fade-up hero
```

---

## 3. Alur Kerja Aplikasi (*Flow*)

1. **Inisialisasi (`index.html` → `src/main.tsx` → `src/App.tsx`)**:
   - Browser memuat `index.html`, mengambil font **Space Grotesk**, lalu menjalankan `src/main.tsx`.
   - `main.tsx` merender `<App />`, yang langsung menampilkan komponen `LandingPage` dari `src/landing-page/landing-page.tsx`.
2. **Navigasi Sticky (`NavbarHeader`)**:
   - Navbar menempel di bagian atas layar (`sticky top-0`).
   - Tersedia menu **Home**, **Experience**, **Education**, **Stack**, **Certifications**, dan **Contact** (serta dropdown responsif di layar mobile).
   - Ketika menu diklik, halaman **tidak berpindah route**, melainkan melakukan *smooth scroll* menuju `id` section tujuan (`scrollIntoView({ behavior: 'smooth' })`).
   - `IntersectionObserver` memantau posisi scroll dan otomatis menyorot menu section yang sedang aktif.
3. **Bagian Konten Halaman (`LandingPage`)**:
   - **Hero (`#about`)**: Menampilkan salam pembuka, nama, role, deskripsi singkat, dan foto profil lokal (`/picture/Foto.png`).
   - **Experience (`#experience`)**: Daftar pengalaman kerja lengkap dengan logo SVG, jabatan, perusahaan, periode, dan deskripsi.
   - **Education (`#education`)**: Daftar riwayat pendidikan.
   - **Stack (`#stack`)**: Grid 2 kolom berisi daftar tools yang dikuasai.
   - **Certifications (`#certifications`)**: Daftar sertifikasi yang dimiliki.
   - **Contact (`#contact`)**: Menampilkan 3 kartu informasi kontak statis (nomor telepon, email, dan alamat).
4. **Animasi Scroll (`RevealBlock`)**:
   - Setiap kartu dan judul section dibungkus oleh `RevealBlock` yang memanfaatkan `IntersectionObserver` (`useRevealOnScroll`) agar muncul halus dari bawah saat memasuki layar.

---

## 4. Palet Warna Per Section

Project ini menggunakan 4 warna utama (`#304B8E`, `#4688BD`, `#83D7EA`, `#F0EFE0`) yang diterapkan bergantian per section:

| Section | Background | Kartu / Permukaan | Warna Teks & Aksen |
| :--- | :--- | :--- | :--- |
| **Navbar & Hero** | `#304B8E` | Glow `#83D7EA` & `#4688BD` | `#F0EFE0` & sorotan `#83D7EA` |
| **Experience** | `#F0EFE0` | `#83D7EA/20` | `#304B8E` & `#4688BD` |
| **Education** | `#83D7EA` | `#F0EFE0` | `#304B8E` & `#4688BD` |
| **Stack** | `#4688BD` | `#304B8E` | `#F0EFE0` & `#83D7EA` |
| **Certifications** | `#F0EFE0` | `#83D7EA/20` | `#304B8E` & `#4688BD` |
| **Contact** | `#304B8E` | `#4688BD/35` | `#F0EFE0` & `#83D7EA` |

---

## 5. Panduan Kustomisasi Konten

Semua konten utama dapat diubah langsung di `src/landing-page/landing-page.tsx`:

- **Mengganti Foto Profil**:
  - Simpan foto baru di folder `public/picture/`, lalu ubah `DEFAULT_PORTRAIT_SRC` (misalnya `'/picture/FotoBaru.png'`), atau kirimkan lewat prop `<LandingPage portraitSrc="/picture/FotoBaru.png" />` di `src/App.tsx`.
- **Mengubah Nama, Role, & Deskripsi Hero**:
  - Edit teks pada komponen `HeroSection` (dan brand di `NavbarHeader`).
- **Mengubah Data Pengalaman, Pendidikan, Stack, Sertifikasi, & Kontak**:
  - Edit array konstanta: `EXPERIENCES`, `EDUCATIONS`, `STACK_ITEMS`, `CERTIFICATIONS`, dan `CONTACT_ITEMS`.

---

## 6. Cara Menjalankan Project

Jalankan perintah berikut di dalam folder `personal-website`:

```bash
# 1. Install dependensi
npm install

# 2. Jalankan development server
npm run dev

# 3. Cek TypeScript & build produksi
npm run build

# 4. Jalankan linter ESLint
npm run lint

# 5. Preview hasil build produksi secara lokal
npm run preview
```
