# Panduan Visual & Kustomisasi Project

Dokumen ini melengkapi [README.md](./README.md) dengan **diagram alur (Mermaid)** dan **contoh potongan kode** untuk memodifikasi konten di `src/landing-page/landing-page.tsx`.

---

## 1. Diagram Alur Aplikasi

```mermaid
flowchart TD
    A["index.html (Muat Font Space Grotesk & #root)"] --> B["src/main.tsx (Mount React App)"]
    B --> C["src/App.tsx (Render LandingPage)"]
    C --> D["LandingPage (src/landing-page/landing-page.tsx)"]

    D --> E["NavbarHeader (Sticky Top Bar)"]
    D --> F["HeroSection (#about - Foto & Intro)"]
    D --> G["Main Sections"]

    E -- "Klik Menu (Smooth Scroll)" --> F
    E -- "Klik Menu (Smooth Scroll)" --> G

    G --> G1["Experience (#experience)"]
    G --> G2["Education (#education)"]
    G --> G3["Stack (#stack)"]
    G --> G4["Certifications (#certifications)"]
    G --> G5["ContactSection (#contact)"]
```

---

## 2. Alur Interaksi Scroll & Animasi

```mermaid
flowchart LR
    S["User Scroll Halaman"] --> IO1["IntersectionObserver (NavbarHeader)"]
    S --> IO2["IntersectionObserver (RevealBlock)"]

    IO1 -- "Section Masuk Viewport" --> Active["Sorot Menu Aktif (#83D7EA)"]
    IO2 -- "Elemen Masuk Viewport (threshold 0.08)" --> Anim["Animasi Muncul (opacity 0→1, translateY 8→0)"]
```

---

## 3. Contoh Kustomisasi Konten (`src/landing-page/landing-page.tsx`)

### A. Mengganti Foto Profil Header

1. Simpan file gambar baru ke folder `public/picture/` (misalnya `FotoBaru.png`).
2. Ubah konstanta `DEFAULT_PORTRAIT_SRC` di bagian atas `landing-page.tsx`:

```tsx
const DEFAULT_PORTRAIT_SRC = '/picture/FotoBaru.png'
```

Atau kirim langsung lewat prop dari `src/App.tsx`:

```tsx
import LandingPage from './landing-page/landing-page'

export function App() {
  return <LandingPage portraitSrc="/picture/FotoBaru.png" />
}
```

---

### B. Menambah atau Mengubah Pengalaman Kerja (`EXPERIENCES`)

Tambahkan objek baru ke dalam array `EXPERIENCES`:

```tsx
const EXPERIENCES: readonly TimelineEntry[] = [
  {
    title: 'Senior FullStack Developer',
    organization: 'Nama Perusahaan',
    period: '2024 to Present',
    icon: <CirclumLogo />, // Opsional: bisa memakai komponen SVG atau dihapus
    description:
      'Membangun aplikasi web end-to-end dengan React, TypeScript, dan backend API.',
  },
  // ...item lainnya
]
```

---

### C. Menambah Pendidikan (`EDUCATIONS`) atau Sertifikasi (`CERTIFICATIONS`)

```tsx
const EDUCATIONS: readonly TimelineEntry[] = [
  {
    title: 'S1 Teknik Informatika',
    organization: 'Nama Universitas',
    period: '2018 to 2022',
    description:
      'Fokus pada rekayasa perangkat lunak, struktur data, dan pengembangan aplikasi web.',
  },
]
```

---

### D. Mengubah Tools (`STACK_ITEMS`)

```tsx
const STACK_ITEMS: readonly StackItem[] = [
  {
    name: 'TypeScript',
    role: 'Programming Language',
    image: '/picture/typescript.png', // Bisa memakai gambar lokal di public/picture/
  },
]
```

---

### E. Mengubah Detail Kontak (`CONTACT_ITEMS`)

Kartu kontak bersifat statis (hanya teks, tidak berpindah halaman saat diklik):

```tsx
const CONTACT_ITEMS: readonly ContactCardItem[] = [
  {
    label: 'Contact No',
    value: '+62 812-3456-7890',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
      </svg>
    ),
  },
]
```

---

### F. Catatan Menulis Komentar di File `.tsx`

- **Di luar JSX** (area konstanta / fungsi): gunakan `// komentar` atau `/* komentar */`.
- **Di dalam JSX** (di dalam `return (...)`): wajib dibungkus kurung kurawal:

```tsx
{/* <h3 className="...">Teks yang di-comment</h3> */}
```
