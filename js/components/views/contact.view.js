import { PIXEL_SPRITES } from "../../core/pixel-sprites.js?v=10";

export function renderContactView(container, contactData) {
  const isUrl = contactData.linkedinUrl.startsWith("http");
  const cta = isUrl
    ? `<a class="w11-btn is-accent" href="${contactData.linkedinUrl}" target="_blank" rel="noopener noreferrer">${contactData.linkedinLabel}</a>`
    : `<p style="font-weight:600;color:var(--win-blue);margin:0;">${contactData.linkedinLabel}</p>`;

  container.innerHTML = `
    <div class="w11-pixel-dock" aria-label="Mensajería pixelada de contacto">
      <div class="w11-pixel-dock-track">
        <div class="w11-pixel-actor w11-pixel-actor--spin">
          ${PIXEL_SPRITES.gemini(38)}
          <span class="w11-pixel-tag">Geminiano</span>
        </div>
        <div class="w11-pixel-actor w11-pixel-actor--bob">
          ${PIXEL_SPRITES.mail(38)}
          <span class="w11-pixel-tag">Ping</span>
        </div>
      </div>
      <div class="w11-pixel-bubble">
        <strong>Geminiano:</strong> Enlace directo listo. Sin formularios eternos: un clic y aterrizas en LinkedIn.<span class="w11-pixel-cursor" aria-hidden="true"></span>
      </div>
    </div>
    <div class="w11-banner">
      <span class="w11-badge">${contactData.eyebrow}</span>
      <h1>${contactData.title}</h1>
      <p>${contactData.description}</p>
      ${cta}
    </div>
  `;
}
