export type VerticalSlug = "comercios" | "gastronomia" | "belleza-y-turnos";

export type PlatformTag = "DESKTOP" | "WEB" | "MÓVIL";

export interface VerticalFocusArea {
  title: string;
  detail: string;
}

export interface VerticalPainSolution {
  pain: string;
  solution: string;
  benefit: string;
}

export interface VerticalModule {
  code: string;
  title: string;
  description: string;
  platform: PlatformTag;
}

export interface VerticalData {
  slug: VerticalSlug;
  badge: string;
  shortName: string;
  title: string;
  audience: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  platforms: PlatformTag[];
  highlights: string[];
  focusAreas: VerticalFocusArea[];
  howWeAdapt: string;
  painSolutions: VerticalPainSolution[];
  modules: VerticalModule[];
  whatsappMessage: string;
}

export const verticals: VerticalData[] = [
  {
    slug: "comercios",
    badge: "01 / COMERCIOS Y RETAIL",
    shortName: "Comercios",
    title: "Comercios, despensas y mini mercados",
    audience: "Despensas, mini mercados, autoservicios y tiendas locales",
    headline: "Caja rápida que nunca se frena y stock claro en todo momento",
    summary:
      "Desarrollamos sistemas a medida para comercios de alto movimiento: cobro ágil en mostrador, estabilidad operativa ante cortes de internet y control de caja y mercadería adaptado a tu forma de trabajar.",
    seoTitle: "Software a Medida para Despensas, Mini Mercados y Comercios",
    seoDescription:
      "Desarrollo de software comercial a medida para despensas, mini mercados y tiendas: punto de venta en escritorio, control de stock, cierre de caja y seguimiento desde web o móvil.",
    platforms: ["DESKTOP", "WEB", "MÓVIL"],
    highlights: [
      "Flujo de caja diseñado según tu ritmo de atención y tus medios de pago",
      "Operación local pensada para seguir trabajando incluso ante cortes de internet",
      "Control de stock, reposición y cierres por turno sin planillas paralelas",
      "Seguimiento comercial para el dueño desde el celular o navegador",
    ],
    focusAreas: [
      {
        title: "Velocidad en mostrador",
        detail: "Integración con lectores de código de barras, balanzas e impresoras térmicas según tu equipamiento.",
      },
      {
        title: "Estabilidad operativa",
        detail: "Arquitectura pensada para que la caja siga atendiendo aunque falle la conexión a internet.",
      },
      {
        title: "Cuentas claras por turno",
        detail: "Arqueos ordenados por usuario y medio de pago para evitar diferencias al cerrar el día.",
      },
    ],
    howWeAdapt:
      "No te imponemos una interfaz genérica: relevamos cómo cobrás, cómo cargás mercadería y qué reportes necesitás ver cada día para construir el flujo exacto para tu local.",
    painSolutions: [
      {
        pain: "Se cae internet y se arma fila en la caja porque el sistema se bloquea.",
        solution:
          "Diseñamos software de escritorio preparado para trabajar de forma local y sincronizar datos cuando vuelve la conexión.",
        benefit: "Continuidad en hora pico y atención sin interrupciones.",
      },
      {
        pain: "Faltantes al cerrar caja sin saber si fue error de vuelto o producto sin registrar.",
        solution:
          "Implementamos cierres por turno con trazabilidad por usuario, medios de pago y registro de movimientos de caja.",
        benefit: "Cuentas claras en cada cambio de turno.",
      },
      {
        pain: "Compras a proveedores hechas a ojo y mercadería que se queda sin stock o vence.",
        solution:
          "Armamos el control de inventario según cómo vendés (unidad, pack o peso) con alertas de reposición.",
        benefit: "Menos merma y compras mejor planificadas.",
      },
      {
        pain: "Tener que estar todo el día en el local para saber cuánto se vendió.",
        solution:
          "Conectamos un acceso web o móvil para que puedas revisar ventas y cierres sin estar físicamente en la caja.",
        benefit: "Control real de tu negocio estés donde estés.",
      },
    ],
    modules: [
      {
        code: "MOD-01",
        title: "Punto de Venta en Escritorio",
        description:
          "Diseñado para el mostrador y compatible con el hardware que tu comercio ya utiliza o planea incorporar.",
        platform: "DESKTOP",
      },
      {
        code: "MOD-02",
        title: "Stock, Precios y Proveedores",
        description:
          "Administración ordenada de productos, actualizaciones de precios, costos y compras de reposición.",
        platform: "WEB",
      },
      {
        code: "MOD-03",
        title: "Seguimiento para el Dueño",
        description:
          "Consulta rápida del movimiento del día, cierres de caja y alertas clave desde el teléfono.",
        platform: "MÓVIL",
      },
    ],
    whatsappMessage:
      "Hola Main System, tengo una despensa / comercio y quiero conversar sobre un sistema a medida para caja y stock.",
  },
  {
    slug: "gastronomia",
    badge: "02 / GASTRONOMÍA",
    shortName: "Gastronomía",
    title: "Restaurantes, cafeterías y lomiterías",
    audience: "Restaurantes, cafeterías, lomiterías, pizzerías y bares",
    headline: "Salón, cocina y pedidos coordinados a tu ritmo de servicio",
    summary:
      "Construimos herramientas a medida para ordenar pedidos de mesas, mostrador y delivery, publicar tu carta digital web y fidelizar clientes frecuentes con tus propias reglas.",
    seoTitle: "Software a Medida para Restaurantes, Cafeterías y Lomiterías",
    seoDescription:
      "Desarrollo de software a medida para gastronomía: gestión de pedidos y mesas, menú digital web y fidelización por puntos o sellos.",
    platforms: ["WEB", "DESKTOP", "MÓVIL"],
    highlights: [
      "Toma de pedidos y coordinación entre salón, caja, cocina y delivery",
      "Menú digital web ágil y editable según tu carta y horarios reales",
      "Esquemas propios de fidelización por puntos o sellos para clientes habituales",
      "Cierres ordenados por turno con visibilidad de ventas por canal",
    ],
    focusAreas: [
      {
        title: "Coordinación sin fricción",
        detail: "Conectamos caja, salón y cocina según la dinámica real de tu servicio en hora pico.",
      },
      {
        title: "Canal propio en la web",
        detail: "Carta digital clara y rápida desde el celular, actualizada sin depender de terceros.",
      },
      {
        title: "Clientes que vuelven",
        detail: "Programas de puntos o sellos pensados para incentivar la recompra directa en tu local.",
      },
    ],
    howWeAdapt:
      "Cada cocina y cada salón funcionan distinto. Antes de escribir una línea de código, entendemos tu circuito de pedidos para que el sistema acompañe a tu equipo sin frenarlo.",
    painSolutions: [
      {
        pain: "En hora pico los pedidos se confunden entre salón, mostrador, cocina y delivery.",
        solution:
          "Centralizamos la recepción y el envío de pedidos a cada sector según tu organización interna.",
        benefit: "Menos errores en cocina y servicio más ágil.",
      },
      {
        pain: "Actualizar precios o platos agotados en cartas impresas o PDF lleva demasiado tiempo.",
        solution:
          "Desarrollamos un menú digital web vinculado a tu administración para actualizar cambios al instante.",
        benefit: "Carta siempre al día para tus clientes.",
      },
      {
        pain: "Dependés de plataformas externas que reducen tu margen en cada pedido.",
        solution:
          "Creamos tu propio canal web y mecánicas de fidelización por puntos o sellos para premiar el pedido directo.",
        benefit: "Mejor rentabilidad y relación directa con tu clientela.",
      },
      {
        pain: "Cuesta saber con claridad qué productos rinden mejor en cada turno.",
        solution:
          "Estructuramos reportes claros de ventas por turno, canal y productos más solicitados.",
        benefit: "Información concreta para mejorar tu carta y tus horarios.",
      },
    ],
    modules: [
      {
        code: "MOD-01",
        title: "Gestión de Mesas y Pedidos",
        description:
          "Flujo adaptado a atención en salón, retiro en mostrador y envío a domicilio sin papeles sueltos.",
        platform: "DESKTOP",
      },
      {
        code: "MOD-02",
        title: "Menú Digital Web",
        description:
          "Acceso rápido desde QR o enlace, optimizado para celular y fácil de administrar por tu equipo.",
        platform: "WEB",
      },
      {
        code: "MOD-03",
        title: "Fidelización por Puntos o Sellos",
        description:
          "Beneficios digitales sencillos para recompensar la recurrencia de tus clientes frecuentes.",
        platform: "MÓVIL",
      },
    ],
    whatsappMessage:
      "Hola Main System, tengo un local gastronómico y quiero conversar sobre un sistema a medida para pedidos, menú digital y fidelización.",
  },
  {
    slug: "belleza-y-turnos",
    badge: "03 / BELLEZA Y TURNOS",
    shortName: "Belleza y Turnos",
    title: "Barberías, peluquerías y estética",
    audience: "Barberías, peluquerías, salones de belleza y centros de estética",
    headline: "Agenda ordenada, historial claro y comisiones sin dolores de cabeza",
    summary:
      "Diseñamos sistemas a medida para salones y barberías que quieren dejar atrás la coordinación manual por chat, registrar el historial de cada cliente y liquidar comisiones con transparencia.",
    seoTitle: "Software a Medida de Agenda y Comisiones para Barberías y Peluquerías",
    seoDescription:
      "Desarrollo de software a medida para barberías, peluquerías y estética: agenda online, historial de clientes, caja y liquidación de comisiones.",
    platforms: ["MÓVIL", "WEB", "DESKTOP"],
    highlights: [
      "Agenda online por profesional y servicio adaptada a tus horarios y reglas",
      "Ficha e historial de atención para recordar preferencias de cada cliente",
      "Cálculo ordenado de comisiones por servicio y venta de productos",
      "Caja diaria integrada para servicios, productos y cierres claros",
    ],
    focusAreas: [
      {
        title: "Menos tiempo en el chat",
        detail: "Reservas organizadas por profesional y duración real de cada servicio.",
      },
      {
        title: "Atención personalizada",
        detail: "Historial accesible de visitas, preferencias y productos elegidos por cada cliente.",
      },
      {
        title: "Comisiones transparentes",
        detail: "Reglas configuradas según los acuerdos reales con tu equipo de trabajo.",
      },
    ],
    howWeAdapt:
      "Cada salón tiene su propio esquema de turnos, señas y comisiones. Diseñamos el sistema respetando tus reglas internas para que tanto tu equipo como tus clientes lo adopten rápido.",
    painSolutions: [
      {
        pain: "Perdés horas respondiendo mensajes para coordinar horarios o reprogramar citas.",
        solution:
          "Implementamos una agenda online sencilla donde el cliente elige profesional, servicio y horario disponible.",
        benefit: "Turnos organizados durante todo el día sin saturar tu teléfono.",
      },
      {
        pain: "Turnos olvidados que dejan espacios vacíos difíciles de cubrir a último momento.",
        solution:
          "Estructuramos confirmaciones y recordatorios claros adaptados a tu canal de comunicación.",
        benefit: "Mejor aprovechamiento de la agenda diaria.",
      },
      {
        pain: "Calcular comisiones a fin de semana o mes en planillas genera demoras y errores.",
        solution:
          "Automatizamos el cálculo según las reglas de porcentaje de cada profesional, servicio y producto.",
        benefit: "Liquidaciones rápidas y claras para todo el equipo.",
      },
      {
        pain: "No queda registro del último servicio o preferencia de los clientes habituales.",
        solution:
          "Incluimos una ficha de cliente liviana para consultar visitas anteriores y notas de atención.",
        benefit: "Mejor experiencia en cada visita y mayor fidelidad.",
      },
    ],
    modules: [
      {
        code: "MOD-01",
        title: "Agenda Online Mobile-First",
        description:
          "Experiencia simple pensada para que tus clientes reserven directo desde el celular sin pasos innecesarios.",
        platform: "WEB",
      },
      {
        code: "MOD-02",
        title: "Gestión de Turnos e Historial",
        description:
          "Control por profesional, disponibilidad horaria y ficha ordenada de cada cliente del salón.",
        platform: "MÓVIL",
      },
      {
        code: "MOD-03",
        title: "Caja y Liquidación de Comisiones",
        description:
          "Registro conjunto de servicios y productos con reportes listos para liquidar al equipo.",
        platform: "DESKTOP",
      },
    ],
    whatsappMessage:
      "Hola Main System, tengo una barbería / salón y quiero conversar sobre un sistema a medida de agenda, clientes y comisiones.",
  },
];

export function getVerticalBySlug(slug: string): VerticalData | undefined {
  return verticals.find((v) => v.slug === slug);
}
