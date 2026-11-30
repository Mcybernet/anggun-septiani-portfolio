# Portofolio Anggun Septiani

Web portofolio satu halaman berbasis data dari `CV Anggun Septiani - New.pdf`, mengikuti `rules.md`:
**"Modern Corporate Finance meets Elegant Editorial"** — navy, white, **light blue** (`#1F78B4`), slate, tipografi Plus Jakarta Sans + Inter, whitespace lapang, dan animasi yang tidak berlebihan. Warna emerald dari `rules.md` sengaja diganti ke biru muda sesuai permintaan.

> Catatan teknologi: `rules.md` menyarankan React + TypeScript + Tailwind + Framer Motion + Lucide + Recharts. Stack itu sengaja **tidak dipakai** karena proyek ini harus bisa dibuka langsung lewat `file://`. Semua design system dan interaksi dari rules tetap diimplementasikan dengan HTML/CSS/JS vanilla.

## Menjalankan

Buka `index.html` langsung di browser. Tidak perlu build atau instalasi. Jika ingin lewat server lokal:

```powershell
python -m http.server 8000
```

lalu buka `http://localhost:8000`.

## GitHub Pages

Repo ini siap di-deploy statis:

1. Push ke branch `main`.
2. Di GitHub: **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Pilih branch `main` dan folder `/ (root)`, lalu Save.

Tidak ada perintah build. Link demo (live):

**https://mcybernet.github.io/anggun-septiani-portfolio/**

Repo: https://github.com/Mcybernet/anggun-septiani-portfolio

AOS tersimpan lokal di `vendor/`, jadi animasi reveal tetap jalan tanpa internet. Google Fonts dimuat dari CDN; jika gagal, font sistem dipakai. Jika `prefers-reduced-motion` aktif, animasi dimatikan dan seluruh konten langsung tampil.

Tombol mata di header mengganti **mode terang/gelap**. Pilihan disimpan di `localStorage` (`anggun-theme`); kalau belum pernah memilih, sistem `prefers-color-scheme` yang dipakai. Tema diterapkan lewat script kecil di `<head>` supaya tidak ada kilat putih saat load.

## Berkas

- `index.html` — struktur: Home, Operational Focus, About, Skills, Experience, Selected Works, Tools, CV, Contact, Footer, serta dialog CV dan dialog proyek. Blok Education & Certifications sengaja dikomentari sementara.
- `styles.css` — token warna, tipografi, layout responsif, dan animasi CSS
- `script.js` — AOS, theme toggle, menu mobile, nav aktif, form email, count-up, dialog proyek, back-to-top, dan tahun footer
- `rules.md` — panduan desain dan struktur yang dipakai
- `vendor/aos.css`, `vendor/aos.js` — pustaka AOS lokal (tanpa CDN)
- `assets/cv-anggun-septiani.pdf` — salinan CV asli yang ditampilkan di web
- `assets/cv-preview.png` — pratinjau halaman pertama CV (hasil render PDF)
- `assets/profile-anggun.jpg` — foto profil yang diekstrak dari gambar yang tertanam di PDF CV

Aset lama scene 3D dollar (`vendor/three.min.js`, `assets/dollar-textures.js`, `assets/dollar_front_new.jpg`, `assets/100_back.jpg`, `assets/dollar-1.png`, `assets/dollar-100.png`, `assets/dollar.blend`, `assets/texture.zip`) sudah **dihapus dari repo** karena tidak dipakai; scene tersebut diganti panel **Document control**. Total repo sekarang ~673 KB.

## Struktur sesuai rules.md

- **Navigation**: sticky, brand `AS`, tautan Home/About/Skills/Experience/Portfolio/Contact, active indicator, tombol Unduh CV, theme toggle, dan menu mobile yang **membuka dengan animasi** (slide + fade, tautan masuk bergantian) — bukan langsung muncul.
- **Hero**: headline rules, CTA Explore My Portfolio + Download CV, availability indicator, lokasi, dan spreadsheet animasi.
- **Animated Excel workspace**: tiga sheet ilustratif (Jurnal, Arus Kas, Berkas) berganti otomatis tiap 5,2 detik dengan transisi geser + baris yang mengetik ulang, formula aktif (Sheet 1 `=SUM(E2:E8)`, total `5.990.000`), chart + Monthly overview, KPI count-up, dan toast "Financial Report Updated Successfully". Tab bisa diklik untuk ganti manual dan timer di-reset. Semua angka diberi label **data ilustratif**.
- **Workflow**: lima tahap aktif berurutan dengan indikator verifikasi dan "Process Completed".
- **Trust strip**: enam institusi dari CV (RS Siloam Sriwijaya, Pemprov Sumsel, PLN, Pertamina, AdMedika, Prudential) tampil sebagai **gambar logo + nama lengkap di sisi kanan**, disusun dalam **running text horizontal** yang berhenti saat hover. Label `Pengalaman bersama` + catatan `Riwayat magang & mitra` dipindah ke **atas deretan logo**. Lebar tile **mengikuti rasio alami logo** lewat `--logo-ratio` (Pemprov Sumsel dan AdMedika jadi kotak, tidak dipaksa selebar logo teks; Prudential tetap panjang sesuai aslinya). Logo disimpan lokal di `assets/logos/`; dirender monokrom dengan `grayscale(1)` + `contrast()` — **tanpa `brightness(0)`** — supaya detail internal logo padat (Siloam, PLN, Pemprov Sumsel) tidak rata jadi siluet. Tile diberi tekstur titik halus; hover mengembalikan warna asli dan menghapus tekstur. Duplikat item untuk loop ditandai `aria-hidden="true"`; `prefers-reduced-motion` mematikan animasi dan menyembunyikan duplikatnya. Sumber dan status lisensi ada di bagian **Sumber logo trust** di bawah.
- **Operational Focus**: menggantikan scene 3D dollar. Berisi kartu alur kerja DMS → berkas klaim → arsip, semua dari CV, tanpa data rahasia.
- **About Me**: foto asli dari CV dengan *fancy border-radius* asimetris (`30% 46% 38% 22% / 36% 28% 42% 34%`, sudut-sudut berbeda) + tiga blok (Professional Focus, Working Principles, Career Interest).
- **Skills & Expertise**: 6 hard skills dan 8 soft skills dari CV, tanpa percentage atau level buatan.
- **Experience & Professional Journey**: timeline magang dan kepanitiaan sesuai CV.
- **Selected Works**: 4 kartu contoh (Financial Report, Excel Data Management, Administrative Documentation, Insurance Claims Administration) dengan thumbnail CSS. Detail dibuka sebagai dialog bergaya "catatan kerja": rail kode vertikal, judul besar, lead beralur biru, daftar langkah bernomor, tabel rincian, dan footer arsip — bukan panel generik dua kolom.
- **Tools I Work With**: hanya alur kerja yang bisa dibuktikan dari CV atau simulasi di halaman; tidak ada klaim tools/sertifikasi palsu.
- **CV**: pratinjau PDF mengambang di atas dua lembar berkas ilustratif. Lembar belakang berisi "Laporan Arus Kas" dengan KPI ringkas, tabel 7 baris (Masuk/Keluar), total, dan mini chart; lembar tengah berisi formulir "Daftar Berkas" dengan 8 baris checklist, metadata, catatan verifikasi, tanda tangan, dan cap `TERVERIFIKASI`. Keduanya elemen dekoratif (`aria-hidden="true"`), diberi label contoh/ilustratif, dan bisa diedit langsung di `index.html`. Kedua kertas ini **sengaja tetap putih** walaupun mode gelap aktif — token warnanya di-override lokal di `.cv-sheet`.
- **Contact**: Let's Connect, Subject field, WhatsApp, dan feedback jujur bahwa form hanya membuka aplikasi email.
- **Footer**: blok brand + tagline, tiga kolom tautan (Navigasi / Jelajahi / Terhubung), dan baris bawah berisi copyright saja; tahun diisi otomatis. Tautan "Back to top" dan catatan "Angka pada halaman ini adalah contoh ilustratif." sengaja dihapus. Tombol melayang back-to-top tetap ada dan otomatis tersembunyi saat footer masuk viewport supaya tidak menimpa tautan.

## Animasi

- **AOS** (`aos@2.3.1`, lokal): reveal bertahap dengan `once: true`, duration 800 ms.
- **CSS keyframes**: formula typing, cell reveal, active-cell pulse, chart growth, toast, workflow completion, floating CV, morph 4 bentuk `border-radius` asimetris pada portrait (14 detik, berhenti saat di-hover), dan hover kartu.
- **Dialog**: klik kartu CV atau tombol "Buka CV" membuka `<dialog>` berisi PDF asli. Klik "View Details" pada proyek membuka dialog detail. Escape / klik di luar / tombol ✕ menutupnya dan scroll dikunci saat dialog terbuka.
- **Count-up**: angka KPI berjalan saat masuk viewport; langsung memakai angka akhir bila reduced-motion aktif.
- **Tidak ada lagi WebGL / canvas / tekstur uang** yang dimuat di halaman.

## Data yang dipakai dari CV

- Nama, tagline `Accounting | Finance Administration`, email, telepon, dan LinkedIn
- Foto profil (gambar JPEG yang tertanam di PDF CV)
- Ringkasan "Tentang saya"
- Dua pengalaman magang (RS Siloam Sriwijaya Palembang; Kantor Gubernur Sumatera Selatan) beserta poin-poinnya
- Kepanitiaan Accounting Gathering (23 November 2025, 86 peserta)
- Hard skills dan soft skills
- Mitra asuransi: PLN, Pertamina, AdMedika, Prudential

Angka pada spreadsheet, KPI, dan kartu proyek adalah **dummy ilustratif**, bukan hasil keuangan perusahaan nyata. Tidak ada perusahaan, tanggal, sertifikasi, atau tool yang direkayasa.

## Sumber logo trust

Semua logo disalin ke `assets/logos/` supaya halaman tetap berjalan lewat `file://` tanpa hotlink. Sumbernya:

| File | Sumber | Status |
| --- | --- | --- |
| `siloam.svg` | [Wikimedia Commons — Siloam Hospitals.svg](https://commons.wikimedia.org/wiki/File:Siloam_Hospitals.svg) | Public domain (PD-textlogo); merek milik PT Siloam International Hospitals Tbk. |
| `pln.svg` | [Wikimedia Commons — Logo PLN.svg](https://commons.wikimedia.org/wiki/File:Logo_PLN.svg) | Public domain (PD-textlogo); merek milik PLN. |
| `pertamina.svg` | [Wikimedia Commons — Pertamina Logo.svg](https://commons.wikimedia.org/wiki/File:Pertamina_Logo.svg) | Public domain (PD-textlogo); merek milik Pertamina. |
| `prudential.svg` | Situs resmi Prudential Indonesia, `content/dam/prudential-aem-common/header/Prudential-Logo.svg` | Aset header resmi; merek milik Prudential. |
| `admedika.png` | Situs resmi AdMedika, `storage/admedika/lib/setting/2026/05/admedika-main-logo-full-color0-1779164230.png` | Aset header/footer resmi; merek milik AdMedika. |
| `pemprov-sumsel.png` | Situs resmi Pemprov Sumsel, `uploads/site_icon_1785203304.png` | Ikon situs resmi; merek milik Pemprov Sumatera Selatan. |

Logo dipakai **hanya untuk identifikasi institusi yang disebut di CV**, bukan untuk menyatakan dukungan, sponsor, atau afiliasi. Hak merek tetap berada di pemilik masing-masing.

## Yang bisa disesuaikan

1. Foto profil: ganti file `assets/profile-anggun.jpg`.
2. Warna dan font: ubah token di bagian `:root` pada `styles.css`; untuk mode gelap, ubah blok `[data-theme="dark"]`.
3. Email tujuan form: `mailto:sptianianggun@gmail.com` di `script.js` dan tautan di `index.html`.
4. Data proyek: ubah objek `projects` di awal `script.js`.
5. Isi sheet Excel: ubah array `excelSheets` di `script.js` (header, baris, total, formula, dan tinggi chart per sheet).
6. Tools: edit langsung blok `#tools` di `index.html`.
7. KPI `Monthly overview`: ubah `data-target` pada `.count-up` di `index.html`.
8. Panel document control: edit blok `#fokus` di `index.html`.
9. Education & Certifications: buka tanda komentar di sekitar blok `#pendidikan` bila ingin dipakai lagi, lalu isi datanya.
