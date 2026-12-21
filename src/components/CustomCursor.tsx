"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const [label, setLabel] = useState<string>("");
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced || window.innerWidth < 1024) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const xDot = gsap.quickTo(dot, "x", { duration: 0.14, ease: "power3.out" });
    const yDot = gsap.quickTo(dot, "y", { duration: 0.14, ease: "power3.out" });
    const xRing = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3.out" });
    const yRing = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3.out" });

    const onMove = (e: PointerEvent) => {
      if (!visible) setVisible(true);
      xDot(e.clientX);
      yDot(e.clientY);
      xRing(e.clientX);
      yRing(e.clientY);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest("[data-cursor], a, button") as HTMLElement | null;
      if (interactive) {
        const customText = interactive.getAttribute("data-cursor") || "";
        setLabel(customText);
        gsap.to(ring, {
          scale: customText ? 2.1 : 1.5,
          borderColor: "rgba(59, 130, 246, 0.9)",
          duration: 0.45,
          ease: "power3.out",
        });
      } else {
        setLabel("");
        gsap.to(ring, {
          scale: 1,
          borderColor: "rgba(255, 255, 255, 0.35)",
          duration: 0.5,
          ease: "power3.out",
        });
      }
    };

    const onLeave = () => setVisible(false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [visible]);

  return (
    <div
      className={`pointer-events-none fixed inset-0 z-[60] hidden lg:block transition-opacity duration-500 ${
        visible ? "opacity-100" : "opacity-0"
      }`}
      aria-hidden="true"
    >
      <div
        ref={dotRef}
        className="fixed left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white mix-blend-difference"
      />
      <div
        ref={ringRef}
        className="fixed left-0 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/35"
      >
        {label && (
          <span className="font-mono text-[6px] font-medium uppercase tracking-[0.16em] text-white">
            {label}
          </span>
        )}
      </div>
    </div>
  );
}
