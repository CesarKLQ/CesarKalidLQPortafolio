# ARTIST_FILE — Portafolio multidisciplinario

Primera versión funcional construida con HTML5, CSS3 y JavaScript Vanilla (ES Modules).

## Incluye
- Página principal con hero, proyectos destacados, colaboraciones y footer.
- Página de nuevos proyectos con filtros por categoría y modal de detalle.
- Página de músicos con enlaces externos a Bandcamp.
- Reproductor inferior persistente como selector/enlace de pistas Bandcamp.
- Modal de contacto con validación básica y apertura de correo mediante `mailto:`.
- Datos de demostración en JSON.
- Servicios preparados para API y fallback a JSON local.
- Identidad gráfica temporal y animaciones CSS/SVG.

## Ejecutar localmente
No abras los HTML directamente con `file://`, porque los módulos ES y `fetch()` requieren servidor.

Desde la carpeta raíz:

```bash
python -m http.server 8000
```

Abre `http://localhost:8000`.

También puedes usar la extensión Live Server de VS Code.

## Personalización inicial
1. Sustituye `ARTIST_FILE` y el SVG temporal en `components/shared.js` y `pages/home/index.html`.
2. Edita `data/projects.json`, `data/brands.json`, `data/artists.json` y `data/playlist.json`.
3. Sustituye los enlaces de ejemplo de Bandcamp por los perfiles oficiales.
4. Actualiza las redes sociales del footer en `components/shared.js`.
5. Sustituye `contact@example.com` por tu correo real y conecta un servicio backend si necesitas recibir formularios sin depender del cliente de correo.

## Integración Bandcamp
Esta versión usa enlaces externos oficiales a Bandcamp. El componente admite un reproductor oficial embebido: añade la URL `iframe/embed` oficial en el campo `embedUrl` de cada pista de `data/playlist.json`. Si `embedUrl` está vacío, el control abre el perfil o la pista en Bandcamp. Los datos de ejemplo no incluyen IDs de álbumes reales, por lo que debes sustituirlos por embeds oficiales de los artistas que selecciones.

## Integración API
`services/api.js` expone `apiGet(path)`. Configura `window.PORTFOLIO_CONFIG.apiBaseUrl` en `config/settings.js` y carga ese archivo antes del módulo de cada página si vas a conectar un backend. Los servicios de proyectos, artistas y playlist intentan API y usan JSON local como fallback.

## Estructura
- `components/`: componentes reutilizables y estilos compartidos.
- `data/`: dummy data JSON.
- `pages/`: HTML, CSS y JS por página.
- `services/`: acceso a datos y API.
- `utils/`: animaciones y utilidades.
- `assets/`: recursos gráficos, tipografías, audio e imágenes.

## Notas
- Los textos, artistas, marcas, proyectos y enlaces incluidos son placeholders.
- El formulario de contacto no envía datos a un servidor; prepara un correo con `mailto:`.
- No se han incluido canciones protegidas ni archivos de audio.
- La reproducción de Bandcamp requiere sus reproductores oficiales; esta primera versión enlaza a Bandcamp sin simular streaming.

### Actualización de reproductor y proyectos
Los botones anterior/siguiente cambian de entrada en playlist.json; la reproducción se inicia desde el widget oficial de Bandcamp. No se garantiza reproducción automática al cambiar de canción.
Las miniaturas de projects.json se muestran en las tarjetas, destacado y detalle. Si una miniatura es PDF, se muestra una etiqueta en la tarjeta y un visor con enlace en el detalle. Si una imagen no existe, se conserva el fondo alternativo. Los JSON locales se solicitan sin caché; una API configurada mantiene prioridad.

## Navegación continua
`router.js` intercepta enlaces internos y sustituye únicamente la vista principal. Los tres módulos de página exportan inicializadores reutilizables. El iframe de Bandcamp se monta una sola vez por documento. Atrás/adelante utiliza History API. Una recarga completa, cerrar la pestaña o salir del sitio interrumpe la música. Ejecutar con servidor HTTP local.

## Miniaturas y reproducción al saltar
Las miniaturas locales se resuelven desde la raíz del proyecto, incluso al navegar por SPA. Las URL externas se conservan. Si una imagen no existe o el servidor rechaza la solicitud, aparece un aviso. Los cuatro JPG de ejemplo de projects.json no están incluidos: sustituye sus rutas por imágenes reales. Los PDF conservan su indicador y visor.
Los botones anterior y siguiente solicitan autoplay al iframe de Bandcamp; no se inicia música al entrar al sitio. Bandcamp no ofrece aquí una API pública de control y puede ignorar la solicitud; el navegador también puede bloquearla. En ese caso pulsa Play en el iframe. No se implementa avance automático al finalizar una pista.

## Multimedia y audio directo
`thumbnail` admite PNG, JPG, GIF, PDF, MP4, WebM y AVI. Para AVI se recomienda añadir `videoFallback` con una versión MP4 H.264/AAC; el detalle siempre ofrece el enlace al original. `poster` es opcional para videos. Las tarjetas de video muestran una vista previa estática; el detalle incluye controles. Las imágenes GIF se animan de forma nativa. Las rutas `assets/` se resuelven desde la raíz. Los recursos inexistentes o inaccesibles no se pueden recuperar desde el código.
En playlist.json, `audioUrl` opcional permite usar audio propio o autorizado con reproducción al saltar y avance al finalizar. Si no existe, se usa Bandcamp y el autoplay es únicamente una solicitud no garantizada.
