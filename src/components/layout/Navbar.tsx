"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const HOME_SECTION_IDS = [
  "soluciones",
  "ecosistema",
  "proyectos",
  "proceso",
  "contacto",
] as const;
type HomeSectionId = (typeof HOME_SECTION_IDS)[number];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<HomeSectionId | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    let rafId = 0;

    const updateScrollState = () => {
      rafId = 0;
      const doc = document.documentElement;
      const maxScroll = doc.scrollHeight - window.innerHeight;
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      setScrollProgress(progress);

      if (pathname !== "/") {
        setActiveSection(null);
        return;
      }

      // Al llegar al final de la página resalta Contacto de forma estable
      if (maxScroll > 0 && window.scrollY >= maxScroll - 80) {
        setActiveSection("contacto");
        return;
      }

      // Detecta la sección activa en el tercio superior del viewport
      const triggerOffset = 150;
      let current: HomeSectionId | null = null;

      for (const id of HOME_SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerOffset) {
          current = id;
        }
      }

      // Si el usuario llegó al inicio del Hero, limpia el resaltado de sección
      if (window.scrollY < 180) {
        current = null;
      }

      setActiveSection(current);
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScrollState);
      }
    };

    updateScrollState();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [pathname]);

  function isLinkActive(href: string): boolean {
    if (pathname === "/") {
      if (href === "/#soluciones") return activeSection === "soluciones";
      if (href === "/#ecosistema") return activeSection === "ecosistema";
      if (href === "/#proyectos") return activeSection === "proyectos";
      if (href === "/#proceso") return activeSection === "proceso";
      if (href === "/#contacto") return activeSection === "contacto";
      return false;
    }

    if (href === "/#soluciones") return pathname.startsWith("/soluciones");
    if (href === "/#proyectos") return pathname.startsWith("/proyectos");
    if (href === "/#contacto") return pathname.startsWith("/contacto");
    return false;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-ms-border bg-ms-bg/95 backdrop-blur-xs">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand — Isotipo 34px + Space Grotesk Bold, sin eslogan */}
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ms-brand"
          onClick={() => setMobileOpen(false)}
        >
          <BrandMark variant="color" height={34} className="shrink-0" />
          <span className="font-display text-lg font-bold tracking-tight text-ms-ink sm:text-xl">
            {siteConfig.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-1.5 md:flex"
        >
          {siteConfig.navLinks.map((link) => {
            const active = isLinkActive(link.href);

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-xl px-3.5 py-2 text-sm transition-colors duration-150 ${
                  active
                    ? "bg-ms-brand-soft font-semibold text-ms-brand"
                    : "font-medium text-ms-ink-muted hover:bg-ms-surface-alt hover:text-ms-ink"
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-3.5 bottom-1 h-[2px] rounded-full bg-ms-accent transition-transform duration-200 ${
                    active ? "scale-x-100" : "scale-x-0"
                  }`}
                />
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions: Theme toggle con logo + WhatsApp CTA */}
        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeToggle />
          <Button
            href={buildWhatsAppUrl(
              "Hola Main System, quiero consultar por un sistema a medida para mi negocio."
            )}
            size="sm"
            external
          >
            <WhatsAppIcon className="h-5 w-5 shrink-0" />
            WhatsApp
          </Button>
        </div>

        {/* Mobile actions: Theme toggle + menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <ThemeToggle />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={
              mobileOpen
                ? "Cerrar menú de navegación"
                : "Abrir menú de navegación"
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-ms-border bg-ms-surface text-ms-ink transition-colors hover:border-ms-ink"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Barra de progreso de lectura de la página */}
      <div
        role="progressbar"
        aria-label="Progreso de lectura de la página"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(scrollProgress * 100)}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-ms-border/40"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-ms-brand to-ms-accent transition-transform duration-75 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile panel */}
      {mobileOpen && (
        <div
          id="mobile-nav-menu"
          className="border-t border-ms-border bg-ms-bg px-4 pt-3 pb-5 md:hidden"
        >
          <nav
            aria-label="Navegación móvil"
            className="flex flex-col space-y-1"
          >
            {siteConfig.navLinks.map((link) => {
              const active = isLinkActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-base transition-colors ${
                    active
                      ? "bg-ms-brand-soft font-semibold text-ms-brand"
                      : "font-medium text-ms-ink hover:bg-ms-surface-alt"
                  }`}
                >
                  <span>{link.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 rounded-full bg-ms-accent"
                    />
                  )}
                </Link>
              );
            })}
            <div className="border-t border-ms-border pt-3">
              <p className="font-mono-label px-3 pb-2 text-ms-ink-muted">
                Soluciones directas
              </p>
              {siteConfig.solutionLinks.map((item) => {
                const subActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={`block rounded-xl px-3 py-2 text-sm transition-colors ${
                      subActive
                        ? "bg-ms-brand-soft font-semibold text-ms-brand"
                        : "text-ms-ink-muted hover:bg-ms-surface-alt hover:text-ms-brand"
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
            </div>
            <div className="pt-3">
              <Button
                href={buildWhatsAppUrl(
                  "Hola Main System, quiero consultar por un sistema a medida para mi negocio."
                )}
                className="w-full"
                external
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Hablar por WhatsApp
              </Button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
