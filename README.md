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
