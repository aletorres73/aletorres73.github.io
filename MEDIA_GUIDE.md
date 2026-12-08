# Guía rápida: Multimedia, CV, Logo y Testimonios

Todo está desacoplado en `src/data/` para que no tengas que tocar componentes React.

## 1. Agregar capturas y videos de proyectos
1. Guardá las imágenes (`.png`/`.webp`/`.jpg`) o videos (`.mp4`/`.webm`) en la carpeta del proyecto:
   - `public/media/wholesale-suite/`
   - `public/media/documed/`
   - `public/media/retail-pos/`
   - `public/media/mdc-sales/`
   - `public/media/pilates-studio/`
2. Editá `src/data/media.ts` y agregá cada ítem en el slug correspondiente.
   - `device: 'phone'` (frame móvil), `'desktop'` (app escritorio), `'browser'` (web) o `'plain'`.
   - También podés embeber videos de YouTube o Loom con `type: 'embed'` (ideal si el video pesa más de 10 MB para no inflar el repo de GitHub Pages).
3. En cuanto un proyecto tiene 1+ ítems en `src/data/media.ts`, la galería real + lightbox reemplaza automáticamente la vista ilustrativa, y la primera imagen se usa como portada en el listado.

### Grabar pantalla Android rápido (con datos ficticios)
```powershell
# Grabar hasta 45 segundos en el celular o emulador conectado por USB
adb shell screenrecord --time-limit 45 --bit-rate 4000000 /sdcard/demo.mp4
adb pull /sdcard/demo.mp4 public\media\documed\demo.mp4
adb shell rm /sdcard/demo.mp4

# Captura puntual
adb exec-out screencap -p > public\media\documed\01-agenda.png
```

## 2. Activar CV descargable
1. Copiá tus PDFs en `public/cv/` (ej: `public/cv/Alejandro-Torres-CV-ES.pdf`).
2. En `src/data/siteConfig.ts`, completá `cv.es` y/o `cv.en`. Los botones aparecen solos.

## 3. Agregar logo, LinkedIn, GitHub o Google Form
Editá `src/data/siteConfig.ts`:
- `brand.logoPath`: `'logo.svg'` (guardado en `public/logo.svg`).
- `contact.linkedinUrl` / `contact.githubUrl`: pegá las URLs.
- `contact.googleFormUrl`: pegá el link a tu Google Form para mostrar un botón dedicado.
- `contact.formspreeEndpoint`: opcional si preferís envío directo de formulario por correo en lugar de WhatsApp/mailto.

## 4. Sumar testimonios de clientes
Agregá objetos en `src/data/testimonials.ts`. Mientras esté vacío, la sección no se muestra.
