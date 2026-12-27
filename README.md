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

- **Hero animado con el isotipo SVG:** Escena vectorial interactiva en [src/components/sections/HeroBeetleBuilder.tsx](src/components/sections/HeroBeetleBuilder.tsx) donde el escarabajo rinoceronte de Main System camina y ensambla paso a paso los 4 módulos de la app (`01 DESKTOP`, `02 WEB`, `03 MÓVIL`, `04 NÚCLEO`), con controles por etapa y soporte para `prefers-reduced-motion`.
- **Navegación inteligente ([src/components/layout/Navbar.tsx](src/components/layout/Navbar.tsx)):**
  - Barra de progreso de lectura de la página (`3px`, degradado azul → ámbar del logo).
  - Resaltado automático de la sección activa mediante *Scroll Spy* en la experiencia SPA (`#soluciones`, `#ecosistema`, `#proyectos`, `#proceso`, `#contacto`) y por ruta en enlaces directos.
- **Arquitectura guiada por datos (`data-driven`):** Todo el contenido comercial, rubros, alcances y configuración está centralizado en `src/data/`.
- **Conversión directa por WhatsApp:** Generación de enlaces con mensajes contextuales según página, rubro o formulario en [src/lib/whatsapp.ts](src/lib/whatsapp.ts) + botón flotante en [src/components/layout/WhatsAppFloat.tsx](src/components/layout/WhatsAppFloat.tsx).
- **100% Estático (SSG):** Todas las rutas, incluidas las soluciones dinámicas (`/soluciones/[slug]`), se prerenderizan en tiempo de build mediante `generateStaticParams()`.

---

## Sistema de Diseño y Variables CSS Globales

Todo el sitio (Navbar, Hero, ilustración SVG, tarjetas, botones, formularios, logo y Footer) responde a un único bloque de variables globales en [src/app/globals.css](src/app/globals.css), mapeado en Tailwind mediante `@theme inline`:

| Variable CSS | Valor actual | Uso |
| :--- | :--- | :--- |
| `--ms-bg` | `#fafaf9` | Fondo principal (hueso técnico cálido) |
| `--ms-surface` | `#ffffff` | Tarjetas y superficies elevadas |
| `--ms-surface-alt` | `#f5f5f4` | Bandas alternas y Footer |
| `--ms-border` / `--ms-border-strong` | `#e7e5e4` / `#d6d3d1` | Bordes sutiles de `1px` y estados hover |
| `--ms-ink` / `--ms-ink-muted` | `#0f172a` / `#52525b` | Títulos, texto principal y texto secundario |
| `--ms-brand` / `--ms-brand-hover` | `#1d4ed8` / `#1e40af` | Azul cobalto del isotipo (enlaces, tabs activos, acentos) |
| `--ms-accent` / `--ms-accent-hover` | `#d97706` / `#b45309` | Ámbar de la `S` del isotipo (botones CTA principales y detalles) |
| `--ms-accent-soft` / `--ms-accent-text` | `#fffbeb` / `#b45309` | Etiquetas suaves y estados destacados |

Para ajustar la paleta global del sitio, solo es necesario editar las variables dentro de `:root` en [src/app/globals.css](src/app/globals.css).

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
│   │   ├── contacto/page.tsx       # Formulario rápido conectado a WhatsApp + canales directos
│   │   ├── proyectos/page.tsx      # Líneas de desarrollo y alcances a medida
│   │   ├── soluciones/[slug]/      # Rutas SSG: comercios, gastronomia, belleza-y-turnos
│   │   ├── apple-icon.png          # Ícono iOS
│   │   ├── globals.css             # Variables CSS globales, Tailwind v4 y animaciones
│   │   ├── icon.svg                # Favicon SVG
│   │   ├── layout.tsx              # Fuentes, Metadata global, JSON-LD, Navbar, Footer
│   │   ├── not-found.tsx           # Página 404 alineada a la identidad de marca
│   │   ├── page.tsx                # Portada principal
│   │   ├── robots.ts               # Generación de robots.txt
│   │   └── sitemap.ts              # Generación automática de sitemap.xml
│   ├── components/
│   │   ├── layout/                 # Navbar (con barra de progreso y scroll spy), Footer, WhatsAppFloat
│   │   ├── sections/               # Hero, HeroBeetleBuilder, VerticalTabs, EcosystemGrid, ProcessSteps, ContactSection, ContactForm, FinalCta
│   │   └── ui/                     # BrandMark, Button, Badge, Card
│   ├── data/
│   │   ├── projects.ts             # Alcances y líneas de desarrollo por rubro
│   │   ├── siteConfig.ts           # Datos de marca, navegación, contacto y resolución de URL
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

## Personalización Comercial

Antes de publicar en producción, actualizá los datos de contacto en [src/data/siteConfig.ts](src/data/siteConfig.ts):

- `whatsappNumber`: número internacional sin `+` ni espacios (actual: `595975547644`).
- `whatsappDisplay`: formato visible en la web (`+595 975 547 644`).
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

1. Importá el repositorio en Vercel (detecta Next.js automáticamente).
2. *(Opcional)* Configurá `NEXT_PUBLIC_SITE_URL` con tu dominio propio (ver `.env.example`). Si no se define, [src/data/siteConfig.ts](src/data/siteConfig.ts) resuelve automáticamente `VERCEL_PROJECT_PRODUCTION_URL` o `VERCEL_URL` para `metadataBase`, OpenGraph, `sitemap.xml` y `robots.txt`.
3. Comando de build: `npm run build` (prerenderiza todas las rutas en estático).
