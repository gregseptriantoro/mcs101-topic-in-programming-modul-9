# StructLab — Visualisasi Struktur Data Interaktif

Platform pembelajaran pemrograman interaktif untuk membantu mahasiswa dan pemula memahami konsep **Struktur Data** secara visual dan real-time. Dilengkapi animasi pergerakan data langkah demi langkah, kanvas dengan fitur **Zoom & Pan**, pseudocode sinkron, analisis kompleksitas **Big-O**, kuis pemula, dukungan **Mode Gelap Otomatis**, antarmuka **Bilingual (ID / EN)**, serta **notifikasi push** untuk pembaruan data yang signifikan.

---

## Fitur Utama

- **6 Simulator Struktur Data Interaktif**:
  1. **Array** — Sisip pada indeks (animasi geser elemen), akses langsung `O(1)`, pencarian linear, dan hapus elemen.
  2. **Linked List** — Pointer `HEAD`, node `[DATA | NEXT]`, pointer `NULL`, operasi tambah di akhir (*append*), cari nilai, dan hapus nilai.
  3. **Stack (LIFO)** — Operasi `Push`, `Pop`, `Peek` dengan penunjuk `TOP` serta deteksi *Overflow* & *Underflow*.
  4. **Queue (FIFO)** — Operasi `Enqueue` (`REAR`) dan `Dequeue` (`FRONT`) dengan alur antrean.
  5. **Binary Search Tree (BST)** — Penyisipan node, pencarian biner, penelusuran *Inorder*, dan deteksi kenaikan tinggi pohon.
  6. **Graph** — Penelusuran **BFS** dan **DFS** langkah demi langkah serta penambahan sisi berbobot (*weighted edges*).
- **Zoom & Pan pada Kanvas Simulasi**: Perbesar/perkecil tampilan (`40%`–`220%`) menggunakan tombol kontrol atau `Ctrl + Scroll`, serta seret kanvas untuk mengeksplorasi struktur data yang besar.
- **Kontrol Pemutaran Lengkap**: *Next Step* (langkah demi langkah), *Auto Play* / *Pause*, dan pengatur kecepatan (`0.5x`, `1x`, `2x`).
- **Pendamping Belajar Pemula**:
  - Narasi penjelasan setiap langkah secara real-time.
  - **Pseudocode Sinkron** yang menyorot baris kode aktif sesuai animasi.
  - **Tabel Kompleksitas Big-O** (waktu rata-rata, terburuk, dan ruang memori).
  - **Kuis Pemula** (3 soal per topik) dengan pembahasan langsung dan pelacakan progres di `localStorage`.
- **Notifikasi Push Hibrida**: Toast interaktif di dalam aplikasi dan dukungan **Web Notification API** browser untuk kejadian penting (nilai ditemukan, *overflow/underflow*, traversal selesai, dan kelulusan kuis).
- **Dashboard Responsif & Mode Gelap Otomatis**: Sidebar navigasi dengan ringkasan metrik langsung, riwayat notifikasi, tombol ganti bahasa `ID / EN`, serta tema `Auto` (mengikuti sistem), `Dark`, dan `Light`.

---

## Penjelasan WHY & Komparasi Struktur Data

Setiap struktur data dilengkapi materi bilingual yang membahas:

- **What is it?** — Definisi dan cara kerja ringkas.
- **Why does it matter?** — Alasan struktur tersebut dibutuhkan dan masalah yang dibantu untuk diselesaikan.
- **When should it be used?** — Pola kebutuhan yang cocok.
- **Real-world examples** — Contoh penerapan.
- **Trade-offs** — Keunggulan dan hal yang perlu dipertimbangkan.

Menu **Compare Structures / Komparasi Struktur** membandingkan enam struktur data berdasarkan operasi **Add, Delete, Insert, dan Search**, termasuk operasi native, average time complexity, worst-case complexity, serta catatan asumsi implementasi.

### Catatan membaca tabel komparasi

Kompleksitas bukan angka yang berdiri sendiri. Hasilnya bergantung pada representasi dan kondisi struktur data:

- Array append: O(1) amortized, dengan worst case O(n) ketika kapasitas perlu diperbesar.
- Linked List append: tabel mengasumsikan singly linked list tanpa tail pointer; tail pointer dapat mengubah append menjadi O(1).
- Stack dan Queue: operasi utama berlaku pada TOP atau ujung antrean, bukan penyisipan arbitrer.
- Binary Search Tree: average O(log n) diasumsikan pohon relatif seimbang; worst case dapat menjadi O(n).
- Graph: biaya operasi bergantung pada adjacency list/matrix serta apakah pencarian duplikasi dilakukan.

Add berarti menambahkan elemen pada titik masuk alami struktur, sedangkan Insert berarti menempatkan elemen pada posisi tertentu atau mengikuti aturan pengurutan. Karena itu, tidak semua struktur memiliki Insert arbitrer sebagai operasi native.

---

## Prasyarat & Apa yang Perlu Diinstal

Pastikan perangkat Anda sudah terinstal:

1. **[Node.js](https://nodejs.org/)** versi **18.0** atau lebih baru (disarankan **v20 LTS**).
2. **npm** (otomatis terinstal bersama Node.js).
3. **[Git](https://git-scm.com/)** (untuk meng-clone atau melakukan push ke GitHub).

> **Catatan:** Aplikasi ini berjalan sepenuhnya di sisi klien (*client-side*). Anda **tidak** perlu menginstal database atau mengatur API key tambahan untuk menjalankan simulasi secara lokal.

---

## Cara Menjalankan Aplikasi Secara Lokal

1. **Clone repository ini** (atau masuk ke folder proyek Anda):
   ```bash
   git clone https://github.com/USERNAME/NAMA-REPO.git
   cd NAMA-REPO
   ```

2. **Instal seluruh dependensi** dari `package.json`:
   ```bash
   npm install
   ```
   *(Perintah ini akan menginstal React, Vite, Tailwind CSS v4, Motion, Lucide React, dan TypeScript).*

3. **Jalankan server pengembangan (development server)**:
   ```bash
   npm run dev
   ```

4. **Buka di browser**:
   Akses `http://localhost:3000` melalui browser Anda.

### Perintah Tambahan

- **Memeriksa tipe TypeScript (`lint`)**:
  ```bash
  npm run lint
  ```
- **Membuat build produksi (`dist/`)**:
  ```bash
  npm run build
  ```
- **Meninjau hasil build produksi secara lokal**:
  ```bash
  npm run preview
  ```

---

## Apakah Bisa Di-publish ke GitHub Pages?

**Ya, sangat bisa!** Karena **StructLab** adalah aplikasi *Single Page Application (SPA)* statis yang seluruh logika simulasi, animasi, dan penyimpanan progresnya (`localStorage`) berjalan langsung di browser tanpa server backend, aplikasi ini **100% kompatibel dengan GitHub Pages**.

File `vite.config.ts` juga sudah dikonfigurasi dengan `base: './'` sehingga file aset tetap termuat dengan benar meskipun dipublikasikan pada subpath repository (`https://USERNAME.github.io/NAMA-REPO/`).

### Cara Publish ke GitHub Pages (Menggunakan GitHub Actions — Disarankan)

1. **Push kode Anda ke GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: StructLab interactive data structures platform"
   git branch -M main
   git remote add origin https://github.com/gregseptriantoro/mcs101-topic-in-programming-modul-9.git
   git push -u origin main
   ```

2. **Workflow deploy otomatis** sudah tersedia pada file `.github/workflows/deploy.yml`:
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: ["main"]
     workflow_dispatch:

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: "pages"
     cancel-in-progress: false

   jobs:
     build:
       runs-on: ubuntu-latest
       steps:
         - name: Checkout
           uses: actions/checkout@v4
         - name: Setup Node
           uses: actions/setup-node@v4
           with:
             node-version: "20"
         - name: Install dependencies
           run: |
             if [ -f package-lock.json ]; then
               npm ci
             else
               npm install
             fi
         - name: Build
           run: npm run build
         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: ./dist

     deploy:
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       runs-on: ubuntu-latest
       needs: build
       steps:
         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

3. **Aktifkan GitHub Pages di Pengaturan Repository**:
   - Buka repository Anda di GitHub → masuk ke menu **Settings** → **Pages**.
   - Pada bagian **Build and deployment → Source**, pilih **GitHub Actions**.
   - Setelah push ke branch `main`, situs akan otomatis online di `https://gregseptriantoro.github.io/mcs101-topic-in-programming-modul-9/`.

> **Catatan tentang Web Notification API di GitHub Pages:** GitHub Pages secara otomatis menyediakan HTTPS (`https://*.github.io`), sehingga fitur notifikasi push browser (*Web Notification API*) dapat langsung berfungsi penuh saat pengguna memberikan izin notifikasi.

---

## Teknologi yang Digunakan

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS v4** (dengan dukungan mode gelap otomatis)
- **Motion** (`motion/react`) untuk animasi transisi data
- **Lucide React** untuk ikon antarmuka
