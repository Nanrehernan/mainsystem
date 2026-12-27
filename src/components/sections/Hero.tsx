import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { HeroBeetleBuilder } from "@/components/sections/HeroBeetleBuilder";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";
import { getHeroWhatsAppUrl } from "@/lib/whatsapp";

const trustPoints = [
  "Diseñado sobre la forma real en que trabaja tu negocio",
  "Sin funciones de relleno ni plantillas cerradas",
  "Soporte directo con el equipo que construye tu sistema",
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-ms-border bg-ms-bg">
      <div className="mx-auto max-w-6xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Copy column */}
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">DESKTOP · WEB · MÓVIL</Badge>
              <span className="inline-flex items-center gap-2 rounded-full border border-ms-border bg-ms-surface px-3 py-1 text-xs font-semibold text-ms-ink">
                <Image
                  src="/images/logo.svg"
                  alt="Isotipo Main System"
                  width={14}
                  height={19}
                  priority
                  className="h-4 w-auto"
                />
                {siteConfig.slogan}
              </span>
            </div>

            <h1 className="mt-5 font-display text-3xl leading-[1.08] font-bold tracking-tight text-ms-ink sm:text-5xl">
              Software a medida para comercios que{" "}
              <span className="text-ms-brand">no pueden parar.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ms-ink-muted sm:text-lg">
              En <strong className="font-semibold text-ms-ink">Main System</strong>{" "}
              construimos sistemas claros y confiables para controlar{" "}
              <strong className="font-semibold text-ms-ink">
                caja, stock, pedidos y turnos
              </strong>{" "}
              en despensas, mini mercados, restaurantes, cafeterías, barberías y
              pymes locales.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href={getHeroWhatsAppUrl()} size="lg" external>
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Hablar por WhatsApp
              </Button>
              <Button href="/#proceso" variant="secondary" size="lg">
                Cómo trabajamos
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>

            <ul className="mt-8 space-y-2.5">
              {trustPoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-ms-ink-muted"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Vector Beetle Building App Scene */}
          <div className="lg:col-span-6">
            <HeroBeetleBuilder />
          </div>
        </div>
      </div>
    </section>
  );
}
