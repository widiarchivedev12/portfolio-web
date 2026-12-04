# Rebrand total portfolio Widi Diky: desain

Status: menunggu persetujuan. Tanggal: 2026-12-04.

## Intent dan alasan

Portfolio saat ini (putih, aksen emerald, hero foto, section bertumpuk dengan grid kartu) terasa generik. Pemilik ingin **rebrand total**, dan sudah menegaskan bahwa mengganti warna dan font saja tidak cukup: struktur UI harus ikut berbeda dari versi lama.

Arahnya dinamai **"Belerang"**, berangkat dari Banyuwangi dan api biru Kawah Ijen. Kuning belerang menjadi satu-satunya aksen di atas navy. Mockup interaktif ada di artifact claude.ai (privat, milik pemilik); dokumen ini sengaja ditulis supaya bisa dikerjakan tanpa mockup itu.

## Goals

- Identitas visual baru: palet navy + kuning belerang, tipografi Bricolage Grotesque (judul) + Instrument Sans (isi) + JetBrains Mono (label/data).
- Struktur baru, bukan hanya kulit baru (lihat "Struktur").
- Light dan dark mode, keduanya dirancang, bukan hasil inversi.
- Responsif dari 390px sampai 1440px+.
- Konten tetap sumber aslinya: `lib/portfolio-data.ts`, data career, dan data tech stack yang sudah ada.

## Non-goals

- Tidak menambah konten baru (blog, CMS, i18n, halaman kontak/form).
- Tidak mengubah route: tetap `/` dan `/portfolio/[slug]`.
- Tidak mengubah isi metadata SEO, JSON-LD, Vercel Analytics, `SITE_URL`.
- Tidak menambah test runner.

## Anti-goals (dianggap gagal walau jalan)

- Hasil yang hanya terlihat seperti reskin dari layout lama (urutan hero → about → career → stack → grid kartu).
- Memakai biru bersama kuning. Pemilik sudah menolak kombinasi itu pada iterasi mockup pertama.
- Konten tersembunyi sampai di-scroll (opacity 0 menunggu observer), atau layout bergeser saat font dimuat.
- Teks aksen kuning di atas latar terang (kontras gagal).

## Constraints

- Next.js 16.2.7 dengan breaking changes. Sesuai `AGENTS.md`, baca dokumentasi di `node_modules/next/dist/docs/` sebelum menulis kode Next-spesifik (khususnya `01-app/03-api-reference/02-components/font.md` dan `image.md`).
- React 19.2, Tailwind v4 (config di CSS, tanpa `tailwind.config`), shadcn style `radix-lyra`, Biome (bukan ESLint/Prettier), package manager Bun.
- Light/dark lewat `next-themes` dengan class `dark` (sudah ada). Pertahankan.

## Pendekatan yang dipertimbangkan

1. **Reskin saja** (token + font, struktur tetap). Ditolak: persis keluhan pemilik.
2. **Rombak struktur di tempat** (dipilih): route, data, metadata, theme provider tetap; komponen section lama diganti satu per satu dengan komponen struktur baru. Risiko regresi kecil, SEO tetap utuh.
3. **Tulis ulang dari nol** (app baru). Ditolak: membuang wiring SEO/analytics yang sudah benar tanpa manfaat.

Keputusan turunan: aksen **kuning saja** (bukan biru+kuning); sidebar tetap di kiri alih-alih navbar atas.

## Desain

### Token warna

Kuning belerang `#E8DC3A` dan navy `#0C1620` konstan di kedua tema. Sisanya berubah:

| Token | Light | Dark |
|---|---|---|
| paper (background) | `#EDEFEA` | `#09111A` |
| ink (foreground) | `#0C1620` | `#E6EBE3` |
| mute | `#55616D` | `#98A5B2` |
| line (border) | `#C7CDC6` | `#22303F` |
| tint (card/muted) | `#E2E6DF` | `#111C28` |
| accent (teks/fokus) | `#0C1620` | `#E8DC3A` |

Aturan pemakaian kuning: blok sidebar, titik di logo, bar pekerjaan di timeline, baris aktif di indeks Work, garis bawah saat hover, tombol utama. Di mode terang kuning **tidak pernah** menjadi warna teks. Kontras terukur: mute di atas paper 5,6:1 (light) dan lebih dari 7:1 (dark); navy di atas kuning lebih dari 12:1.

Token ini dipetakan ke variabel shadcn yang sudah ada di `app/globals.css` (`--background`, `--foreground`, `--muted`, `--muted-foreground`, `--border`, `--primary` = kuning, `--primary-foreground` = navy, dst.) supaya komponen `ui/` tetap bekerja. Variabel `--chart-*` dan `--sidebar-*` bawaan shadcn: dipetakan ulang ke netral atau dibuang, bebas pilihan builder selama build tidak rusak.

### Tipografi

- Judul: **Bricolage Grotesque**, weight 800, lebar sempit lewat `font-variation-settings: 'wdth' 75`, tracking sekitar -0.035em.
- Isi: **Instrument Sans** (menggantikan DM Sans).
- Label/data: **JetBrains Mono**, uppercase kecil dengan letter-spacing 0.08em.
- Dimuat lewat `next/font/google`. Bricolage butuh `axes: ['wdth', 'opsz']`; **verifikasi** bahwa build menerimanya. Jika tidak, fallback: weight 800 tanpa sumbu `wdth` dan judul sedikit diperkecil.

### Struktur

**Shell (lg ke atas, ≥1024px):** dua kolom, sidebar 400px (kuning, `sticky top-0 h-dvh`) dan konten di kanan. Footer dan navbar lama dihapus; isinya pindah ke sidebar. Di bawah 1024px sidebar menjadi blok statis di atas konten, dan muncul tab bar tetap di bawah layar (Work, Career, Stack, GitHub) dengan padding safe-area.

**Sidebar beranda:** wordmark "Widi Diky" dua baris, satu kalimat peran, koordinat `8°13′S 114°22′E`, navigasi (Work, Experience, Stack), avatar, toggle tema, tautan GitHub/LinkedIn, hak cipta.

**Beranda, urutan konten kanan:**
1. Pembuka: satu paragraf pernyataan (menggantikan About dan hero) plus satu baris fakta mono.
2. **Work**: indeks proyek sebagai baris judul besar. Hover atau fokus keyboard pada baris memperbarui panel preview sticky di kanan (screenshot, deskripsi singkat, stack). Baris aktif berlatar kuning. Default aktif: proyek pertama. Di bawah 1024px panel preview disembunyikan dan baris menampilkan thumbnail.
3. **Experience**: grafik garis waktu berskala bulan, Sep 2020 sampai Sep 2026. Satu baris per entri: label (jenis, judul, organisasi) di kiri, track dengan bar di kanan, lalu periode dan deskripsi. Pekerjaan = bar kuning, pendidikan = bar `tint`, penghargaan = penanda pendek berwarna ink. Garis vertikal per tahun. Track bersifat dekoratif (`aria-hidden`); periode dan deskripsi tertulis membawa informasinya. Angka sorotan "26,000+ gambar, sekitar 34% lebih kecil" ditampilkan besar di bawahnya.
4. **Stack**: matriks kolom (garis atas tebal, label mono, daftar vertikal). Memakai kategori yang sudah ada di kode (Frontend, Mobile, Backend, Database & ORM, AI / LLM, CMS, Tools) plus satu sel "Lately" (headless WordPress, RAG). Bola tag 3D dan ikon simple-icons tidak dipakai lagi.
5. **Contact**: dua tautan besar GitHub dan LinkedIn.

**Halaman detail `/portfolio/[slug]`:** sidebar yang sama tetapi isinya khusus proyek: tautan kembali, jenis proyek, judul sangat besar, chip stack, tombol GitHub dan/atau Live Site. Kanan: deskripsi sebagai pernyataan, lalu screenshot bertumpuk selebar kolom, tiap gambar diberi label "Screen N of M", lalu tautan Previous/Next dengan urutan `PORTFOLIOS`. `generateStaticParams` dan `generateMetadata` tidak berubah.

### Data

Tambahkan ke `PortfolioItem`: `kind: string` (mis. "AI · Web", "PWA", "Android") dan `summary: string` (satu kalimat untuk indeks dan preview). `description` panjang tetap untuk halaman detail. Teks `kind` dan `summary` mengikuti mockup (lampiran). Urutan `PORTFOLIOS` juga disesuaikan dengan urutan lampiran (proyek AI unggulan di depan), karena indeks dan Previous/Next mengikutinya. Data career dan tech stack dipindah dari komponen ke `lib/` (career dengan `start`/`end` berformat `YYYY-MM` agar posisi bar dihitung, bukan ditulis tangan).

### Gerak

Konten selalu terlihat saat load. `SectionAnimate` dan animasi masuk-saat-scroll dihapus. Gerak yang tersisa: transisi singkat pada preview dan hover garis bawah, keduanya dimatikan saat `prefers-reduced-motion`. Jika `framer-motion` tak lagi dipakai, hapus dari dependensi.

### Aksesibilitas

Semua baris indeks adalah `<a>` sungguhan; fokus keyboard memicu preview yang sama dengan hover. Indikator fokus terlihat di kedua tema. Status aktif tidak hanya lewat warna (latar kuning + teks navy berubah). Toggle tema punya `aria-label`. Gambar punya alt.

### SEO dan aset

Metadata, JSON-LD, dan Analytics tidak diubah. `/bg.webp` tidak lagi dipakai di UI tetapi masih jadi gambar Open Graph; mengganti OG image di luar cakupan (lihat pertanyaan terbuka).

## Verifikasi

Tidak ada test runner, jadi bukti berupa: `bun run lint` bersih, `bun run build` sukses (termasuk pengunduhan font dan semua halaman statis proyek), lalu pemeriksaan visual di 1440, 820, dan 390px pada tema terang dan gelap: beranda, satu halaman detail, hover/fokus indeks, tanpa scroll horizontal, tanpa teks terpotong.

## Diserahkan ke builder

Nilai spasi dan ukuran font persis (mockup menjadi acuan), durasi dan easing transisi, apakah preview merender semua gambar bertumpuk atau hanya yang aktif, pemetaan variabel `--chart-*`/`--sidebar-*`, dan penghapusan dependensi yang tak terpakai (`TagCloud` tidak diimpor di mana pun; `simple-icons` dan `framer-motion` setelah komponen lama dihapus).

## Pertanyaan terbuka untuk pemilik

1. Open Graph image: tetap `bg.webp` untuk sementara, atau dibuatkan gambar baru bertema Belerang nanti?
2. Label screenshot di halaman detail: "Screen N of M" generik (pilihan saya), atau caption khusus per gambar yang kamu tulis sendiri?

## Lampiran: teks `kind` dan `summary` dari mockup

| Slug | kind | summary |
|---|---|---|
| pasalin | AI · Web | AI assistant that answers questions about Indonesian regulations. Every answer is cited to the article it came from. |
| patungin | Web | Split bills and group dues with automatic debt optimization. Guest members need no account. |
| rujukin | AI · Web | Upload PDF journals, ask in any language, get answers cited to the page. |
| job-hunt-hub | Web | Pulls listings from Gmail alerts and Careerjet, scores them, tracks every application. |
| fiokana | PWA | Offline-first kana practice that validates stroke order and direction as you write. |
| stockers | Android | Offline stock opname for a roastery, with Excel export and full backup and restore. |
| banana88trans | Web · Client | Booking site for a Banyuwangi car rental and tour company, on headless WordPress. |
