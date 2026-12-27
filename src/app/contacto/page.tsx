import type { Metadata } from "next";
import { Clock, Mail, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/sections/ContactForm";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { siteConfig } from "@/data/siteConfig";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contacto Comercial",
  description:
    "Escribinos por WhatsApp o completá el formulario corto para evaluar un sistema a medida para tu comercio, restaurante o barbería.",
  openGraph: {
    title: `Contacto | ${siteConfig.name}`,
    description:
      "Hablá directo con el equipo de Main System para ordenar caja, stock, pedidos o turnos en tu negocio.",
    url: `${siteConfig.url}/contacto`,
    type: "website",
  },
};

export default function ContactoPage() {
  return (
    <section className="bg-ms-bg py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="accent">CONTACTO DIRECTO</Badge>
          <h1 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ms-ink sm:text-5xl">
            Hablemos sobre tu negocio
          </h1>
          <p className="mt-4 text-base leading-relaxed text-ms-ink-muted sm:text-lg">
            Contanos en pocas líneas cómo operás hoy. Respondemos rápido y sin
            vueltas técnicas para ayudarte a elegir la solución correcta.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Short form */}
          <Card className="p-6 sm:p-8 lg:col-span-7">
            <h2 className="font-display text-xl font-bold text-ms-ink">
              Formulario rápido de diagnóstico
            </h2>
            <p className="mt-1 text-sm text-ms-ink-muted">
              Te lleva menos de 1 minuto y prepara el mensaje con contexto para
              nuestro equipo.
            </p>
            <div className="mt-6">
              <ContactForm />
            </div>
          </Card>

          {/* Direct channels */}
          <div className="space-y-5 lg:col-span-5">
            <Card className="p-6">
              <span className="font-mono-label text-ms-accent-text">
                CANAL MÁS RÁPIDO
              </span>
              <h2 className="mt-3 font-display text-xl font-bold text-ms-ink">
                WhatsApp comercial directo
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ms-ink-muted">
                Si preferís escribirnos o mandar un audio corto contando cómo
                trabaja tu local, respondemos en el día.
              </p>
              <div className="mt-5">
                <Button
                  href={buildWhatsAppUrl(
                    "Hola Main System, quiero conversar directamente sobre un sistema a medida para mi negocio."
                  )}
                  className="w-full"
                  external
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  Abrir WhatsApp ({siteConfig.whatsappDisplay})
                </Button>
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-lg font-bold text-ms-ink">
                Otros datos de contacto
              </h2>
              <ul className="mt-4 space-y-3.5 text-sm text-ms-ink-muted">
                <li className="flex items-start gap-3">
                  <Mail
                    className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ms-ink">Correo</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-ms-brand"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ms-ink">Horario</p>
                    <p>{siteConfig.businessHours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin
                    className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-ms-ink">Modalidad</p>
                    <p>{siteConfig.coverage}</p>
                  </div>
                </li>
              </ul>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
