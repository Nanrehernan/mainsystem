# Main System — Web Oficial

> **"El núcleo seguro de tu negocio"**

Sitio web oficial de **Main System**, estudio de desarrollo de software a medida (**Desktop, Web y Móvil**) orientado a comercios locales de alto movimiento: despensas, mini mercados, restaurantes, cafeterías, lomiterías, barberías, peluquerías y pymes comerciales.

---

## Stack Tecnológico

- **Framework:** Next.js 15 (App Router, Static Site Generation por defecto)
- **Lenguaje:** TypeScript estricto (`strict: true`)
- **Estilos:** Tailwind CSS v4 + variables CSS globales (`:root` + `@theme inline`)
- **Íconos:** `lucide-react` + SVG propios
- **Tipografías:** `next/font/google` (`Space Grotesk`, `Inter`, `JetBrains Mono`)
- **SEO:** Metadata API por ruta, `sitemap.ts`, `robots.ts` y datos estructurados JSON-LD (`Organization` + `SoftwareApplication`)

---

## Características Principales

- **Experiencia SPA continua:** Toda la navegación principal (`Soluciones`, `Ecosistema`, `Proyectos`, `Proceso` y `Contacto`) fluye en una sola página con scroll suave y sección de contacto integrada (`#contacto`), evitando cambios bruscos de pantalla o pérdida de foco.
- **Hero animado con el isotipo SVG:** Escena vectorial interactiva en [src/components/sections/HeroBeetleBuilder.tsx](src/components/sections/HeroBeetleBuilder.tsx) donde el escarabajo rinoceronte de Main System camina y ensambla paso a paso los 4 módulos de la app (`01 DESKTOP`, `02 WEB`, `03 MÓVIL`, `04 NÚCLEO`), con selector manual por etapa y soporte para `prefers-reduced-motion`.
- **Navegación inteligente y recorrido del escarabajo ([src/components/layout/Navbar.tsx](src/components/layout/Navbar.tsx), [src/components/layout/BackToTopBeetle.tsx](src/components/layout/BackToTopBeetle.tsx)):**
  - Barra de progreso de lectura (`3px`, degradado azul → ámbar) con un **mini escarabajo SVG caminando en la punta** que sigue la dirección del scroll (avanza al bajar, regresa al subir) con micro-balanceo de paso.
  - Resaltado automático de la sección activa mediante *Scroll Spy* (`#soluciones`, `#ecosistema`, `#proyectos`, `#proceso`, `#contacto`) y por ruta en accesos directos.
  - Botón flotante **Volver arriba** en la esquina inferior derecha con el escarabajo orientado hacia el tope e impulso animado de cuerno al pasar el cursor o hacer clic.
  - **Escarabajo acompañante del mouse ([src/components/layout/CursorBeetle.tsx](src/components/layout/CursorBeetle.tsx)):** En escritorio (`pointer: fine`), un escarabajo SVG pequeño (`22px`) sigue el cursor a distancia prudente (`36px`) girando hacia la dirección de avance, se atenúa suavemente cuando el mouse reposa y se oculta sobre campos de formulario para no resultar invasivo.
- **Canal comercial directo por WhatsApp:** Todo contacto (botón fijo en el header, botones CTA, formulario rápido de diagnóstico y footer) dirige a WhatsApp (`+595 975 547 644`) con mensajes contextuales generados en [src/lib/whatsapp.ts](src/lib/whatsapp.ts). Sin correo electrónico expuesto.
- **Arquitectura guiada por datos (`data-driven`):** Todo el contenido comercial, rubros, alcances y configuración está centralizado en `src/data/`.
- **Tema Claro / Oscuro basado en el logo ([src/components/ui/ThemeToggle.tsx](src/components/ui/ThemeToggle.tsx)):** Alternador integrado en el header con el isotipo vectorial (`BrandMark` + Luna/Sol) que cambia todo el sitio mediante `data-theme="light" | "dark"` y guarda la preferencia en `localStorage` sin parpadeo inicial. Tanto las superficies como las 3 capas vectoriales del escarabajo (`--ms-logo-outline`, `--ms-logo-body`, `--ms-logo-accent`) se adaptan automáticamente.
- **100% Estático (SSG):** Todas las rutas, incluidas las soluciones dinámicas (`/soluciones/[slug]`), se prerenderizan en tiempo de build mediante `generateStaticParams()`.

---

## Flujo SPA y Rutas SEO

### Secciones en la portada (`/`)
| Sección | Ancla | Componente principal |
| :--- | :--- | :--- |
| Hero + Escarabajo constructor | `/` | [Hero.tsx](src/components/sections/Hero.tsx), [HeroBeetleBuilder.tsx](src/components/sections/HeroBeetleBuilder.tsx) |
| Quiénes somos | `/` | [page.tsx](src/app/page.tsx) |
| Soluciones por rubro | `/#soluciones` | [VerticalTabs.tsx](src/components/sections/VerticalTabs.tsx) |
| Ecosistema Desktop · Web · Móvil | `/#ecosistema` | [EcosystemGrid.tsx](src/components/sections/EcosystemGrid.tsx) |
| Líneas de desarrollo / Proyectos | `/#proyectos` | [page.tsx](src/app/page.tsx) |
| Cómo trabajamos | `/#proceso` | [ProcessSteps.tsx](src/components/sections/ProcessSteps.tsx) |
| Contacto y formulario rápido | `/#contacto` | [ContactSection.tsx](src/components/sections/ContactSection.tsx), [ContactForm.tsx](src/components/sections/ContactForm.tsx) |

### Rutas estáticas complementarias (SEO / enlaces directos)
- `/soluciones/comercios`, `/soluciones/gastronomia`, `/soluciones/belleza-y-turnos`
- `/proyectos` y `/contacto`
- `/sitemap.xml` y `/robots.txt`

---

## Sistema de Diseño y Variables CSS Globales

Todo el sitio (Navbar, Hero, ilustración SVG, tarjetas, botones, formularios, logo y Footer) responde a un único sistema de variables globales en [src/app/globals.css](src/app/globals.css), mapeado en Tailwind mediante `@theme inline`, con soporte para **Modo Claro (`:root`)** y **Modo Oscuro (`[data-theme="dark"]`)**:

| Variable CSS | Modo Claro (`:root`) | Modo Oscuro (`[data-theme="dark"]`) | Uso |
| :--- | :--- | :--- | :--- |
| `--ms-bg` | `#fafaf9` | `#0b1120` | Fondo principal |
| `--ms-surface` | `#ffffff` | `#111b2e` | Tarjetas y superficies elevadas |
| `--ms-surface-alt` | `#f5f5f4` | `#0f172a` | Bandas alternas y Footer |
| `--ms-border` / `--ms-border-strong` | `#e7e5e4` / `#d6d3d1` | `#1e293b` / `#334155` | Bordes sutiles de `1px` y estados hover |
| `--ms-ink` / `--ms-ink-muted` / `--ms-ink-subtle` | `#0f172a` / `#52525b` / `#71717a` | `#f8fafc` / `#cbd5e1` / `#94a3b8` | Jerarquía tipográfica principal, secundaria y placeholders |
| `--ms-brand` / `--ms-brand-hover` | `#1d4ed8` / `#1e40af` | `#3b82f6` / `#2563eb` | Azul cobalto del isotipo (enlaces, tabs activos, acentos) |
| `--ms-brand-soft` / `--ms-brand-border` | `#eff6ff` / `#bfdbfe` | `#172554` / `#1d4ed8` | Fondos y bordes suaves del menú activo y badges azules |
| `--ms-accent` / `--ms-accent-hover` | `#d97706` / `#b45309` | `#d97706` / `#f59e0b` | Ámbar de la `S` del isotipo (botones CTA principales y detalles) |
| `--ms-accent-soft` / `--ms-accent-text` / `--ms-accent-border` | `#fffbeb` / `#b45309` / `#fde68a` | `#451a03` / `#fbbf24` / `#92400e` | Etiquetas suaves y estados destacados |
| `--ms-logo-outline` / `--ms-logo-body` / `--ms-logo-accent` | `#0f172a` / `#1d4ed8` / `#d97706` | `#f8fafc` / `#1d4ed8` / `#f59e0b` | Capas vectoriales adaptativas del escarabajo SVG |
| `--ms-on-accent` / `--ms-on-brand` / `--ms-shadow` | `#ffffff` / `#ffffff` / `#020617` | `#ffffff` / `#ffffff` / `#020617` | Texto sobre botones de color y sombras base |

Para ajustar cualquier paleta global del sitio, solo es necesario editar `:root` o `[data-theme="dark"]` en [src/app/globals.css](src/app/globals.css).

---

## Organización de Logo y Activos

El logo original fue vectorizado a un SVG de 3 capas limpias (trazo, cuerpo azul y `S` ámbar) para mantener calidad infinita y peso mínimo (~24 KB):

- `public/images/logo.svg` — Isotipo principal en color (servido en `/images/logo.svg`).
- `public/images/logo-light.svg` — Variante clara con `S` ámbar para fondos oscuros.
- `src/app/icon.svg` — Favicon vectorial automático de Next.js App Router.
- `src/app/apple-icon.png` — Ícono `180×180` para dispositivos iOS.
- `src/components/ui/BrandMark.tsx` — Componente React SVG conectado a las variables `--ms-*`.
- `assets/logo-original.png` — Respaldo del PNG original fuera de `public/` para no sobrecargar el CDN en Vercel.

---

## Estructura del Proyecto

```text
main-system/
├── assets/
│   └── logo-original.png           # Respaldo del archivo raster original
├── public/
│   └── images/
│       ├── logo.svg                # Isotipo vectorial principal
│       └── logo-light.svg          # Variante clara para fondos oscuros
├── src/
│   ├── app/
│   │   ├── contacto/page.tsx       # Ruta directa reutilizando ContactSection
│   │   ├── proyectos/page.tsx      # Ruta directa de líneas de desarrollo y alcances
│   │   ├── soluciones/[slug]/      # Rutas SSG: comercios, gastronomia, belleza-y-turnos
│   │   ├── apple-icon.png          # Ícono iOS
│   │   ├── globals.css             # Variables CSS globales, Tailwind v4 y animaciones
│   │   ├── icon.svg                # Favicon SVG
│   │   ├── layout.tsx              # Fuentes, Metadata global, JSON-LD, Navbar, Footer
│   │   ├── not-found.tsx           # Página 404 alineada a la identidad de marca
│   │   ├── page.tsx                # Portada SPA completa
│   │   ├── robots.ts               # Generación de robots.txt
│   │   └── sitemap.ts              # Generación automática de sitemap.xml
│   ├── components/
│   │   ├── layout/                 # Navbar (progreso + escarabajo guía + scroll spy), Footer, WhatsAppFloat, BackToTopBeetle, CursorBeetle
│   │   ├── sections/               # Hero, HeroBeetleBuilder, VerticalTabs, EcosystemGrid, ProcessSteps, ContactSection, ContactForm, FinalCta
│   │   └── ui/                     # BrandMark, Button, Badge, Card, ThemeToggle
│   ├── data/
│   │   ├── projects.ts             # Alcances y líneas de desarrollo por rubro
│   │   ├── siteConfig.ts           # Datos de marca, navegación SPA, WhatsApp y resolución de URL
│   │   └── verticals.ts            # Rubros comerciales, dolores, enfoques y módulos
│   └── lib/
│       └── whatsapp.ts             # Generador de URLs de WhatsApp con mensajes contextuales
├── .env.example                    # Variables de entorno opcionales
├── AGENTS.md                       # Guía de identidad y arquitectura del proyecto
├── next.config.ts                  # Configuración de Next.js e imágenes SVG
├── package.json
└── tsconfig.json
```

---

## Configuración Comercial

Los datos de contacto y horarios están centralizados en [src/data/siteConfig.ts](src/data/siteConfig.ts):

- `whatsappNumber`: `595975547644` (formato internacional sin `+` ni espacios para enlaces `wa.me`).
- `whatsappDisplay`: `+595 975 547 644`.
- `businessHours` y `coverage`: horarios y modalidad de atención.

---

## Desarrollo Local

Requiere **Node.js `>= 20.9.0`**.

```bash
# 1. Instalar dependencias
npm install

# 2. Levantar entorno de desarrollo
npm run dev

# 3. Verificar tipos de TypeScript
npm run typecheck

# 4. Generar build de producción (SSG)
npm run build

# 5. Previsualizar build de producción
npm run start
```

> **Nota para Windows PowerShell:** si la política de ejecución bloquea `npm.ps1`, ejecutá los comandos usando `npm.cmd` (por ejemplo, `npm.cmd run dev` y `npm.cmd run build`).

---

## Despliegue en Vercel

El proyecto está listo para conectarse directamente a **Vercel** desde Git:

1. Importá `Nanrehernan/mainsystem` en Vercel (detecta Next.js automáticamente).
2. *(Opcional)* Configurá `NEXT_PUBLIC_SITE_URL` con tu dominio propio (ver `.env.example`). Si no se define, [src/data/siteConfig.ts](src/data/siteConfig.ts) resuelve automáticamente `VERCEL_PROJECT_PRODUCTION_URL` o `VERCEL_URL` para `metadataBase`, OpenGraph, `sitemap.xml` y `robots.txt`.
3. Comando de build: `npm run build` (prerenderiza las 13 rutas en estático).
