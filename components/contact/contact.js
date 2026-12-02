import { sendContact } from "../../services/contactService.js";

// La API explícita permite crear y retirar widgets en un modal dinámico.
let captchaLoader;
function loadCaptcha() {
  if (window.hcaptcha?.render) return Promise.resolve(window.hcaptcha);
  if (!captchaLoader) captchaLoader = new Promise((resolve, reject) => {
    const script = document.createElement("script");
    const callback = "portfolioCaptchaReady";
    const fail = () => { clearTimeout(timer); script.remove(); delete window[callback]; captchaLoader = undefined; reject(new Error("No se pudo cargar hCaptcha.")); };
    const timer = setTimeout(fail, 20000);
    window[callback] = () => { clearTimeout(timer); delete window[callback]; resolve(window.hcaptcha); };
    script.src = `https://js.hcaptcha.com/1/api.js?onload=${callback}&render=explicit&recaptchacompat=off&hl=es`;
    script.async = true;
    script.onerror = fail;
    document.head.append(script);
  });
  return captchaLoader;
}

export function mountContactModal() {
  const root = document.querySelector("#contact-modal-root");
  if (!root || root.dataset.contactMounted) return;
  root.dataset.contactMounted = "true";
  let widget = null, busy = false, opener = null, token = "";
  function close() {
    if (busy) return;
    if (widget !== null) window.hcaptcha?.remove(widget);
    widget = null; token = ""; root.replaceChildren(); opener?.focus();
  }
  document.addEventListener("click", async e => {
    const trigger = e.target.closest("[data-contact-open]");
    if (!trigger) return;
    e.preventDefault();
    if (root.firstChild) return;
    opener = trigger;
    root.innerHTML = `<div class="modal-backdrop" data-modal-backdrop><section class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="contact-title"><button type="button" class="modal-close" data-modal-close aria-label="Cerrar">×</button><p class="eyebrow">LET'S TALK / CONTACT</p><h2 id="contact-title">Iniciemos algo.</h2><p>Envíame un mensaje para colaboraciones o proyectos. Tus datos se enviarán mediante Web3Forms.</p><form id="contact-form"><div class="form-field"><label for="contact-name">NOMBRE</label><input id="contact-name" name="name" required autocomplete="name" maxlength="100"></div><div class="form-field"><label for="contact-email">CORREO</label><input id="contact-email" name="email" type="email" required autocomplete="email" maxlength="254"></div><div class="form-field"><label for="contact-subject">ASUNTO</label><input id="contact-subject" name="subject" required maxlength="150"></div><div class="form-field"><label for="contact-message">MENSAJE</label><textarea id="contact-message" name="message" required maxlength="3000"></textarea></div><div class="contact-captcha"></div><p class="form-message" id="contact-status" role="status" aria-live="polite">Cargando verificación…</p><button class="button button-primary" type="submit" disabled>Enviar mensaje ↗</button></form></section></div>`;
    const form = root.querySelector("form"), status = form.querySelector("#contact-status"), button = form.querySelector("button[type=submit]");
    root.querySelector("[data-modal-close]").focus();
    try {
      const captcha = await loadCaptcha();
      if (!form.isConnected) return;
      widget = captcha.render(form.querySelector(".contact-captcha"), {
        sitekey: "50b2fe65-b00b-4b9e-ad62-3ba471098be2", theme: "dark", size: "compact",
        callback: value => { token = value; button.disabled = busy; status.textContent = "Verificación completada."; },
        "expired-callback": () => { token = ""; button.disabled = true; if (!busy) status.textContent = "Verificación expirada. Complétala nuevamente."; },
        "error-callback": () => { token = ""; button.disabled = true; if (!busy) status.textContent = "Error de verificación. Intenta nuevamente."; }
      });
      status.textContent = "Completa la verificación antes de enviar.";
    } catch { if (form.isConnected) status.textContent = "No se pudo cargar hCaptcha. Cierra y vuelve a abrir el formulario."; }
  });
  root.addEventListener("click", e => { if (e.target.matches("[data-modal-close], [data-modal-backdrop]")) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape" && root.firstChild) close(); });
  root.addEventListener("submit", async e => {
    const form = e.target;
    if (form.id !== "contact-form") return;
    e.preventDefault();
    if (busy || !form.reportValidity()) return;
    const status = form.querySelector("#contact-status"), button = form.querySelector("button[type=submit]");
    if (!token) { status.textContent = "Completa el captcha."; return; }
    const values = Object.fromEntries(new FormData(form));
    values["h-captcha-response"] = token;
    busy = true; button.disabled = true; form.setAttribute("aria-busy", "true");
    const fields = [...form.querySelectorAll("input:not([type=hidden]), textarea")].filter(el => el.name !== "h-captcha-response" && el.name !== "g-recaptcha-response");
    fields.forEach(el => el.readOnly = true);
    status.textContent = "Enviando mensaje…";
    let feedback;
    try { await sendContact(values); form.reset(); feedback = "Mensaje enviado correctamente. ¡Gracias!"; }
    catch (error) { feedback = error.name === "TimeoutError" ? "Se agotó el tiempo de espera. El envío no pudo confirmarse." : error.message; }
    finally {
      busy = false; token = ""; button.disabled = true; form.removeAttribute("aria-busy");
      fields.forEach(el => el.readOnly = false);
      try { if (widget !== null) window.hcaptcha.reset(widget); } catch { feedback += " Cierra y vuelve a abrir el formulario para verificarte."; }
      status.textContent = feedback;
    }
  });
}
