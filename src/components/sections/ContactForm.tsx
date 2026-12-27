"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/layout/WhatsAppFloat";
import { getContactWhatsAppUrl } from "@/lib/whatsapp";

const verticalOptions = [
  "Despensa / Mini Mercado / Tienda",
  "Restaurante / Cafetería / Lomitería",
  "Barbería / Peluquería / Estética",
  "Otro rubro comercial / Pyme",
];

const inputClasses =
  "mt-1.5 w-full rounded-xl border border-ms-border bg-ms-bg px-3.5 py-2.5 text-sm text-ms-ink placeholder:text-ms-ink-subtle focus:border-ms-brand focus:bg-ms-surface focus:outline-none";

export function ContactForm() {
  const [name, setName] = useState("");
  const [businessName, setBusinessName] = useState("");
  const [vertical, setVertical] = useState(verticalOptions[0]);
  const [need, setNeed] = useState("");
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const url = getContactWhatsAppUrl({
      name: name.trim(),
      businessName: businessName.trim(),
      vertical,
      need: need.trim(),
    });
    setSubmittedUrl(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="block text-sm font-medium text-ms-ink"
          >
            Tu nombre
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ej. Laura Benítez"
            className={inputClasses}
          />
        </div>

        <div>
          <label
            htmlFor="contact-business"
            className="block text-sm font-medium text-ms-ink"
          >
            Nombre de tu negocio
          </label>
          <input
            id="contact-business"
            name="businessName"
            type="text"
            required
            value={businessName}
            onChange={(e) => setBusinessName(e.target.value)}
            placeholder="Ej. Mini Mercado San José"
            className={inputClasses}
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-vertical"
          className="block text-sm font-medium text-ms-ink"
        >
          Rubro principal
        </label>
        <select
          id="contact-vertical"
          name="vertical"
          value={vertical}
          onChange={(e) => setVertical(e.target.value)}
          className={inputClasses}
        >
          {verticalOptions.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-need"
          className="block text-sm font-medium text-ms-ink"
        >
          ¿Qué te gustaría ordenar primero?
        </label>
        <textarea
          id="contact-need"
          name="need"
          rows={4}
          required
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          placeholder="Ej. Quiero ordenar la caja, controlar stock o gestionar mejor los turnos de mi negocio."
          className={inputClasses}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <Button type="submit" size="lg" className="w-full sm:w-auto">
          <WhatsAppIcon className="h-5 w-5 shrink-0" />
          Enviar consulta por WhatsApp
          <Send className="h-4 w-4" aria-hidden="true" />
        </Button>
        <p className="text-xs text-ms-ink-muted">
          Se abrirá WhatsApp con tu consulta lista para enviar.
        </p>
      </div>

      {submittedUrl && (
        <div
          role="status"
          className="flex items-start gap-2.5 rounded-xl border border-ms-brand-border bg-ms-brand-soft p-4 text-sm text-ms-ink"
        >
          <CheckCircle2
            className="mt-0.5 h-4 w-4 shrink-0 text-ms-brand"
            aria-hidden="true"
          />
          <div>
            <p className="font-semibold">¡Listo! Preparamos tu mensaje.</p>
            <p className="mt-1 text-xs text-ms-ink-muted">
              Si no se abrió automáticamente,{" "}
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-ms-brand underline"
              >
                hacelo desde acá
              </a>
              .
            </p>
          </div>
        </div>
      )}
    </form>
  );
}
