import { Badge } from "@/components/ui/Badge";
import { Card } from "@/components/ui/Card";

const steps = [
  {
    code: "01 / DIAGNÓSTICO",
    title: "Entendemos tu operación real",
    description:
      "Escuchamos cómo vendés hoy, qué tareas te quitan tiempo, qué equipo tenés y qué necesitás controlar mejor antes de proponer nada.",
  },
  {
    code: "02 / DEFINICIÓN A MEDIDA",
    title: "Acordamos alcance y prioridades",
    description:
      "Definimos con vos qué módulos construir primero, en qué plataformas y con qué plazos, sin funciones innecesarias ni costos ocultos.",
  },
  {
    code: "03 / DESARROLLO E IMPLEMENTACIÓN",
    title: "Construimos y ponemos en marcha",
    description:
      "Desarrollamos el sistema adaptado a tu flujo, validamos cada etapa con vos y acompañamos a tu equipo en la transición.",
  },
  {
    code: "04 / SOPORTE CONTINUO",
    title: "Seguimos cerca cuando crecés",
    description:
      "Brindamos soporte directo por WhatsApp y evolucionamos el software a medida que tu comercio suma cajas, servicios o sucursales.",
  },
];

export function ProcessSteps() {
  return (
    <section
      id="proceso"
      className="scroll-mt-20 border-b border-ms-border bg-ms-bg py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <Badge variant="accent">CÓMO TRABAJAMOS</Badge>
          <h2 className="mt-4 font-display text-2xl font-bold tracking-tight text-ms-ink sm:text-4xl">
            Un proceso claro, sin vueltas técnicas ni sistemas enlatados
          </h2>
          <p className="mt-3 text-base leading-relaxed text-ms-ink-muted">
            Trabajamos codo a codo con dueños de comercios para entregar
            software que realmente se use desde el primer día.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <Card key={step.code} className="relative p-6">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 rounded-full bg-ms-accent"
                  aria-hidden="true"
                />
                <span className="font-mono-label text-ms-ink">
                  {step.code}
                </span>
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ms-ink">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ms-ink-muted">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
