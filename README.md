# Alfredo Hand — Dubai Real Estate Advisory

Landing page inmobiliaria bilingüe (ES/EN), responsive, con estética dark editorial.

## Tecnologías

- Next.js 16 (App Router) y React 19
- TypeScript estricto
- Tailwind CSS 4 y CSS personalizado
- GSAP + ScrollTrigger (respeta `prefers-reduced-motion`)
- Lucide React
- Web3Forms (envío de consultas por email sin backend propio)

## Inicio rápido

Requisito: Node.js 20.9 o superior (recomendado: versión LTS vigente), npm y conexión a internet para instalar dependencias.

```bash
npm install
npm run dev
```

Abrir http://localhost:3000. El sitio puede navegarse aunque no se haya configurado el formulario.

## Configurar el formulario

1. Entra en https://web3forms.com/ y crea una Access Key asociada al correo que debe recibir los leads. Completa la verificación de email que solicite el servicio.
2. Copia `.env.example` como `.env.local` (en Windows PowerShell: `Copy-Item .env.example .env.local`; en macOS/Linux: `cp .env.example .env.local`).
3. Completa el archivo:

```env
NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=TU_ACCESS_KEY
```

4. Reinicia `npm run dev`. Envía una consulta de prueba y verifica que llegue al destinatario.
5. Para desplegar en Vercel, importa el repositorio, añade esa misma variable de entorno en el proyecto y vuelve a desplegar.

La clave de acceso de Web3Forms es pública por diseño. No uses una clave privada en una variable NEXT_PUBLIC. El formulario usa `https://api.web3forms.com/submit`, envía nombre, teléfono, consulta, idioma y consentimiento, incluye honeypot, validaciones de cliente y estados de carga, éxito y error. Sin clave muestra un mensaje explícito y no simula un envío. No almacena los datos localmente. Para producción, considera restricciones de dominio y CAPTCHA según el plan de Web3Forms, y verifica la política de privacidad aplicable al responsable del tratamiento (la página incluye la política del proveedor, no una política legal propia de Alfredo).

Documentación oficial: https://docs.web3forms.com/how-to-guides/html-and-javascript

## Estructura

```text
app/
  globals.css            # Paleta, diseño responsive y estilos
  layout.tsx             # Metadatos e idioma inicial
  page.tsx               # Página principal
components/
  landing.tsx            # Navegación, secciones, idioma, GSAP, FAQ
  lead-form.tsx          # Formulario, validación y Web3Forms
lib/
  content.ts             # Textos ES/EN y enlaces
public/
  icon.svg               # Favicon AH
  images/                # Ilustraciones arquitectónicas locales de respaldo
```

## Personalización

- Cambia textos y enlaces en `lib/content.ts`. El idioma inicial es español; la selección se conserva en localStorage y actualiza `document.documentElement.lang`. No hay URLs independientes por idioma ni SEO internacional por ruta.
- Modifica los colores en `app/globals.css` (`--gold`, `--bg`, `--text`).
- Las fotos principales se solicitan a Unsplash por URL externa. Si fallan, se muestran ilustraciones SVG locales; las tres tarjetas usan ilustraciones originales decorativas. Para producción, se recomienda descargar las fotos autorizadas a `public/images/` y cambiar las URLs en `.hero-art` y `.about-photo` a rutas locales, o sustituirlas por material propio. No se incluyó retrato de Alfredo ni fotografía de proyectos específicos; no se presupone que las imágenes representen propiedades a la venta.
- Fotos de referencia (Unsplash License): Robert Bock, https://unsplash.com/photos/Zf8fagTPYTo y Nejc Soklič, https://unsplash.com/photos/yFKBh1sC1ng. Licencia: https://unsplash.com/license
- El vínculo con Sobha Realty y los antecedentes de Alfredo provienen de la información aportada por el solicitante. Revisar vigencia, autorizaciones, títulos y datos antes de publicar. No se inventan cifras de rentabilidad, teléfono, licencia o credenciales adicionales.
- Revisar textos comerciales, consentimiento y condiciones regulatorias de publicidad inmobiliaria aplicables antes de publicar.

## Comprobaciones locales

```bash
npm run typecheck
npm run lint
npm run build
npm run start
```

Pruebas recomendadas: menú móvil a 320/375/768 px, navegación y acordeón por teclado, cambio de idioma y persistencia tras recarga, preferencia de movimiento reducido, validación del formulario, envío con clave válida y confirmación en el email destinatario, y caso de fallo de red. 

El entorno de creación no permitió instalar paquetes desde npm ni descargar las fotos remotas, por lo que no se incluye `node_modules` ni lockfile y no se ejecutó una compilación real de Next.js. Se realizó una comprobación sintáctica de TypeScript/TSX y de los archivos de configuración. `npm install` generará el lockfile: conviene conservarlo en tu repositorio. No se realizó un envío real de Web3Forms (requiere la clave del destinatario).
