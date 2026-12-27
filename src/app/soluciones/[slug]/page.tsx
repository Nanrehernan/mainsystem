import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Compass,
} from "lucide-react";
import { verticals, getVerticalBySlug } from "@/data/verticals";
import { siteConfig } from "@/data/siteConfig";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FinalCta } from "@/components/sections/FinalCta";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { getVerticalWhatsAppUrl } from "@/lib/whatsapp";

export function generateStaticParams() {
  return verticals.map((vertical) => ({
    slug: vertical.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);

  if (!vertical) {
    return {
      title: "Solución no encontrada",
    };
  }

  return {
    title: vertical.seoTitle,
    description: vertical.seoDescription,
    openGraph: {
      title: `${vertical.seoTitle} | ${siteConfig.name}`,
      description: vertical.seoDescription,
      url: `${siteConfig.url}/soluciones/${vertical.slug}`,
      type: "website",
    },
  };
}

export default async function VerticalSolutionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const vertical = getVerticalBySlug(slug);

  if (!vertical) {
    notFound();
  }

  const otherVerticals = verticals.filter((v) => v.slug !== vertical.slug);

  return (
    <>
      <section className="border-b border-ms-border bg-ms-bg pt-10 pb-16 sm:pt-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            href="/#soluciones"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-ms-ink-muted transition-colors hover:text-ms-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver a soluciones
          </Link>

          <div className="mt-6 grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5">
                <Badge variant="accent">{vertical.badge}</Badge>
                <span className="font-mono-label text-ms-ink-muted">
                  {vertical.platforms.join(" · ")}
                </span>
              </div>

              <h1 className="mt-4 font-display text-3xl leading-tight font-bold tracking-tight text-ms-ink sm:text-5xl">
                {vertical.headline}
              </h1>

              <p className="mt-4 text-sm font-medium text-ms-brand">
                Pensado para: {vertical.audience}
              </p>

              <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
                {vertical.summary}
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Button
                  href={getVerticalWhatsAppUrl(
                    vertical.shortName,
                    vertical.whatsappMessage
                  )}
                  size="lg"
                  external
                >
                  <WhatsAppIcon className="h-5 w-5 shrink-0" />
                  Conversar por WhatsApp
                </Button>
                <Button href="/#contacto" variant="secondary" size="lg">
                  Solicitar diagnóstico
                </Button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Card className="p-6 sm:p-7">
                <div className="flex items-center gap-2 text-xs font-semibold text-ms-brand">
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono-label">CÓMO LO ABORDAMOS</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ms-ink">
                  {vertical.howWeAdapt}
                </p>

                <div className="mt-5 space-y-3 border-t border-ms-border pt-5">
                  {vertical.focusAreas.map((area) => (
                    <div key={area.title}>
                      <p className="text-sm font-semibold text-ms-ink">
                        {area.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ms-ink-muted">
                        {area.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-ms-border bg-ms-surface py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="neutral">PROBLEMAS QUE RESOLVEMOS</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
              Del desorden diario a una operación clara y previsible
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {vertical.painSolutions.map((item) => (
              <Card key={item.pain} className="p-6">
                <div className="flex items-start gap-2.5 text-sm font-medium text-ms-ink-muted">
                  <AlertTriangle
                    className="mt-0.5 h-4 w-4 shrink-0 text-ms-accent"
                    aria-hidden="true"
                  />
                  <p>{item.pain}</p>
                </div>
                <div className="mt-4 border-t border-ms-surface-alt pt-4">
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="text-sm leading-relaxed font-medium text-ms-ink">
                        {item.solution}
                      </p>
                      <p className="mt-2 inline-block rounded-lg bg-ms-accent-soft px-2.5 py-1 text-xs font-medium text-ms-accent-text">
                        Beneficio: {item.benefit}
                      </p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-ms-border bg-ms-surface-alt py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <Badge variant="brand">MÓDULOS A MEDIDA</Badge>
            <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
              Áreas que podemos integrar según tu necesidad
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {vertical.modules.map((mod) => (
              <Card key={mod.code} className="p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-ms-ink-muted">
                    {mod.code}
                  </span>
                  <Badge variant="accent">{mod.platform}</Badge>
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-ms-ink">
                  {mod.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ms-ink-muted">
                  {mod.description}
                </p>
              </Card>
            ))}
          </div>

          <div className="mt-14 border-t border-ms-border pt-10">
            <p className="font-mono-label text-ms-ink-muted">
              También desarrollamos para otros rubros
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {otherVerticals.map((other) => (
                <Link
                  key={other.slug}
                  href={`/soluciones/${other.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-ms-border bg-ms-surface p-5 transition-colors hover:border-ms-brand"
                >
                  <div>
                    <p className="font-display text-base font-bold text-ms-ink">
                      {other.title}
                    </p>
                    <p className="mt-0.5 text-xs text-ms-ink-muted">
                      {other.audience}
                    </p>
                  </div>
                  <ArrowRight
                    className="h-4 w-4 shrink-0 text-ms-brand"
                    aria-hidden="true"
                  />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCta
        title={`¿Querés evaluar un sistema a medida para tu negocio de ${vertical.shortName.toLowerCase()}?`}
        description="Conversamos sobre tu operación actual y definimos juntos qué módulos tienen sentido para empezar."
        whatsappMessage={vertical.whatsappMessage}
      />
    </>
  );
}
