import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FinalCtaProps {
  title?: string;
  description?: string;
  whatsappMessage?: string;
}

export function FinalCta({
  title = "¿Listo para ordenar la caja, el stock o los turnos de tu negocio?",
  description = "Contanos en 5 minutos cómo trabajás hoy y te mostramos una propuesta a medida para tu comercio, sin compromiso.",
  whatsappMessage = "Hola Main System, quiero agendar una breve charla para evaluar un sistema a medida para mi negocio.",
}: FinalCtaProps) {
  return (
    <section className="bg-ms-surface py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-ms-border bg-ms-surface-alt p-8 sm:p-12 lg:flex lg:items-center lg:justify-between lg:gap-10">
          <div className="max-w-2xl">
            <Badge variant="accent">DIAGNÓSTICO SIN CARGO</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
              {description}
            </p>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
            <Button
              href={buildWhatsAppUrl(whatsappMessage)}
              size="lg"
              external
            >
              <WhatsAppIcon className="h-5 w-5 shrink-0" />
              Escribir por WhatsApp
            </Button>
            <Button href="/#contacto" variant="secondary" size="lg">
              Dejar consulta
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
