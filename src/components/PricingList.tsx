"use client";

import { useState } from "react";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { MagneticButton } from "@/components/MagneticButton";
import {
  PRICING_NOTE,
  PRICING_PACKAGES,
  PRICING_TERMS,
  buildWhatsAppLink,
} from "@/data/solvra";

export function PricingList() {
  const [openIndex, setOpenIndex] = useState<string>("04");

  return (
    <div>
      <div className="divide-y divide-[#D5DCE6] border-y border-[#D5DCE6]">
        {PRICING_PACKAGES.map((pkg) => {
          const isOpen = openIndex === pkg.index;
          const displayPrice = pkg.pricePrefix
            ? `${pkg.pricePrefix} ${pkg.price}`
            : pkg.price;
          const waHref = buildWhatsAppLink(
            `Halo SOLVRA, saya tertarik dengan Paket ${pkg.name} (${displayPrice}). Boleh diskusi lebih lanjut mengenai kebutuhan proyek saya?`
          );

          return (
            <div
              key={pkg.index}
              className={`transition-colors duration-300 ${
                pkg.recommended
                  ? isOpen
                    ? "border-l-2 border-l-[#2563EB] bg-white"
                    : "border-l-2 border-l-[#2563EB] bg-[#F0F6FF]/75 hover:bg-white"
                  : isOpen
                  ? "bg-white"
                  : "hover:bg-white/75"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenIndex(isOpen ? "" : pkg.index)}
                aria-expanded={isOpen}
                data-cursor={isOpen ? "CLOSE" : "SPEC"}
                className="grid w-full grid-cols-12 items-center gap-x-4 gap-y-3 px-4 py-6 text-left md:px-6 md:py-7"
              >
                {/* Nomor Paket */}
                <span
                  className={`col-span-2 font-mono text-xs tracking-[0.18em] md:col-span-1 ${
                    pkg.recommended ? "font-medium text-[#2563EB]" : "text-[#64748B]"
                  }`}
                >
                  {pkg.index}
                </span>

                {/* Nama Paket & Deskripsi Singkat */}
                <div className="col-span-10 md:col-span-6">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-display text-xl font-semibold tracking-[-0.02em] text-[#071224] md:text-2xl">
                      {pkg.name}
                    </span>
                    {pkg.recommended && (
                      <span className="text-xs font-semibold tracking-[0.02em] text-[#2563EB]">
                        Paling Populer
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 max-w-xl text-xs leading-relaxed text-[#475569] md:text-sm">
                    {pkg.tagline}
                  </p>
                </div>

                {/* Harga Paket (Dengan label "Mulai dari" untuk Custom & Web Application) */}
                <div className="col-span-10 col-start-3 md:col-span-4 md:col-start-auto md:text-right">
                  {pkg.pricePrefix && (
                    <span className="block font-mono text-[10px] uppercase tracking-[0.16em] text-[#64748B]">
                      {pkg.pricePrefix}
                    </span>
                  )}
                  <span
                    className={`font-display text-xl font-semibold tracking-[-0.025em] md:text-2xl ${
                      pkg.recommended ? "text-[#2563EB]" : "text-[#071224]"
                    }`}
                  >
                    {pkg.price}
                  </span>
                </div>

                {/* Tombol Expand / Accordion */}
                <div className="col-span-2 flex justify-end md:col-span-1">
                  <span
                    className={`inline-flex h-8 w-8 items-center justify-center border transition-colors duration-300 ${
                      isOpen
                        ? "border-[#2563EB] bg-[#2563EB] text-white"
                        : "border-[#CBD5E1] text-[#071224] hover:border-[#2563EB] hover:text-[#2563EB]"
                    }`}
                  >
                    {isOpen ? (
                      <Minus className="h-3.5 w-3.5" />
                    ) : (
                      <Plus className="h-3.5 w-3.5" />
                    )}
                  </span>
                </div>
              </button>

              {/* Smooth Accordion Detail Panel */}
              <div
                className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="grid grid-cols-1 gap-8 border-t border-[#E2E8F0] px-4 pb-8 pt-6 md:grid-cols-12 md:px-6">
                    {/* Daftar Fitur Termasuk */}
                    <div className="md:col-span-6 md:col-start-2">
                      <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#2563EB]">
                        Ruang lingkup awal
                      </p>
                      <ul className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm text-[#1E293B] sm:grid-cols-2">
                        {pkg.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Target Pengguna & CTA Paket */}
                    <div className="flex flex-col justify-between gap-6 md:col-span-5">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#64748B]">
                          Cocok untuk
                        </p>
                        <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                          {pkg.idealFor}
                        </p>
                      </div>

                      <div>
                        <MagneticButton strength={0.2}>
                          <a
                            href={waHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="CHAT"
                            className="group inline-flex items-center gap-2.5 bg-[#2563EB] px-6 py-3.5 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors duration-300 hover:bg-[#071224]"
                          >
                            <span>{pkg.ctaLabel}</span>
                            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                          </a>
                        </MagneticButton>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Catatan & Ketentuan Tambahan di Bawah Pricing */}
      <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#E2E8F0] pt-8 md:grid-cols-12">
        <p className="text-sm font-medium leading-relaxed text-[#071224] md:col-span-5">
          {PRICING_NOTE}
        </p>

        <ul className="grid grid-cols-1 gap-x-8 gap-y-2 text-xs leading-relaxed text-[#475569] sm:grid-cols-2 md:col-span-7">
          {PRICING_TERMS.map((term) => (
            <li key={term} className="flex items-start gap-2">
              <span className="mt-1.5 h-1 w-1 shrink-0 bg-[#2563EB]" />
              <span>{term}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
