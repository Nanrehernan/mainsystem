"use client";

import { useState } from "react";
import {
  ArrowRight,
  Check,
  Scissors,
  Store,
  UtensilsCrossed,
} from "lucide-react";
import { verticals, type VerticalSlug } from "@/data/verticals";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { getVerticalWhatsAppUrl } from "@/lib/whatsapp";

const iconMap: Record<VerticalSlug, typeof Store> = {
  comercios: Store,
  gastronomia: UtensilsCrossed,
  "belleza-y-turnos": Scissors,
};

export function VerticalTabs() {
  const [activeSlug, setActiveSlug] = useState<VerticalSlug>("comercios");
  const activeVertical =
    verticals.find((v) => v.slug === activeSlug) ?? verticals[0];

  return (
    <section
      id="soluciones"
      className="scroll-mt-20 border-b border-ms-border bg-ms-surface py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="neutral">RUBROS QUE ACOMPAÑAMOS</Badge>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
            Cada comercio trabaja distinto. Tu sistema se construye alrededor de
            tu operación.
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
            Elegí tu rubro para ver qué problemas resolvemos y cómo adaptamos
            cada módulo a la rutina real de tu negocio.
          </p>
        </div>

        {/* Selector tabs */}
        <div
          role="tablist"
          aria-label="Rubros comerciales"
          className="mt-8 flex flex-wrap gap-2.5"
        >
          {verticals.map((vertical) => {
            const Icon = iconMap[vertical.slug];
            const isActive = vertical.slug === activeVertical.slug;
            return (
              <button
                key={vertical.slug}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-controls={`panel-${vertical.slug}`}
                id={`tab-${vertical.slug}`}
                onClick={() => setActiveSlug(vertical.slug)}
                className={`inline-flex cursor-pointer items-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors duration-150 ${
                  isActive
                    ? "border-ms-brand bg-ms-brand text-white shadow-xs"
                    : "border-ms-border bg-ms-bg text-ms-ink hover:border-ms-ink"
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {vertical.shortName}
              </button>
            );
          })}
        </div>

        {/* Active vertical panel */}
        <div
          id={`panel-${activeVertical.slug}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeVertical.slug}`}
          className="mt-8 grid items-start gap-8 rounded-3xl border border-ms-border bg-ms-bg p-5 sm:p-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="accent">{activeVertical.badge}</Badge>
              <span className="font-mono text-[11px] font-medium text-ms-ink-muted">
                {activeVertical.platforms.join(" · ")}
              </span>
            </div>

            <h3 className="mt-4 font-display text-2xl font-bold text-ms-ink">
              {activeVertical.headline}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-ms-ink-muted sm:text-base">
              {activeVertical.summary}
            </p>

            <ul className="mt-6 space-y-3">
              {activeVertical.highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-ms-ink"
                >
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ms-brand-soft text-ms-brand">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Button
                href={getVerticalWhatsAppUrl(
                  activeVertical.shortName,
                  activeVertical.whatsappMessage
                )}
                external
              >
                <WhatsAppIcon className="h-5 w-5 shrink-0" />
                Consultar para mi local
              </Button>
              <Button
                href={`/soluciones/${activeVertical.slug}`}
                variant="secondary"
              >
                Ver enfoque completo
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </div>

          <div className="space-y-4 lg:col-span-6">
            <Card className="p-5 sm:p-6">
              <span className="font-mono-label text-ms-brand">
                ENFOQUE MAIN SYSTEM
              </span>
              <p className="mt-2.5 text-sm leading-relaxed text-ms-ink">
                {activeVertical.howWeAdapt}
              </p>
            </Card>

            <div className="grid gap-3">
              {activeVertical.focusAreas.map((area, idx) => (
                <Card key={area.title} className="p-4 sm:p-5">
                  <div className="flex items-start gap-3">
                    <span className="font-mono-label mt-0.5 rounded-md bg-ms-accent-soft px-2 py-0.5 text-ms-accent-text">
                      0{idx + 1}
                    </span>
                    <div>
                      <p className="font-display text-base font-bold text-ms-ink">
                        {area.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ms-ink-muted sm:text-sm">
                        {area.detail}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
