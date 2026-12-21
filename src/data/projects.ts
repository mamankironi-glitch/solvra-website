export interface ProjectChapter {
  index: string;
  title: string;
  body: string;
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
  scope: string;
  summary: string;
  liveUrl?: string;
  heroImage: string;
  technologies: string[];
  highlights: string[];
  chapters: ProjectChapter[];
  gallery: ProjectGalleryItem[];
}

export const PROJECTS: SobraProject[] = [
  {
    slug: "ruang-antara-studio",
    index: "01",
    title: "Ruang Antara Studio",
    category: "Property / Architecture",
    subcategory: "Website Arsitektur",
    location: "Bandung, Jawa Barat",
    scope: "Desain & Pengembangan Website",
    summary:
      "Website arsitektur butik untuk Ruang Antara Studio, praktik di Bandung Utara yang berpegang pada modernisme tropis yang tenang. Editorial, tenang, dan dibangun sepenuhnya dengan HTML5, CSS3, serta JavaScript murni tanpa proses build.",
    liveUrl: "https://solvra-website-psi.vercel.app/proyek/ruang-antara-studio/index.html",
    heroImage: "/portfolio/ruang-antara-studio/home.png",
    technologies: ["HTML5", "CSS3", "JavaScript murni", "Vektor SVG"],
    highlights: [
      "Sistem desain editorial 10 halaman",
      "3 studi kasus proyek arsitektur",
      "Gambar kerja arsitektur vektor",
      "Zero-build: HTML, CSS, JS murni",
    ],
    chapters: [
      {
        index: "01",
        title: "Latar & Pendekatan",
        body: "Ruang Antara Studio adalah praktik arsitektur butik di Bandung Utara yang berpegang pada modernisme tropis yang tenang, kejujuran material, dan kepekaan iklim mikro. Website ini menyampaikan sikap tersebut tanpa berteriak: karya menjadi bukti utama dengan ruang baca yang lapang.",
      },
      {
        index: "02",
        title: "Bahasa Visual",
        body: "Standar estetika editorial menjadi dasar seluruh halaman menggunakan Newsreader untuk judul, Plus Jakarta Sans untuk teks tubuh, dan JetBrains Mono untuk notasi teknis skala gambar serta dimensi tapak. Sudut tegas tanpa gradien dan tanpa bayangan mengambang.",
      },
      {
        index: "03",
        title: "Struktur & Isi",
        body: "Sepuluh halaman tersusun rapi: beranda, profil studio beserta esai filosofi dan tim, portofolio dengan filter kategori, tiga studi kasus proyek (Lembang, Sangrai Roastery, Rumah Cihapit), lima lingkup layanan, proses enam tahap, jurnal, serta halaman kontak.",
      },
      {
        index: "04",
        title: "Teknik & Material Digital",
        body: "Dibangun tanpa kerangka kerja dan tanpa proses kompilasi: HTML5 semantik, CSS3 murni, dan JavaScript standar. Gambar kerja arsitektur digambar ulang sebagai vektor SVG (potongan, aksonometri, dan denah tapak) agar tajam di segala ukuran layar.",
      },
    ],
    gallery: [
      {
        src: "/portfolio/ruang-antara-studio/portfolio.png",
        alt: "Halaman Portofolio Ruang Antara Studio",
        caption: "Halaman indeks portofolio dengan filter kategori arsitektur.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/studio.png",
        alt: "Halaman Profil Studio Ruang Antara",
        caption: "Profil praktik IAI, filosofi modernisme tropis, dan tim.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-lembang.png",
        alt: "Studi Kasus Rumah Akhir Pekan Lembang",
        caption: "Studi kasus hunian 480 m² di Lembang lengkap dengan gambar kerja vektor.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-roastery.png",
        alt: "Studi Kasus Sangrai Roastery",
        caption: "Studi kasus komersial 320 m² gubah fungsi adaptif di Bandung.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/case-cihapit.png",
        alt: "Studi Kasus Rumah Cihapit",
        caption: "Studi kasus hunian 132 m² pada lahan sempit 6 meter dengan void tiga lantai.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ruang-antara-studio/layanan.png",
        alt: "Halaman Layanan Ruang Antara Studio",
        caption: "Penjabaran lima lingkup layanan arsitektur dan proses enam tahap.",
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
    category: "EdTech / Interactive Media",
    subcategory: "Modul Elektronik Etno-STEAM",
    location: "Yogyakarta, Indonesia",
    scope: "Desain Antarmuka & Aplikasi Web Interaktif",
    summary:
      "Website multimedia interaktif untuk pembelajaran IPA topik Suhu dan Kalor berbasis kearifan lokal pembuatan gula jawa. Menyajikan 72 halaman modul raster dengan 117 elemen isian interaktif yang tersimpan otomatis dan terhubung ke Google Apps Script.",
    liveUrl: "https://modul-el-ipa.vercel.app",
    heroImage: "/portfolio/modul-el-ipa/home.png",
    technologies: ["HTML5", "CSS3", "JavaScript", "WebP", "Google Apps Script"],
    highlights: [
      "72 halaman modul interaktif (WebP)",
      "117 elemen isian (uraian, PG, tabel)",
      "Mode fokus & navigasi keyboard penuh",
      "Integrasi pengumpulan via Apps Script",
    ],
    chapters: [
      {
        index: "01",
        title: "Konteks & Sasaran",
        body: "Dikembangkan untuk pembelajaran IPA SMP/MTs kelas VII dengan pendekatan Etno-STEAM pada topik Suhu dan Kalor dalam proses pembuatan gula jawa. Seluruh isi modul disajikan dalam format halaman asli agar siswa belajar dengan struktur visual buku kerja yang utuh.",
      },
      {
        index: "02",
        title: "Interaksi & Alur Belajar",
        body: "Alur dimulai dari layar pembuka, pengisian identitas siswa, cincin kemajuan loading, hingga Menu Utama dan Hub Belajar per bab (Materi, Eksperimen 1 dan 2, Latihan Soal I dan II). Setiap kartu menampilkan progres membaca dan jumlah jawaban yang sudah terisi.",
      },
      {
        index: "03",
        title: "117 Elemen Isian Langsung",
        body: "Sebanyak 117 titik isian (36 kolom uraian, 40 pilihan ganda, 15 sel tabel pengamatan, 5 isian hitung, dan 20 kolom identitas) dipetakan presisi di atas 24 halaman modul melalui koordinat JSON dengan penyimpanan otomatis ke localStorage.",
      },
      {
        index: "04",
        title: "Arsitektur Statis & Ringan",
        body: "Berjalan sebagai aplikasi statis tanpa proses build dengan total aset 72 halaman WebP ringan (16,7 MB). Pengumpulan jawaban siswa dikirim langsung melalui endpoint Google Apps Script ke Google Sheets dan arsip Drive.",
      },
    ],
    gallery: [
      {
        src: "/portfolio/modul-el-ipa/page-cover.webp",
        alt: "Sampul Modul-el IPA Etno-STEAM",
        caption: "Sampul modul elektronik Suhu dan Kalor berbasis Etno-STEAM.",
        kind: "desktop",
      },
      {
        src: "/portfolio/modul-el-ipa/page-table.webp",
        alt: "Halaman Tabel Pengamatan Modul-el IPA",
        caption: "Halaman lembar kerja pengamatan dan pembuatan grafik siswa.",
        kind: "desktop",
      },
      {
        src: "/portfolio/modul-el-ipa/mobile.png",
        alt: "Tampilan Mobile Modul-el IPA",
        caption: "Tampilan pembuka Modul-el IPA pada layar smartphone.",
        kind: "mobile",
      },
    ],
  },
  {
    slug: "ipa-belajar",
    index: "03",
    title: "IPA Belajar",
    category: "EdTech / Web-Based LMS",
    subcategory: "Learning Management System Mini",
    location: "Indonesia",
    scope: "Full-Stack Web Development & Sistem Database",
    summary:
      "Aplikasi Learning Management System mini berbasis web untuk pembelajaran mandiri siswa SMP kelas 7 hingga 9. Dilengkapi pemisahan peran siswa dan admin, 69 halaman modul pembelajaran, kuis berbatas waktu, pelacakan progres, serta sistem lencana otomatis.",
    heroImage: "/portfolio/ipa-belajar/login-desktop.png",
    technologies: ["PHP Native", "MySQL / MariaDB", "HTML5", "CSS3", "JavaScript"],
    highlights: [
      "10 tabel database relasional MySQL",
      "Autentikasi bcrypt & 2 role (Admin/Siswa)",
      "Kuis berbatas waktu 15 menit + pembahasan",
      "5 badge capaian otomatis & ekspor laporan",
    ],
    chapters: [
      {
        index: "01",
        title: "Identitas & Fungsi Sistem",
        body: "IPA Belajar dirancang sebagai LMS mini berbasis web untuk mendukung pembelajaran mandiri IPA pada jenjang SMP/MTs. Sistem memfasilitasi dua peran utama: portal belajar siswa dan panel manajemen penuh untuk guru atau administrator.",
      },
      {
        index: "02",
        title: "Arsitektur PHP Native & Database",
        body: "Dibangun dengan PHP Native tanpa framework di atas 10 tabel MySQL/MariaDB (users, login_logs, activities, materi, progress, kuis, soal, nilai_kuis, badge, dan badge_siswa). Keamanan sesi menggunakan PHP session dan hashing kata sandi bcrypt.",
      },
      {
        index: "03",
        title: "Fitur Portal Siswa & Kuis",
        body: "Siswa dapat mengakses 10 halaman utama mulai dari dashboard progres, pembaca modul 69 halaman (WebP dengan fallback otomatis ke SVG), kuis pilihan ganda berbatas waktu 15 menit lengkap dengan kunci pembahasan, hingga halaman riwayat dan lencana capaian.",
      },
      {
        index: "04",
        title: "Panel Administrator & Laporan",
        body: "Administrator memiliki kontrol penuh untuk mengelola akun siswa, materi per bab, bank soal kuis, memantau log aktivitas login, serta mengekspor laporan nilai siswa secara terstruktur.",
      },
    ],
    gallery: [
      {
        src: "/portfolio/ipa-belajar/bg-auth.jpg",
        alt: "Latar Visual Autentikasi IPA Belajar",
        caption: "Aset visual laboratorium IPA untuk halaman autentikasi pengguna.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ipa-belajar/bg-app.jpg",
        alt: "Latar Visual Aplikasi IPA Belajar",
        caption: "Aset visual ruang kerja laboratorium pada antarmuka aplikasi.",
        kind: "desktop",
      },
      {
        src: "/portfolio/ipa-belajar/login-mobile.png",
        alt: "Tampilan Mobile Login IPA Belajar",
        caption: "Antarmuka masuk siswa dan admin pada layar smartphone.",
        kind: "mobile",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): SobraProject | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
