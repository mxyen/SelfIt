# Vestir para la Ocasión (PWA)

Aplicación Web Progresiva (PWA) de estilo editorial en español que permite explorar cinco ocasiones distintas, comparar dos propuestas de conjuntos por ocasión con fotografías 4:5 en formato WebP y confirmar el look ideal.

## Stack Tecnológico

- **Framework:** Next.js 15 (App Router)
- **Lenguaje:** TypeScript
- **Estilos:** Tailwind CSS (Paleta editorial: Ivory `#F8F5F0`, Beige `#E8DED0`, Charcoal `#292929`, Burgundy `#814D59`, White `#FFFFFF`)
- **Iconos:** Lucide React
- **PWA:** Web App Manifest (`/manifest.webmanifest`), Service Worker (`/sw.js`), respaldo offline (`/offline.html`) e iconos `192x192` y `512x512`.

## Instalación y Desarrollo Local

1. **Instalar dependencias:**
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```
   Abre `http://localhost:3000` en tu navegador.

3. **Compilar para producción y verificar tipos:**
   ```bash
   npm run build
   npm run start
   ```

## Rutas de la Aplicación

- `/` — Página de inicio con presentación editorial y acceso al selector.
- `/ocasiones` — Selector interactivo con las 5 ocasiones disponibles.
- `/ocasiones/entrevista` — Entrevista de trabajo (*Formal y profesional* / *Profesional casual*).
- `/ocasiones/evento-formal` — Evento formal (*Elegancia clásica* / *Estilo sofisticado*).
- `/ocasiones/salida-casual` — Salida casual (*Casual urbano* / *Casual relajado*).
- `/ocasiones/graduacion` — Fiesta de graduación escolar (*Graduación de noche* / *Graduación de día*).
- `/ocasiones/presentacion-escolar` — Presentación escolar (*Formal académico* / *Casual académico*).
- `/confirmacion?nombreConjunto=...` — Confirmación dinámica del conjunto seleccionado.

## Despliegue en Vercel

1. Sube este repositorio a **GitHub**, **GitLab** o **Bitbucket**.
2. Ingresa a [Vercel](https://vercel.com/) y selecciona **"Add New Project"**.
3. Importa el repositorio; Vercel detectará automáticamente **Next.js** (`npm run build`).
4. Haz clic en **"Deploy"** (no requiere variables de entorno ni base de datos).

## Documentación de Pruebas

La plantilla editable para registrar las pruebas de rutas, el escenario de Mariana y las observaciones de compañeros se encuentra en [`docs/registro-pruebas.md`](./docs/registro-pruebas.md).
