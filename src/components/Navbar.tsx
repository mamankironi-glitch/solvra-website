"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import { NAV_LINKS, buildWhatsAppLink } from "@/data/solvra";

interface NavbarProps {
  defaultTheme?: "dark" | "light";
}

export function Navbar({ defaultTheme = "dark" }: NavbarProps) {
  const pathname = usePathname();
  const [theme, setTheme] = useState<"dark" | "light">(defaultTheme);
  const [scrolled, setScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const evaluateHeaderState = () => {
      rafId = 0;
      setScrolled(window.scrollY > 32);

      // Detect which [data-header-theme] section sits behind the navbar vertical midpoint (y = 38px)
      const probeY = 38;
      const themedSections = document.querySelectorAll<HTMLElement>("[data-header-theme]");
      let detectedTheme: "dark" | "light" = defaultTheme;
      let detectedHref = pathname.startsWith("/projects") ? "/projects" : "";

      themedSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom >= probeY) {
          const val = sec.getAttribute("data-header-theme");
          if (val === "light" || val === "dark") {
            detectedTheme = val;
          }
          if (!pathname.startsWith("/projects") && sec.id) {
            detectedHref = `/#${sec.id}`;
          }
        }
      });

      setTheme(detectedTheme);
      setActiveHref(detectedHref);
    };

    const onScrollOrResize = () => {
      if (!rafId) {
        rafId = requestAnimationFrame(evaluateHeaderState);
      }
    };

    evaluateHeaderState();
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, [defaultTheme, pathname]);

  const isLight = theme === "light";
  const consultHref = buildWhatsAppLink(
    "Halo SOLVRA, saya ingin berkonsultasi mengenai pembuatan website untuk bisnis saya."
  );

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-40 border-b transition-colors duration-500 ease-out ${
        isLight
          ? "border-[#E2E8F0] bg-white/95 shadow-[0_4px_24px_rgba(7,18,36,0.06)] backdrop-blur-md"
          : scrolled
          ? "border-white/15 bg-[#060F1E]/90 shadow-[0_8px_30px_rgba(3,8,18,0.45)] backdrop-blur-md"
          : "border-white/10 bg-[#060F1E]/75 backdrop-blur-md"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:h-[74px] md:px-12">
        {/* Adaptive SOLVRA Logo (Dark on Light sections, White on Dark/3D sections) */}
        <Link
          href="/"
          aria-label="SOLVRA Beranda"
          className="relative flex h-8 items-center transition-opacity duration-300 hover:opacity-85"
        >
          <img
            src="/logo-solvra-white.png"
            alt="SOLVRA"
            className={`h-7 w-auto object-contain transition-opacity duration-300 md:h-8 ${
              isLight ? "opacity-0" : "opacity-100"
            }`}
          />
          <img
            src="/logo-solvra.png"
            alt=""
            aria-hidden="true"
            className={`absolute left-0 top-1/2 h-7 w-auto -translate-y-1/2 object-contain transition-opacity duration-300 md:h-8 ${
              isLight ? "opacity-100" : "opacity-0"
            }`}
          />
        </Link>

        {/* Adaptive Editorial Navigation */}
        <nav className="hidden items-center gap-5 md:flex lg:gap-9" aria-label="Navigasi utama">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.href === "/projects"
                ? pathname.startsWith("/projects")
                : activeHref === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`group relative py-2 text-[13px] font-medium tracking-[0.01em] transition-colors duration-300 ${
                  isLight
                    ? isActive
                      ? "text-[#2563EB]"
                      : "text-[#334155] hover:text-[#071224]"
                    : isActive
                    ? "text-white"
                    : "text-white/80 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 h-[1.5px] w-full origin-left bg-[#2563EB] transition-transform duration-300 ease-out ${
                    isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Consistent Electric-Blue Consultation CTA */}
        <div className="hidden md:block">
          <MagneticButton strength={0.2}>
            <a
              href={consultHref}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="CHAT"
              className="group inline-flex items-center gap-2 bg-[#2563EB] px-5 py-2.5 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-[#1D4ED8]"
            >
              <span>Konsultasi</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </MagneticButton>
        </div>

        {/* Adaptive Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
          className={`inline-flex h-10 w-10 items-center justify-center border transition-colors duration-300 md:hidden ${
            isLight
              ? "border-[#CBD5E1] bg-white text-[#071224]"
              : "border-white/20 bg-[#060F1E]/90 text-white"
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Adaptive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`border-t px-6 pb-8 pt-4 backdrop-blur-lg md:hidden ${
            isLight
              ? "border-[#E2E8F0] bg-white text-[#071224]"
              : "border-white/10 bg-[#060F1E]/95 text-white"
          }`}
        >
          <nav
            className={`flex flex-col divide-y ${
              isLight ? "divide-[#E2E8F0]" : "divide-white/10"
            }`}
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`py-4 text-base font-medium transition-colors ${
                  isLight
                    ? "text-[#071224] hover:text-[#2563EB]"
                    : "text-white/90 hover:text-[#60A5FA]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <a
            href={consultHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 flex w-full items-center justify-center gap-2 bg-[#2563EB] px-5 py-3.5 text-sm font-semibold text-white"
          >
            <span>Mulai Konsultasi</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      )}
    </header>
  );
}
