import { PIXEL_SPRITES } from "../../core/pixel-sprites.js?v=12";

export function renderRecycleView(container, recycleData) {
  container.innerHTML = `
    <div class="w11-pixel-dock" aria-label="Guardianes de la papelera">
      <div class="w11-pixel-dock-track">
        <div class="w11-pixel-actor w11-pixel-actor--bob">
          ${PIXEL_SPRITES.gpt(38)}
          <span class="w11-pixel-tag">Cepeteo</span>
        </div>
        <div class="w11-pixel-actor w11-pixel-actor--shake">
          ${PIXEL_SPRITES.trash(38)}
          <span class="w11-pixel-tag">Basura</span>
        </div>
        <div class="w11-pixel-actor w11-pixel-actor--hop">
          ${PIXEL_SPRITES.llama(38)}
          <span class="w11-pixel-tag">Llama-T</span>
        </div>
      </div>
      <div class="w11-pixel-bubble">
        <strong>Cepeteo &amp; Llama-Turbo:</strong> Custodiando ${recycleData.items.length} viejas manías para que no vuelvan a producción.<span class="w11-pixel-cursor" aria-hidden="true"></span>
      </div>
    </div>
    <div class="w11-banner">
      <span class="w11-badge">${recycleData.eyebrow}</span>
      <h1>${recycleData.title}</h1>
      <ul style="padding-left:18px;margin:8px 0 0;color:var(--text-2);font-size:13px;">
        ${recycleData.items.map((item) => `<li style="margin-bottom:6px;">${item}</li>`).join("")}
      </ul>
    </div>
  `;
}
