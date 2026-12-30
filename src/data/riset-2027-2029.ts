export type StudyLevel = "S1" | "S2" | "S3";

export type TopicGroupId =
  | "lapangan"
  | "proyek"
  | "perusahaan"
  | "industri"
  | "pendidikan"
  | "simulasi";

export type TextSegment = string | { em: string };

export type TopicFocusPoint = {
  lead: readonly TextSegment[];
  text: readonly TextSegment[];
};

export type TopicActivity = {
  level: StudyLevel;
  text: readonly TextSegment[];
};

export type ResearchTopic = {
  number: number;
  id: string;
  groupId: TopicGroupId;
  title: string;
  optionLabel: string;
  levels: readonly StudyLevel[];
  focusIntro: readonly TextSegment[];
  focusPoints?: readonly TopicFocusPoint[];
  activities: readonly TopicActivity[];
};

export type ResearchGroup = {
  id: TopicGroupId;
  heading: string;
  navLabel: string;
  focusBadge?: string;
  intro: readonly TextSegment[];
  topics: readonly ResearchTopic[];
};

export const STUDY_LEVELS: readonly StudyLevel[] = ["S1", "S2", "S3"] as const;

export const PAGE_TITLE = "Rencana Topik Penelitian 2027–2029";

export const PAGE_TAGLINE =
  "Menuju produksi konstruksi yang mengalir, andal, produktif, bernilai tambah, dan minim pemborosan.";

export const ROADMAP_IMAGE_SRC =
  "/riset-2027-2029/peta-jalan-riset-2027-2029-final.png";

export const ROADMAP_IMAGE_URL = `https://muhabduh.id${ROADMAP_IMAGE_SRC}`;

export const ROADMAP_IMAGE_ALT =
  "Peta jalan Rencana Topik Penelitian 2027–2029 yang menampilkan empat lapis konteks produksi, yaitu lapangan, proyek, perusahaan, dan industri, dengan fokus utama pada kontraktor kecil untuk lapis proyek dan perusahaan, serta jalur pendukung pendidikan dan simulasi. Gambar ini memuat 14 topik penelitian yang terbuka untuk dikerjakan kapan saja selama 2027–2029 oleh mahasiswa S1, S2, dan S3 dari ITB maupun dari luar ITB melalui co-supervision.";

export const ROADMAP_IMAGE_CAPTION =
  "Gambar 1. Peta jalan Rencana Topik Penelitian 2027–2029.";

export const RESEARCH_GROUPS: readonly ResearchGroup[] = [
  {
    id: "lapangan",
    heading: "Lapis 1: Produksi di Lapangan",
    navLabel: "Lapis 1: Produksi di Lapangan",
    intro: [
      "Penelitian pada lapis ini mengkaji pekerjaan, penggunaan waktu, dan penggunaan material oleh tenaga kerja serta tim kerja di lokasi konstruksi.",
    ],
    topics: [
      {
        number: 1,
        id: "topik-1",
        groupId: "lapangan",
        title: "Produktivitas tenaga kerja lapangan",
        optionLabel: "1. Produktivitas tenaga kerja lapangan",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Pada pekerjaan yang berulang, sebagian waktu kerja digunakan untuk kegiatan yang langsung menghasilkan pekerjaan fisik, sedangkan sebagian lainnya digunakan untuk kegiatan pendukung atau untuk menunggu. Penelitian ini mengukur produktivitas dan proporsi pekerjaan bernilai tambah, menelaah penyebab waktu menunggu, serta membandingkan produktivitas aktual dengan koefisien Analisis Harga Satuan Pekerjaan (AHSP). Tersedia pula arah kajian untuk membandingkan ukuran produktivitas dan kinerja kontraktor kecil di Indonesia dan Tiongkok.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Mengamati satu jenis pekerjaan berulang pada proyek gedung, mencatat kegiatan pekerja dengan metode pengambilan sampel aktivitas kerja (",
              { em: "work sampling" },
              "), dan mewawancarai mandor mengenai penyebab waktu menunggu.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membandingkan produktivitas aktual dengan koefisien AHSP pada beberapa proyek, atau menganalisis pengaruh variasi pasokan material terhadap produktivitas harian.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun dan menguji indeks produktivitas konstruksi dari data proyek di Indonesia, dengan mempertimbangkan ketersediaan data sebelum penelitian dimulai.",
            ],
          },
        ],
      },
      {
        number: 2,
        id: "topik-2",
        groupId: "lapangan",
        title: "Pengurangan pemborosan material lewat perbaikan aliran kerja",
        optionLabel:
          "2. Pengurangan pemborosan material lewat perbaikan aliran kerja",
        levels: ["S1", "S2"],
        focusIntro: [
          "Sebagian material konstruksi tersisa atau terbuang selama pelaksanaan pekerjaan. Penelitian ini mengukur sisa dan buangan material pada berbagai jenis pekerjaan serta mengkaji apakah peningkatan kestabilan aliran kerja dapat mengurangi pemborosan tersebut.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Mencatat dan mengukur jumlah sisa serta buangan material untuk setiap jenis pekerjaan pada satu proyek.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membandingkan jumlah sisa dan buangan material sebelum dan sesudah penerapan upaya menstabilkan aliran kerja pada beberapa proyek.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "proyek",
    heading: "Lapis 2: Produksi pada Tingkat Proyek",
    navLabel:
      "Lapis 2: Produksi pada Tingkat Proyek — Fokus Utama: Kontraktor Kecil",
    focusBadge: "Fokus Utama: Kontraktor Kecil",
    intro: [
      "Penelitian pada lapis ini berfokus utama pada kontraktor kecil dan mengkaji cara mereka merencanakan, mengoordinasikan, serta mengendalikan pekerjaan proyek dengan sumber daya yang tersedia.",
    ],
    topics: [
      {
        number: 3,
        id: "topik-3",
        groupId: "proyek",
        title:
          "Praktik produksi proyek dan konstruksi ramping pada kontraktor kecil",
        optionLabel:
          "3. Praktik produksi proyek dan konstruksi ramping pada kontraktor kecil",
        levels: ["S1"],
        focusIntro: [
          "Kontraktor kecil di berbagai wilayah memiliki kebiasaan kerja dan kapasitas yang berbeda. Penelitian ini mengkaji praktik produksi pada proyek kontraktor kecil beserta kesesuaiannya dengan prinsip konstruksi ramping (",
          { em: "Lean Construction" },
          "), yaitu cara mengelola produksi agar pekerjaan mengalir, rencana dapat dipenuhi, dan pemborosan berkurang. Hasil kajian digunakan untuk merancang cara pencatatan dan pengendalian kerja yang sesuai dengan kemampuan kontraktor kecil.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Mengumpulkan informasi tentang praktik perencanaan dan pelaksanaan pekerjaan pada proyek kontraktor kecil, membandingkan perbedaannya antarwilayah dan antarkebiasaan kerja, atau menyusun usulan pencatatan kerja yang sederhana dan alat untuk menilai penerapan konstruksi ramping pada proyek tersebut.",
            ],
          },
        ],
      },
      {
        number: 4,
        id: "topik-4",
        groupId: "proyek",
        title: "Pengendalian produksi proyek berbantuan AI",
        optionLabel: "4. Pengendalian produksi proyek berbantuan AI",
        levels: ["S1", "S2"],
        focusIntro: [
          "Rencana kerja mingguan tidak selalu dapat diselesaikan sesuai jadwal, dan kontraktor kecil sering memiliki waktu serta tenaga yang terbatas untuk mencatat dan mengevaluasi penyebabnya. Dengan fokus pada kontraktor kecil, penelitian ini mengkaji penggunaan asisten kecerdasan buatan (AI) dalam ",
          { em: "Last Planner System" },
          ", yaitu sistem perencanaan dan pengendalian produksi yang melibatkan pelaksana pekerjaan. Kajian dimulai dari kestabilan aliran kerja dan keandalan rencana, sebelum proyek menerapkan perencanaan ",
          { em: "takt" },
          " untuk mengatur ritme perpindahan tim kerja antararea.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Menghitung persentase rencana kerja yang selesai (",
              { em: "Percent Plan Complete" },
              ", PPC) dari catatan mingguan proyek kontraktor kecil, menganalisis penyebab rencana yang tidak tercapai, atau membandingkan pengelompokan penyebab oleh AI dengan pengelompokan oleh perencana proyek.",
            ],
          },
          {
            level: "S2",
            text: [
              "Menguji alur kerja pengendalian produksi yang sesuai dengan kapasitas kontraktor kecil, dengan melibatkan asisten AI, peninjau, dan pihak yang menyetujui rencana, atau menentukan indikator kestabilan produksi yang perlu dipenuhi sebelum perencanaan ",
              { em: "takt" },
              " diterapkan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "perusahaan",
    heading: "Lapis 3: Produksi pada Tingkat Perusahaan",
    navLabel:
      "Lapis 3: Produksi pada Tingkat Perusahaan — Fokus Utama: Kontraktor Kecil",
    focusBadge: "Fokus Utama: Kontraktor Kecil",
    intro: [
      "Penelitian pada lapis ini berfokus utama pada kontraktor kecil dan mengkaji kemampuan perusahaan serta kondisi keuangannya dalam mengelola kegiatan produksi di berbagai proyek.",
    ],
    topics: [
      {
        number: 5,
        id: "topik-5",
        groupId: "perusahaan",
        title:
          "Model kapabilitas perusahaan kontraktor kecil dalam konstruksi ramping",
        optionLabel:
          "5. Model kapabilitas perusahaan kontraktor kecil dalam konstruksi ramping",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Perusahaan kontraktor kecil memerlukan cara yang sederhana dan sesuai kapasitasnya untuk meningkatkan pengelolaan produksi. Penelitian ini menilai dan menguji alat ukur kematangan penerapan konstruksi ramping, menguji perbaikan yang dapat dilakukan perusahaan dengan sumber daya terbatas, serta menyusun model kapabilitas, yaitu model yang menggambarkan kemampuan perusahaan dalam menerapkan konstruksi ramping dan hubungannya dengan kinerja proyek.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Menyurvei praktik konstruksi ramping yang sering dan jarang diterapkan oleh perusahaan kontraktor kecil di satu wilayah, atau menguji format pelaporan progres harian melalui WhatsApp pada satu atau dua proyek kecil.",
            ],
          },
          {
            level: "S2",
            text: [
              "Menguji validitas dan reliabilitas alat ukur kematangan, menganalisis perbedaan antara perusahaan kontraktor kecil dengan tingkat kematangan yang berbeda, atau merancang dan menguji pengendalian produksi berbasis WhatsApp.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun model kapabilitas yang menghubungkan praktik kerja perusahaan kontraktor kecil, prinsip konstruksi ramping, dan kinerja proyek, atau meneliti jenis perbaikan yang memberikan perubahan terbesar, dengan lingkup yang berbeda dari penelitian doktoral yang sedang berjalan.",
            ],
          },
        ],
      },
      {
        number: 6,
        id: "topik-6",
        groupId: "perusahaan",
        title: "Modal kerja dan arus kas kontraktor kecil",
        optionLabel: "6. Modal kerja dan arus kas kontraktor kecil",
        levels: ["S1", "S2"],
        focusIntro: [
          "Perusahaan kontraktor kecil perlu mengeluarkan biaya untuk pekerja dan material sebelum menerima pembayaran proyek. Penelitian ini mengkaji kebutuhan modal kerja perusahaan, lamanya selang waktu antara pengeluaran dan penerimaan uang, serta pengaruh keterlambatan pembayaran terhadap kelancaran pekerjaan pada proyek yang dilaksanakan perusahaan tersebut.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Menelaah dokumen keuangan proyek kontraktor kecil untuk menghitung siklus konversi kas, dengan izin dari pihak kontraktor.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membandingkan beberapa proyek untuk menganalisis hubungan antara keterlambatan pembayaran dan kestabilan aliran produksi berdasarkan data harian proyek.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "industri",
    heading: "Lapis 4: Produksi pada Tingkat Industri",
    navLabel: "Lapis 4: Produksi pada Tingkat Industri",
    intro: [
      "Penelitian pada lapis ini mengkaji pasar jasa konstruksi, penyebaran konstruksi ramping, serta kualifikasi dan standar kompetensi tenaga kerja konstruksi.",
    ],
    topics: [
      {
        number: 7,
        id: "topik-7",
        groupId: "industri",
        title:
          "Pemetaan pasar konstruksi Indonesia: struktur–perilaku–kinerja (SCP), supply–demand, dan dinamika tender",
        optionLabel:
          "7. Pemetaan pasar konstruksi Indonesia: struktur–perilaku–kinerja (SCP), supply–demand, dan dinamika tender",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Penelitian ini memetakan pasar konstruksi Indonesia, terutama pasar konstruksi publik berdasarkan data pengadaan INAPROC, melalui tiga aspek berikut.",
        ],
        focusPoints: [
          {
            lead: ["Struktur–perilaku–kinerja (SCP):"],
            text: [
              "Struktur pasar dikaji dari sebaran penyedia jasa dan konsentrasi pemenang pekerjaan menurut wilayah, jenis pekerjaan, atau nilai paket. Perilaku pasar dikaji dari cara penyedia jasa memilih paket yang diikuti dan menentukan harga penawaran. Kinerja pasar dikaji dari pelaksanaan kontrak, seperti perubahan kontrak dan keterlambatan penyelesaian pekerjaan. Penelitian menelaah hubungan di antara ketiga hal tersebut.",
            ],
          },
          {
            lead: [
              "Keseimbangan pasokan–permintaan (",
              { em: "supply–demand" },
              "):",
            ],
            text: [
              "Permintaan jasa konstruksi dikaji dari jumlah, nilai, jenis, dan sebaran paket pekerjaan. Pasokan dikaji dari jumlah, kualifikasi, dan kapasitas badan usaha konstruksi yang tersedia. Perbandingan keduanya digunakan untuk mengetahui wilayah atau jenis pekerjaan yang permintaannya belum sebanding dengan kapasitas penyedia jasa.",
            ],
          },
          {
            lead: ["Dinamika pengadaan dan tender:"],
            text: [
              "Penelitian ini mengkaji perbedaan hasil menurut metode pengadaan, jumlah peserta tender, serta selisih antara harga penawaran dan Harga Perkiraan Sendiri (HPS), termasuk praktik tender harga terendah dan kaitannya dengan penyelesaian kontrak.",
            ],
          },
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Mengolah data INAPROC untuk menghitung konsentrasi pasar per provinsi atau per kelas nilai paket, membandingkan sebaran paket pekerjaan dengan jumlah badan usaha konstruksi di satu wilayah, atau menganalisis kaitan tender harga terendah dengan jumlah peserta dan harga penawaran.",
            ],
          },
          {
            level: "S2",
            text: [
              "Menganalisis hubungan struktur pasar dan perilaku tender dengan perubahan kontrak serta keterlambatan penyelesaian pekerjaan, membandingkan permintaan dan kapasitas penyedia jasa di beberapa wilayah, atau menganalisis keterkaitan sektor konstruksi dengan sektor lain menggunakan tabel input–output.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun model pasar industri konstruksi Indonesia yang menghubungkan struktur, perilaku, dan kinerja pasar dengan keseimbangan pasokan dan permintaan, sebagai bahan pertimbangan kebijakan registrasi dan kualifikasi badan usaha.",
            ],
          },
        ],
      },
      {
        number: 8,
        id: "topik-8",
        groupId: "industri",
        title: "Penyebaran konstruksi ramping dan arah riset Indonesia",
        optionLabel:
          "8. Penyebaran konstruksi ramping dan arah riset Indonesia",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Konstruksi ramping telah diterapkan dan diteliti dalam berbagai bentuk, tetapi tingkat penyebarannya perlu diukur dengan cara yang dapat dibandingkan antarnegara. Penelitian ini mengkaji praktik di industri dan publikasi ilmiah untuk mengetahui perkembangan konstruksi ramping serta kebutuhan penelitian berikutnya.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Mengumpulkan data publik tentang pelatihan, organisasi, dan proyek konstruksi ramping di Indonesia, atau menganalisis perubahan topik dalam publikasi ilmiah mengenai konstruksi ramping.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membandingkan penyebaran konstruksi ramping di Indonesia, Finlandia, dan Jerman, atau menganalisis isi publikasi untuk mengetahui apakah AI berperan sebagai pengganti, pendukung, atau tidak memengaruhi penerapan konstruksi ramping.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun model penyebaran konstruksi ramping di negara berkembang yang menghubungkan kebijakan, badan usaha milik negara (BUMN), dan kontraktor kecil.",
            ],
          },
        ],
      },
      {
        number: 9,
        id: "topik-9",
        groupId: "industri",
        title: "Kualifikasi jabatan kerja lapangan dan kesenjangan kompetensi",
        optionLabel:
          "9. Kualifikasi jabatan kerja lapangan dan kesenjangan kompetensi",
        levels: ["S2", "S3"],
        focusIntro: [
          "Jabatan kerja di lapangan memerlukan uraian tugas dan kualifikasi yang sesuai dengan pekerjaan yang sebenarnya. Penelitian ini mengkaji cakupan kerangka kualifikasi, klasifikasi jabatan, dan sertifikasi kompetensi kerja, serta kesenjangan antara kompetensi yang tersedia dan kompetensi yang dibutuhkan.",
        ],
        activities: [
          {
            level: "S2",
            text: [
              "Membandingkan kualifikasi jabatan kerja lapangan di Indonesia dengan Malaysia, Singapura, atau Australia, atau menelaah pekerjaan dan kesenjangan kompetensi pada satu bidang pekerjaan yang sedang berkembang atau belum memiliki standar.",
            ],
          },
          {
            level: "S3",
            text: [
              "Merinci atau menguji kerangka kualifikasi jabatan kerja konstruksi pada lingkup tertentu yang berbeda dari penelitian doktoral yang sedang berjalan.",
            ],
          },
        ],
      },
      {
        number: 10,
        id: "topik-10",
        groupId: "industri",
        title: "Standar kompetensi manajerial dan profesional konstruksi",
        optionLabel:
          "10. Standar kompetensi manajerial dan profesional konstruksi",
        levels: ["S1", "S2"],
        focusIntro: [
          "Tenaga manajerial dan profesional perlu memahami manajemen produksi dan konstruksi ramping. Penelitian ini mengkaji sejauh mana kemampuan tersebut tercantum dalam standar kompetensi, serta bagaimana standar itu berkaitan dengan kurikulum perguruan tinggi dan sertifikasi.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Membandingkan unit kompetensi dari dokumen standar publik untuk satu jabatan manajerial atau profesional, atau mewawancarai pemberi kerja mengenai kesesuaian kompetensi tersebut dengan kebutuhan pekerjaan.",
            ],
          },
          {
            level: "S2",
            text: [
              "Menganalisis muatan konstruksi ramping dan manajemen produksi dalam standar kompetensi, atau menelusuri keterkaitan kurikulum, standar kompetensi, dan uji sertifikasi untuk satu jabatan.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "pendidikan",
    heading: "Jalur Pendukung: Pendidikan",
    navLabel: "Jalur Pendukung: Pendidikan",
    intro: [
      "Penelitian pendidikan mengkaji penggunaan kecerdasan buatan dalam mempersiapkan lulusan yang memahami produksi konstruksi dan manajemen konstruksi, mulai dari pembelajaran dan asesmen hingga pengembangan kurikulum dan program studi.",
    ],
    topics: [
      {
        number: 11,
        id: "topik-11",
        groupId: "pendidikan",
        title: "Pendidikan manajemen konstruksi berbantuan AI",
        optionLabel: "11. Pendidikan manajemen konstruksi berbantuan AI",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Kecerdasan buatan (AI) dapat membantu mahasiswa mempelajari manajemen konstruksi serta membantu dosen dan program studi menyusun pembelajaran, asesmen, dan kurikulum. Penelitian ini mengkaji empat penggunaan tersebut:",
        ],
        focusPoints: [
          {
            lead: ["Pembelajaran:"],
            text: [
              "penggunaan AI untuk membantu mahasiswa memahami materi, mengerjakan studi kasus, dan berlatih mengambil keputusan dalam pekerjaan konstruksi.",
            ],
          },
          {
            lead: ["Asesmen:"],
            text: [
              "penggunaan AI untuk menyusun soal atau tugas, membantu penilaian berdasarkan rubrik, dan memberikan umpan balik, dengan tetap melibatkan pemeriksaan oleh dosen.",
            ],
          },
          {
            lead: ["Pengembangan kurikulum:"],
            text: [
              "penggunaan AI untuk menyusun draf capaian pembelajaran lulusan (CPL) dan memeriksa keselarasan antara CPL, capaian pembelajaran mata kuliah (CPMK), dan rencana pembelajaran semester (RPS).",
            ],
          },
          {
            lead: ["Alat bantu perancangan program studi:"],
            text: [
              "pengembangan alat berbasis aturan dan AI yang membantu perguruan tinggi merancang serta menilai program studi manajemen konstruksi sesuai kebutuhan industri dan kapasitas perguruan tinggi.",
            ],
          },
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Membandingkan hasil belajar mahasiswa yang menggunakan atau tidak menggunakan bahan belajar berbantuan AI, membandingkan pemetaan CPMK ke CPL oleh AI dengan penilaian dosen, atau menyurvei kompetensi lulusan manajemen konstruksi yang dibutuhkan industri.",
            ],
          },
          {
            level: "S2",
            text: [
              "Merancang dan menguji bahan pembelajaran atau asesmen berbantuan AI serta membandingkan penilaian AI dengan penilaian dosen berdasarkan rubrik, atau membangun dan menguji alat bantu perancangan program studi manajemen konstruksi.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun kerangka penggunaan dan tata kelola AI dalam pendidikan manajemen konstruksi, termasuk validitas pembelajaran dan asesmen, batas penggunaan AI, pemeriksaan oleh manusia, dan penjagaan kerahasiaan data.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "simulasi",
    heading: "Jalur Pendukung: Simulasi",
    navLabel: "Jalur Pendukung: Simulasi",
    intro: [
      "Penelitian simulasi mengkaji penggunaan model komputer untuk merancang dan mengendalikan operasi konstruksi, serta untuk membantu mahasiswa dan praktisi mempelajari manajemen produksi. Topiknya meliputi pengembangan templat simulasi, perancangan model operasi baru dengan bantuan AI, dan syarat minimum ",
      { em: "digital twin" },
      ".",
    ],
    topics: [
      {
        number: 12,
        id: "topik-12",
        groupId: "simulasi",
        title: "Simulasi operasi konstruksi berbasis templat",
        optionLabel: "12. Simulasi operasi konstruksi berbasis templat",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Membuat model simulasi dari awal memerlukan waktu dan keahlian tertentu. Penelitian ini mengembangkan dan mengkaji penggunaan templat simulasi, yaitu model awal yang memuat urutan kegiatan, tenaga kerja, peralatan, dan material pada suatu jenis operasi konstruksi. Pengguna dapat menyesuaikan templat tersebut untuk beragam pekerjaan, misalnya dengan mengubah durasi, jumlah pekerja, atau jenis peralatan, sehingga simulasi dapat digunakan untuk merencanakan pekerjaan maupun untuk pembelajaran.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Membuat atau menyesuaikan templat simulasi untuk satu jenis pekerjaan, membandingkan hasilnya dengan durasi yang diukur di lapangan, atau menilai perubahan pemahaman peserta sebelum dan sesudah menggunakan templat tersebut dengan persetujuan mereka.",
            ],
          },
          {
            level: "S2",
            text: [
              "Mengembangkan templat yang dapat digunakan untuk beberapa jenis pekerjaan, menyesuaikan parameternya dengan data lapangan, serta menguji kemudahan penggunaan dan pengaruh perubahan parameter terhadap hasil simulasi.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun dan menguji kerangka pengembangan serta penggunaan templat simulasi operasi konstruksi untuk perancangan pekerjaan dan pembelajaran manajemen produksi.",
            ],
          },
        ],
      },
      {
        number: 13,
        id: "topik-13",
        groupId: "simulasi",
        title: "Perancangan model operasi baru berbantuan AI",
        optionLabel: "13. Perancangan model operasi baru berbantuan AI",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Sebagian operasi konstruksi belum tersedia dalam templat simulasi yang ada. Penelitian ini mengkaji penggunaan AI untuk membantu mengubah uraian metode kerja menjadi model simulasi bagi operasi yang baru atau belum tersedia templatnya. Model yang dihasilkan diperiksa oleh pengguna dan dibandingkan dengan kondisi lapangan sebelum digunakan untuk memilih metode kerja.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Membuat model simulasi untuk satu operasi baru dengan bantuan AI, membandingkan waktu siklus dan waktu menganggur hasil model dengan pengamatan lapangan, atau menganalisis kesalahan yang sering terjadi pada model tersebut.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membandingkan model yang disusun dengan bantuan AI dengan model yang dibuat ahli, atau menguji kemudahan penggunaan perancangan model berbantuan AI dan kepercayaan perencana kontraktor terhadap hasilnya.",
            ],
          },
          {
            level: "S3",
            text: [
              "Menyusun kerangka penggunaan simulasi berbantuan AI dalam perancangan operasi baru di perusahaan kontraktor, atau meneliti faktor yang memengaruhi keputusan kontraktor untuk menggunakan cara tersebut.",
            ],
          },
        ],
      },
      {
        number: 14,
        id: "topik-14",
        groupId: "simulasi",
        title: "Syarat minimum digital twin pada operasi konstruksi",
        optionLabel: "14. Syarat minimum digital twin pada operasi konstruksi",
        levels: ["S1", "S2", "S3"],
        focusIntro: [
          "Istilah ",
          { em: "digital twin" },
          " digunakan untuk berbagai aplikasi dengan kemampuan yang berbeda. Penelitian ini merumuskan syarat minimum agar suatu sistem pada operasi konstruksi dapat disebut ",
          { em: "digital twin" },
          ", yaitu adanya data dari pekerjaan yang sedang berlangsung yang diterima oleh model digital, serta adanya umpan balik dari model tersebut untuk mengendalikan pekerjaan. Kajian ini dibatasi pada operasi konstruksi.",
        ],
        activities: [
          {
            level: "S1",
            text: [
              "Menyusun daftar periksa syarat minimum, lalu menelaah dokumen dan mewawancarai pengguna untuk menilai apakah aplikasi ",
              { em: "digital twin" },
              " yang digunakan pada proyek di Indonesia memenuhi syarat tersebut.",
            ],
          },
          {
            level: "S2",
            text: [
              "Membuat prototipe ",
              { em: "digital twin" },
              " untuk satu operasi berulang, mulai dari pencatatan data lapangan hingga pemberian umpan balik, mengujinya di lapangan, dan mencatat apakah umpan balik tersebut mengubah keputusan pengendalian.",
            ],
          },
          {
            level: "S3",
            text: [
              "Merumuskan syarat minimum ",
              { em: "digital twin" },
              " operasi konstruksi melalui analisis standar, pengumpulan pendapat pakar, dan pengujian pada beberapa kasus, serta mengusulkan cara penggunaannya sebagai bahan penyusunan standar.",
            ],
          },
        ],
      },
    ],
  },
] as const;

export const ALL_RESEARCH_TOPICS: readonly ResearchTopic[] =
  RESEARCH_GROUPS.flatMap((group) => group.topics);

export function findTopicById(topicId: string): ResearchTopic | undefined {
  return ALL_RESEARCH_TOPICS.find((topic) => topic.id === topicId);
}

export function isTopicEligibleForLevel(
  topic: ResearchTopic,
  level: StudyLevel,
): boolean {
  return topic.levels.includes(level);
}
