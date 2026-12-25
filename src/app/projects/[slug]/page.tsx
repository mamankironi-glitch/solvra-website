import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from "lucide-react";
import { CustomCursor } from "@/components/CustomCursor";
import { Navbar } from "@/components/Navbar";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { PROJECTS, getProjectBySlug, getRelatedProjects } from "@/data/projects";
import { NAV_LINKS, SOLVRA_CONTACT, buildWhatsAppLink } from "@/data/solvra";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Projects | SOLVRA" };
  return {
    title: `${project.title} | Projects SOLVRA`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const relatedProjects = getRelatedProjects(project.slug);
  const desktopGallery = project.gallery.filter((g) => g.kind === "desktop");
  const mobileGallery = project.gallery.filter((g) => g.kind === "mobile");

  const consultHref = buildWhatsAppLink(
    `Halo SOLVRA, saya telah melihat studi kasus ${project.title} dan ingin mendiskusikan pembuatan website untuk bisnis saya.`
  );

  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen overflow-x-clip bg-white text-[#071224]">
        <CustomCursor />
        <Navbar defaultTheme="light" />

        <main>
          {/* ============================================================
              1. PROJECT OVERVIEW
             ============================================================ */}
          <section
            data-header-theme="light"
            className="border-b border-[#E2E8F0] bg-[#F8FAFC] px-6 pb-16 pt-28 md:px-12 md:pb-24 md:pt-40"
          >
            <div className="mx-auto max-w-[1400px]">
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-xs font-medium text-[#475569] transition-colors hover:text-[#071224]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Kembali ke Projects</span>
              </Link>

              <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-8">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    {project.index} / {project.category}
                  </p>
                  <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.06] tracking-[-0.03em] text-[#071224] md:text-6xl">
                    {project.title}
                  </h1>
                  <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#475569] md:text-lg">
                    {project.summary}
                  </p>
                </div>

                <div className="flex lg:col-span-4 lg:justify-end">
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="LIVE"
                      className="inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#071224]"
                    >
                      <span>Buka Situs Langsung</span>
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  ) : (
                    <a
                      href={consultHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="CHAT"
                      className="inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#071224]"
                    >
                      <span>Konsultasikan Sistem Serupa</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  )}
                </div>
              </div>

              {/* Overview Specs Grid */}
              <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#CBD5E1] pt-8 sm:grid-cols-2 lg:grid-cols-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                    Kategori
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#071224]">
                    {project.subcategory}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                    Lokasi
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#071224]">
                    {project.location}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                    Peran &amp; Kontribusi
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#071224]">
                    {project.role}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                    Teknologi
                  </p>
                  <p className="mt-2 text-sm font-medium text-[#071224]">
                    {project.technologies.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              2. PROJECT VISUAL (Hero Screenshot)
             ============================================================ */}
          <section
            data-header-theme="light"
            className="bg-white px-6 py-12 md:px-12 md:py-20"
          >
            <div className="mx-auto max-w-[1400px]">
              <figure>
                <div className="overflow-hidden border border-[#E2E8F0] bg-[#F8FAFC]">
                  <img
                    src={project.heroImage}
                    alt={`${project.title} tampilan utama`}
                    className="h-auto w-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-mono text-[11px] text-[#64748B]">
                  Tampilan utama {project.title} ({project.subcategory}).
                </figcaption>
              </figure>
            </div>
          </section>

          {/* ============================================================
              3. PROJECT BACKGROUND & 4. DESIGN AND DEVELOPMENT
             ============================================================ */}
          <section
            data-header-theme="light"
            className="bg-white px-6 pb-20 pt-4 md:px-12 md:pb-28"
          >
            <div className="mx-auto max-w-[1400px] divide-y divide-[#E2E8F0] border-y border-[#E2E8F0]">
              {/* 3. Project Background */}
              <div className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    01 / Project Background
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#071224] md:text-3xl">
                    Latar belakang, masalah, dan tujuan.
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                      Konteks
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      {project.background.context}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                      Permasalahan
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      {project.background.problem}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                      Tujuan
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      {project.background.goal}
                    </p>
                  </div>
                </div>
              </div>

              {/* 4. Design and Development */}
              <div className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    02 / Design &amp; Development
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#071224] md:text-3xl">
                    Pendekatan desain dan implementasi teknis.
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                      Desain &amp; UI/UX
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] md:text-[15px]">
                      {project.designAndDev.designProcess}
                    </p>
                  </div>
                  <div>
                    <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#64748B]">
                      Pengembangan Sistem
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] md:text-[15px]">
                      {project.designAndDev.engineering}
                    </p>
                  </div>
                </div>
              </div>

              {/* 5. Key Features */}
              <div className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:py-16">
                <div className="lg:col-span-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    03 / Key Features
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#071224] md:text-3xl">
                    Fitur utama yang diimplementasikan.
                  </h2>
                </div>

                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-8">
                  {project.keyFeatures.map((feat, idx) => (
                    <div
                      key={feat.title}
                      className="border-t border-[#E2E8F0] pt-5"
                    >
                      <span className="font-mono text-[11px] text-[#2563EB]">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-2 font-display text-lg font-semibold tracking-[-0.015em] text-[#071224]">
                        {feat.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              6. FINAL RESULT & CURATED GALLERY
             ============================================================ */}
          <section
            data-header-theme="light"
            className="bg-[#F8FAFC] px-6 py-20 md:px-12 md:py-28"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="grid grid-cols-1 gap-8 border-b border-[#CBD5E1] pb-12 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    04 / Final Result
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#071224] md:text-4xl">
                    Hasil implementasi dan dokumentasi visual.
                  </h2>
                  <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] md:text-base">
                    {project.finalResult.outcome}
                  </p>
                </div>

                <ul className="space-y-2 lg:col-span-5 lg:text-right">
                  {project.finalResult.metrics.map((m) => (
                    <li
                      key={m}
                      className="font-mono text-xs tracking-[0.06em] text-[#1E293B]"
                    >
                      {m}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Desktop Gallery */}
              <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                {desktopGallery.map((item) => (
                  <figure key={item.src} className="flex flex-col">
                    <div className="aspect-[16/10] overflow-hidden border border-[#E2E8F0] bg-white">
                      <img
                        src={item.src}
                        alt={item.alt}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                    </div>
                    <figcaption className="mt-3 text-xs text-[#475569]">
                      {item.caption}
                    </figcaption>
                  </figure>
                ))}
              </div>

              {/* Mobile Gallery */}
              {mobileGallery.length > 0 && (
                <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                  {mobileGallery.map((item) => (
                    <figure key={item.src} className="flex flex-col">
                      <div className="aspect-[9/16] overflow-hidden border border-[#E2E8F0] bg-white">
                        <img
                          src={item.src}
                          alt={item.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top"
                        />
                      </div>
                      <figcaption className="mt-3 text-xs text-[#475569]">
                        {item.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              )}
            </div>
          </section>

          {/* ============================================================
              7. RELATED PROJECTS
             ============================================================ */}
          <section
            data-header-theme="light"
            className="border-t border-[#E2E8F0] bg-white px-6 py-20 md:px-12 md:py-24"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="mb-10 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    05 / Related Projects
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold tracking-[-0.025em] text-[#071224] md:text-3xl">
                    Proyek lainnya dari SOLVRA.
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="hidden text-xs font-medium text-[#2563EB] hover:underline sm:inline-block"
                >
                  Semua Projects →
                </Link>
              </div>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                {relatedProjects.map((rel) => (
                  <Link
                    key={rel.slug}
                    href={`/projects/${rel.slug}`}
                    data-cursor="OPEN"
                    className="group block border border-[#E2E8F0] bg-[#F8FAFC] transition-colors duration-300 hover:border-[#2563EB]"
                  >
                    <div className="aspect-[16/9] overflow-hidden border-b border-[#E2E8F0] bg-white">
                      <img
                        src={rel.heroImage}
                        alt={rel.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                    <div className="flex items-center justify-between p-6">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#64748B]">
                          {rel.index} · {rel.category}
                        </p>
                        <h3 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#071224] group-hover:text-[#2563EB]">
                          {rel.title}
                        </h3>
                      </div>
                      <ArrowRight className="h-4 w-4 text-[#64748B] transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#2563EB]" />
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================
              CLOSING CTA (Dark Surface -> Adaptive Header Dark)
             ============================================================ */}
          <section
            data-header-theme="dark"
            className="bg-[#060F1E] px-6 py-24 text-white md:px-12 md:py-28"
          >
            <div className="mx-auto flex max-w-[1400px] flex-col justify-between gap-8 lg:flex-row lg:items-end">
              <div className="max-w-2xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
                  Mulai Proyek
                </p>
                <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-white md:text-5xl">
                  Siap membangun website dengan standar yang sama?
                </h2>
              </div>

              <a
                href={consultHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-7 py-4 text-[13px] font-semibold text-white transition-colors duration-300 hover:bg-[#3B82F6]"
              >
                <span>Konsultasikan Proyek</span>
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </section>
        </main>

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
