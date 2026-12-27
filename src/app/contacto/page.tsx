import type { Metadata } from "next";
import { ContactSection } from "@/components/sections/ContactSection";
import { siteConfig } from "@/data/siteConfig";

export const metadata: Metadata = {
  title: "Contacto Comercial",
  description:
    "Escribinos por WhatsApp o completá el formulario corto para evaluar un sistema a medida para tu comercio, restaurante o barbería.",
  openGraph: {
    title: `Contacto | ${siteConfig.name}`,
    description:
      "Hablá directo con el equipo de Main System para ordenar caja, stock, pedidos o turnos en tu negocio.",
    url: `${siteConfig.url}/contacto`,
    type: "website",
  },
};

export default function ContactoPage() {
  return <ContactSection asPageHero />;
}
