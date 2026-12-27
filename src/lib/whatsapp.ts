import { siteConfig } from "@/data/siteConfig";

export function buildWhatsAppUrl(message?: string): string {
  const cleanNumber = siteConfig.whatsappNumber.replace(/\D/g, "");
  const text = encodeURIComponent(
    message?.trim() || siteConfig.defaultWhatsAppMessage
  );
  return `https://wa.me/${cleanNumber}?text=${text}`;
}

export function getHeroWhatsAppUrl(): string {
  return buildWhatsAppUrl(
    "Hola Main System, estoy viendo su web y quiero evaluar un sistema a medida para ordenar caja, stock o turnos en mi negocio."
  );
}

export function getVerticalWhatsAppUrl(
  verticalLabel: string,
  customMessage?: string
): string {
  return buildWhatsAppUrl(
    customMessage ??
      `Hola Main System, tengo un negocio del rubro ${verticalLabel} y quiero conocer cómo funcionaría un sistema a medida para nosotros.`
  );
}

export function getProjectWhatsAppUrl(projectTitle: string): string {
  return buildWhatsAppUrl(
    `Hola Main System, vi el enfoque "${projectTitle}" en su web y quiero conversar sobre un sistema a medida para mi comercio.`
  );
}

export interface ContactWhatsAppPayload {
  name: string;
  businessName: string;
  vertical: string;
  need: string;
}

export function getContactWhatsAppUrl(payload: ContactWhatsAppPayload): string {
  const lines = [
    "Hola Main System, les escribo desde el formulario de la web.",
    `• Nombre: ${payload.name}`,
    `• Negocio: ${payload.businessName}`,
    `• Rubro: ${payload.vertical}`,
    `• Qué necesito ordenar: ${payload.need}`,
  ];
  return buildWhatsAppUrl(lines.join("\n"));
}
