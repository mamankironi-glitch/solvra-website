"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { CinematicIntro } from "@/components/CinematicIntro";
import { CustomCursor } from "@/components/CustomCursor";
import { MagneticButton } from "@/components/MagneticButton";
import { Navbar } from "@/components/Navbar";
import { PricingList } from "@/components/PricingList";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StudioCanvas3D } from "@/components/StudioCanvas3D";
import {
  NAV_LINKS,
  PROCESS_STEPS,
  SERVICES,
  SOLVRA_CONTACT,
  buildWhatsAppLink,
} from "@/data/solvra";

gsap.registerPlugin(ScrollTrigger);

export function StudioExperience() {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [loadPct, setLoadPct] = useState(0);
  const [studioReady, setStudioReady] = useState(false);

  const handleLoadProgress = useCallback((pct: number) => {
    setLoadPct(pct);
  }, []);

  const handleStudioReady = useCallback(() => {
    setStudioReady(true);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      // 1. Hero Bottom Editorial Reveal (proportional, clean, zero boxes)
      gsap.fromTo(
        ".hero-reveal-line",
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1.5,
          stagger: 0.16,
          ease: "power4.out",
          delay: 1.05,
        }
      );

      gsap.fromTo(
        ".hero-reveal-meta",
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.35,
          stagger: 0.12,
          ease: "power3.out",
          delay: 1.35,
        }
      );

      // 2. Services Asymmetric Editorial Rows (staggered reveal + hairline sweep)
      gsap.utils.toArray<HTMLElement>(".service-row").forEach((row, i) => {
        gsap.fromTo(
          row,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.35,
            delay: i * 0.08,
            ease: "power4.out",
            scrollTrigger: {
              trigger: row,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });

      // 3. About Split Screen Layered Reveal
      gsap.fromTo(
        ".about-reveal",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.45,
          stagger: 0.14,
          ease: "power4.out",
          scrollTrigger: {
            trigger: "#tentang",
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 4. Process Horizontal Timeline Sequential Progress Line + Nodes
      gsap.fromTo(
        ".process-progress-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.6,
          ease: "power3.inOut",
          scrollTrigger: {
            trigger: "#proses",
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        }
      );

      gsap.fromTo(
        ".process-node",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.3,
          stagger: 0.15,
          ease: "power4.out",
          scrollTrigger: {
            trigger: "#proses",
            start: "top 72%",
            toggleActions: "play none none reverse",
          },
        }
      );

      // 5. Generic Slow Cinematic Section Transitions
      gsap.utils.toArray<HTMLElement>(".cinematic-fade").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1.4,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 84%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const heroWhatsApp = buildWhatsAppLink(
    "Halo SOLVRA, saya ingin mulai konsultasi pembuatan website untuk bisnis saya."
  );

  return (
    <SmoothScrollProvider>
      <div ref={rootRef} id="top" className="relative min-h-screen text-white">
        <CinematicIntro loadPct={loadPct} studioReady={studioReady} />
        <CustomCursor />
        <StudioCanvas3D
          onLoadProgress={handleLoadProgress}
          onStudioReady={handleStudioReady}
        />
        <Navbar />

        <main className="relative z-10">
          {/* ============================================================
              A. HERO: Pure Fullscreen 3D Studio + Bottom Editorial Row
                 Upper 72% unobstructed 3D room; zero floating blur boxes
             ============================================================ */}
          <section
            data-header-theme="dark"
            className="relative flex min-h-[100svh] flex-col justify-end"
          >
            {/* Soft bottom-up architectural gradient anchored to floor edge only */}
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[52svh]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,15,30,0) 0%, rgba(6,15,30,0.62) 48%, rgba(6,15,30,0.92) 100%)",
              }}
            />

            <div className="relative mx-auto w-full max-w-[1400px] px-6 pb-10 pt-32 md:px-12 md:pb-14">
              <div className="grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-8 lg:grid-cols-12 lg:gap-12">
                {/* Left 7 cols: Proportional 2-Line Editorial Headline */}
                <div className="lg:col-span-7">
                  <p className="hero-reveal-meta font-mono text-[11px] uppercase tracking-[0.22em] text-[#93C5FD]">
                    {SOLVRA_CONTACT.subtitle}
                  </p>
                  <h1 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-[48px]">
                    <span className="block overflow-hidden pb-1">
                      <span className="hero-reveal-line block">
                        Website yang membangun
                      </span>
                    </span>
                    <span className="block overflow-hidden pb-1">
                      <span className="hero-reveal-line block">
                        kepercayaan{" "}
                        <span className="text-[#60A5FA]">bisnis Anda.</span>
                      </span>
                    </span>
                  </h1>
                </div>

                {/* Right 5 cols: Concise 1-Sentence Copy + Primary & Secondary CTA */}
                <div className="hero-reveal-meta flex flex-col justify-end lg:col-span-5">
                  <p className="max-w-md text-sm leading-relaxed text-[#E2E8F0] md:text-[15px]">
                    Studio digital dari Indonesia yang merancang dan membangun
                    website cepat, terstruktur, dan tepat sasaran.
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-6">
                    <MagneticButton strength={0.22}>
                      <a
                        href={heroWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CHAT"
                        className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-[#3B82F6]"
                      >
                        <span>Mulai Konsultasi</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </MagneticButton>

                    <a
                      href="#layanan"
                      className="group inline-flex items-center gap-2 text-[13px] font-medium text-white/85 transition-colors duration-300 hover:text-white"
                    >
                      <span>Lihat Layanan</span>
                      <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              B. SERVICES: Light Architectural Editorial Grid (#F8FAFC)
                 Zero blur boxes, zero cards — pure typography & alignment
             ============================================================ */}
          <section
            id="layanan"
            data-header-theme="light"
            className="relative bg-[#F8FAFC] px-6 py-24 text-[#071224] md:px-12 md:py-32"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="cinematic-fade grid grid-cols-1 gap-6 pb-14 md:grid-cols-12 md:items-end md:pb-20">
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    Layanan
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#071224] md:text-5xl">
                    Tiga disiplin utama, satu standar kualitas.
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#475569] md:col-span-5 md:text-[15px]">
                  Strategi, desain antarmuka, dan pengembangan kode dikerjakan
                  satu tim agar pesan bisnis Anda tersampaikan secara utuh.
                </p>
              </div>

              <div className="divide-y divide-[#CBD5E1] border-y border-[#CBD5E1]">
                {SERVICES.map((service) => (
                  <div
                    key={service.index}
                    className="service-row group grid grid-cols-1 gap-6 py-9 transition-colors duration-300 hover:bg-white md:grid-cols-12 md:items-center md:px-4 md:py-12"
                  >
                    <div className="md:col-span-1">
                      <span className="font-mono text-xs tracking-[0.2em] text-[#64748B] transition-colors duration-300 group-hover:text-[#2563EB]">
                        {service.index}
                      </span>
                    </div>

                    <div className="md:col-span-4">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#071224] transition-colors duration-300 group-hover:text-[#2563EB] md:text-4xl">
                        {service.title}
                      </h3>
                    </div>

                    <div className="md:col-span-5">
                      <p className="text-sm leading-relaxed text-[#475569] md:text-[15px]">
                        {service.line}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-x-4 gap-y-1 md:col-span-2 md:justify-end">
                      {service.focus.map((tag) => (
                        <span
                          key={tag}
                          className="font-mono text-[11px] text-[#64748B]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* ============================================================
              C. ABOUT: True 50/50 Architectural Split Screen
                 Left: Solid Deep Navy Canvas | Right: Pure Open 3D Studio
             ============================================================ */}
          <section
            id="tentang"
            data-header-theme="dark"
            className="relative grid min-h-[82svh] grid-cols-1 lg:grid-cols-12"
          >
            {/* Solid Deep Navy Left Column (NO glassmorphism/blur) */}
            <div className="flex flex-col justify-center bg-[#071224] px-6 py-24 text-white md:px-14 md:py-32 lg:col-span-5">
              <div className="mx-auto w-full max-w-lg lg:mx-0">
                <p className="about-reveal font-mono text-[11px] uppercase tracking-[0.22em] text-[#60A5FA]">
                  Tentang SOLVRA
                </p>

                <h2 className="about-reveal mt-5 font-display text-3xl font-semibold leading-[1.12] tracking-[-0.03em] text-white md:text-4xl">
                  Teknologi adalah alatnya. Kemajuan bisnis tujuannya.
                </h2>

                <p className="about-reveal mt-6 text-sm leading-relaxed text-[#CBD5E1] md:text-[15px]">
                  SOLVRA adalah digital website studio dari Indonesia. Kami
                  memulai setiap proyek dari pemahaman bisnis Anda, lalu
                  menerjemahkannya menjadi website yang cepat, jelas, dan
                  terpercaya.
                </p>

                <div className="about-reveal mt-10 grid grid-cols-2 gap-6 border-t border-white/15 pt-8">
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                      Pendekatan
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 md:text-sm">
                      Struktur dan tujuan ditetapkan dulu sebelum visual.
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#60A5FA]">
                      Fondasi
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-white/75 md:text-sm">
                      Arsitektur kode modern tanpa template berat.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right 7 Cols: Completely Open Live 3D Studio Window */}
            <div className="relative min-h-[42svh] lg:col-span-7 lg:min-h-full" />
          </section>

          {/* ============================================================
              D. PROCESS: Pure White Horizontal Architectural Timeline
             ============================================================ */}
          <section
            id="proses"
            data-header-theme="light"
            className="relative bg-white px-6 py-24 text-[#071224] md:px-12 md:py-32"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="cinematic-fade max-w-xl">
                <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                  Proses Kerja
                </p>
                <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#071224] md:text-5xl">
                  Lima tahap yang terukur.
                </h2>
              </div>

              <div className="relative mt-16">
                {/* Connected Horizontal Timeline Axis (Desktop) */}
                <div className="hidden h-[1px] w-full bg-[#E2E8F0] lg:block">
                  <div className="process-progress-line h-full w-full origin-left bg-[#2563EB]" />
                </div>

                <div className="grid grid-cols-1 gap-10 pt-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-8">
                  {PROCESS_STEPS.map((step) => (
                    <div key={step.index} className="process-node relative">
                      <div className="flex items-center gap-3">
                        <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                        <span className="font-mono text-xs tracking-[0.2em] text-[#64748B]">
                          {step.index}
                        </span>
                      </div>
                      <h3 className="mt-5 font-display text-xl font-semibold tracking-[-0.02em] text-[#071224]">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                        {step.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ============================================================
              E. PRICING: Light Editorial Spec Table (#F5F7FA)
                 All 7 Exact Packages Preserved Verbatim
             ============================================================ */}
          <section
            id="paket"
            data-header-theme="light"
            className="relative bg-[#F5F7FA] px-6 py-24 text-[#071224] md:px-12 md:py-32"
          >
            <div className="mx-auto max-w-[1400px]">
              <div className="cinematic-fade mb-12 grid grid-cols-1 gap-6 md:mb-16 md:grid-cols-12 md:items-end">
                <div className="md:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#2563EB]">
                    Paket dan Investasi
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.1] tracking-[-0.03em] text-[#071224] md:text-5xl">
                    Harga jelas sesuai skala Anda.
                  </h2>
                </div>
                <p className="text-sm leading-relaxed text-[#475569] md:col-span-5 md:text-[15px]">
                  Klik setiap paket untuk membuka rincian lengkap dan mulai
                  diskusi langsung melalui WhatsApp.
                </p>
              </div>

              <PricingList />
            </div>
          </section>

          {/* ============================================================
              F. CONTACT: Pure Fullscreen 3D Pull-Back + Bottom Editorial CTA
             ============================================================ */}
          <section
            id="kontak"
            data-header-theme="dark"
            className="relative flex min-h-[78svh] flex-col justify-end px-6 pb-16 pt-32 md:px-12 md:pb-24"
          >
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[55svh]"
              style={{
                background:
                  "linear-gradient(180deg, rgba(6,15,30,0) 0%, rgba(6,15,30,0.68) 46%, rgba(6,15,30,0.95) 100%)",
              }}
            />

            <div className="relative mx-auto w-full max-w-[1400px]">
              <div className="cinematic-fade grid grid-cols-1 items-end gap-8 border-t border-white/15 pt-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#93C5FD]">
                    Kontak
                  </p>
                  <h2 className="mt-3 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.03em] text-white md:text-5xl">
                    Mari bangun website yang bekerja untuk bisnis Anda.
                  </h2>
                </div>

                <div className="flex flex-col gap-5 lg:col-span-5">
                  <p className="text-sm leading-relaxed text-[#E2E8F0]">
                    Tanpa formulir panjang. Ceritakan kebutuhan bisnis Anda
                    langsung bersama tim SOLVRA.
                  </p>
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
                    <MagneticButton strength={0.22}>
                      <a
                        href={heroWhatsApp}
                        target="_blank"
                        rel="noopener noreferrer"
                        data-cursor="CHAT"
                        className="group inline-flex w-full items-center justify-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-[#3B82F6] sm:w-auto"
                      >
                        <MessageSquare className="h-4 w-4" />
                        <span>WhatsApp {SOLVRA_CONTACT.whatsappNumberDisplay}</span>
                        <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </a>
                    </MagneticButton>

                    <MagneticButton strength={0.18}>
                      <a
                        href={SOLVRA_CONTACT.emailHref}
                        data-cursor="MAIL"
                        className="inline-flex w-full items-center justify-center gap-2 border border-white/25 px-5 py-3.5 text-[13px] font-medium text-white transition-colors duration-300 hover:border-white hover:bg-white/10 sm:w-auto"
                      >
                        <Mail className="h-4 w-4" />
                        <span>{SOLVRA_CONTACT.email}</span>
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* ============================================================
            G. FOOTER: Minimalist Architectural Closing
           ============================================================ */}
        <footer
          data-header-theme="dark"
          className="relative z-10 border-t border-white/15 bg-[#060F1E] px-6 py-12 text-white md:px-12"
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
                <span className="text-xs font-medium tracking-[0.04em] text-white/60">
                  {SOLVRA_CONTACT.location}
                </span>
              </div>

              <nav className="flex flex-wrap items-center gap-x-8 gap-y-3">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="text-xs font-medium text-white/70 transition-colors duration-300 hover:text-white"
                  >
                    {item.label}
                  </a>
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
