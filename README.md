# Portofolio — Muhammad Firmansyah

Website portofolio pribadi untuk **Muhammad Firmansyah** (Product Manager · Project Manager · AI Product Builder), dibangun dengan HTML, CSS, dan JavaScript modular tanpa build step agar siap langsung di-deploy melalui **GitHub Pages**.

---

## Struktur Folder

```text
.
├── index.html                      # Halaman utama (Hero, Tools Marquee, About, Experience, Projects, Process, Toolkit, Credentials, FAQ, Contact)
├── project.html                    # Halaman detail Case Study dinamis per proyek (?id=<slug>)
├── README.md                       # Dokumentasi proyek & panduan pembaruan konten
├── .nojekyll                       # Menonaktifkan proses Jekyll di GitHub Pages
│
├── css/
│   ├── base.css                    # Design tokens (#0a0a0a, #ccff00), reset, navbar, mobile drawer, footer, lightbox
│   ├── home.css                    # Styling khusus halaman utama (Hero, HUD, Marquee, Timeline, Cards, FAQ)
│   └── project.css                 # Styling khusus halaman detail Case Study (Cover, Split layout, Key Stats, Tech, Gallery)
│
├── js/
│   ├── projects-data.js            # Single source of truth untuk seluruh 14 proyek & detail Case Study
│   ├── common.js                   # Utilitas bersama (scroll progress bar, mobile menu drawer, Lightbox)
│   ├── home.js                     # Renderer kartu proyek, marquee loop, filter kategori, scroll-reveal & FAQ
│   └── project-detail.js           # Renderer halaman project.html dari parameter ?id=<slug> & pemetaan ikon
│
└── assets/
    ├── profile.webp                # Foto profil HUD pada Hero (800×900)
    ├── CV-Muhammad-Firmansyah.pdf  # File CV yang terhubung ke tombol "View CV"
    ├── favicon.svg                 # Favicon monogram MF (#0a0a0a + #ccff00)
    ├── projects/                   # Screenshot cover & gallery proyek (*.webp)
    └── icons/                      # 30 ikon resmi SVG/PNG tools & teknologi
```

---

## Arsitektur & Cara Kerja

1. **Zero-Build Static Architecture**
   - Seluruh halaman dapat dibuka langsung secara lokal maupun melalui GitHub Pages tanpa bundler atau kompilasi.
   - CSS dipisah menjadi tiga layer: `css/base.css` (global & komponen bersama), `css/home.css` (halaman utama), dan `css/project.css` (halaman detail).
   - JS dipisah berdasarkan tanggung jawab: `js/common.js` (navigasi/lightbox bersama), `js/home.js` (interaksi beranda), `js/project-detail.js` (halaman case study), dan `js/projects-data.js` (data).

2. **Single Source of Truth (`js/projects-data.js`)**
   - Semua **14 proyek** didefinisikan satu kali di `window.PORTFOLIO_PROJECTS` pada `js/projects-data.js`.
   - `js/home.js` merender kartu di section `03 Projects` (`index.html`) sekaligus filter kategori (`All`, `AI & Automation`, `ERP & Web`, `Product & Growth`).
   - `js/project-detail.js` membaca query `?id=<slug>` pada `project.html` untuk menampilkan:
     - **Header & Cover** (Breadcrumb, Role, Timeline, Repository / Live Demo / NDA Badge)
     - **Overview**, **Challenge**, **Result**
     - **Key Statistics** (4 kartu metrik)
     - **Technologies** (dikelompokkan per kategori + ikon otomatis dari `assets/icons/`)
     - **Gallery** (4 slot gambar + preview Lightbox)
     - **More Projects** (3 proyek terkait lainnya)

---

## Panduan Pembaruan Konten

### 1. Mengubah atau Menambah Proyek
Edit file `js/projects-data.js`:
- Tambahkan atau perbarui objek proyek di dalam array `window.PORTFOLIO_PROJECTS`.
- Pastikan field `id` unik (dipakai pada URL `project.html?id=<id>`).
- Simpan gambar screenshot baru ke `assets/projects/<nama-file>.webp`, lalu isi path-nya pada field `cover` dan/atau `gallery[i].image`.
- Kartu di `index.html` dan halaman detail di `project.html` akan otomatis sinkron tanpa perlu menyentuh HTML.

### 2. Mengganti CV atau Foto Profil
- **CV:** Timpa file `assets/CV-Muhammad-Firmansyah.pdf` dengan versi terbaru (nama file sama agar semua tombol `View CV` otomatis mengarah ke versi baru).
- **Foto Profil:** Timpa file `assets/profile.webp` (disarankan rasio `4:4.5`, misal `800×900` px).

### 3. Menambah Ikon Tools Baru
- Simpan ikon `.svg` atau `.png` di `assets/icons/`.
- Untuk menampilkannya di marquee halaman utama, tambahkan item `.tool-pill` di `index.html` (bagian `.tools-marquee-section`).
- Untuk menampilkannya di halaman detail proyek, tambahkan pemetaan nama teknologi ke path ikon pada objek `ICON_MAP` di `js/project-detail.js`.

---

## Preview Lokal & Deploy

### Menjalankan Preview Lokal
Jalankan server HTTP statis dari root folder proyek:

```bash
python -m http.server 4173
```

Lalu buka `http://localhost:4173/` di browser.

### Deploy ke GitHub Pages
Repository ini terhubung ke `origin/main`:
- **Remote:** `https://github.com/FIrmansyxh/portofolio_muhammad_firmansyah`

Setiap perubahan yang di-commit dan di-push ke branch `main` akan langsung dipublikasikan oleh GitHub Pages tanpa proses build tambahan.

### Halaman pratinjau proyek
Setelah mengubah `project.html` atau data proyek, jalankan `node scripts/generate-project-pages.cjs` dan sertakan halaman hasil di `projects/` saat deploy. Halaman ini menyediakan metadata unik untuk pratinjau sosial; tautan `project.html?id=...` yang lama tetap dapat digunakan. URL publik di skrip mengikuti alamat GitHub Pages bawaan dan perlu disesuaikan jika domain berubah.
