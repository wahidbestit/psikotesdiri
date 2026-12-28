# Psikotes Diri & Konseling Online

Platform tes psikologi mandiri dan konseling online berbahasa Indonesia. Dibangun dengan Next.js 16 (App Router), React 19, TypeScript, dan Tailwind CSS v4.

## Menjalankan

Windows: klik dua kali `jalankan.bat` (memasang dependensi bila perlu, memilih port kosong, lalu membuka browser). Biarkan jendelanya terbuka selama memakai situs; jika server berhenti, penyebabnya tercatat di `logs/dev.log`.

Atau lewat terminal:

```bash
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

Akun demo:

| Email | Kata sandi |
| --- | --- |
| `demo@psikotesdiri.id` | `demo1234` |

Akun demo sudah berisi riwayat tes, progres, sesi terjadwal, dan pesanan.

## Fitur

- **Tes interaktif** — 4 instrumen (tingkat stres, burnout kerja, kecemasan, Big Five) dengan satu soal per layar, progress bar, skala Likert/pilihan ganda, dan mode anonim.
- **Hasil & laporan** — skor dihitung di server (termasuk reverse-scored item), ringkasan dimensi, rekomendasi aksi, dan kartu bagikan 1080×1350 via canvas/Web Share.
- **Paywall laporan** — hasil ringkas gratis; laporan lengkap dibuka lewat alur checkout demo (QRIS, e-wallet, bank, kartu — tidak ada data kartu yang dikirim).
- **Konseling** — direktori psikolog, profil, jadwal 14 hari dengan slot 50 menit, booking, dan riwayat sesi.
- **Akun** — daftar/masuk, klaim hasil anonim ke akun, dashboard progres (grafik per tes), riwayat, jadwal, pesanan, dan edit profil.
- **Konten** — artikel, halaman tentang/metodologi/privasi, komunitas (topik, balasan, like), halaman krisis.
- **SEO** — metadata per halaman, `sitemap.xml`, `robots.txt` (halaman privat di-disallow).

## Keamanan & privasi

- Kata sandi di-hash dengan scrypt.
- Jawaban tes disimpan terenkripsi AES-256-GCM.
- Sesi memakai cookie HttpOnly bertanda tangan HMAC.
- Hasil tidak pernah tampil publik; akses laporan divalidasi kepemilikannya di server.
- Mode anonim tersedia dan hasil anonim tidak dapat diklaim tanpa masuk.

Catatan: ini versi demo. Pembayaran disimulasikan dan data disimpan pada `data/db.json` lokal yang dibuat otomatis dari seed. Untuk produksi, ganti storage dengan database dan integrasikan payment gateway serta penyimpanan terenkripsi yang sesuai UU PDP.

## Struktur

```
src/app          halaman App Router + API routes
src/components   komponen UI, tes, checkout, komunitas
src/content      konten tes, artikel, psikolog
src/lib          db, auth, scoring, crypto, session, utils
data/db.json     database JSON lokal (auto-seed, tidak untuk produksi)
```

## Skrip

```bash
npm run dev       # server pengembangan
npm run build     # build produksi
npm run start     # jalankan hasil build
npm run lint      # ESLint
```
