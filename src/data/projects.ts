import type { PlatformTag, VerticalSlug } from "@/data/verticals";

export interface SolutionBlueprint {
  id: string;
  code: string;
  title: string;
  targetBusiness: string;
  vertical: VerticalSlug;
  verticalLabel: string;
  platforms: PlatformTag[];
  summary: string;
  howWeWork: string;
  scope: string[];
  deliverables: {
    label: string;
    detail: string;
  }[];
}

export const projects: SolutionBlueprint[] = [
  {
    id: "arquitectura-retail",
    code: "ALCANCE 01 / COMERCIOS",
    title: "Núcleo Comercial para Despensas y Mini Mercados",
    targetBusiness: "Despensas, mini mercados, autoservicios y tiendas",
    vertical: "comercios",
    verticalLabel: "Comercios y Retail",
    platforms: ["DESKTOP", "WEB", "MÓVIL"],
    summary:
      "Un entorno a medida orientado a velocidad en caja, control real de inventario y continuidad operativa en locales de alto movimiento.",
    howWeWork:
      "Relevamos tu dinámica de mostrador, tus medios de pago y la forma en que reponés mercadería para construir únicamente las pantallas que tu equipo necesita usar todos los días.",
    scope: [
      "Caja en escritorio adaptada al equipamiento del local",
      "Esquema de trabajo preparado ante cortes de internet",
      "Control de stock, precios, proveedores y cierres por turno",
      "Acceso remoto para seguimiento comercial del dueño",
    ],
    deliverables: [
      { label: "Diagnóstico", detail: "Mapeo del flujo real de caja y stock" },
      { label: "Diseño a medida", detail: "Pantallas definidas junto a tu equipo" },
      { label: "Acompañamiento", detail: "Instalación, capacitación y soporte directo" },
    ],
  },
  {
    id: "arquitectura-gastronomia",
    code: "ALCANCE 02 / GASTRONOMÍA",
    title: "Operación Gastronómica y Canal Propio",
    targetBusiness: "Restaurantes, cafeterías, lomiterías y bares",
    vertical: "gastronomia",
    verticalLabel: "Gastronomía",
    platforms: ["WEB", "DESKTOP", "MÓVIL"],
    summary:
      "Herramientas conectadas para ordenar pedidos de salón y delivery, mantener tu carta digital actualizada y fidelizar clientes directos.",
    howWeWork:
      "Analizamos cómo ingresan y salen los pedidos en tus horarios de mayor demanda para diseñar un flujo simple entre atención, cocina y caja.",
    scope: [
      "Organización de pedidos en mesas, mostrador y delivery",
      "Menú digital web rápido y administrable sin terceros",
      "Programa propio de puntos o sellos para clientes recurrentes",
      "Reportes claros de ventas y cierres por turno",
    ],
    deliverables: [
      { label: "Relevamiento", detail: "Circuito de salón, cocina y delivery" },
      { label: "Implementación", detail: "Carta web y operación integradas" },
      { label: "Evolución", detail: "Módulos escalables según tu crecimiento" },
    ],
  },
  {
    id: "arquitectura-belleza",
    code: "ALCANCE 03 / BELLEZA Y TURNOS",
    title: "Agenda, Clientes y Comisiones para Salones",
    targetBusiness: "Barberías, peluquerías y centros de estética",
    vertical: "belleza-y-turnos",
    verticalLabel: "Belleza y Turnos",
    platforms: ["MÓVIL", "WEB", "DESKTOP"],
    summary:
      "Un sistema pensado para ordenar turnos por profesional, guardar el historial de cada cliente y calcular comisiones según tus reglas internas.",
    howWeWork:
      "Definimos junto a vos horarios, duración de servicios y reglas de comisión para que el sistema refleje exactamente cómo gestionás tu salón.",
    scope: [
      "Agenda online pensada para reservar desde el celular",
      "Historial de clientes, servicios realizados y preferencias",
      "Caja combinada de servicios y venta de productos",
      "Liquidación clara de comisiones por profesional",
    ],
    deliverables: [
      { label: "Configuración", detail: "Servicios, profesionales y reglas reales" },
      { label: "Adopción simple", detail: "Flujo claro para clientes y equipo" },
      { label: "Soporte cercano", detail: "Atención directa ante cada necesidad" },
    ],
  },
];
