# Spesifikasi proteksi kontak anti-scraper — 29 Desember 2026

Versi untuk disalin ke Drive bila spesifikasi situs berubah.

## Tujuan

Mengurangi panen otomatis alamat surel dari HTML statis situs muhabduh.id, sambil tetap memungkinkan pengunjung manusia menyalin alamat, membuka aplikasi surel, dan mengirim formulir kontak.

## Perubahan

1. Data terstruktur JSON-LD `Person` tidak lagi memuat properti `email`. Properti `url`, `sameAs`, `affiliation`, dan properti lain tetap ada.
2. HTML SSR/prerender tidak memuat tautan `mailto:` ke alamat surel kerja, dan tidak menampilkan alamat itu sebagai teks biasa. Di beranda dan `/contact`, pengunjung menekan **Show email**, **Copy email**, atau kartu Email. Alamat baru disusun di JavaScript setelah klik, dari bagian-bagian terpisah.
3. Formulir **Send via email** tetap membuka aplikasi surel. URI `mailto:` disusun di JavaScript saat kirim.
4. `robots.txt` menambah `Disallow: /contact`. Baris `Allow: /`, `Disallow: /dashboard`, `Disallow: /api/`, dan `Sitemap: https://muhabduh.id/sitemap.xml` tetap.
5. Rute `/contact` mengirim `<meta name="robots" content="noindex, nofollow">`.

## Di luar cakupan

Berkas vCard `public/muhamad-abduh.vcf` tetap memuat surel karena itu unduhan kontak yang diminta pengunjung, bukan HTML halaman.

## Kriteria selesai

- `npm run content:check` dan `npm run build` lulus.
- HTML hasil bangun untuk `/` dan `/contact` tidak memuat alamat surel kerja, tidak memuat `mailto:` ke alamat itu, dan JSON-LD tidak memuat field `"email"`.
- Tombol tampilkan/salin surel dan formulir `/contact` berfungsi di peramban, tampilan desktop dan ponsel.
