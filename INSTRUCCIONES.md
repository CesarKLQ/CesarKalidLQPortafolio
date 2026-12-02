# Integración Web3Forms
Base: Portafolio_multimedia_actualizado.zip. Copia las carpetas config, components y services sobre la raíz del proyecto, fusionando carpetas (no eliminarlas). Si personalizaste shared.js, settings.js o components.css después de esa versión, integra los cambios en lugar de sobrescribirlos.

Activa hCaptcha en el panel de Web3Forms para la access key configurada. Es imprescindible para exigir la verificación en el servidor. La implementación usa la sitekey gratuita oficial y renderizado explícito de hCaptcha para el modal dinámico. No requiere modificar HTML ni router.

Ejecuta python -m http.server 8000 desde la raíz. Abre contacto, verifica que no se permite enviar antes del captcha, completa campos y captcha, envía y comprueba recepción en tu correo. Comprueba navegación SPA, reapertura y errores de red. No se ha efectuado un envío real. En producción usa HTTPS. No introduzcas claves privadas en settings.js.

Documentación: https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha
