import Link from "next/link";
import { ArrowRight, Clock, Mail } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ms-border bg-ms-surface-alt text-ms-ink">
      {/* pb-24 reserva espacio inferior limpio para que el botón flotante de WhatsApp nunca tape el texto */}
      <div className="mx-auto max-w-6xl px-4 pt-14 pb-24 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <BrandMark variant="color" height={42} className="shrink-0" />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-ms-ink">
                  {siteConfig.name}
                </p>
                <p className="text-xs font-semibold text-ms-accent-text">
                  {siteConfig.slogan}
                </p>
              </div>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ms-ink-muted">
              Software a medida en Desktop, Web y Móvil para comercios locales de
              alto movimiento. Control real de caja, stock, pedidos y turnos.
            </p>

            <p className="font-mono-label mt-5 text-ms-ink-muted">
              DESKTOP · WEB · MÓVIL
            </p>
          </div>

          {/* Soluciones */}
          <div className="md:col-span-3">
            <h2 className="font-mono-label text-ms-ink-muted">Soluciones</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {siteConfig.solutionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-ms-ink transition-colors hover:text-ms-brand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/proyectos"
                  className="text-ms-ink transition-colors hover:text-ms-brand"
                >
                  Proyectos y Alcances
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacto */}
          <div className="md:col-span-4">
            <h2 className="font-mono-label text-ms-ink-muted">
              Contacto comercial
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={buildWhatsAppUrl(
                    "Hola Main System, les escribo desde el pie de página de la web para consultar por un sistema a medida."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 font-medium text-ms-ink transition-colors hover:text-ms-accent-text"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0 text-ms-accent" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2.5 text-ms-ink-muted transition-colors hover:text-ms-brand"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                  <span>{siteConfig.email}</span>
                </a>
              </li>
              <li className="inline-flex items-center gap-2.5 text-ms-ink-muted">
                <Clock
                  className="h-4 w-4 shrink-0 text-ms-ink-subtle"
                  aria-hidden="true"
                />
                <span>{siteConfig.businessHours}</span>
              </li>
            </ul>

            <div className="mt-5">
              <Button href="/contacto" variant="secondary" size="sm">
                Ir al formulario de consulta
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-ms-border pt-6 text-xs text-ms-ink-muted sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.name} · {siteConfig.slogan}.
          </p>
          <p>{siteConfig.coverage}</p>
        </div>
      </div>
    </footer>
  );
}
