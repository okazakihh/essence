# Colombia Essence — Landing Web

Sitio de presentación institucional y B2B para **Colombia Essence**, empresa exportadora de productos naturales colombianos (café, cacao, galletas artesanales y más).

## Stack

- **React 19** + **Vite 8**
- **React Router v7** (SPA con anclas hash)
- **Tailwind CSS v4** (via `@tailwindcss/vite`)
- **React Hook Form** (formulario de contacto)
- **Lucide React** (iconos)

## Requisitos

- Node.js ≥ 18
- npm ≥ 9

## Instalación

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar variables de entorno
cp .env.example .env
# Editar .env con los valores reales
```

## Variables de entorno

Copia `.env.example` a `.env` y completa los valores:

```env
VITE_CONTACT_EMAIL=your-email@domain.com
VITE_WHATSAPP_NUMBER=57XXXXXXXXXX
VITE_WHATSAPP_DISPLAY=+57 XXX XXX XXXX
VITE_INSTAGRAM_URL=https://instagram.com/yourhandle
VITE_TIKTOK_URL=https://tiktok.com/@yourhandle
VITE_STORE_URL=https://your-store-url.com
VITE_SITE_URL=https://www.yourdomain.com
```

> El archivo `.env` está en `.gitignore` y **nunca debe subirse al repositorio**.

## Comandos

```bash
npm run dev       # Servidor de desarrollo → http://localhost:5173
npm run build     # Build de producción → dist/
npm run preview   # Vista previa del build
npm run lint      # Linter ESLint
```

## Estructura principal

```
src/
├── app/            # Punto de entrada React
├── assets/         # Imágenes y logos
├── components/     # Secciones y componentes UI
├── content/        # TODO el texto del sitio (ES / EN / AR)
├── layouts/        # RootLayout (Navbar + Outlet + Footer)
├── pages/          # HomePage
├── router/         # Rutas React Router
└── shared/         # Contextos, hooks, utils, constantes
```

## Internacionalización

Soporta **español**, **inglés** y **árabe** (con RTL automático). El idioma se selecciona en el navbar y se persiste en `localStorage`.

## Documentación técnica

Ver [TECHNICAL_DOCS.md](./TECHNICAL_DOCS.md) para arquitectura detallada, guía de componentes, sistema de contenido y cómo hacer cambios comunes.
