# AGENTS.md — Main System Web

Este archivo define el contexto, la identidad de marca, la arquitectura técnica y las reglas obligatorias para el desarrollo de la web oficial de **Main System**.

---

## 1. Identidad del Proyecto
- **Marca:** Main System
- **Eslogan:** *"El núcleo seguro de tu negocio"*
- **Propuesta de valor:** Desarrollo de software a medida (**Desktop, Web y Móvil**) orientado a comercios locales de alto movimiento.
- **Público objetivo principal:** Dueños de despensas, mini mercados, restaurantes, cafeterías, barberías, peluquerías y pymes comerciales.
- **Idioma y tono de comunicación:** Español (claro, directo y profesional, con cercanía comercial). Hablar siempre en términos de **beneficios de negocio** (control de caja, stock, turnos, clientes, velocidad) y evitar jerga técnica innecesaria en los textos visibles.

---

## 2. Stack Tecnológico Obligatorio
- **Framework:** Next.js (App Router) con TypeScript estricto (`strict: true`).
- **Estilos:** Tailwind CSS.
- **Íconos:** `lucide-react` (trazo uniforme, estilo lineal limpio).
- **Fuentes:** `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`).
- **Renderizado:** Priorizar **SSG (Static Site Generation)** y Server Components por defecto. Usar `'use client'` únicamente en componentes con interactividad real (ej. selector de rubros, menú móvil, formulario).

---

## 3. Sistema de Diseño (Regla Anti-Antivirus)
La web debe proyectar un **estudio moderno de ingeniería y software comercial**, nunca un antivirus ni una plantilla genérica de ciberseguridad.

### Paleta de Colores (Extraída del isotipo del escarabajo MS)
- **Fondo principal:** `#FAFAF9` (`stone-50`) — Hueso técnico, cálido y limpio.
- **Superficies / Tarjetas:** `#FFFFFF` (`white`) con borde de `1px` en `#E7E5E4` (`stone-200`).
- **Fondo alterno:** `#F5F5F4` (`stone-100`) para bandas secundarias y contenedores de mockups.
- **Tinta principal / Oscuro:** `#0F172A` (`slate-900`) — Títulos, botón CTA principal y Footer.
- **Primario de marca:** `#1D4ED8` (`blue-700`) — Hover de botones principales, pestañas activas, enlaces clave y detalles de UI.
- **Acento firma:** `#D97706` (`amber-600`) — Usar con moderación (5–10%): badges destacados, indicadores de pasos y detalles de énfasis.
- **Acento suave:** `#FFFBEB` (`amber-50`) con texto `#B45309` (`amber-700`) para etiquetas suaves.
- **Texto secundario:** `#52525B` (`zinc-600`).

### Restricciones Visuales Estrictas
- **PROHIBIDO** usar verde neón/esmeralda como color de marca (reservar verde únicamente para el ícono pequeño de WhatsApp).
- **PROHIBIDO** usar fondos oscuros estilo *hacker*, degradados neón, ilustraciones de candados, escudos cibernéticos o circuitos.
- **PROHIBIDO** usar fotos genéricas de stock de oficinas. Usar mockups limpios de interfaces reales (POS, control de stock, agenda de turnos, métricas).
- **Botón principal (CTA):** Fondo `#0F172A`, texto `#FFFFFF`, hover `#1D4ED8`.

### Tipografía
- **Títulos y marca (`Main System`):** `Space Grotesk` (`600`, `700`), `tracking-tight`, `leading-tight`.
- **Cuerpo, botones y formularios:** `Inter` (`400`, `500`, `600`).
- **Etiquetas técnicas / numeración:** `JetBrains Mono` (`500`, `12px`, mayúsculas). Uso puntual (ej. `01 / DIAGNÓSTICO`, `DESKTOP · WEB · MÓVIL`).

### Uso del Logo (Escarabajo Rinoceronte MS)
- Implementar el logo como componente SVG optimizado en `src/components/ui/BrandMark.tsx`.
- **Navbar:** Fondo `#FAFAF9`, isotipo a la izquierda (`34px` de alto) + `Main System` en `Space Grotesk Bold` (`#0F172A`). Sin eslogan en el header.
- **Footer:** Fondo `#0F172A`, isotipo en versión clara/monocroma (o manteniendo el ámbar en la `S`), acompañado del eslogan *"El núcleo seguro de tu negocio"*.

---

## 4. Arquitectura de Rutas y Carpetas
Mantener una arquitectura estrictamente modular y guiada por datos (`data-driven`) para evitar duplicación de código.

```text
src/
├── app/
│   ├── layout.tsx                  # Fuentes (next/font), Metadata global, Navbar, Footer, WhatsAppFloat
│   ├── page.tsx                    # Portada principal
│   ├── soluciones/[slug]/page.tsx  # Rutas estáticas: comercios, gastronomia, belleza-y-turnos
│   ├── proyectos/page.tsx          # Casos de estudio y demos interactivas
│   ├── contacto/page.tsx           # Formulario corto + accesos directos
│   ├── sitemap.ts                  # Generación automática de sitemap.xml
│   └── robots.ts                   # Configuración de indexación
├── components/
│   ├── layout/                     # Navbar, Footer, WhatsAppFloat
│   ├── sections/                   # Hero, VerticalTabs, EcosystemGrid, ProcessSteps, FinalCta
│   └── ui/                         # BrandMark, Button, Badge, Card, DeviceMockup
├── data/
│   ├── verticals.ts                # Contenido, dolores, soluciones y mensaje WhatsApp por rubro
│   ├── projects.ts                 # Proyectos, demos y resultados medibles
│   └── siteConfig.ts               # Nombre, eslogan, WhatsApp, email, redes y SEO base
└── lib/
    └── whatsapp.ts                 # Generador de URLs de WhatsApp con mensajes contextuales
```

### Verticales Iniciales (`src/data/verticals.ts`)
1. **`comercios`** (`/soluciones/comercios`): Despensas, mini mercados, tiendas. Enfoque en POS rápido en escritorio, control de stock, cierre de caja y estabilidad ante cortes de internet.
2. **`gastronomia`** (`/soluciones/gastronomia`): Restaurantes, cafeterías, lomiterías. Enfoque en pedidos/mesas, menú digital web y fidelización por puntos/sellos.
3. **`belleza-y-turnos`** (`/soluciones/belleza-y-turnos`): Barberías, peluquerías, estética. Enfoque en agenda online, historial de clientes y liquidación de comisiones.

---

## 5. SEO, Rendimiento y Conversión
- **Metadata API:** Cada página (`page.tsx` y `[slug]/page.tsx`) debe exportar `metadata` o `generateMetadata` con `title`, `description` y `openGraph` completos.
- **Generación estática:** Implementar `generateStaticParams()` en `src/app/soluciones/[slug]/page.tsx`.
- **Datos estructurados:** Incluir JSON-LD de tipo `SoftwareApplication` / `Organization` en el layout principal.
- **Imágenes:** Usar siempre `next/image` con dimensiones explícitas y `priority` en el elemento visual principal del Hero.
- **Conversión por WhatsApp:** Todo CTA de WhatsApp debe pasar por `src/lib/whatsapp.ts` para precargar un mensaje contextual según la sección o rubro que esté viendo el usuario.
- **Mobile-first:** Diseñar y validar primero en `375px` de ancho (la mayoría de los dueños de comercios ingresarán desde el celular).

---

## 6. Reglas para el Agente de Código
1. **No usar *Lorem Ipsum*:** Todo texto generado debe ser real, persuasivo y alineado a los rubros de Main System.
2. **Separación de responsabilidades:** No incrustar arrays grandes de contenido dentro de los componentes visuales; mantener los datos en `src/data/`.
3. **Accesibilidad:** Mantener contraste AA/AAA, etiquetas `aria-label` en botones de íconos y jerarquía semántica correcta (`h1` único por página).
4. **Limpieza:** No instalar librerías pesadas de animaciones si puede resolverse con transiciones nativas de Tailwind CSS.
5. **Verificación antes de cerrar una tarea:** Comprobar que no existan errores de TypeScript (`tsc --noEmit`), que las rutas dinámicas compilen en estático (`npm run build`) y que no se rompa la paleta definida en la sección 3.