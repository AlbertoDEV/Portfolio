import { PIXEL_SPRITES } from "../../core/pixel-sprites.js?v=13";

export function renderAboutView(container, aboutText) {
  container.innerHTML = `
    <div class="w11-pixel-dock" aria-label="Asistente del Bloc de notas">
      <div class="w11-pixel-dock-track">
        <div class="w11-pixel-actor w11-pixel-actor--hop">
          ${PIXEL_SPRITES.copilot(40)}
          <span class="w11-pixel-tag">Copi-Clip</span>
        </div>
      </div>
      <div class="w11-pixel-bubble">
        <strong>Copi-Clip:</strong> Parece que estás leyendo <code>Sobre-Mi.txt</code> en Door OS. Resumen rápido: criterio UX primero, factoría IA después.<span class="w11-pixel-cursor" aria-hidden="true"></span>
      </div>
    </div>
    <div class="w11-notepad-area">${aboutText}</div>
  `;
}
