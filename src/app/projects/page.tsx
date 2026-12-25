import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PROJECTS } from "@/data/projects";
import { NAV_LINKS, SOLVRA_CONTACT, buildWhatsAppLink } from "@/data/solvra";

export const metadata: Metadata = {
  title: "Projects | SOLVRA Digital Website Studio",
  description:
    "Karya terpilih SOLVRA Digital Website Studio. Menampilkan proyek nyata lengkap dengan studi kasus, desain, dan implementasi.",
};

export default function ProjectsPage() {
  const [ruangAntara, modulElIpa, ipaBelajar] = PROJECTS;

  const consultHref = buildWhatsAppLink(
    "Halo SOLVRA, saya telah melihat portfolio SOLVRA dan ingin berdiskusi mengenai proyek website bisnis saya."
  );

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen overflow-x-clip bg-[#F8FAFC] text-[#071224]">
        <CustomCursor />
        <Navbar defaultTheme="light" />

        <main>
          {/* ============================================================
              EDITORIAL HEADER (Light Architectural Surface)
             ============================================================ */}
          <section
            data-header-theme="light"
            className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    Projects
                  </p>
                  <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#071224] md:text-6xl">
                    Karya nyata dari masalah bisnis yang nyata.
                  </h1>
                </div>

                <p className="text-sm leading-relaxed text-[#475569] md:col-span-5 md:text-base">
                  Setiap proyek dikerjakan berdasarkan kebutuhan spesifik klien,
                  mulai dari website arsitektur editorial hingga sistem
                  pembelajaran berbasis web.
                </p>
              </div>
            </div>
          </section>

          {/* ============================================================
              PROYEK 01: RUANG ANTARA STUDIO — Full-Width Flagship Showcase
             ============================================================ */}
          <section
            data-header-theme="light"
            className="bg-white px-6 py-20 md:px-12 md:py-28"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="grid grid-cols-1 gap-6 border-b border-[#E2E8F0] pb-10 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-medium text-[#64748B]">
                    <span className="font-mono text-[#2563EB]">{ruangAntara.index}</span>
                    <span>{ruangAntara.category}</span>
                    <span>{ruangAntara.location}</span>
                  </div>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#071224] md:text-5xl">
                    {ruangAntara.title}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-4 lg:col-span-5 lg:justify-end">
                  <Link
                    href={`/projects/${ruangAntara.slug}`}
                    data-cursor="CASE"
                    className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#071224]"
                  >
                    <span>Lihat Studi Kasus</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </Link>

                  {ruangAntara.liveUrl && (
                    <a
                      href={ruangAntara.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="LIVE"
                      className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-5 py-3.5 text-[13px] font-medium text-[#071224] transition-colors duration-300 hover:border-[#071224]"
                    >
                      <span>Live Preview</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>

              <Link
                href={`/projects/${ruangAntara.slug}`}
                data-cursor="OPEN"
                className="group mt-10 block overflow-hidden border border-[#E2E8F0] bg-[#F1F5F9]"
              >
                <img
                  src={ruangAntara.heroImage}
                  alt={`${ruangAntara.title} Desktop Preview`}
                  className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                />
              </Link>

              <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
                <p className="text-base leading-relaxed text-[#334155] lg:col-span-6">
                  {ruangAntara.summary}
                </p>

                <div className="grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-6 sm:grid-cols-3 lg:col-span-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                      Peran
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#071224]">
                      {ruangAntara.role}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                      Teknologi
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#071224]">
                      {ruangAntara.technologies.join(", ")}
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                      Hasil
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#071224]">
                      {ruangAntara.finalResult.metrics[0]}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              PROYEK 02: MODUL-EL IPA — Asymmetric Split Editorial Layout
             ============================================================ */}
          <section
            data-header-theme="light"
            className="border-t border-[#E2E8F0] bg-[#F8FAFC] px-6 py-20 md:px-12 md:py-28"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                {/* Left 5 cols: Editorial Info */}
                <div className="lg:col-span-5">
                  <div className="flex items-center gap-3 text-xs font-medium text-[#64748B]">
                    <span className="font-mono text-[#2563EB]">{modulElIpa.index}</span>
                    <span>{modulElIpa.category}</span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#071224] md:text-5xl">
                    {modulElIpa.title}
                  </h2>

                  <p className="mt-5 text-sm leading-relaxed text-[#475569] md:text-base">
                    {modulElIpa.summary}
                  </p>

                  <ul className="mt-7 space-y-2.5 border-t border-[#CBD5E1] pt-6 text-sm text-[#1E293B]">
                    {modulElIpa.keyFeatures.map((feat) => (
                      <li key={feat.title} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#2563EB]" />
                        <span>{feat.title}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono text-[11px] text-[#64748B]">
                    {modulElIpa.technologies.join(" · ")}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${modulElIpa.slug}`}
                      data-cursor="CASE"
                      className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#071224]"
                    >
                      <span>Lihat Studi Kasus</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>

                    {modulElIpa.liveUrl && (
                      <a
                        href={modulElIpa.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="LIVE"
                        className="inline-flex items-center gap-2 border border-[#CBD5E1] bg-white px-5 py-3.5 text-[13px] font-medium text-[#071224] transition-colors duration-300 hover:border-[#071224]"
                      >
                        <span>Live Preview</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>

                {/* Right 7 cols: Layered Visual Composition */}
                <div className="grid grid-cols-12 gap-4 lg:col-span-7">
                  <Link
                    href={`/projects/${modulElIpa.slug}`}
                    data-cursor="OPEN"
                    className="group col-span-12 overflow-hidden border border-[#E2E8F0] bg-white"
                  >
                    <img
                      src={modulElIpa.heroImage}
                      alt={`${modulElIpa.title} Live Preview`}
                      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    />
                  </Link>
                  <div className="col-span-6 overflow-hidden border border-[#E2E8F0] bg-white">
                    <img
                      src="/portfolio/modul-el-ipa/page-cover.webp"
                      alt="Sampul Modul-el IPA"
                      className="h-64 w-full object-cover object-top"
                    />
                  </div>
                  <div className="col-span-6 overflow-hidden border border-[#E2E8F0] bg-white">
                    <img
                      src="/portfolio/modul-el-ipa/page-table.webp"
                      alt="Tabel Pengamatan Modul-el IPA"
                      className="h-64 w-full object-cover object-top"
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              PROYEK 03: IPA BELAJAR — Reversed Architectural Showcase
             ============================================================ */}
          <section
            data-header-theme="light"
            className="border-t border-[#E2E8F0] bg-white px-6 py-20 md:px-12 md:py-28"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
                {/* Left 7 cols: Visual Preview (Reversed rhythm) */}
                <div className="order-2 grid grid-cols-12 gap-4 lg:order-1 lg:col-span-7">
                  <Link
                    href={`/projects/${ipaBelajar.slug}`}
                    data-cursor="OPEN"
                    className="group col-span-12 overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]"
                  >
                    <img
                      src={ipaBelajar.heroImage}
                      alt={`${ipaBelajar.title} Portal Login`}
                      className="h-auto w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.015]"
                    />
                  </Link>
                  <div className="col-span-7 overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src="/portfolio/ipa-belajar/bg-app.jpg"
                      alt="Lingkungan Laboratorium IPA Belajar"
                      className="h-52 w-full object-cover"
                    />
                  </div>
                  <div className="col-span-5 overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                    <img
                      src="/portfolio/ipa-belajar/login-mobile.png"
                      alt="Tampilan Mobile IPA Belajar"
                      className="h-52 w-full object-cover object-top"
                    />
                  </div>
                </div>

                {/* Right 5 cols: Editorial Info */}
                <div className="order-1 lg:order-2 lg:col-span-5">
                  <div className="flex items-center gap-3 text-xs font-medium text-[#64748B]">
                    <span className="font-mono text-[#2563EB]">{ipaBelajar.index}</span>
                    <span>{ipaBelajar.category}</span>
                  </div>

                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#071224] md:text-5xl">
                    {ipaBelajar.title}
                  </h2>

                  <p className="mt-5 text-sm leading-relaxed text-[#475569] md:text-base">
                    {ipaBelajar.summary}
                  </p>

                  <ul className="mt-7 space-y-2.5 border-t border-[#CBD5E1] pt-6 text-sm text-[#1E293B]">
                    {ipaBelajar.keyFeatures.map((feat) => (
                      <li key={feat.title} className="flex items-center gap-2.5">
                        <span className="h-1.5 w-1.5 shrink-0 bg-[#2563EB]" />
                        <span>{feat.title}</span>
                      </li>
                    ))}
                  </ul>

                  <p className="mt-6 font-mono text-[11px] text-[#64748B]">
                    {ipaBelajar.technologies.join(" · ")}
                  </p>

                  <div className="mt-8 flex flex-wrap items-center gap-4">
                    <Link
                      href={`/projects/${ipaBelajar.slug}`}
                      data-cursor="CASE"
                      className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#071224]"
                    >
                      <span>Lihat Studi Kasus</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              CLOSING INVITATION BAND (Dark Surface -> Adaptive Header Dark)
             ============================================================ */}
          <section
            data-header-theme="dark"
            className="bg-[#060F1E] px-6 py-24 text-white md:px-12 md:py-32"
          >
            <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
                  Proyek Berikutnya
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white md:text-5xl">
                  Bisnis Anda bisa menjadi proyek berikutnya.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#CBD5E1] md:text-base">
                  Setiap proyek dimulai dari pemahaman masalah bisnis Anda. Mari
                  mulai percakapan dan rancang website yang tepat bersama.
                </p>
              </div>

              <div>
                <a
                  href={consultHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="CHAT"
                  className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-7 py-4 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#3B82F6]"
                >
                  <span>Mulai Proyek Anda</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </div>
          </section>
        </main>

        {/* Minimalist Footer */}
        <footer
          data-header-theme="dark"
          className="border-t border-white/10 bg-[#060F1E] px-6 py-12 text-white md:px-12"
        >
          <div className="mx-auto max-w-[1400px]">
            <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
              <div className="flex items-center gap-5">
                <img
                  src="/logo-solvra-white.png"
                  alt="SOLVRA"
                  className="h-6 w-auto object-contain"
                />
                <span className="h-4 w-[1px] bg-white/20" />
                <span className="text-xs font-medium text-white/60">
                  {SOLVRA_CONTACT.location}
                </span>
              </div>

              <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="text-xs font-medium text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </Link>
                ))}
                <a
                  href={SOLVRA_CONTACT.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-white/70 transition-colors duration-300 hover:text-white"
                >
                  WhatsApp
                </a>
                <a
                  href={SOLVRA_CONTACT.emailHref}
                  className="text-xs font-medium text-white/70 transition-colors duration-300 hover:text-white"
                >
                  Email
                </a>
              </nav>
            </div>

            <div className="mt-8 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-white/45 sm:flex-row">
              <p>{SOLVRA_CONTACT.copyright}</p>
              <a
                href="#top"
                className="text-xs font-medium text-white/65 transition-colors duration-300 hover:text-white"
              >
                Kembali ke atas ↑
              </a>
            </div>
          </div>
        </footer>
      </div>
    </SmoothScrollProvider>
  );
}
