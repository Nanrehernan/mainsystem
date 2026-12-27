import { ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="bg-ms-bg py-20 sm:py-28">
      <div className="mx-auto max-w-2xl px-4 text-center sm:px-6">
        <Badge variant="accent">ERROR 404</Badge>
        <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ms-ink sm:text-4xl">
          Esta página no existe o fue movida
        </h1>
        <p className="mt-3 text-base text-ms-ink-muted">
          Podés volver al inicio para explorar nuestras soluciones de software a
          medida para comercios, gastronomía y belleza.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button href="/">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Volver al inicio
          </Button>
          <Button href="/#contacto" variant="secondary">
            Ir a contacto
          </Button>
        </div>
      </div>
    </section>
  );
}
