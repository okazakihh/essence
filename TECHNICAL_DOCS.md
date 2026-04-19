# Colombia Essence — Documentación Técnica

> Versión del documento: 2.0 · Última actualización: Enero 2025

---

## Tabla de contenidos

1. [Descripción del proyecto](#1-descripción-del-proyecto)
2. [Stack tecnológico](#2-stack-tecnológico)
3. [Requisitos previos](#3-requisitos-previos)
4. [Instalación y arranque](#4-instalación-y-arranque)
5. [Variables de entorno](#5-variables-de-entorno)
6. [Estructura de carpetas](#6-estructura-de-carpetas)
7. [Arquitectura y flujo de datos](#7-arquitectura-y-flujo-de-datos)
8. [Sistema de internacionalización (i18n)](#8-sistema-de-internacionalización-i18n)
9. [Sistema de contenido](#9-sistema-de-contenido)
10. [Componentes](#10-componentes)
11. [Sistema de estilos](#11-sistema-de-estilos)
12. [Routing](#12-routing)
13. [Formularios y contacto](#13-formularios-y-contacto)
14. [Cómo hacer cambios comunes](#14-cómo-hacer-cambios-comunes)
15. [Convenciones y reglas del proyecto](#15-convenciones-y-reglas-del-proyecto)
16. [Build y despliegue](#16-build-y-despliegue)

---

## 1. Descripción del proyecto

**Colombia Essence** es un sitio web corporativo con una sola página (landing page / one-page) para una empresa exportadora de productos agrícolas colombianos (café, cacao y otros). El sitio tiene dos audiencias:

- **B2C** — clientes finales redirigidos a la tienda online externa (`shop.colombiaessence.com`).
- **B2B** — compradores internacionales y empresas que quieren contactar directamente o solicitar una cotización.

El sitio está **completamente trilingüe** (Español / English / عربي) con soporte RTL automático para árabe, y no tiene backend propio; el formulario de contacto dispara un cliente de correo (mailto / Gmail compose).

---

## 2. Stack tecnológico

| Categoría | Tecnología | Versión |
|---|---|---|
| Framework UI | React | 19 |
| Enrutamiento | React Router DOM | v7 |
| Build tool | Vite | 8 |
| Estilos | Tailwind CSS v4 (plugin Vite) | 4 |
| Iconos | Lucide React | 1.7 |
| Formularios | React Hook Form | 7 |
| Fuentes | Google Fonts (Cormorant Garamond, DM Sans) | — |

---

## 3. Requisitos previos

- **Node.js** ≥ 18  
- **npm** ≥ 9 (o pnpm / yarn equivalente)

---

## 4. Instalación y arranque

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env
# Editar .env con los valores reales (ver sección 5)

# 3. Servidor de desarrollo (http://localhost:5173)
npm run dev

# 4. Build de producción
npm run build

# 5. Vista previa del build
npm run preview

# 6. Lint
npm run lint
```

---

## 5. Variables de entorno

Todas las variables deben comenzar con el prefijo `VITE_` para que Vite las exponga al cliente.

> **Importante:** Nunca subas el archivo `.env` al repositorio. Usa `.env.example` como plantilla.

### Contenido de `.env.example`

```env
# Contact & business config
VITE_CONTACT_EMAIL=your-email@domain.com
VITE_WHATSAPP_NUMBER=57XXXXXXXXXX
VITE_WHATSAPP_DISPLAY=+57 XXX XXX XXXX

# Social links
VITE_INSTAGRAM_URL=https://instagram.com/yourhandle
VITE_TIKTOK_URL=https://tiktok.com/@yourhandle

# Store URL
VITE_STORE_URL=https://your-store-url.com

# Site domain
VITE_SITE_URL=https://www.yourdomain.com
```

| Variable | Descripción | Valor por defecto (fallback en código) |
|---|---|---|
| `VITE_CONTACT_EMAIL` | Email receptor de formularios y cotizaciones | `administrativo@colombiaessence.com` |
| `VITE_WHATSAPP_NUMBER` | Número para links `wa.me` (solo dígitos, incluye código país) | `573105578887` |
| `VITE_WHATSAPP_DISPLAY` | Número formateado para mostrar al usuario | `+57 310 557 8887` |
| `VITE_INSTAGRAM_URL` | URL del perfil de Instagram | URL hardcodeada en `brand.js` |
| `VITE_FACEBOOK_URL` | URL del perfil de Facebook | URL hardcodeada en `brand.js` |
| `VITE_LINKEDIN_URL` | URL del perfil de LinkedIn | URL hardcodeada en `brand.js` |
| `VITE_TIKTOK_URL` | URL del perfil de TikTok | URL hardcodeada en `brand.js` |
| `VITE_STORE_URL` | URL de la tienda online external (B2C) | `#` |
| `VITE_SITE_URL` | Dominio del sitio para SEO/sitemap | — |

Los fallbacks están definidos en `src/content/shared/brand.js`. Si una variable no está configurada, el sitio no rompe, usa los valores por defecto.

---

## 6. Estructura de carpetas

```
src/
├── app/
│   └── App.jsx               # Punto de entrada React — monta el RouterProvider
├── assets/
│   ├── logo.png              # Logo principal de la marca
│   ├── logo_home.png         # Logo usado como favicon (también en public/)
│   └── logo-cropped.png      # Variante recortada del logo
├── components/
│   ├── navigation/
│   │   └── Navbar.jsx        # Barra de navegación (fija, responsive)
│   ├── sections/             # Secciones de la landing page (una por bloque visual)
│   │   ├── HeroSection.jsx
│   │   ├── WhatSection.jsx
│   │   ├── WhySection.jsx
│   │   ├── ProductsSection.jsx
│   │   ├── B2BSection.jsx
│   │   ├── ImpactSection.jsx
│   │   ├── CtaSection.jsx
│   │   ├── AboutSection.jsx
│   │   ├── ServicesSection.jsx
│   │   ├── SustainabilitySection.jsx
│   │   ├── ContactSection.jsx
│   │   ├── FooterSection.jsx
│   └── ui/                   # Átomos reutilizables
│       ├── AccentLine.jsx    # Línea decorativa de color
│       ├── Button.jsx        # Botón con variantes
│       ├── Divider.jsx       # Separador visual
│       ├── ProductCard.jsx   # Tarjeta de producto
│       ├── QuoteModal.jsx    # Modal para solicitar cotización
│       ├── SectionLabel.jsx  # Etiqueta pequeña de sección
│       ├── StatCard.jsx      # Tarjeta de estadística (número + label)
│       └── WhatsAppFloat.jsx # Botón flotante de WhatsApp
├── content/                  # TODO el texto del sitio está aquí (no en los componentes)
│   ├── shared/
│   │   └── brand.js          # Datos de la marca (nombre, email, redes, logo)
│   ├── navigation/nav.content.js
│   ├── hero/hero.content.js
│   ├── about/about.content.js
│   ├── services/
│   │   ├── services.content.js
│   │   └── sustainability.content.js
│   ├── products/products.content.js
│   ├── b2b/b2b.content.js
│   ├── contact/contact.content.js
│   ├── footer/footer.content.js
│   └── platform/platform.content.js
├── layouts/
│   └── RootLayout.jsx        # Shell: Navbar + <Outlet> + Footer + WhatsAppFloat
├── pages/
│   └── HomePage.jsx          # Ensambla todas las secciones con lazy loading
├── router/
│   └── index.jsx             # Definición de rutas con React Router v7
└── shared/
    ├── constants/
    │   └── routes.js         # Anclas de navegación (ANCHORS)
    ├── contexts/
    │   └── LanguageContext.jsx  # Contexto de idioma (ES/EN/AR) con RTL
    ├── hooks/
    │   └── useContent.js     # Hook principal para obtener contenido localizado
    └── utils/
        └── cn.js             # Helper para combinar clases CSS
```

---

## 7. Arquitectura y flujo de datos

### Árbol de componentes en runtime

```
App
└── RouterProvider
    └── RootLayout                    ← envuelve todo en <LanguageProvider>
        ├── Navbar                    ← lee: useLanguage, useContent().nav
        ├── <Outlet>
        │   └── HomePage              ← lazy-loads cada sección
        │       ├── HeroSection       ← lee: useContent().hero
        │       ├── WhatSection       ← lee: useContent().about
        │       ├── WhySection        ← lee: useContent().services
        │       ├── ProductsSection   ← lee: useContent().products
        │       ├── B2BSection        ← lee: useContent().b2b
        │       ├── ImpactSection     ← lee: useContent().sustainability
        │       └── CtaSection        ← lee: useContent().contact (parcial)
        ├── FooterSection             ← lee: useContent().footer
        └── WhatsAppFloat             ← lee: BRAND.social.whatsapp
```

### Principio fundamental

> **El contenido NUNCA vive en los componentes.** Los componentes solo saben cómo presentar datos; los datos vienen siempre a través de `useContent()`.

### Flujo completo cuando el usuario cambia de idioma

1. Usuario selecciona un idioma en el `<select>` del `Navbar` (ES / EN / عربي).
2. Se llama `setLanguage(lang)` del contexto (o `toggleLanguage()` para ciclar ES→EN→AR→ES).
3. `LanguageContext` actualiza `language` en el estado y en `localStorage`; aplica `document.documentElement.dir = 'rtl'` automáticamente cuando el idioma es árabe.
4. El hook `useContent()` (memoizado con `useMemo`) recalcula y devuelve el objeto de contenido en el nuevo idioma.
5. Todos los componentes que usan `useContent()` se re-renderizan automáticamente con el nuevo texto.

---

## 8. Sistema de internacionalización (i18n)

El proyecto usa un sistema propio sin librerías externas.

### Componentes clave

**`src/shared/contexts/LanguageContext.jsx`**

- Expone: `language` (`'es'` | `'en'` | `'ar'`), `toggleLanguage()` y `setLanguage(lang)`.
- Persiste la preferencia en `localStorage`.
- Detecta el idioma del navegador en la primera visita.
- Actualiza el atributo `lang` del `<html>` automáticamente.
- Aplica `document.documentElement.dir = 'rtl'` cuando el idioma es `'ar'` y `'ltr'` para los demás.

**`src/shared/hooks/useContent.js`**

- Consume `LanguageContext`.
- Importa todas las versiones de contenido ES/EN/AR.
- Devuelve un objeto único con las claves de cada sección (`nav`, `hero`, `about`, `platform`, etc.) ya en el idioma correcto.
- Memoizado: solo recalcula cuando cambia `language`.

### Cómo usar el idioma en un componente

```jsx
import { useContent } from '../../shared/hooks/useContent';

export default function MiSeccion() {
  const { hero, language } = useContent();
  //           ↑ texto localizado  ↑ idioma actual ('es'|'en'|'ar') por si lo necesitas

  const isAR = language === 'ar';
  const isES = language === 'es';

  return <h1>{hero.headline.before}</h1>;
}
```

### Agregar una nueva sección trilingüe (paso a paso)

1. Crea el archivo `src/content/[seccion]/[seccion].content.js` con las constantes `..._ES`, `..._EN` y `..._AR`.
2. Impórtalo en `src/shared/hooks/useContent.js` y agrega la clave al objeto retornado con la lógica `isES ? _ES : isAR ? _AR : _EN`.
3. Usa `useContent()` en tu componente.

> **Nota RTL:** Cuando `language === 'ar'`, el `<html>` tiene `dir="rtl"`. Usa clases Tailwind como `rtl:text-right` o `rtl:flex-row-reverse` si un componente necesita ajuste direccional explícito.

---

## 9. Sistema de contenido

### Datos de la marca (`src/content/shared/brand.js`)

Contiene la información central de la empresa: nombre, email, teléfono, redes sociales, URLs externas, logo. **Es el único lugar donde se deben cambiar estos datos.**

```js
export const BRAND = {
  name:         'Colombia Essence',
  email:        import.meta.env.VITE_CONTACT_EMAIL || 'fallback@email.com',
  whatsapp:     import.meta.env.VITE_WHATSAPP_DISPLAY || '+57 310 ...',
  social: {
    whatsapp:  `https://wa.me/${import.meta.env.VITE_WHATSAPP_NUMBER || '573105578887'}`,
    instagram: import.meta.env.VITE_INSTAGRAM_URL || '...',
    // ...
  },
};
```

### Estructura de un archivo de contenido

Cada archivo `*.content.js` exporta objetos con el texto de una sección. Convención de nombres:

```js
export const HERO_CONTENT_ES = { ... };   // versión en español
export const HERO_CONTENT_EN = { ... };   // versión en inglés
export const HERO_CONTENT_AR = { ... };   // versión en árabe
```

> Algunos archivos exportan también un `HERO_CONTENT` sin sufijo por compatibilidad hacia atrás; úsalo solo como referencia. Los componentes siempre deben obtener el contenido a través de `useContent()`.

### Estructura del objeto de productos

```js
{
  id:       'coffee',          // identificador único, no cambiar
  icon:     '☕',              // emoji
  name:     'Café',
  sub:      'Descripción...',
  features: ['Especialidad', 'Trazable'],  // lista de características
}
```

---

## 10. Componentes

### Secciones (`src/components/sections/`)

Cada sección es un componente independiente. Se montan en `HomePage.jsx` con `React.lazy` + `Suspense` para que se carguen de forma diferida (mejor performance).

| Componente | `id` del `<section>` | Contenido que consume |
|---|---|---|
| `HeroSection` | — | `hero` |
| `WhatSection` | `#about` | `about` |
| `WhySection` | — | `services` |
| `ProductsSection` | `#products` | `products` |
| `B2BSection` | `#b2b` | `b2b` |
| `ImpactSection` | `#impact` | `sustainability` |
| `CtaSection` | — | `contact` (parcial) |
| `ContactSection` | `#contact` | `contact` |
| `FooterSection` | — | `footer` |

### UI Atoms (`src/components/ui/`)

#### `Button`

```jsx
<Button variant="primary" size="md" onClick={...}>
  Texto del botón
</Button>
```

| Prop | Valores | Default |
|---|---|---|
| `variant` | `primary` `secondary` `magenta` `outline` `ghost` | `primary` |
| `size` | `sm` `md` `lg` | `md` |
| `className` | string Tailwind adicional | — |

El componente acepta todos los props nativos de `<button>` (spread).

#### `SectionLabel`

Texto pequeño en mayúsculas sobre el título de cada sección.

```jsx
<SectionLabel color="magenta">Nuestros Productos</SectionLabel>
```

`color`: `magenta` | `gold` | `green` | `orange`

#### `AccentLine`

Línea decorativa de 36px de ancho (`w-9`).

```jsx
<AccentLine color="gold" />
```

`color`: `magenta` | `gold` | `green` | `orange`

#### `ProductCard`

```jsx
<ProductCard
  icon="☕"
  name="Café"
  sub="Descripción breve"
  tag="Especialidad"
  color="green"
  wide={false}
/>
```

`wide={true}` hace que la tarjeta ocupe 2 columnas y cambia el layout a horizontal.

#### `StatCard`

```jsx
<StatCard value="500+" label="Exportaciones" />
```

#### `QuoteModal`

Modal para solicitar cotización. El formulario construye un link de Gmail Compose con los datos y abre una pestaña nueva.

```jsx
const [modalOpen, setModalOpen] = useState(false);
<QuoteModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
```

#### `WhatsAppFloat`

Se renderiza automáticamente en `RootLayout`. No requiere props. Lee `BRAND.social.whatsapp` y si es `undefined` no renderiza nada (guard `if (!BRAND.social?.whatsapp) return null`).

### Navbar

- Fija en la parte superior (`position: fixed`).
- Se "encoge" (clase CSS `.shrink`) cuando el scroll supera los 60px.
- En mobile muestra un menú hamburguesa. Cuando está abierto bloquea el scroll del `body`.
- El selector de idioma es un `<select>` con opciones ES / EN / عربي. Llama a `setLanguage(lang)` del contexto al cambiar.

---

## 11. Sistema de estilos

El proyecto usa **Tailwind CSS v4** con el plugin de Vite (`@tailwindcss/vite`). No existe `tailwind.config.js`; la configuración de tema está en el bloque `@theme` dentro de `src/index.css`.

### Tokens de color (CSS custom properties)

| Token Tailwind | Variable CSS | Valor |
|---|---|---|
| `brand-purple` | `--color-brand-purple` | `#630A47` (magenta oscuro) |
| `brand-gold` | `--color-brand-gold` | `#B8860B` |
| `brand-orange` | `--color-brand-orange` | `#FF6B35` |
| `brand-cyan` | `--color-brand-cyan` | `#20B2AA` |
| `brand-dark` | `--color-brand-dark` | `#2d2d2d` |
| `cream` | `--color-cream` | `#F5F0E8` |
| `earth` | `--color-earth` | `#2C1A0E` |
| `gold` | `--color-gold` | `#B8860B` |

> Nota: en algunos componentes de secciones oscuras también aparecen `brand-magenta`, `brand-green`, `brand-light`. Estos pueden estar definidos inline o como clases arbitrarias. Si agregas tokens nuevos, hazlo **siempre** en el bloque `@theme` de `index.css`.

### Tipografía

| Token Tailwind | Fuente | Uso |
|---|---|---|
| `font-display` | Cormorant Garamond (serif) | Títulos, headings |
| `font-body` | DM Sans (sans-serif) | Párrafos, botones, UI |

### Clases CSS utilitarias (globales en `index.css`)

El archivo `index.css` define clases CSS "manuales" (no Tailwind) para los bloques más complejos. Busca los bloques con comentarios tipo `/* ─── NAV ─── */`, `/* ─── HERO ─── */`, etc. Estas clases coexisten con clases de Tailwind inline en los componentes.

### Helper `cn()`

```js
// src/shared/utils/cn.js
export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}
```

Combina clases condicionales. Úsalo siempre que necesites clases dinámicas:

```jsx
className={cn('base-class', condicion && 'extra-class', className)}
```

---

## 12. Routing

El proyecto usa React Router v7 con `createBrowserRouter`. Actualmente solo hay una ruta:

```
/  →  RootLayout  →  HomePage
```

**`src/router/index.jsx`** define el árbol de rutas. Incluye un `<ErrorBoundary>` que captura errores de navegación y muestra un mensaje amigable con link de vuelta al inicio.

**`src/shared/constants/routes.js`** exporta el objeto `ANCHORS` con los `href` de las anclas de hash:

```js
export const ANCHORS = {
  HOME:     '/',
  ABOUT:    '#about',
  PRODUCTS: '#products',
  B2B:      '#b2b',
  IMPACT:   '#impact',
  CONTACT:  '#contact',
};
```

> **Usa siempre `ANCHORS`** para los links internos. No escribas los href a mano en los componentes.

### Añadir una nueva página

1. Crea `src/pages/NuevaPagina.jsx`.
2. Agrega la ruta en `src/router/index.jsx`:
   ```js
   import NuevaPagina from '../pages/NuevaPagina';
   // dentro del array children:
   { path: 'nueva-pagina', element: <NuevaPagina /> },
   ```
3. Si la página tiene anchor propio, agrégalo a `ANCHORS` en `routes.js`.

---

## 13. Formularios y contacto

### ContactSection (`react-hook-form`)

- Usa `useForm()` de React Hook Form.
- Al enviar, abre `mailto:` con los datos del formulario. El navegador del usuario abre su cliente de correo.
- El email destino viene de `import.meta.env.VITE_CONTACT_EMAIL`.

### QuoteModal (Gmail Compose)

- Al enviar, construye una URL de Gmail Compose (`https://mail.google.com/mail/?view=cm&...`) y la abre en pestaña nueva.
- Después de 2 segundos cierra el modal y resetea el formulario.
- El email destino viene igualmente de `VITE_CONTACT_EMAIL`.

### WhatsApp

- El mensaje predefinido está en `WhatsAppFloat.jsx` y se elige según el idioma actual.
- El número viene de `BRAND.social.whatsapp` que lee `VITE_WHATSAPP_NUMBER`.

---

## 14. Cómo hacer cambios comunes

### Cambiar el logo

Reemplaza el archivo `src/assets/logo.png`. El nombre debe ser exactamente `logo.png` (es importado por `Navbar.jsx` y `FooterSection.jsx`). El tamaño visual se controla mediante la clase CSS `.navbar-logo` definida en `index.css` (altura de referencia ~75-90px).

Si también quieres cambiar el favicon, reemplaza `public/logo-home.png`.

### Cambiar textos / copys del sitio

1. Identifica la sección visual que quieres modificar (e.g., hero, productos, B2B).
2. Abre el archivo correspondiente en `src/content/[seccion]/[seccion].content.js`.
2. Modifica las constantes `_ES`, `_EN` y/o `_AR`.
4. **No toques los componentes** — el cambio se reflejará automáticamente.

### Cambiar email o numero de WhatsApp

Edita el archivo `.env`:
```
VITE_CONTACT_EMAIL=nuevo@email.com
VITE_WHATSAPP_NUMBER=573001234567
VITE_WHATSAPP_DISPLAY=+57 300 123 4567
```

### Cambiar links de redes sociales

Edita las variables `VITE_INSTAGRAM_URL`, `VITE_FACEBOOK_URL`, etc. en `.env`. Si prefieres editarlos directamente, están en `src/content/shared/brand.js` como valores por defecto en el operador `||`.

### Agregar un nuevo producto

1. Abre `src/content/products/products.content.js`.
2. Agrega un objeto al array `items` en `PRODUCTS_CONTENT_ES` **y** en `PRODUCTS_CONTENT_EN`:
   ```js
   {
     id:       'aguacate',          // único, kebab-case
     icon:     '🥑',
     name:     'Aguacate',
     sub:      'Descripción...',
     features: ['Fresco', 'Orgánico'],
   }
   ```
3. El componente `ProductsSection.jsx` renderiza el array automáticamente.

### Agregar un link al menú de navegación

Edita `src/content/navigation/nav.content.js`, arrays `NAV_CONTENT_ES.links`, `NAV_CONTENT_EN.links` y `NAV_CONTENT_AR.links`:
```js
{ label: 'Nueva Sección', href: '#nueva-seccion' }
```
El `Navbar` renderiza el array dinámicamente; no hay que tocar el componente.

### Agregar una nueva sección a la home

1. Crea `src/components/sections/NuevaSection.jsx`.
2. Crea su contenido en `src/content/nueva/nueva.content.js` con variantes `_ES`, `_EN` y `_AR`.
3. Importa y registra el contenido en `src/shared/hooks/useContent.js` con la lógica `isES ? _ES : isAR ? _AR : _EN`.
4. Agrega el componente en `src/pages/HomePage.jsx` con `lazy` y `Suspense`:
   ```jsx
   const NuevaSection = lazy(() => import('../components/sections/NuevaSection'));
   // dentro del JSX:
   <Suspense fallback={<SectionFallback />}>
     <NuevaSection />
   </Suspense>
   ```
5. Si la sección tiene anchor, agrégalo a `ANCHORS` en `routes.js`.

### Cambiar el video del Hero

En `src/components/sections/HeroSection.jsx`, busca el `<iframe>` y cambia el parámetro de la URL de YouTube:
```
https://www.youtube.com/embed/NUEVO_VIDEO_ID?autoplay=1&mute=1&loop=1&playlist=NUEVO_VIDEO_ID&...
```
Reemplaza `NUEVO_VIDEO_ID` en **ambos** lugares (embed y playlist).

---

## 15. Convenciones y reglas del proyecto

### Reglas críticas

| Regla | Por qué |
|---|---|
| El contenido textual siempre va en `src/content/` | Separa presentación de datos; facilita traducciones y mantenimiento |
| Siempre exporta variantes `_ES`, `_EN` y `_AR` por sección | El hook `useContent` las necesita explícitamente |
| Los datos de la marca solo van en `brand.js` | Un solo lugar de verdad para email, teléfono, redes |
| Usa `cn()` para clases dinámicas | Evita strings de clases rotos con undefined |
| Usa `ANCHORS` para links internos | Evita strings duplicados y errores tipográficos |
| Agrega secciones en `HomePage` con `lazy` + `Suspense` | Mantiene el bundle inicial pequeño |
| Usa `memo()` en secciones pesadas | Evita re-renders innecesarios cuando cambia el idioma |

### Nombres de archivos

- Componentes React: `PascalCase.jsx`
- Archivos de contenido: `[nombre].content.js` en kebab-case
- Utilidades / hooks: `camelCase.js`
- Constantes: `SCREAMING_SNAKE_CASE` dentro de los archivos

### Importaciones

El proyecto tiene alias `@` mapeado a `src/`. Puedes usarlo:
```js
import { useContent } from '@/shared/hooks/useContent';
// equivalente a: import { useContent } from '../../shared/hooks/useContent';
```

---

## 16. Build y despliegue

### Comandos

```bash
npm run build    # Genera dist/ optimizado
npm run preview  # Sirve dist/ localmente para validar
```

### Optimizaciones configuradas en `vite.config.js`

- **Vendor chunk separado**: React, ReactDOM y React Router se separan en un chunk `vendor` para mejor cache del browser.
- **CSS minificado**: `cssMinify: true`.
- **Code splitting automático**: cada sección de la home es un chunk separado gracias a `React.lazy`.
- **Limit de chunk**: advertencia si algún chunk supera 500 KB.
- **Alias `@`**: `@` apunta a `src/`.

### Cabeceras del servidor de desarrollo

El servidor de Vite incluye cabeceras `Permissions-Policy` para evitar warnings de browser sobre APIs sensibles (gyroscope, clipboard, etc.) usadas por el iframe de YouTube.

### SEO

- `public/sitemap.xml` — actualizar las URLs cuando el dominio sea definitivo.
- `public/robots.txt` — configurado para permitir indexación.
- El atributo `lang` del `<html>` se actualiza dinámicamente según el idioma activo.

---

## Preguntas frecuentes para desarrolladores

**¿Dónde están los datos de la empresa?**  
En `src/content/shared/brand.js` y en el archivo `.env`.

**¿Por qué hay clases Tailwind y también clases CSS globales?**  
Las clases CSS globales en `index.css` gestionan layouts complejos o animaciones que serían difíciles con Tailwind solo. Las clases Tailwind se usan para estilos de detalle en el JSX.

**¿Cómo funciona el cambio de idioma?**  
Ver sección 8. En resumen: un Context con `useState` + `localStorage` que soporta 3 idiomas (ES/EN/AR). Cuando se activa el árabe, aplica `dir="rtl"` al `<html>` automáticamente. El hook `useContent` elige las constantes correctas según el idioma.

**¿Por qué el formulario no tiene un backend?**  
El diseño actual abre el cliente de correo del usuario o Gmail Compose. Si en el futuro se necesita un backend, el cambio está aislado en `ContactSection.jsx` (función `onSubmit`) y en `QuoteModal.jsx` (función `handleSubmit`).

**¿Cómo agrego una nueva página completa (no sección)?**  
Ver sección 12 "Añadir una nueva página".

**¿Puedo usar `useLanguage` directamente?**  
Sí, pero `useContent()` ya incluye `language` en su retorno. Solo usa `useLanguage()` directamente si no necesitas el contenido textual.

**¿Cómo agrego soporte RTL a un nuevo componente?**  
No deberías necesitar hacer nada especial: `dir="rtl"` se aplica al `<html>` y muchos estilos se invierten automáticamente. Si el componente necesita ajustes visuales específicos, usa las variantes `rtl:` de Tailwind (p.ej. `rtl:text-right`, `rtl:space-x-reverse`) o el selector `[dir=rtl]` en CSS.
