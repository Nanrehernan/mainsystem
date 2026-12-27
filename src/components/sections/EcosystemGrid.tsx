import { Globe, Monitor, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const platforms = [
  {
    code: "01 / DESKTOP",
    title: "Escritorio para el mostrador",
    subtitle: "Velocidad real en hora pico",
    icon: Monitor,
    description:
      "Aplicaciones sólidas para la computadora de caja: trabajan con lector de código de barras, balanzas e impresoras térmicas, y siguen vendiendo aunque se corte internet.",
    benefits: [
      "Respuesta instantánea sin demoras de navegador",
      "Operación continua sin conexión y sincronización automática",
      "Ideal para despensas, mini mercados y cajas de alto tráfico",
    ],
  },
  {
    code: "02 / WEB",
    title: "Web para gestión y clientes",
    subtitle: "Tu negocio accesible desde cualquier lugar",
    icon: Globe,
    description:
      "Paneles administrativos para controlar sucursales, compras y precios, junto a herramientas para tus clientes como menú digital QR o agenda de turnos online.",
    benefits: [
      "Sin instalaciones para tus clientes ni descargas pesadas",
      "Actualización inmediata de precios, stock y horarios",
      "Permisos por rol para encargados, cajeros y socios",
    ],
  },
  {
    code: "03 / MÓVIL",
    title: "Móvil para decidir en tiempo real",
    subtitle: "El pulso de tu negocio en el bolsillo",
    icon: Smartphone,
    description:
      "Consultá ventas del día, cierres de turno, ocupación de agenda y alertas de stock desde tu celular, o fidelizá clientes con puntos y recordatorios.",
    benefits: [
      "Resumen diario de ventas y medios de pago al instante",
      "Control multi-sucursal sin llamar para pedir reportes",
      "Notificaciones claras de stock crítico o movimientos clave",
    ],
  },
];

export function EcosystemGrid() {
  return (
    <section
      id="ecosistema"
      className="scroll-mt-20 border-b border-ms-border bg-ms-surface-alt py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="brand">ECOSISTEMA CONECTADO</Badge>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
            Desktop, Web y Móvil trabajando como un solo núcleo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
            No te obligamos a adaptar tu comercio a una herramienta genérica.
            Combinamos la plataforma correcta para cada tarea de tu equipo.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {platforms.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.code} interactive className="flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-ms-accent-text">
                    {item.code}
                  </span>
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-ms-border bg-ms-bg text-ms-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                </div>

                <h3 className="mt-5 font-display text-xl font-bold text-ms-ink">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs font-medium text-ms-brand">
                  {item.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-ms-ink-muted">
                  {item.description}
                </p>

                <ul className="mt-5 space-y-2 border-t border-ms-surface-alt pt-4 text-xs text-ms-ink">
                  {item.benefits.map((benefit) => (
                    <li key={benefit} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ms-accent"
                        aria-hidden="true"
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
