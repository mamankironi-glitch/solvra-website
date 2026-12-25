export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectGalleryItem {
  src: string;
  alt: string;
  caption: string;
  kind: "desktop" | "mobile";
}

export interface SobraProject {
  slug: string;
  index: string;
  title: string;
  category: string;
  subcategory: string;
  location: string;
  role: string;
  summary: string;
  liveUrl?: string;
  heroImage: string;
  technologies: string[];
  background: {
    context: string;
    problem: string;
    goal: string;
  };
  designAndDev: {
    designProcess: string;
    engineering: string;
  };
  keyFeatures: ProjectFeature[];
  finalResult: {
    outcome: string;
    metrics: string[];
  };
  gallery: ProjectGalleryItem[];
}

export const PROJECTS: SobraProject[] = [
  {
    slug: "ruang-antara-studio",
    index: "01",
    title: "Ruang Antara Studio",
    category: "Property & Architecture",
    subcategory: "Website Arsitektur",
    location: "Bandung, Jawa Barat",
    role: "Desain Editorial, Arsitektur Informasi & Pengembangan Front-End",
    summary:
      "Website arsitektur butik untuk Ruang Antara Studio di Bandung Utara yang berpegang pada modernisme tropis yang tenang. Dibangun dengan HTML5, CSS3, serta JavaScript murni tanpa proses build.",
    liveUrl: "https://solvra-website-psi.vercel.app/proyek/ruang-antara-studio/index.html",
    heroImage: "/portfolio/ruang-antara-studio/home.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "Vektor SVG"],
    background: {
      context:
        "Ruang Antara Studio adalah praktik arsitektur berlisensi IAI di Bandung Utara yang berfokus pada kejujuran material dan kepekaan iklim mikro tropis.",
      problem:
        "Praktik arsitektur membutuhkan kehadiran digital yang mencerminkan ketenangan desainnya tanpa ornamen berlebihan atau template generik yang mengalihkan perhatian dari karya.",
      goal:
        "Menghadirkan website portofolio 10 halaman yang memposisikan fotografi arsitektur, gambar kerja teknis, dan esai praktik sebagai pusat pengalaman.",
    },
    designAndDev: {
      designProcess:
        "Menggunakan pendekatan tipografi editorial dengan Newsreader untuk judul, Plus Jakarta Sans untuk teks baca, dan JetBrains Mono untuk notasi skala serta dimensi tapak. Sudut tegas tanpa gradien maupun bayangan mengambang.",
      engineering:
        "Dibangun secara zero-build menggunakan HTML5 semantik, CSS3 murni, dan JavaScript standar. Gambar kerja arsitektur (potongan, aksonometri, dan denah tapak) digambar ulang sebagai vektor SVG agar tetap tajam di seluruh resolusi layar.",
    },
    keyFeatures: [
      {
        title: "Sistem Editorial 10 Halaman",
        description:
          "Mencakup beranda, profil praktik IAI, portofolio, tiga studi kasus mendalam, layanan, proses enam tahap, jurnal, dan konsultasi tapak.",
      },
      {
        title: "Gambar Kerja Vektor SVG",
        description:
          "Potongan bangunan dan denah tapak dirender sebagai vektor murni yang ringan dan presisi di desktop maupun perangkat mobile.",
      },
      {
        title: "Tiga Studi Kasus Proyek Nyata",
        description:
          "Mendokumentasikan Rumah Akhir Pekan Lembang (480 m²), Sangrai Roastery (320 m²), dan Rumah Cihapit (132 m²).",
      },
      {
        title: "Arsitektur Zero-Build Ringan",
        description:
          "Memuat cepat tanpa ketergantungan framework eksternal sehingga mudah dirawat dalam jangka panjang.",
      },
    ],
    finalResult: {
      outcome:
        "Menghasilkan website praktik arsitektur yang konsisten secara visual, cepat dimuat, dan siap diakses pada desktop maupun smartphone.",
      metrics: [
        "10 halaman terstruktur lengkap",
        "3 studi kasus tapak & gambar kerja",
        "HTML5, CSS3, JS & SVG murni",
      ],
    },
    gallery: [
      {
        src: "/portfolio/ruang-antara-studio/portfolio.png",
        alt: "Indeks Portofolio Ruang Antara Studio",
        caption: "Halaman indeks portofolio dengan filter kategori proyek arsitektur.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/studio.png",
        alt: "Profil Studio Ruang Antara",
        caption: "Halaman profil praktik IAI, filosofi modernisme tropis, dan tim.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-lembang.png",
        alt: "Studi Kasus Rumah Akhir Pekan Lembang",
        caption: "Studi kasus hunian 480 m² di Lembang beserta gambar kerja vektor.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-roastery.png",
        alt: "Studi Kasus Sangrai Roastery",
        caption: "Studi kasus gubah fungsi adaptif bangunan komersial 320 m² di Bandung.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-cihapit.png",
        alt: "Studi Kasus Rumah Cihapit",
        caption: "Studi kasus hunian lahan sempit 132 m² dengan void tiga lantai.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/layanan.png",
        alt: "Halaman Layanan Ruang Antara Studio",
        caption: "Penjabaran lima lingkup layanan arsitektur dan alur kerja enam tahap.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/mobile-home.png",
        alt: "Tampilan Mobile Beranda Ruang Antara Studio",
        caption: "Adaptasi responsif beranda pada layar smartphone.",
        kind: "mobile",
      },
      {
        src: "/portfolio/ruang-antara-studio/mobile-portfolio.png",
        alt: "Tampilan Mobile Portofolio Ruang Antara Studio",
        caption: "Navigasi dan katalog proyek pada layar smartphone.",
        kind: "mobile",
      },
    ],
  },
  {
    slug: "modul-el-ipa",
    index: "02",
    title: "Modul-el IPA",
    category: "EdTech & Interactive Media",
    subcategory: "Modul Elektronik Etno-STEAM",
    location: "Yogyakarta, Indonesia",
    role: "Desain Antarmuka, Pemetaan Interaksi & Pengembangan Web",
    summary:
      "Website multimedia interaktif untuk pembelajaran IPA topik Suhu dan Kalor berbasis pembuatan gula jawa. Menyajikan 72 halaman modul dengan 117 elemen isian interaktif yang tersimpan otomatis.",
    liveUrl: "https://modul-el-ipa.vercel.app",
    heroImage: "/portfolio/modul-el-ipa/home.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "WebP", "Google Apps Script"],
    background: {
      context:
        "Dikembangkan untuk siswa SMP/MTs kelas VII sebagai media pembelajaran IPA terpadu berbasis pendekatan Etno-STEAM pada topik Suhu dan Kalor.",
      problem:
        "Modul PDF konvensional bersifat pasif sehingga siswa tidak dapat mengisi tabel pengamatan, uraian, maupun soal latihan langsung di dalam halaman materi secara terstruktur.",
      goal:
        "Mengubah 72 halaman modul cetak menjadi aplikasi web interaktif yang mempertahankan tata letak asli buku kerja sekaligus mendukung penyimpanan dan pengumpulan jawaban.",
    },
    designAndDev: {
      designProcess:
        "Merancang layar pembuka, pengisian identitas, indikator progres membaca per bab, serta mode fokus pembaca agar siswa tetap nyaman membaca di desktop maupun ponsel.",
      engineering:
        "Memetakan 117 koordinat elemen isian melalui konfigurasi JSON di atas 24 halaman modul WebP ringan (total 16,7 MB), dengan penyimpanan otomatis di localStorage dan pengiriman jawaban via Google Apps Script.",
    },
    keyFeatures: [
      {
        title: "72 Halaman Modul Raster Ringan",
        description:
          "Seluruh halaman disajikan dalam format WebP beresolusi tinggi dengan navigasi bab, subbab, dan pelacakan status baca.",
      },
      {
        title: "117 Elemen Isian Langsung",
        description:
          "Mencakup 36 kolom uraian, 40 pilihan ganda, 15 sel tabel pengamatan, 5 isian hitung, dan 20 kolom identitas terhubung.",
      },
      {
        title: "Mode Fokus & Navigasi Keyboard",
        description:
          "Mendukung tombol panah kiri/kanan, pintasan F untuk mode fokus penuh, serta Tab/Enter untuk perpindahan antarisian.",
      },
      {
        title: "Pengumpulan ke Google Apps Script",
        description:
          "Jawaban siswa dikirim langsung ke endpoint Apps Script untuk pencatatan otomatis di Google Sheets dan arsip Drive.",
      },
    ],
    finalResult: {
      outcome:
        "Aplikasi web statis yang aktif di-deploy pada Vercel dan dapat digunakan langsung tanpa instalasi maupun proses build kompleks.",
      metrics: [
        "72 halaman modul Etno-STEAM",
        "117 elemen isian interaktif",
        "Aktif di modul-el-ipa.vercel.app",
      ],
    },
    gallery: [
      {
        src: "/portfolio/modul-el-ipa/page-cover.webp",
        alt: "Sampul Modul-el IPA Etno-STEAM",
        caption: "Sampul modul elektronik Suhu dan Kalor dalam Pembuatan Gula Jawa.",
        kind: "desktop",
      },
      {
        src: "/portfolio/modul-el-ipa/page-table.webp",
        alt: "Halaman Tabel Pengamatan Modul-el IPA",
        caption: "Contoh halaman lembar kerja pengamatan dan instruksi grafik siswa.",
        kind: "desktop",
      },
      {
        src: "/portfolio/modul-el-ipa/mobile.png",
        alt: "Tampilan Mobile Modul-el IPA",
        caption: "Layar pembuka Modul-el IPA pada viewport smartphone.",
        kind: "mobile",
      },
    ],
  },
  {
    slug: "ipa-belajar",
    index: "03",
    title: "IPA Belajar",
    category: "EdTech & Web-Based LMS",
    subcategory: "Learning Management System Mini",
    location: "Indonesia",
    role: "Arsitektur Database, Pengembangan Back-End PHP & Antarmuka Web",
    summary:
      "Aplikasi Learning Management System mini berbasis web untuk pembelajaran mandiri siswa SMP kelas 7 hingga 9. Dilengkapi pemisahan peran siswa dan admin, pembaca modul 69 halaman, kuis berbatas waktu, serta sistem badge.",
    heroImage: "/portfolio/ipa-belajar/login-desktop.png",
    technologies: ["PHP Native", "MySQL / MariaDB", "HTML5", "CSS3", "JavaScript"],
    background: {
      context:
        "IPA Belajar dibangun untuk mendukung kelas eksperimen pembelajaran IPA terstruktur dengan pencatatan progres belajar dan evaluasi berbasis database.",
      problem:
        "Guru membutuhkan sistem terpusat untuk memantau aktivitas baca materi siswa, mengelola bank soal kuis berbatas waktu, dan mengekspor rekap nilai kelas.",
      goal:
        "Membangun LMS ringan berbasis PHP Native dan MySQL yang mudah dijalankan di server lokal (XAMPP) maupun shared hosting standar.",
    },
    designAndDev: {
      designProcess:
        "Merancang antarmuka autentikasi yang jelas serta memisahkan alur navigasi antara portal belajar siswa (10 halaman) dan panel manajemen administrator.",
      engineering:
        "Dibangun menggunakan PHP Native dengan sesi terautentikasi dan hashing password bcrypt di atas 10 tabel MySQL relasional (users, materi, progress, kuis, soal, nilai_kuis, badge, badge_siswa, activities, login_logs).",
    },
    keyFeatures: [
      {
        title: "Portal Siswa & Pembaca Modul",
        description:
          "Menyajikan 69 halaman modul pembelajaran (WebP dengan fallback SVG), pelacakan progres per bab, serta riwayat belajar.",
      },
      {
        title: "Kuis Berbatas Waktu & Pembahasan",
        description:
          "Mendukung pengerjaan kuis pilihan ganda berdurasi 15 menit lengkap dengan penilaian otomatis dan kunci pembahasan.",
      },
      {
        title: "5 Badge Capaian Otomatis",
        description:
          "Sistem memberikan lencana otomatis saat siswa memenuhi syarat tertentu seperti menyelesaikan materi atau meraih nilai minimal 90.",
      },
      {
        title: "Panel Admin & Ekspor Laporan",
        description:
          "Guru dapat mengelola akun siswa, materi, bank soal, memantau log aktivitas, dan mengekspor laporan nilai.",
      },
    ],
    finalResult: {
      outcome:
        "Sistem LMS lengkap dengan 10 tabel database, 10 halaman siswa, dan panel admin penuh yang teruji berjalan di lingkungan PHP/MySQL.",
      metrics: [
        "10 tabel database MySQL relasional",
        "Autentikasi bcrypt & 2 role pengguna",
        "69 halaman modul & kuis berbatas waktu",
      ],
    },
    gallery: [
      {
        src: "/portfolio/ipa-belajar/bg-auth.jpg",
        alt: "Latar Visual Autentikasi IPA Belajar",
        caption: "Aset visual laboratorium IPA untuk halaman masuk sistem.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ipa-belajar/bg-app.jpg",
        alt: "Latar Visual Aplikasi IPA Belajar",
        caption: "Aset visual latar belakang ruang kerja pembelajaran.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ipa-belajar/login-mobile.png",
        alt: "Tampilan Mobile Login IPA Belajar",
        caption: "Antarmuka autentikasi siswa dan admin pada layar smartphone.",
        kind: "mobile",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): SobraProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

export function getRelatedProjects(currentSlug: string): SobraProject[] {
  return PROJECTS.filter((p) => p.slug !== currentSlug);
}
