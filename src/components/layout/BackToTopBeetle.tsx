"use client";

import { useEffect, useState } from "react";
import { ChevronUp } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";

export function BackToTopBeetle() {
  const [visible, setVisible] = useState(false);
  const [boosting, setBoosting] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function handleBackToTop() {
    setBoosting(true);
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });

    window.setTimeout(() => {
      setBoosting(false);
    }, 520);
  }

  return (
    <button
      type="button"
      onClick={handleBackToTop}
      aria-label="Volver al inicio de la página"
      title="Volver arriba"
      className={`group fixed right-4 bottom-4 z-40 inline-flex h-12 w-12 cursor-pointer flex-col items-center justify-center rounded-full border border-ms-border bg-ms-surface text-ms-ink shadow-lg transition-all duration-200 hover:border-ms-brand hover:bg-ms-brand-soft hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ms-brand sm:right-6 sm:bottom-6 ${
        visible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-3 opacity-0"
      }`}
    >
      <ChevronUp
        className="-mb-1 h-3.5 w-3.5 text-ms-accent transition-transform duration-150 group-hover:-translate-y-0.5"
        aria-hidden="true"
      />
      <span
        className={`transition-transform duration-150 group-hover:-translate-y-0.5 ${
          boosting ? "ms-beetle-boost" : ""
        }`}
      >
        <BrandMark variant="color" height={22} className="shrink-0" />
      </span>
    </button>
  );
}
