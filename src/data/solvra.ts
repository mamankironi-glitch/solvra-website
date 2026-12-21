export interface ServiceItem {
  index: string;
  title: string;
  line: string;
  focus: string[];
}

export interface ProcessStep {
  index: string;
  title: string;
  summary: string;
}

export interface PricingPackage {
  index: string;
  name: string;
  pricePrefix?: string;
  price: string;
  tagline: string;
  recommended?: boolean;
  idealFor: string;
  features: string[];
  ctaLabel: string;
}

export const SOLVRA_CONTACT = {
  brand: "SOLVRA",
  subtitle: "Digital Website Studio",
  location: "Indonesia",
  whatsappNumberDisplay: "+62 838 6606 4905",
  whatsappBaseUrl: "https://wa.me/6283866064905",
  email: "mamankironi@gmail.com",
  emailHref: "mailto:mamankironi@gmail.com",
  copyright: "© 2026 SOLVRA. Seluruh hak cipta dilindungi.",
} as const;

export function buildWhatsAppLink(message: string): string {
  return `${SOLVRA_CONTACT.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Layanan", href: "/#layanan" },
  { label: "Tentang", href: "/#tentang" },
  { label: "Proses", href: "/#proses" },
  { label: "Paket", href: "/#paket" },
] as const;

export const SERVICES: ServiceItem[] = [
  {
    index: "01",
    title: "Website Design",
    line: "Struktur informasi yang jernih, tipografi terukur, dan identitas visual yang konsisten dengan brand Anda.",
    focus: ["Wireframe", "UI System", "Responsive"],
  },
  {
    index: "02",
    title: "Website Development",
    line: "Dibangun dengan arsitektur web modern yang cepat, ringan, aman, dan mudah dirawat dalam jangka panjang.",
    focus: ["Next.js", "Technical SEO", "CMS"],
  },
  {
    index: "03",
    title: "Digital Experience",
    line: "Interaksi yang tepat guna dan alur kunjungan yang mengarahkan calon klien langsung menuju aksi.",
    focus: ["User Journey", "Motion", "Analytics"],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  { index: "01", title: "Discover", summary: "Memahami bisnis dan tujuan utama." },
  { index: "02", title: "Strategize", summary: "Menyusun struktur dan alur pengunjung." },
  { index: "03", title: "Design", summary: "Merancang antarmuka bersih dan terarah." },
  { index: "04", title: "Develop", summary: "Membangun kode cepat dan responsif." },
  { index: "05", title: "Launch", summary: "Pengujian penuh, rilis, dan dukungan." },
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    index: "01",
    name: "Starter",
    price: "Rp499.000",
    tagline:
      "Landing page sederhana untuk memperkenalkan bisnis, layanan, atau personal brand secara profesional.",
    idealFor:
      "Personal branding, produk sederhana, dan bisnis yang baru memulai kehadiran digital.",
    features: [
      "Maksimal 1 halaman",
      "Responsive design",
      "Desain landing page sederhana",
      "CTA WhatsApp atau kontak",
      "SEO dasar",
    ],
    ctaLabel: "Pilih Starter",
  },
  {
    index: "02",
    name: "Ready",
    price: "Rp799.000",
    tagline:
      "Website hingga 5 halaman dengan struktur informasi yang rapi dan responsif.",
    idealFor: "UMKM, bisnis lokal, jasa profesional, dan perusahaan kecil.",
    features: [
      "Maksimal 5 halaman",
      "Responsive design",
      "Navigasi website",
      "Formulir kontak",
      "Integrasi WhatsApp",
      "SEO dasar",
    ],
    ctaLabel: "Pilih Ready",
  },
  {
    index: "03",
    name: "CMS",
    price: "Rp1.299.000",
    tagline:
      "Website dengan sistem pengelolaan konten agar informasi dapat diperbarui secara mandiri.",
    idealFor:
      "Bisnis yang rutin memperbarui artikel, berita, informasi, atau katalog konten.",
    features: [
      "Maksimal 5 halaman",
      "Sistem pengelolaan konten standar",
      "Dashboard administrator",
      "Pengelolaan artikel atau konten",
      "Responsive design",
      "SEO dasar",
    ],
    ctaLabel: "Pilih CMS",
  },
  {
    index: "04",
    name: "Business",
    price: "Rp2.999.000",
    tagline:
      "Website profesional dengan desain yang disesuaikan untuk membangun kredibilitas dan mengembangkan bisnis.",
    recommended: true,
    idealFor: "Bisnis berkembang, perusahaan, klinik, properti, dan konsultan.",
    features: [
      "Maksimal 10 halaman",
      "Custom visual sesuai brand",
      "CMS dan pengelolaan konten",
      "Formulir inquiry",
      "Integrasi WhatsApp dan Google Maps",
      "Google Analytics",
      "Technical SEO dasar",
      "Optimasi performa",
      "Maksimal 3 kali revisi desain",
      "Dukungan minor pascapeluncuran",
    ],
    ctaLabel: "Mulai Proyek",
  },
  {
    index: "05",
    name: "Business Pro",
    price: "Rp4.499.000",
    tagline:
      "Pengembangan website dengan pendekatan UI/UX custom, design system, dan identitas digital yang lebih eksklusif.",
    idealFor:
      "Brand premium, perusahaan, dan bisnis yang membutuhkan pengalaman digital khusus.",
    features: [
      "Maksimal 10 halaman",
      "Custom UI/UX",
      "Design system",
      "Desain visual lebih eksklusif",
      "Interaksi dan animasi khusus",
      "CMS sesuai kebutuhan",
      "Optimasi performa",
      "Technical SEO",
      "Maksimal 3 kali revisi desain",
      "Dukungan pascapeluncuran",
    ],
    ctaLabel: "Konsultasikan Proyek",
  },
  {
    index: "06",
    name: "Custom",
    pricePrefix: "Mulai dari",
    price: "Rp5.999.000",
    tagline:
      "Pengembangan website dengan backend, database, autentikasi, integrasi, dan alur kerja sesuai kebutuhan bisnis.",
    idealFor: "Bisnis dengan kebutuhan sistem dan fungsionalitas khusus.",
    features: [
      "Backend sesuai kebutuhan",
      "Database",
      "Sistem autentikasi",
      "Pengaturan role dan akses pengguna jika diperlukan",
      "Integrasi API",
      "Dashboard khusus",
      "Alur kerja bisnis khusus",
      "Ruang lingkup ditentukan melalui konsultasi",
    ],
    ctaLabel: "Diskusikan Kebutuhan",
  },
  {
    index: "07",
    name: "Web Application",
    pricePrefix: "Mulai dari",
    price: "Rp9.999.000",
    tagline:
      "Pengembangan aplikasi web, dashboard, portal pelanggan, hingga MVP produk digital.",
    idealFor:
      "Startup, perusahaan, dan bisnis yang membutuhkan aplikasi berbasis web.",
    features: [
      "Arsitektur aplikasi web",
      "Database",
      "Autentikasi pengguna",
      "Dashboard",
      "Multi-user sesuai kebutuhan",
      "Pengaturan hak akses",
      "Integrasi API jika diperlukan",
      "Pengembangan MVP",
      "Pengujian fungsional",
    ],
    ctaLabel: "Konsultasi Pengembangan",
  },
];

export const PRICING_NOTE =
  "Harga yang tercantum merupakan harga awal dan dapat disesuaikan dengan kebutuhan serta ruang lingkup proyek.";

export const PRICING_TERMS = [
  "Domain dan hosting dihitung terpisah kecuali dinyatakan dalam paket.",
  "Materi dan konten disediakan oleh klien.",
  "Revisi mengikuti ketentuan masing-masing paket.",
  "Fitur tambahan dapat dikenakan biaya terpisah.",
  "Maintenance tersedia sebagai layanan tambahan.",
] as const;
