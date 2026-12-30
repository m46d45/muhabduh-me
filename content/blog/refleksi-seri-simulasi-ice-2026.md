---
title: "Sudah Cukupkah Pengetahuan Operasi Konstruksi Diarusutamakan di Indonesia?"
description: "Refleksi akhir tahun 2026 (plus dan delta) dari Seri Simulasi Konstruksi Ramping ICE Center ITB menuju siklus rutin tahunan 2027."
date: "2026-12-30"
author: "Muhamad Abduh"
ogImage: "/blog/refleksi-seri-simulasi-ice-2026/sosmed_refleksi_ice_2026_1x1.jpg"
topics:
  - lean
  - pendidikan
tools:
  - parade-tim-kerja
  - siklops
  - neo-cyclone
  - siapkerja-lps
  - rusun-takt
  - mp2k
---

Refleksi akhir tahun 2026 (*plus* dan *delta*) dari Seri Simulasi Konstruksi Ramping ICE Center ITB menuju siklus rutin tahunan 2027

*Oleh Muhamad Abduh*

![Sketsa pensil grafit minimalis berupa satu jalur berliku yang menghubungkan enam adegan simulasi secara berurutan: lima pekerja yang saling mengoper pekerjaan, ekskavator yang memuat truk, tangan yang menggambar jaringan lingkaran dan kotak, papan rencana mingguan dengan mandor, rangka rumah susun tiga lantai, serta tumpukan beton pracetak dengan truk pemasok, berakhir pada sebuah bangunan sederhana yang telah selesai](/blog/refleksi-seri-simulasi-ice-2026/hero_refleksi_ice_2026_16x9.webp)

*Pengetahuan operasi konstruksi seharusnya tidak berhenti di ruang kuliah; simulasi terbuka menjadi salah satu cara menjangkau masyarakat luas secara bertahap dan berkelanjutan.*

## 1. Mengapa pengetahuan operasi konstruksi perlu diarusutamakan?

Selama ini, pendidikan dan pelatihan manajemen konstruksi di Indonesia umumnya diajarkan dari sisi pemilik proyek (*owner side* atau *demand side*), yaitu manajemen proyek yang berfokus pada kebutuhan, pengadaan, kontrak, serta pemantauan jadwal dan biaya, padahal bangunan dan infrastruktur secara fisik dikerjakan oleh sisi penyedia (*supply side*) yang menjalankan produksi di lapangan dan memerlukan pengetahuan manajemen produksi yang berbeda (Shenoy & Zabelle, 2016; Zabelle, 2024). Dalam kerangka *Transformation–Flow–Value* (TFV) yang dirumuskan Koskela (2000), di lapis produksi itulah nilai bagi pemilik proyek dan masyarakat diwujudkan, tempat kru, alat berat, material, metode kerja, dan informasi bertemu setiap hari (Halpin & Riggs, 1992; Oglesby, Parker, & Howell, 1989), sekaligus tempat sebagian besar pemborosan, terutama pemborosan non-fisik, terjadi. Selama perilaku sistem produksi seperti variabilitas, kapasitas, antrean, dan aliran kerja belum dipahami (Hopp & Spearman, 2011; Pound, Bell, & Spearman, 2014; Spearman, Bell, & Pound, 2026), keterlambatan, pembengkakan biaya, serta masalah mutu dan keselamatan akan terus berulang, sementara literatur berbahasa Indonesia yang membahasnya secara sistematis masih terbatas (Abduh, 2024; Abduh, rencana terbit 2027).

Karena itu, jawaban jujur saya atas pertanyaan pada judul tulisan ini adalah **belum cukup**. Sebagai Guru Besar bidang Manajemen Operasi Konstruksi di Institut Teknologi Bandung, saya merasa berkewajiban ikut membagikan pengetahuan ini secara terbuka, karena pengetahuan tidak semestinya hanya dinikmati mahasiswa ITB sementara banyak praktisi membutuhkannya sehari-hari. Pada 2026, kewajiban itu saya jalankan melalui Seri Simulasi Konstruksi Ramping yang gratis bersama ICE Center ITB, FTSL ITB, dan IAMKRI, sebagai pintu masuk menuju pelatihan lanjutan atau program eksekutif yang lebih mendalam.

## 2. Enam simulasi 2026: apa yang diajarkan dan bagaimana saling berkaitan

Sepanjang 2026, kami mengembangkan enam aplikasi simulasi berbasis peramban yang dapat dipakai tanpa instalasi, dan keenamnya disusun sebagai satu rangkaian belajar yang bergerak dari satu operasi di lapangan menuju sistem produksi proyek secara utuh. Setiap aplikasi mengajarkan satu gagasan pokok, sedangkan gagasan itu menjadi dasar bagi aplikasi berikutnya, sehingga peserta yang mengikuti seluruh rangkaian diharapkan memperoleh gambaran yang runtut tentang cara merancang dan mengendalikan produksi konstruksi.

| Seri | Aplikasi | Pokok yang diajarkan |
|---|---|---|
| 01 | [Parade Tim Kerja](https://parade-tim-kerja.vercel.app) | Pengaruh variabilitas, ukuran *batch*, dan pekerjaan dalam proses (*work in process*, WIP) terhadap aliran kerja lima tim berurutan, dibaca melalui *Line of Balance* |
| 02 | [SiklOps](https://siklops.vercel.app) | Simulasi kejadian diskret untuk operasi siklik yang sudah baku, misalnya kecukupan jumlah truk untuk satu ekskavator, dengan cara memprediksi lalu mengubah satu keputusan |
| 03 | [Neo-CYCLONE](https://neo-cyclone.vercel.app) | Perancangan operasi yang belum baku dengan pemodelan CYCLONE berbantuan AI, sementara peserta tetap bertanggung jawab memeriksa logika modelnya |
| 04 | [SiapKerja!](https://siapkerja-lps.vercel.app) | Perencanaan dan komitmen kerja dengan *Last Planner System* pada pembangunan rumah tipe 36 oleh kontraktor kecil |
| 05 | [Rusun Takt](https://rusun-takt.vercel.app) | Perencanaan berbasis takt pada rumah susun tiga lantai dengan tujuh tim kerja, termasuk perbandingan sistem dorong (*push*) dan tepat waktu (*just-in-time*, JIT) serta pengaruh waktu curing |
| 06 | [MP2K](https://mp2k.vercel.app) | Sains operasi untuk sistem produksi multimoda (di lokasi, dekat lokasi, dan pemasok jauh) dengan Hukum Little, persamaan Kingman, dan CONWIP |

Rangkaian ini dimulai dari *Parade Tim Kerja*, yang mengembangkan gagasan permainan parade (Tommelein, Riley, & Howell, 1999) untuk memperlihatkan bahwa kapasitas rata-rata yang sama belum tentu menghasilkan durasi yang sama apabila aliran kerja antartim bervariasi. Setelah memahami variabilitas dan aliran, peserta masuk ke lapis satu operasi melalui *SiklOps* untuk operasi siklik yang sudah baku dan *Neo-CYCLONE* untuk operasi yang perlu dirancang sendiri, keduanya berakar pada tradisi pemodelan operasi konstruksi (Halpin & Riggs, 1992). Rangkaian kemudian naik ke lapis perencanaan dan pengendalian lintas tim, yaitu *SiapKerja!* untuk menjaga keandalan janji kerja mingguan (Ballard, 2000) dan *Rusun Takt* untuk menata aliran pekerjaan antarlokasi dengan irama yang sama. Sesi terakhir, *MP2K*, merangkum seluruh rangkaian ke dalam sains operasi, sehingga hubungan antara variabilitas, kapasitas, WIP, dan laju keluaran (*throughput*) yang dialami peserta sejak sesi pertama dapat dijelaskan secara kuantitatif (Hopp & Spearman, 2011; Spearman, Bell, & Pound, 2026).

## 3. Semangat *plus* dan *delta*: Seri Simulasi Konstruksi Ramping 2026 dalam Angka

Dalam filosofi konstruksi ramping (Do, 2024), refleksi akhir tahun seperti ini adalah wujud nyata dari perbaikan berkelanjutan (*continuous improvement*). Kita tidak cukup hanya merayakan apa yang sudah baik (*plus*), tetapi juga wajib melihat secara jujur apa kekurangannya dan ruang perbaikannya (*delta*) agar kinerja kita terus meningkat dari waktu ke waktu.

Keenam simulasi tersebut kami sampaikan sepanjang September hingga Desember 2026 dalam enam sesi daring terbuka dan gratis setiap Sabtu pagi pukul 08.00 hingga 09.30 WIB. Sebagai bentuk keterbukaan sekaligus bahan belajar bersama, berikut ringkasan **Seri Simulasi Konstruksi Ramping 2026 dalam Angka** yang disajikan sepenuhnya sebagai agregat anonim tanpa data pribadi peserta:

![Kartu ringkasan Seri Simulasi Konstruksi Ramping 2026 dalam Angka](/blog/refleksi-seri-simulasi-ice-2026/seri_ice_2026_dalam_angka_publik.png)

*Ringkasan enam sesi Seri Simulasi Konstruksi Ramping ICE Center ITB tahun 2026 dalam angka agregat anonim.*

- **6 sesi daring gratis (90 menit per sesi)** sepanjang September hingga Desember 2026 melalui ICE Center ITB bersama FTSL ITB dan IAMKRI, memakai **6 aplikasi simulasi berbasis peramban** tanpa instalasi.
- **259 respons evaluasi** dari **155 peserta unik** lintas sesi (rata-rata **1,67 sesi** per orang, mencerminkan pola peserta yang memilih topik sesuai kebutuhan).
- **233 pasangan tes (*pre-test* dan *post-test*):** rata-rata skor naik pada seluruh **6 dari 6 sesi** dengan kenaikan antara +0,75 hingga +1,66 pada skala 0 sampai 10 (134 pasangan naik atau 57,5 persen, 77 tetap atau 33,0 persen, dan 22 turun atau 9,4 persen).
- **4,73 dari 5,00** penilaian program keseluruhan (253 dari 259 respons memberi skor 4 atau 5; pemateri 4,74, materi 4,71, dan kemudahan akses atau platform 4,70).
- **4,22 dari 5,00** minat terhadap sesi lanjutan berbayar, yang relatif paling rendah dibandingkan indikator lainnya pada setiap sesi (rentang 4,00 hingga 4,60), menunjukkan bahwa jalur pengabdian gratis memang masih sangat dibutuhkan sebagai pintu masuk pertama sebelum peserta siap melangkah ke pelatihan eksekutif yang lebih mendalam.
- **9 sesi rutin direncanakan untuk 2027** (bulanan Februari hingga Juni dan Agustus hingga November, dengan jeda Januari, Juli saat IGLC, serta Desember).

Data per sesi ditampilkan pada tabel dan grafik empat panel berikut. Perlu saya sampaikan secara terbuka bahwa angka ini bersifat deskriptif karena tingkat kesulitan soal berbeda antarseri, tidak ada kelompok pembanding, serta data pendaftaran akhir dan kehadiran aktual pada Seri 02 hingga 06 belum tercatat secara seragam.

| Seri | Aplikasi Simulasi | Tanggal (2026) | Tes Berpasangan (*n*) | Rata-Rata *Pre* → *Post* (Skala 0–10) | Evaluasi (*n*) | Skor Program (1–5) | Minat Sesi Berbayar (1–5) |
|---|---|---|---:|---|---:|---:|---:|
| 01 | Parade Tim Kerja | 19 September | 80 | 6,83 → 8,49 (+1,66) | 106 | 4,69 | 4,04 |
| 02 | SiklOps | 17 Oktober | 33 | 8,55 → 9,45 (+0,90) | 29 | 4,72 | 4,17 |
| 03 | Neo-CYCLONE | 31 Oktober | 30 | 8,47 → 9,60 (+1,13) | 35 | 4,83 | 4,60 |
| 04 | SiapKerja! | 14 November | 64 | 8,97 → 9,72 (+0,75) | 61 | 4,70 | 4,36 |
| 05 | Rusun Takt | 5 Desember | 13 | 7,85 → 9,00 (+1,15) | 16 | 4,88 | 4,31 |
| 06 | MP2K | 19 Desember | 13 | 6,77 → 7,77 (+1,00) | 12 | 4,75 | 4,00 |
| **Agregat** | **6 seri** | **Sep–Des 2026** | **233 pasangan** | **Naik di seluruh 6 seri** | **259 respons (155 peserta unik)** | **4,73** | **4,22** |

![Grafik empat panel statistik agregat anonim Seri Simulasi Konstruksi Ramping ICE Center ITB tahun 2026](/blog/refleksi-seri-simulasi-ice-2026/grafik_statistik_seri_ice_2026_publik.png)

*Ringkasan statistik agregat anonim enam sesi Seri Simulasi Konstruksi Ramping ICE Center ITB (September hingga Desember 2026), disajikan secara deskriptif sebagai dasar evaluasi plus dan delta menuju 2027.*

![Grafik rata-rata skor pre-test dan post-test berpasangan pada enam sesi Seri Simulasi ICE 2026](/blog/refleksi-seri-simulasi-ice-2026/01_pre_post_berpasangan_ice_2026_publik.png)

*Rata-rata skor pre-test dan post-test berpasangan pada keenam sesi Seri Simulasi ICE 2026, yang meningkat pada seluruh sesi (233 pasangan tes, skala 0 sampai 10).*

![Grafik profil evaluasi peserta untuk enam indikator pada Seri Simulasi ICE 2026](/blog/refleksi-seri-simulasi-ice-2026/02_profil_evaluasi_ice_2026_publik.png)

*Profil evaluasi peserta pada enam indikator penilaian Seri Simulasi ICE 2026 beserta rentang minimum dan maksimum antarseri (259 respons evaluasi, skala 1 sampai 5).*

## 4. Membedah *delta*: tiga pelajaran jujur dari ruang simulasi

Dari sisi **plus**, simulasi berbasis peramban terbukti membuat konsep operasi konstruksi terasa lebih nyata dan berhasil menaikkan rata-rata skor pemahaman pada keenam sesi. Namun dari sisi **delta**, ada tiga hal mendasar yang justru menjadi pekerjaan rumah terbesar kami untuk tahun 2027.

Pertama, simulasi daring sembilan puluh menit baru berfungsi sebagai pemantik awal untuk menggeser intuisi, sehingga miskonsepsi inti belum otomatis hilang dalam satu pertemuan singkat. Pada *Parade Tim Kerja*, sekitar 29,2 persen responden formulir pascasesi (21 dari 72 responden) tetap menyetujui anggapan bahwa kapasitas rata-rata yang sama pasti menghasilkan durasi proyek yang sama, padahal simulasi *Parade of Trades* baru saja memperlihatkan bagaimana variabilitas menumpuk waktu tunggu dari hulu ke hilir (Tommelein, Riley, & Howell, 1999). Pola serupa muncul pada *SiklOps* ketika sebagian responden belum sempat menjalankan seluruh kasus tambahan dan sepertiga responden pasca belum menyimpulkan kecukupan armada secara tepat, serta pada *SiapKerja!* ketika sekitar separuh responden pasca masih keliru memaknai konsep *pull* dan *Percent Plan Complete* (PPC) dalam *Last Planner System* (Ballard, 2000). Miskonsepsi juga terlihat pada *Rusun Takt* terkait sumber waktu tunggu selama masa perawatan beton (*curing*), hingga puncak terbesarnya pada *MP2K* ketika 11 dari 13 peserta *post-test* masih keliru menjawab soal Hukum Little tentang penggandaan pekerjaan dalam proses (*work in process*, WIP) pada laju keluaran (*throughput*) tetap. Di saat yang sama, skor awal *pre-test* pada Seri 02 hingga 04 sudah berada di kisaran 8,47 hingga 8,97 sehingga daya beda soal menyempit.

![Grafik persentase miskonsepsi inti yang masih bertahan pascasesi lintas Seri Simulasi ICE 2026](/blog/refleksi-seri-simulasi-ice-2026/03_miskonsepsi_pascasesi_ice_2026_publik.png)

*Persentase miskonsepsi konsep inti yang masih bertahan pascasesi lintas seri, menjadi dasar penambahan alokasi waktu debrief khusus pada tahun 2027.*

Kedua, pola naik-turun jumlah peserta menunjukkan dengan jelas betapa **pengetahuan operasi konstruksi memang belum menjadi kosakata yang akrab di industri kita**. Dari 259 respons evaluasi sepanjang enam seri, terdapat 155 peserta unik lintas sesi, yang berarti mayoritas peserta memilih topik secara terpisah (*a la carte*). Setelah 80 pasangan tes pada sesi pembuka *Parade Tim Kerja* dan sempat turun pada *SiklOps* (33) serta *Neo-CYCLONE* (30), partisipasi justru melonjak dua kali lipat pada *SiapKerja!* (64 pasangan) sebelum turun tajam pada *Rusun Takt* (13) dan *MP2K* (13) di bulan Desember. Meski keterbatasan data 2026 belum memungkinkan kami memisahkan secara mutlak pengaruh kalender akhir tahun, intensitas promosi, dan daya tarik topik, pola ini menguatkan dugaan kuat bahwa keakraban istilah dan judul sangat memengaruhi minat awal. Istilah teknis seperti *WIP*, *takt*, dan *pull* masih terasa asing bila langsung dipasang di depan, sedangkan judul berbahasa Indonesia yang dekat dengan keseharian proyek jauh lebih mudah mengundang praktisi masuk ke ruang belajar.

Ketiga, selama empat bulan pelaksanaan kami juga belajar bahwa tanpa pengantar teori singkat di awal, peserta mudah kehilangan arah ketika langsung dihadapkan pada layar simulasi. Format baku sembilan puluh menit untuk tahun 2027 akan kami perbaiki agar berfokus pada satu kasus inti saja, dimulai dengan tes konsep diagnostik (tanpa menanyakan letak tombol atau antarmuka aplikasi), teori ringkas dan satu prediksi wajib sebelum menjalankan simulasi, praktik terpandu satu kasus inti, delapan belas menit pembahasan khusus (*debrief*) untuk mematahkan miskonsepsi, serta tes konsep penutup. Kasus-kasus tambahan akan dipindahkan menjadi lembar latihan mandiri satu halaman yang disertai glosarium singkat agar peserta dapat terus berlatih di luar kelas.

## 5. Menanggapi permintaan topik populer (BIM, AI, dan K3) dari sudut pandang yang tidak biasa

Salah satu temuan menarik pada kolom saran evaluasi peserta adalah tiga topik lanjutan yang paling sering diminta, yaitu *Building Information Modeling* (BIM) sebanyak 15 respons, kecerdasan buatan (AI) sebanyak 10 respons, dan keselamatan serta kesehatan kerja (K3) sebanyak 8 respons. Jujur saja, reaksi pertama saya saat melihat daftar itu adalah sedikit tersenyum: ketiga topik tersebut sudah sangat ramai dibahas di banyak seminar dan pelatihan komersial, sehingga rasanya tidak ada gunanya jika saya sekadar mengulang pembahasan arus utama yang sama.

![Grafik tiga topik lanjutan yang paling banyak diminta peserta untuk siklus 2027: BIM, AI, dan K3](/blog/refleksi-seri-simulasi-ice-2026/04_topik_diminta_2027_ice_2026_publik.png)

*Tiga topik lanjutan yang paling sering disebut peserta pada kolom rekomendasi evaluasi 2026 (BIM, AI, dan K3).*

Namun setelah direnungkan bersama tim, justru di situlah letak peluang untuk menghadirkan sudut pandang yang berbeda dan tidak *mainstream*. Alih-alih membahas pelatihan perangkat lunak, kiat *prompting*, atau daftar periksa kepatuhan administratif, ketiganya dapat dibedah melalui kacamata **sistem produksi dan konstruksi ramping**:

- **BIM dan konstruksi ramping:** saya melihat hubungan keduanya secara sederhana namun mendasar, yaitu **BIM adalah *tools* (alat bantu), sedangkan konstruksi ramping adalah cara *delivery* (penyelenggaraan produksi)**. Tanpa membenahi cara kerja, aliran informasi, dan koordinasi antar-kru di proyek, pemakaian perangkat lunak BIM secanggih apa pun tetap berisiko menyisakan antrean dan pemborosan non-fisik, sebagaimana ditegaskan dalam kajian interaksi BIM dan konstruksi ramping (Sacks, Koskela, Dave, & Owen, 2010).
- **K3 sebagai budaya dan konstrain produksi:** praktik K3 di banyak proyek konstruksi kita hari ini terasa masih sangat administratif dan sering berjalan seperti peran polisi yang datang memeriksa kepatuhan dari luar pekerjaan. Padahal keselamatan seharusnya dibangun sebagai budaya kerja, dan cara yang paling nyata adalah menerapkan K3 langsung di dalam praktik produksi sehari-hari (mulai dari perencanaan, eksekusi, sampai pengendalian) dengan memperlakukan keselamatan sebagai **konstrain** yang wajib diselesaikan sebelum pekerjaan dijalankan, sebagaimana prinsip penyaringan konstrain dalam *Last Planner System* (Ballard, 2000), integrasi perencanaan keselamatan dan produksi (Saurin, Formoso, & Guimarães, 2004), serta kerangka produksi konstruksi ramping (Koskela, 2000).
- **AI dalam batas berpikir operasional:** sebagaimana sudah cukup sering saya tulis pada kesempatan lain, AI bermanfaat mempercepat pemodelan dan pengujian skenario operasi, tetapi tetap menuntut penguasaan substansi serta verifikasi manusia agar kita tidak sekadar memproduksi kekeliruan secara lebih cepat.

Khusus mengenai sudut pandang tidak *mainstream* pada BIM dan K3 tersebut, saya berencana menuliskannya secara lebih mendalam pada artikel tersendiri di kesempatan berikutnya, karena topik AI sendiri sudah cukup banyak saya bahas sebelumnya.

## 6. Rencana sembilan sesi tahunan 2027: urutan belajar bertahap dan judul yang akrab

Berbekal seluruh evaluasi *plus* dan *delta* tahun 2026, kami merencanakan Seri Simulasi ICE menjadi program rutin tahunan berbasis pengabdian kepada masyarakat mulai tahun 2027 dengan jadwal satu kali setiap bulan. Belajar dari sepinya partisipasi di akhir tahun serta menyelaraskan ritme dengan agenda komunitas konstruksi ramping internasional, kami menyisihkan tiga bulan jeda (Januari, Juli saat konferensi *International Group for Lean Construction* atau IGLC 35, dan Desember) sehingga tersisa **sembilan sesi efektif** pada Februari hingga Juni dan Agustus hingga November.

Urutan sembilan sesi ini disusun sengaja secara bertahap agar peserta melihat bahwa konstruksi ramping adalah rangkaian berpikir sistem yang saling menopang, bukan sekadar kumpulan istilah atau perangkat lunak yang langsung dipasang. Peserta diajak memahami dampak variabilitas lebih dahulu, lalu menata keseimbangan operasi dan menstabilkan rencana kerja lapangan (termasuk menempatkan K3 sebagai konstrain), baru kemudian masuk ke pemetaan aliran nilai (*SimVSM*), perancangan irama kerja (*Takt*), pengendalian sistem produksi multimoda (*MP2K*), dan ditutup dengan pemilihan metode dari penyebab utama persoalan lapangan. Selain itu, setiap judul utama kini dibuat singkat, tegas, dan **selalu memuat frasa *Operasi Konstruksi* atau *Proyek Konstruksi*** agar masyarakat awam langsung mengenali bidangnya tanpa tertukar dengan manufaktur atau layanan kesehatan, sedangkan kalimat konteks dan nama aplikasinya diletakkan sebagai subjudul.

| Sesi | Bulan 2027 | Judul Utama | Subjudul (Konteks, Manfaat, & Aplikasi) |
|---|---|---|---|
| 1 | Februari | **Dampak Variabilitas dalam Aliran Kerja Operasi Konstruksi** | Mengapa proyek sering terlambat padahal kapasitas rata-rata setiap tim sudah cukup? *(Parade Tim Kerja)* |
| 2 | Maret *(di luar pekan Lebaran)* | **Keseimbangan Kapasitas pada Operasi Konstruksi Siklik** | Menentukan jumlah alat berat dan truk agar pekerjaan lapangan tidak saling mengantre *(SiklOps)* |
| 3 | April | **Perancangan Model Operasi Konstruksi Non-Standar dengan AI** | Merancang sendiri simulasi operasi proyek yang unik sambil memverifikasi logikanya *(Neo-CYCLONE)* |
| 4 | Mei | **Pengendalian Konstrain Rencana Kerja Mingguan pada Proyek Konstruksi** | Menyiapkan syarat kerja di lapangan, termasuk K3 sebagai konstrain, sebelum eksekusi dimulai *(SiapKerja!)* |
| 5 | Juni | **Pemetaan Aliran Nilai dan Pemborosan pada Operasi Konstruksi** | Menemukan sumber waktu tunggu, antrean, dan pemborosan non-fisik pada rantai kerja proyek *(SimVSM Konstruksi)* |
| 6 | Agustus *(usai jeda Juli/IGLC 35)* | **Perbandingan Sistem Dorong dan Tepat Waktu pada Proyek Konstruksi Berulang** | Mengurangi waktu tunggu antar-kru tanpa menambah durasi pada proyek gedung bertingkat *(Rusun Takt)* |
| 7 | September | **Perancangan Irama Kerja Proyek Konstruksi Berulang dengan Penjadwalan Takt** | Menyusun dan menguji ritme kerja antar-kru agar aliran lintas zona berjalan seirama *(Takt Sim)* |
| 8 | Oktober | **Pengendalian Tumpukan Pekerjaan dan Pasokan pada Proyek Konstruksi** | Mengapa menumpuk pekerjaan justru memperlambat proyek serta dampaknya pada biaya *(MP2K)* |
| 9 | November | **Diagnosis Masalah Produksi dan Pemilihan Metode Ramping pada Proyek Konstruksi** | Memilih pendekatan konstruksi ramping yang tepat dari penyebab utama persoalan lapangan *(LC Method Selector / Klinik Kasus Integrasi)* |

Selain perbaikan format dan judul, mulai sesi pertama tahun 2027 kami juga akan merapikan pencatatan data evaluasi dan riset secara terpisah tanpa menyimpan data pribadi di dataset analisis, dilengkapi jajak pendapat singkat satu bulan setelah sesi untuk melihat apakah peserta benar-benar kembali memanfaatkan simulasi di proyek atau kelas mereka.

## 7. Apresiasi untuk ICE Center ITB dan IAMKRI, serta ajakan menggaungkan bersama

Upaya menyebarkan pengetahuan operasi konstruksi di luar ruang kuliah tentu tidak akan pernah berhasil jika saya berjalan sendirian. Saya menyampaikan apresiasi dan terima kasih yang tulus kepada **ICE Center ITB** (Direktorat Pendidikan Profesional Berkelanjutan ITB) beserta seluruh tim pengelolanya yang telah menyediakan platform belajar terbuka, menjaga enam sesi gratis ini berjalan rapi sepanjang September hingga Desember 2026, serta mendukung jembatan menuju program pelatihan lanjutan dan eksekutif yang lebih mendalam. Ucapan terima kasih yang sama tulusnya saya sampaikan kepada **IAMKRI** (Ikatan Ahli Manajemen Konstruksi Ramping Indonesia) sebagai mitra asosiasi profesi yang ikut menyebarluaskan kegiatan, membawa persoalan nyata lapangan ke ruang diskusi, dan terus menjaga percakapan mengenai konstruksi ramping di Indonesia tetap hidup. Terima kasih pula kepada seluruh peserta yang telah meluangkan Sabtu pagi bersama kami.

Menutup tahun 2026, keyakinan saya justru semakin jelas: jika hari ini pengetahuan mengenai operasi dan produksi konstruksi masih terasa belum cukup diarusutamakan, maka jawabannya bukan berhenti, melainkan terus menggaungkannya secara sabar dan konsisten di berbagai forum, mulai dari kuliah umum di YouTube, simulasi bulanan terbuka, ruang kelas, hingga pelatihan profesional bersama kampus dan asosiasi. Semoga suatu saat cara berpikir produksi tidak lagi terdengar asing, melainkan menjadi hal biasa dalam praktik konstruksi di Indonesia. Sampai bertemu kembali pada siklus baru di tahun 2027.

## Daftar Bacaan

- Abduh, M. (2024). *Manajemen Operasi Konstruksi untuk Peningkatan Kinerja Proyek Konstruksi di Indonesia* [Orasi Ilmiah Guru Besar Institut Teknologi Bandung, 16 Maret 2024]. Bandung: ITB Press.
- Abduh, M. (rencana terbit 2027). *Operasi Konstruksi: Merancang dan Mengendalikan Sistem Produksi Proyek* [Draf naskah]. Bandung: ITB Press.
- Ballard, H. G. (2000). *The Last Planner System of Production Control* [Disertasi doktor, University of Birmingham]. https://bham-theses.eprints-hosting.org/id/eprint/4789/
- Do, D. (2024). *Seni dan Filosofi Konstruksi Ramping* (terj. M. Abduh).
- Halpin, D. W., & Riggs, L. S. (1992). *Planning and Analysis of Construction Operations*. New York: John Wiley & Sons.
- Hopp, W. J., & Spearman, M. L. (2011). *Factory Physics* (ed. ke-3). Long Grove, IL: Waveland Press.
- Koskela, L. (2000). *An Exploration Towards a Production Theory and Its Application to Construction* (VTT Publications 408). Espoo: Technical Research Centre of Finland.
- Oglesby, C. H., Parker, H. W., & Howell, G. A. (1989). *Productivity Improvement in Construction*. New York: McGraw-Hill.
- Pound, E. S., Bell, J. H., & Spearman, M. L. (2014). *Factory Physics for Managers*. McGraw-Hill Education.
- Sacks, R., Koskela, L., Dave, B. A., & Owen, R. (2010). Interaction of Lean and Building Information Modeling in Construction. *Journal of Construction Engineering and Management*, 136(9), 968–980. https://doi.org/10.1061/(ASCE)CO.1943-7862.0000203
- Saurin, T. A., Formoso, C. T., & Guimarães, L. B. M. (2004). Safety and production: an integrated planning and control model. *Construction Management and Economics*, 22(2), 159–169. https://doi.org/10.1080/0144619042000201367
- Shenoy, R. G., & Zabelle, T. R. (2016). New Era of Project Delivery — Project as Production System. *Journal of Project Production Management*, Vol. 1. https://projectproduction.org/journal/new-era-of-project-delivery-project-as-production-system/
- Spearman, M. L., Bell, J. H., & Pound, E. S. (2026). *Operations Science Applied*. Plainfield, IL: Hercher Publishing Inc.
- Tommelein, I. D., Riley, D. R., & Howell, G. A. (1999). Parade Game: Impact of work flow variability on trade performance. *Journal of Construction Engineering and Management*, 125(5), 304–310. https://doi.org/10.1061/(ASCE)0733-9364(1999)125:5(304)
- Zabelle, T. R. (2024). *Built to Fail*. Forbes Books.
