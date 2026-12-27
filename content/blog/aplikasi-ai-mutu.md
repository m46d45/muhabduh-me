---
title: "Ketika Membuat Aplikasi Menjadi Mudah, Siapa yang Menjaga Mutunya?"
description: "Catatan tentang peran manusia menjaga mutu ketika aplikasi simulasi konstruksi dapat dibuat dengan mudah bersama AI."
date: "2026-12-27"
author: "Muhamad Abduh"
ogImage: "/blog/aplikasi-ai-mutu/sosmed_ai_1x1.jpg"
topics:
  - pendidikan
tools:
  - simvsm-konstruksi
  - lc-method-selector
  - takt-sim
  - peta-scp
  - pinjem100
  - siapkerja-lps
  - pkprb
  - parade-tim-kerja
  - rusun-takt
  - siklops
  - mp2k
  - neo-cyclone
---

Positif, Maksimal, dan Efektif dalam membuat aplikasi simulasi konstruksi yang gratis dan berbasis *browser*

*Oleh Muhamad Abduh*

![Seorang engineer sipil bekerja di meja dengan laptop, lembar hitung, kalkulator, dan gambar teknik, dikelilingi diagram proses, lokasi konstruksi, dan ruang kelas](/blog/aplikasi-ai-mutu/hero_ai_16x9.webp)

*Seorang engineer sipil menyusun dan memeriksa aplikasi simulasi konstruksi di meja kerjanya, dengan diagram proses, lokasi konstruksi, dan ruang kelas sebagai latar.*

## 1. Seorang *engineer* sipil yang belajar membuat aplikasi

Saya adalah seorang *engineer* sipil yang menekuni manajemen konstruksi dan konstruksi ramping. Saya bukan *engineer* perangkat lunak, tetapi saya juga bukan orang yang sama sekali tidak pernah berurusan dengan program komputer, karena saya mengajar mata kuliah Komputasi Teknik Sipil (SI-5102) di Institut Teknologi Bandung dan selama bertahun-tahun memakai simulasi untuk menjelaskan operasi konstruksi. Dengan demikian, posisi saya berada di antara dua kelompok, yaitu orang yang tidak menulis kode sama sekali dan *engineer* perangkat lunak yang menjadikan pemrograman sebagai pekerjaannya. Posisi ini membuat pengalaman saya mungkin berguna bagi dosen, peneliti, dan praktisi konstruksi lain yang ingin membuat alat bantu sendiri, tetapi tidak memiliki latar belakang pemrograman yang kuat.

Dalam tulisan ini saya ingin mencatat pengalaman saya membangun sejumlah aplikasi simulasi dan alat bantu manajemen konstruksi bersama kecerdasan buatan (*artificial intelligence*, AI). Catatan ini saya tulis untuk menyampaikan apa yang saya pelajari tentang peran manusia ketika sebagian besar pekerjaan teknis dapat dikerjakan oleh mesin, sehingga yang menjadi perhatian utama adalah peran tersebut dan bukan kehebatan teknologi tertentu. Pertanyaan yang ingin saya jawab sederhana, yaitu ketika membuat aplikasi menjadi mudah, siapa yang menjaga mutunya.

## 2. Mudah dibuat, tetapi belum tentu bermutu

Saat ini sebuah aplikasi sederhana dapat dibuat hanya dengan satu perintah kepada AI. Kemudahan ini membuka kesempatan yang besar bagi orang yang memiliki gagasan dan kebutuhan, tetapi tidak memiliki keterampilan pemrograman. Namun, kecepatan membuat sesuatu tidak sama dengan mutu hasilnya, dan aplikasi yang selesai dengan cepat sering kali belum andal, dalam arti tampak berjalan pada percobaan pertama, tetapi gagal ketika dipakai dengan data lain, di perangkat lain, atau oleh pengguna yang tidak mengetahui cara pembuatannya.

Beberapa kajian yang kredibel menunjukkan bahwa hubungan antara pemakaian AI dan produktivitas serta mutu tidak sesederhana yang sering dibayangkan. METR, sebuah organisasi riset nirlaba, pada Juli 2025 menerbitkan hasil uji acak terkendali terhadap 16 pengembang sumber terbuka yang berpengalaman pada repositori yang telah mereka kerjakan selama bertahun-tahun ([METR, 2025](https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/)). Hasilnya menunjukkan bahwa ketika para pengembang itu diperbolehkan memakai alat AI, mereka memerlukan waktu 19 persen lebih lama untuk menyelesaikan tugasnya. Hal yang patut saya perhatikan adalah bahwa sebelum mulai bekerja mereka memperkirakan AI akan mempercepat pekerjaan mereka sebesar 24 persen, dan setelah mengalami perlambatan itu mereka masih meyakini bahwa AI telah mempercepat mereka sebesar 20 persen. Dengan kata lain, penilaian pengembang terhadap kecepatan kerjanya sendiri dapat berbeda dari waktu yang terukur.

Hasil METR tersebut perlu dibaca dengan hati-hati, karena METR sendiri menyatakan bahwa temuan itu merupakan potret kemampuan AI pada awal 2025 dalam satu lingkungan kerja tertentu. Pada Februari 2026, METR melaporkan percobaan lanjutan dengan alat AI yang lebih baru, dan menyatakan bahwa datanya tidak lagi andal untuk mengukur pengaruh AI saat ini karena banyak pengembang tidak bersedia bekerja tanpa AI, meskipun METR menduga para pengembang kini lebih terbantu daripada pada awal 2025 ([METR, 2026](https://metr.org/blog/2026-02-24-uplift-update)). Oleh karena itu, angka 19 persen saya pakai hanya sebagai pengingat bahwa kesan pengguna tentang kecepatan dan mutu kerja bersama AI perlu diperiksa dengan bukti, dan tidak sebagai bukti bahwa AI memperlambat pekerjaan.

Laporan DORA dari Google tahun 2024, yang disusun dari survei tahunan terhadap para profesional teknologi, menemukan gambaran yang serupa tentang mutu ([Google Cloud, 2024](https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report)). Laporan itu mencatat bahwa AI meningkatkan produktivitas banyak pengembang, dan bahwa kenaikan adopsi AI sebesar 25 persen berkaitan dengan peningkatan kualitas dokumentasi sebesar 7,5 persen serta kualitas kode sebesar 3,4 persen. Namun, kenaikan adopsi AI sebesar 25 persen yang sama juga berkaitan dengan perkiraan penurunan *throughput* pengiriman perangkat lunak sebesar 1,5 persen dan penurunan stabilitas pengiriman sebesar 7,2 persen. Menurut DORA, perbaikan pada proses pengembangan tidak dengan sendirinya memperbaiki pengiriman perangkat lunak apabila dasar-dasar yang sudah dikenal, seperti ukuran perubahan yang kecil dan pengujian yang andal, tidak dipatuhi.

Survei Pengembang Stack Overflow tahun 2025 memperlihatkan sikap para pengembang terhadap hasil kerja AI ([Stack Overflow, 2025](https://survey.stackoverflow.co/2025/ai)). Meskipun 84 persen responden memakai atau berencana memakai alat AI dalam proses pengembangan, lebih banyak pengembang yang tidak mempercayai akurasi keluaran alat AI (46 persen) daripada yang mempercayainya (33 persen), dan hanya 3 persen yang menyatakan sangat mempercayainya. Pengembang yang berpengalaman ternyata paling berhati-hati, dengan tingkat sangat tidak percaya tertinggi, yaitu 20 persen. Survei ini juga mencatat bahwa sikap positif terhadap alat AI turun dari lebih dari 70 persen pada 2023 dan 2024 menjadi 60 persen pada 2025.

Ketiga sumber tersebut berasal dari dunia pengembangan perangkat lunak profesional, sehingga tidak dapat langsung diterapkan pada orang seperti saya yang membuat aplikasi untuk kebutuhan pengajaran dan penelitian. Meskipun demikian, ketiganya menunjukkan satu hal yang sama, yaitu bahwa hasil yang dibuat dengan cepat oleh AI tetap perlu diperiksa, diuji, dan dinilai oleh manusia yang bertanggung jawab atas hasil itu.

## 3. Tahapan belajar saya bersama AI

Saya mulai membuat aplikasi dengan Grok Build CLI, yaitu alat pemrograman berbasis AI yang dijalankan melalui baris perintah. Pada tahap ini saya belajar menyampaikan kebutuhan dalam bentuk perintah tertulis dan melihat bagaimana perintah itu diterjemahkan menjadi kode yang berjalan. Setelah itu, saya memakai Grok bersama Cursor, sebuah penyunting kode yang dilengkapi AI, sehingga saya dapat melihat kode yang dihasilkan dan mengubahnya secara langsung.

Tahap berikutnya adalah pemakaian Grok Bot, yaitu asisten AI yang dapat bekerja dengan sejumlah agen. Melalui asisten ini, pekerjaan tidak lagi hanya berupa percakapan untuk menghasilkan kode, karena asisten tersebut dapat membaca berkas, mencari informasi, dan menyiapkan bahan yang saya perlukan. Integrasi dengan API dan konektor MCP kemudian memperluas jangkauan kerja tersebut ke berbagai layanan dan sumber data yang saya pakai dalam pekerjaan.

Selanjutnya, beberapa model dan agen pemrograman mulai bekerja tanpa saya tangani satu per satu, dan sebagian di antaranya memiliki tugas yang khusus, misalnya menyusun spesifikasi, menulis kode, atau memeriksa hasil. Cara kerja ini berkembang menjadi kerja banyak model dan banyak agen, yang masing-masing mengerjakan bagian yang berbeda dari satu pekerjaan. Perubahan ini membuat peran saya bergeser dari orang yang memberi perintah satu per satu menjadi orang yang menentukan kebutuhan, menetapkan batasan, dan menilai hasil.

Dari pengalaman tersebut, saya menyusun alur kerja lima tahap yang saya pakai sekarang, yaitu sebagai berikut.

1. Asisten AI menulis spesifikasi, batasan (*guardrails*), dan perintah kerja untuk tahap berikutnya.
2. Google Antigravity membangun aplikasi baru atau fitur besar berdasarkan spesifikasi itu.
3. Perubahan kode yang besar ditelaah secara baca saja (*read-only*) oleh model lain, sehingga penelaah tidak mengubah kode yang sedang diperiksa.
4. Saya sendiri menguji aplikasi di *browser* dan melakukan penyuntingan ringan di Visual Studio Code dengan GitHub Copilot, lalu melakukan *commit* hanya setelah saya puas dengan hasilnya.
5. Kode yang sudah disetujui saya kirim (*push*) ke GitHub, dan aplikasi tersebut dipasang secara otomatis di Vercel.

![Diagram alur kerja lima tahap membangun aplikasi bersama AI](/blog/aplikasi-ai-mutu/alur_lima_tahap.png)

*Alur kerja lima tahap yang saya pakai untuk membangun aplikasi bersama AI, dengan keputusan bahwa aplikasi sudah layak dipakai tetap berada pada pembuatnya.*

Alur ini sengaja saya susun agar pembuatan, penelaahan, dan pengambilan keputusan tidak dilakukan oleh pihak yang sama. AI dapat membuat dan menelaah, tetapi keputusan bahwa sebuah aplikasi sudah layak dipakai tetap berada pada saya, dan keputusan itu saya ambil setelah melihat aplikasi tersebut berjalan di *browser*.

## 4. Tingkatan kematangan cara bekerja dengan AI

Untuk menata pengalaman saya sendiri, saya memakai sebuah diagram tingkatan kematangan cara bekerja dengan AI yang pernah saya lihat dibagikan secara daring, yang membagi cara bekerja dengan AI menjadi lima tingkatan, yaitu YOU, HARNESS, LOOPS, GRAPHS, dan LEARN, dengan tiga dasar, yaitu lingkungan (*Environment*), bukti (*Evidence*), dan kewenangan (*Authority*). Diagram ini saya pakai sebagai kerangka, dan saya tidak memperlakukannya sebagai teori yang sudah teruji.

![Diagram lima tingkat cara bekerja dengan AI: YOU, HARNESS, LOOPS, GRAPHS, dan LEARN, dengan dasar lingkungan, bukti, dan kewenangan](/blog/aplikasi-ai-mutu/tangga_lima_tingkat.png)

*Lima tingkat cara bekerja dengan AI beserta tiga dasarnya, yaitu lingkungan, bukti, dan kewenangan. Diadaptasi dari diagram yang beredar di media sosial; pembuat aslinya belum diketahui.*

Pada tingkat YOU (Level 0), saya mengendalikan setiap langkah secara manual, sehingga AI mungkin membantu menjawab pertanyaan atau menulis potongan kode, tetapi setiap keputusan tentang langkah berikutnya, setiap pemeriksaan, dan setiap perbaikan saya kerjakan sendiri. Pada tingkat ini, mutu hasil sangat bergantung pada ketelitian saya pada setiap langkah.

Pada tingkat HARNESS (Level 1 sampai 2), yang pada diagram itu dikaitkan dengan pertanyaan tentang apa yang dapat dilakukan AI, agen diberi alat, akses, dan aturan. Peran saya bergeser dari mengerjakan setiap langkah menjadi menyiapkan lingkungan kerja agen, yaitu menentukan alat apa yang boleh dipakai, data apa yang boleh diakses, dan aturan apa yang harus dipatuhi. Spesifikasi dan batasan yang ditulis pada tahap pertama alur kerja saya termasuk dalam tingkat ini.

Pada tingkat LOOPS (Level 3 sampai 4), yang dikaitkan dengan pertanyaan tentang apa yang benar, agen bekerja, memeriksa, dan memperbaiki hasilnya berdasarkan bukti, sehingga peran saya adalah menentukan bukti apa yang dianggap sah, misalnya aplikasi harus berjalan di *browser*, hasil pengujian harus lulus, atau hasil simulasi harus sesuai dengan perhitungan acuan. Tanpa bukti yang jelas, pemeriksaan dan perbaikan yang berulang hanya akan menghasilkan kesalahan yang sama. Pada tingkat GRAPHS (Level 5 sampai 6), yang dikaitkan dengan pertanyaan tentang apa yang terjadi selanjutnya, pekerjaan disusun sebagai alur bercabang yang melibatkan beberapa agen, sehingga peran saya adalah merancang urutan dan percabangan pekerjaan itu, misalnya menentukan kapan sebuah perubahan perlu ditelaah oleh model lain dan kapan hasilnya dikembalikan untuk diperbaiki. Alur kerja lima tahap saya, dengan pembagian tugas antara asisten, Antigravity, model penelaah, dan saya sendiri, mendekati cara kerja pada tingkat ini.

Pada tingkat LEARN (Level 7), yang dikaitkan dengan pertanyaan tentang apa yang tidak boleh terulang, koreksi disimpan agar kesalahan yang sama tidak terjadi lagi. Peran saya adalah memutuskan koreksi mana yang layak disimpan sebagai aturan tetap, misalnya keharusan menguji aplikasi di *browser* sebelum *commit*. Dengan cara ini, pelajaran dari satu aplikasi dapat saya pakai pada aplikasi berikutnya.

Jika saya lihat secara keseluruhan, semakin tinggi tingkatannya, semakin sedikit pekerjaan teknis yang saya kerjakan secara langsung, sedangkan tanggung jawab saya untuk menentukan tujuan, bukti, dan keputusan justru semakin besar. Tiga dasar pada diagram itu, yaitu lingkungan, bukti, dan kewenangan, menurut saya menjelaskan pergeseran ini, karena agen hanya dapat bekerja dengan baik jika lingkungannya disiapkan, hasilnya diperiksa dengan bukti, dan batas kewenangannya ditentukan oleh manusia.

## 5. Kapasitas pengguna menentukan hasil

Pelajaran utama yang saya peroleh adalah bahwa kapasitas penggunanya ikut menentukan hasil kerja bersama AI. Alat yang sama dapat menghasilkan aplikasi yang berbeda mutunya, bergantung pada kemampuan penggunanya untuk menjelaskan kebutuhan, menetapkan batasan, mengenali kesalahan, dan menilai apakah hasilnya sudah layak. Oleh karena itu, kemudahan membuat aplikasi tidak mengurangi pentingnya pemahaman pengguna terhadap masalah yang ingin diselesaikan, dan bagi saya pemahaman itu berasal dari pengalaman mengajar dan meneliti manajemen konstruksi.

Untuk menjaga mutu, saya menerapkan disiplin bertahap, yang dimulai dari spesifikasi agar kebutuhan dinyatakan dengan jelas sebelum kode ditulis, sedangkan batasan saya tetapkan agar agen tidak mengubah hal yang tidak perlu diubah. Pengujian di *browser* saya lakukan untuk memastikan bahwa aplikasi benar-benar berjalan sebagaimana dilihat oleh penggunanya, dan telaah perubahan kode oleh model lain membantu saya menemukan kesalahan yang tidak terlihat pada tampilan. Keputusan untuk melakukan *commit* hanya setelah saya puas memastikan bahwa tidak ada hasil yang disimpan sebagai versi yang berlaku sebelum saya periksa.

Cara berpikir ini dekat dengan gagasan mutu dalam konstruksi ramping dan dalam konstruksi yang selama ini saya pelajari dan ajarkan. Dalam Sistem Produksi Toyota, *jidoka* berarti mutu dibangun di dalam proses, antara lain dengan menghentikan proses ketika ditemukan kelainan agar kelainan itu tidak diteruskan ke tahap berikutnya ([Toyota Motor Corporation](https://global.toyota/en/company/vision-and-philosophy/production-system/)). Siklus PDSA (*Plan, Do, Study, Act*), yang juga dikenal sebagai siklus Deming, merupakan proses sistematis untuk belajar dan memperbaiki produk, proses, atau layanan secara berkelanjutan, dan keempat langkahnya diulang sebagai siklus belajar yang tidak berakhir ([The Deming Institute](https://deming.org/explore/pdsa/)). Dalam proyek konstruksi, mutu juga lebih baik dibangun selama pekerjaan berlangsung daripada hanya diperiksa pada akhir pekerjaan, karena kesalahan yang ditemukan terlambat lebih mahal untuk diperbaiki. Pengujian di *browser*, telaah perubahan kode, dan keputusan *commit* setelah puas, menurut saya, merupakan penerapan gagasan yang sama pada pembuatan aplikasi.

## 6. Positif, Maksimal, dan Efektif

Prinsip yang saya pegang dalam pekerjaan ini adalah Positif, Maksimal, dan Efektif, yang juga saya jelaskan kepada mahasiswa dalam mata kuliah Komputasi Teknik Sipil (SI-5102) pada bagian tentang membuat program dengan AI. Positif berarti AI saya pakai untuk menghasilkan sesuatu yang dipakai oleh orang lain, seperti lembar hitung, alat bantu, manual, dan tautan, bukan untuk menggantikan laporan. Maksimal berarti saya menyerahkan kepada AI pekerjaan yang memang dapat dikerjakannya, seperti kerangka program, rumus, draf tampilan, dan pemasangan aplikasi, tetapi saya tidak memaksimalkan pemakaian AI pada tempat yang salah, yaitu dengan membiarkan AI menentukan apa yang harus diuji. Efektif berarti hasilnya saya ukur dari kejelasan soal, dari aplikasi yang dapat dijalankan berulang, dan dari kesesuaian klaim dengan keluaran aplikasi itu, bukan dari tampilan yang menarik. Dengan demikian, orang yang efektif dalam bekerja bersama AI bukanlah orang paling mahir memberi instruksi kepada AI, melainkan orang yang mampu menyatakan soal, satuan, rumus, dan batas klaimnya, lalu memakai AI sampai alat tersebut dapat dijalankan ulang oleh orang lain.

Alur kerja yang saya ajarkan dalam mata kuliah tersebut terdiri atas delapan langkah yang dikerjakan secara berurutan, yaitu merumuskan masalah, menilai apakah masalah itu cukup besar untuk dibuatkan program, menetapkan batas antara sistem yang dihitung dan lingkungannya, dan menentukan tempat program dijalankan. Empat langkah berikutnya adalah menyusun IPO (input, proses, dan output) beserta satuannya, menyiapkan kasus uji berupa hitungan tangan, memilih AI, lalu membangun program dan memeriksa hasilnya. Semboyan yang saya sampaikan kepada mahasiswa merangkum urutan itu, yaitu "Soal dulu. Batas dulu. IPO dulu. Baru pilih alat dan model." Kasus uji berupa hitungan tangan menjadi bukti yang konkret untuk prinsip Efektif, karena hasil program dapat dibandingkan dengan hasil hitungan yang sudah diketahui kebenarannya, dan contoh kasus yang dipakai di kelas adalah lembar hitung (*spreadsheet*) diagram Gantt dan kurva S untuk kontraktor kecil.

Efektivitas dari segi jumlah dapat ditunjukkan melalui statistik pemakaian setiap aplikasi, misalnya jumlah pengguna, jumlah sesi, atau jumlah pemakaian dalam kegiatan kuliah dan pelatihan. Statistik semacam ini sedang saya siapkan pada aplikasi-aplikasi yang saya buat, sehingga angkanya belum saya sampaikan dalam tulisan ini. Namun, jumlah pemakaian saja belum menunjukkan kualitas, karena sebuah aplikasi dapat sering dibuka tanpa benar-benar membantu penggunanya memahami suatu konsep. Oleh karena itu, kualitas perlu ditunjukkan pula melalui testimoni dari mahasiswa, dosen, dan praktisi yang memakai aplikasi tersebut, dan testimoni ini sedang saya kumpulkan. Apabila testimoni tersebut dikutip, kutipannya akan saya muat hanya dengan izin tertulis dari pemberinya dan tanpa mencantumkan nama.

## 7. Tiga belas aplikasi simulasi, situs, dan alat bantu

Hasil dari proses tersebut dapat dilihat pada dua belas aplikasi simulasi dan alat bantu yang tercantum pada halaman [Tools di muhabduh.id](https://muhabduh.id/tools), serta pada satu situs riset, yaitu LC-MPBI, sehingga seluruhnya berjumlah tiga belas. Seluruhnya berbasis *browser*, sehingga dapat dibuka tanpa pemasangan, dan daftar berikut menjelaskan kegunaan masing-masing dalam satu kalimat.

1. [SimVSM Konstruksi](https://simvsm-konstruksi.vercel.app/) dipakai untuk mengajarkan *value stream mapping* dan simulasi operasi konstruksi berulang, dengan menunjukkan *bottleneck* dan pemborosan pada kondisi saat ini, lalu membandingkannya dengan skenario kondisi mendatang untuk kolom beton *in-situ* dan panel pracetak.
2. [LC Method Selector](https://lc-method-selector.vercel.app/) membantu pemilihan metode konstruksi ramping untuk operasi di lapangan, mulai dari gejala di lapangan, melalui analisis penyebab dengan 5 Whys, sampai prinsip konstruksi ramping dan kandidat metode beserta alasan dan rujukan pustakanya.
3. [Takt Sim](https://takt-sim.vercel.app/) merupakan simulator perencanaan dan pengendalian *takt* untuk rusun tiga lantai, yang memperlihatkan zona, *trade train*, gangguan, dan umpan balik pengendalian.
4. [Peta SCP Konstruksi Indonesia](https://peta-scp.vercel.app/) merupakan peta pembelajaran tentang permintaan, penawaran, dan pasar konstruksi Indonesia tahun 2024, yang dibaca sebagai klaster dengan sumber-sumber publik.
5. [Pinjem100](https://pinjem100.vercel.app/) merupakan laboratorium virtual untuk kas proyek konstruksi, yang membandingkan pendapatan dan penerimaan, menyusun RAB dan *Gantt chart* sebagai arus kas, serta membahas portofolio dan pinjaman.
6. [SiapKerja!](https://siapkerja-lps.vercel.app/) merupakan simulasi pembelajaran *Last Planner System* untuk rumah tipe 36, mulai dari rencana induk sampai pertemuan harian (*daily huddle*).
7. [PKPRB](https://pkprb.vercel.app/) merupakan peta keselarasan antara profil risiko bencana dan dukungan pendidikan tinggi bagi ketangguhan infrastruktur.
8. [Parade Tim Kerja](https://parade-tim-kerja.vercel.app/) merupakan simulasi aliran tim kerja antar zona (*parade of trades*) untuk mempelajari variabilitas, pekerjaan dalam proses (*work in process*), dan penyerahan pekerjaan dalam kelompok (*batch*).
9. [Rusun Takt](https://rusun-takt.vercel.app/) merupakan simulasi *takt* untuk rusun tiga lantai yang membandingkan sistem dorong (*push*) dan *just-in-time*, serta memperlihatkan zona dan pemborosan akibat menunggu.
10. [SiklOps](https://siklops.vercel.app/) merupakan simulasi kejadian diskret (*discrete-event simulation*) untuk operasi konstruksi yang bersiklus, dari kasus sederhana sampai kasus yang lebih kompleks.
11. [MP2K](https://mp2k.vercel.app/) merupakan simulasi produksi proyek multimoda, yaitu produksi di lokasi, di dekat lokasi, dan dari pasokan yang jauh, untuk pengajaran *Project Production Management*.
12. [Neo-CYCLONE](https://neo-cyclone.vercel.app/) merupakan aplikasi pemodelan dan simulasi CYCLONE dengan bantuan AI untuk operasi konstruksi, berdasarkan metode yang dikembangkan Halpin.
13. [LC-MPBI](https://lc-mpbi.vercel.app/) merupakan situs, bukan simulasi, yang saya masukkan sebagai bagian dari *tools* riset, yaitu situs *Lean Construction Market Penetration Benchmarking Initiative* yang memetakan adopsi konstruksi ramping menurut negara dengan satu metode bersama yang diadaptasi dari model Jerman, sehingga datanya dapat dibandingkan antarnegara.

Ketiga belas aplikasi dan situs ini saya tempatkan sebagai bukti dari proses belajar yang saya uraikan di atas, sedangkan daftarnya sendiri tidak menjadi tujuan tulisan ini. Sebagian di antaranya sudah saya pakai dalam mata kuliah Komputasi Teknik Sipil. Penilaian tentang seberapa jauh aplikasi-aplikasi ini efektif, baik dari segi jumlah pemakaian maupun dari segi kualitas menurut penggunanya, masih menunggu statistik dan testimoni yang sedang dikumpulkan.

## 8. Aplikasi gratis untuk semua, dan penutup

Kemudahan membuat aplikasi sesuai kebutuhan sendiri juga mengubah cara saya memandang aplikasi sebagai sesuatu yang dijual. Jika seorang dosen atau praktisi dapat membuat alat bantu yang sesuai dengan kebutuhannya bersama AI, maka menjual aplikasi menjadi kurang relevan, setidaknya untuk aplikasi pembelajaran dan alat bantu seperti yang saya buat. Oleh karena itu, saya membuat aplikasi-aplikasi tersebut gratis dan dapat diakses oleh semua orang melalui *browser*. Menurut saya, keadaan ini menjadi tantangan bagi pengembang aplikasi komersial di bidang pembelajaran dan alat bantu teknis, karena pengguna kini memiliki pilihan untuk membuat sendiri alat yang sesuai dengan kebutuhannya.

Jawaban atas pertanyaan di awal tulisan ini adalah bahwa yang menjaga mutu aplikasi tetap pembuatnya, yaitu orang yang menyatakan kebutuhan, menetapkan batasan, dan menilai bukti, karena AI hanya mengerjakan apa yang diminta dan tidak dapat memutuskan sendiri apakah hasilnya sudah benar. Saya mengajak para insinyur, dosen, dan praktisi konstruksi untuk mencoba membuat aplikasi bagi kebutuhan pengajaran atau pekerjaannya sendiri. Ajakan ini saya sertai satu catatan, yaitu bahwa kemudahan pada awal pekerjaan perlu diimbangi dengan disiplin bertahap, mulai dari spesifikasi dan batasan, telaah perubahan kode, pengujian di *browser*, sampai keputusan menyimpan hasil hanya setelah pembuatnya puas. Dengan disiplin tersebut, kapasitas pengguna dapat menentukan mutu hasil, dan aplikasi yang dibuat dapat benar-benar berguna bagi orang yang memakainya.

## Rujukan

- Becker, J., Rush, N., Barnes, E., dan Rein, D. (2025). *Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity*. METR, 10 Juli 2025. https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/
- Becker, J., Rush, N., Cunningham, T., Rein, D., dan Mahamud, K. (2026). *We are Changing our Developer Productivity Experiment Design*. METR, 24 Februari 2026. https://metr.org/blog/2026-02-24-uplift-update
- Harvey, N., dan DeBellis, D. (2024). *Announcing the 2024 DORA report*. Google Cloud Blog, 22 Oktober 2024. https://cloud.google.com/blog/products/devops-sre/announcing-the-2024-dora-report
- Stack Overflow (2025). *2025 Developer Survey: AI*. https://survey.stackoverflow.co/2025/ai
- Toyota Motor Corporation. *Toyota Production System*. https://global.toyota/en/company/vision-and-philosophy/production-system/
- The Deming Institute. *PDSA Cycle*. https://deming.org/explore/pdsa/

---
