"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface CinematicIntroProps {
  loadPct: number;
  studioReady: boolean;
}

export function CinematicIntro({ loadPct, studioReady }: CinematicIntroProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const logoRef = useRef<HTMLDivElement | null>(null);
  const lineRef = useRef<HTMLDivElement | null>(null);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setDismissed(true);
      return;
    }

    // Smooth initial logo & hairline reveal (1.5s)
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.4, ease: "power4.out", delay: 0.15 }
      );
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 1.5, ease: "power3.inOut", delay: 0.2 }
      );
    });
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (dismissed) return;
    // Never trap the user: unveil as soon as studio is ready OR max 2.2s elapsed
    const delayMs = studioReady ? 550 : 2100;
    const timer = window.setTimeout(() => {
      if (!overlayRef.current) {
        setDismissed(true);
        return;
      }
      const tl = gsap.timeline({
        onComplete: () => setDismissed(true),
      });
      tl.to(logoRef.current, {
        y: -24,
        opacity: 0,
        duration: 0.9,
        ease: "power3.inOut",
      }).to(
        overlayRef.current,
        {
          clipPath: "inset(0% 0% 100% 0%)",
          duration: 1.65,
          ease: "power4.inOut",
        },
        "-=0.45"
      );
    }, delayMs);

    return () => window.clearTimeout(timer);
  }, [studioReady, dismissed]);

  if (dismissed) return null;

  return (
    <div
      ref={overlayRef}
      style={{ clipPath: "inset(0% 0% 0% 0%)" }}
      className="pointer-events-none fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050C18] px-6 text-white"
      aria-hidden="true"
    >
      <div ref={logoRef} className="flex flex-col items-center opacity-0">
        <img
          src="/logo-solvra-white.png"
          alt="SOLVRA"
          className="h-9 w-auto object-contain md:h-11"
        />
        <p className="mt-4 font-mono text-[10px] uppercase tracking-[0.28em] text-white/60">
          Digital Website Studio
        </p>
      </div>

      <div className="mt-10 flex w-48 flex-col items-center gap-3">
        <div className="h-[1px] w-full overflow-hidden bg-white/15">
          <div
            ref={lineRef}
            className="h-full w-full origin-left bg-[#3B82F6]"
            style={{ transform: `scaleX(${Math.max(0.15, loadPct / 100)})` }}
          />
        </div>
        <span className="font-mono text-[10px] tracking-[0.26em] text-white/45">
          {String(loadPct).padStart(2, "0")} / 100
        </span>
      </div>
    </div>
  );
}
