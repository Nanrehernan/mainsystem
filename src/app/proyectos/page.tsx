import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { projects } from "@/data/projects";
import { siteConfig } from "@/data/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { getProjectWhatsAppUrl } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Proyectos y Alcances a Medida",
  description:
    "Conocé cómo estructura Main System cada proyecto a medida en Desktop, Web y Móvil para despensas, gastronomía, barberías y pymes comerciales.",
  openGraph: {
    title: `Proyectos y Alcances | ${siteConfig.name}`,
    description:
      "Cómo diseñamos y construimos soluciones a medida adaptadas a la forma real de trabajar de cada comercio.",
    url: `${siteConfig.url}/proyectos`,
    type: "website",
  },
};

export default function ProyectosPage() {
  return (
    <>
      <section className="border-b border-ms-border bg-ms-bg pt-12 pb-16 sm:pt-16 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Badge variant="accent">ALCANCES · DESARROLLO A MEDIDA</Badge>
          <h1 className="mt-4 max-w-3xl font-display text-3xl leading-tight font-bold tracking-tight text-ms-ink sm:text-5xl">
            No armamos pantallas genéricas: diseñamos el sistema sobre tu forma
            de trabajar
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-ms-ink-muted sm:text-lg">
            Cada comercio tiene su propia dinámica. Estas son las líneas de
            trabajo principales que estructuramos junto a nuestros clientes en
            Desktop, Web y Móvil.
          </p>
        </div>
      </section>

      <section className="border-b border-ms-border bg-ms-surface py-14 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {projects.map((project) => (
            <article
              key={project.id}
              id={project.id}
              className="scroll-mt-24 rounded-3xl border border-ms-border bg-ms-bg p-6 sm:p-8 lg:p-10"
            >
              <div className="grid items-start gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="brand">{project.code}</Badge>
                    <span className="font-mono text-[11px] text-ms-ink-muted">
                      {project.platforms.join(" · ")}
                    </span>
                  </div>

                  <h2 className="mt-4 font-display text-2xl font-bold text-ms-ink">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-xs font-medium text-ms-accent-text">
                    {project.targetBusiness}
                  </p>

                  <p className="mt-4 text-sm leading-relaxed text-ms-ink-muted sm:text-base">
                    {project.summary}
                  </p>

                  <p className="mt-3 text-sm leading-relaxed text-ms-ink">
                    <strong className="font-semibold">Cómo lo encaramos: </strong>
                    {project.howWeWork}
                  </p>

                  <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                    <Button
                      href={getProjectWhatsAppUrl(project.title)}
                      external
                    >
                      <WhatsAppIcon className="h-5 w-5 shrink-0" />
                      Consultar por este alcance
                    </Button>
                    <Button
                      href={`/soluciones/${project.vertical}`}
                      variant="secondary"
                    >
                      Ver rubro
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </div>
                </div>

                <div className="space-y-4 lg:col-span-5">
                  <Card className="p-5 sm:p-6">
                    <span className="font-mono-label text-ms-ink">
                      QUÉ PUEDE INCLUIR
                    </span>
                    <ul className="mt-4 space-y-2.5">
                      {project.scope.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm text-ms-ink"
                        >
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </Card>

                  <div className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                    {project.deliverables.map((item) => (
                      <Card key={item.label} className="px-4 py-3">
                        <p className="font-mono-label text-ms-accent-text">
                          {item.label}
                        </p>
                        <p className="mt-1 text-xs text-ms-ink-muted">
                          {item.detail}
                        </p>
                      </Card>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}

          <div className="rounded-2xl border border-ms-border bg-ms-surface-alt p-6 text-center sm:p-8">
            <p className="font-display text-lg font-bold text-ms-ink">
              ¿Tu comercio pertenece a otro rubro o tiene un proceso propio?
            </p>
            <p className="mx-auto mt-2 max-w-xl text-sm text-ms-ink-muted">
              También diseñamos software a medida para distribuidoras,
              ferreterías, depósitos y pymes con flujos particulares.
            </p>
            <div className="mt-5">
              <Link
                href="/#contacto"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-ms-brand hover:text-ms-ink"
              >
                Contanos cómo trabaja tu negocio
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        title="¿Querés conversar sobre el sistema que necesita tu negocio?"
        description="Empezamos siempre por escuchar cómo trabajás hoy para proponerte una solución realista y a medida."
        whatsappMessage="Hola Main System, estuve viendo su enfoque de desarrollo a medida y quiero conversar sobre mi negocio."
      />
    </>
  );
}
