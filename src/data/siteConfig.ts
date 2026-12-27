const resolvedSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "https://mainsystem.dev");

export const siteConfig = {
  name: "Main System",
  slogan: "El núcleo seguro de tu negocio",
  shortDescription:
    "Desarrollo de software a medida en Desktop, Web y Móvil para comercios locales de alto movimiento: despensas, mini mercados, gastronomía, barberías y pymes.",
  url: resolvedSiteUrl,
  locale: "es_ES",
  whatsappNumber: "595981000000", // Reemplazar con el número comercial real en formato internacional sin '+'
  whatsappDisplay: "+595 981 000 000",
  email: "hola@mainsystem.dev",
  businessHours: "Lunes a Sábado · 08:00 a 19:00",
  coverage: "Implementación presencial y soporte remoto",
  navLinks: [
    { label: "Soluciones", href: "/#soluciones" },
    { label: "Ecosistema", href: "/#ecosistema" },
    { label: "Proyectos", href: "/proyectos" },
    { label: "Proceso", href: "/#proceso" },
    { label: "Contacto", href: "/contacto" },
  ],
  solutionLinks: [
    { label: "Comercios y Retail", href: "/soluciones/comercios" },
    { label: "Gastronomía", href: "/soluciones/gastronomia" },
    { label: "Belleza y Turnos", href: "/soluciones/belleza-y-turnos" },
  ],
  defaultWhatsAppMessage:
    "Hola Main System, quiero consultar por un sistema a medida para mi negocio.",
} as const;

export type SiteConfig = typeof siteConfig;
