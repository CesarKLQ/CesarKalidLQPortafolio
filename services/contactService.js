import "../config/settings.js";

export async function sendContact(values) {
  const { name, email, subject, message } = values;
  const token = values["h-captcha-response"];
  if (![name, email, subject, message, token].every(v => typeof v === "string" && v.trim())) {
    throw new Error("Completa todos los campos y el captcha.");
  }
  const response = await fetch("https://api.web3forms.com/submit", {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: window.PORTFOLIO_CONFIG.web3formsAccessKey,
      from_name: window.PORTFOLIO_CONFIG.siteName,
      name: name.trim(), email: email.trim(), subject: subject.trim(),
      message: message.trim(), "h-captcha-response": token
    }),
    signal: AbortSignal.timeout(30000)
  });
  const result = await response.json();
  if (!response.ok || result.success !== true) {
    throw new Error(response.status === 429 ? "Demasiados intentos. Intenta más tarde." : "No se pudo confirmar el envío. Verifica el captcha e intenta nuevamente.");
  }
  return result;
}
