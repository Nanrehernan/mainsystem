import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Hero } from "@/components/sections/Hero";
import { VerticalTabs } from "@/components/sections/VerticalTabs";
import { EcosystemGrid } from "@/components/sections/EcosystemGrid";
import { ProcessSteps } from "@/components/sections/ProcessSteps";
import { ContactSection } from "@/components/sections/ContactSection";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: `${siteConfig.name} — Software a Medida para Comercios | ${siteConfig.slogan}`,
  description:
    "Desarrollamos software a medida (Desktop, Web y Móvil) para despensas, mini mercados, restaurantes, cafeterías, barberías y pymes. Control de caja, stock, pedidos y turnos.",
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.slogan}`,
    description:
      "Software comercial a medida para controlar caja, stock, pedidos y turnos en despensas, gastronomía, barberías y pymes.",
    url: siteConfig.url,
    type: "website",
  },
};

const companyValues = [
  {
    code: "01 / A MEDIDA",
    title: "Tu negocio define el software",
    description:
      "No partimos de un sistema rígido al que tenés que amoldarte. Escuchamos tu operación y construimos exactamente lo que suma valor.",
  },
  {
    code: "02 / CLARIDAD",
    title: "Hablamos en términos de negocio",
    description:
      "Sin jerga técnica innecesaria. Conversamos sobre control de caja, stock, tiempos de atención y rentabilidad.",
  },
  {
    code: "03 / COMPROMISO",
    title: "Relación directa, sin intermediarios",
    description:
      "Tratás directamente con quienes diseñan y mantienen tu sistema, desde el primer diagnóstico hasta el soporte diario.",
  },
];

export default function HomePage() {
  return (
    <>
      <Hero />

      {/* Identidad de Main System */}
      <section className="border-b border-ms-border bg-ms-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="brand">QUIÉNES SOMOS</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
              Un estudio de software enfocado en el día a día de los comercios
              locales
            </h2>
            <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
              Sabemos que cuando un local está lleno no hay tiempo para sistemas
              lentos ni complicados. Por eso creamos herramientas claras,
              estables y pensadas para crecer con tu negocio.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {companyValues.map((val) => (
              <Card key={val.code} className="p-6">
                <span className="font-mono-label text-ms-accent-text">
                  {val.code}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ms-ink">
                  {val.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ms-ink-muted">
                  {val.description}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <VerticalTabs />
      <EcosystemGrid />

      {/* Líneas de desarrollo */}
      <section
        id="proyectos"
        className="scroll-mt-20 border-b border-ms-border bg-ms-surface py-16 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="max-w-2xl">
              <Badge variant="neutral">LÍNEAS DE DESARROLLO</Badge>
              <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
                Qué construimos junto a cada comercio
              </h2>
              <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
                Cada proyecto se diseña desde cero sobre la operativa real de tu
                local, combinando las plataformas que mejor resuelven cada área.
              </p>
            </div>
            <Link
              href="/#contacto"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-ms-brand transition-colors hover:text-ms-ink"
            >
              Consultar por tu proyecto
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {projects.map((project) => (
              <Card key={project.id} interactive className="flex flex-col p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-label text-ms-accent-text">
                    {project.code}
                  </span>
                  <span className="font-mono text-[10px] text-ms-ink-muted">
                    {project.platforms.join(" · ")}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-bold text-ms-ink">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ms-ink-muted">
                  {project.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-ms-surface-alt pt-4 text-xs text-ms-ink">
                  {project.scope.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ms-brand"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-5">
                  <Link
                    href="/#contacto"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ms-brand hover:text-ms-ink"
                  >
                    Pedir diagnóstico para este rubro
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <ProcessSteps />
      <ContactSection />
    </>
  );
}
