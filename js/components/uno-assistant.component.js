import { PIXEL_SPRITES } from "../core/pixel-sprites.js?v=17";

const TOUR_STOPS = [
  {
    id: "stories",
    posClass: "is-pos-stories",
    title: "Este equipo · Historias",
    joke: "Primera parada: los cimientos de 2023. Empezamos juntando piezas a mano; hoy cobramos por evitarle ese dolor de cabeza a tu empresa.",
  },
  {
    id: "factory",
    posClass: "is-pos-factory",
    title: "Factoría IA · Cuartel",
    joke: "Aquí muevo los hilos de Claudito, Geminiano, Cepeteo, Copi-Clip y Llama-Turbo. ¿Barato? No, lo barato sale caro; aquí se paga criterio y velocidad.",
  },
  {
    id: "about",
    posClass: "is-pos-about",
    title: "Sobre-Mi.txt",
    joke: "El currículum en Bloc de notas, sin relleno de RRHH. Si buscas un perfil que domine Front, UX e IA a la vez, ya estás tardando en hacer la oferta.",
  },
  {
    id: "contact",
    posClass: "is-pos-contact",
    title: "LinkedIn · Contacto",
    joke: "La puerta más rentable de Door OS: cero formularios eternos. Un clic al LinkedIn de Alberto y hablamos de proyecto, fechas y tarifa.",
  },
  {
    id: "recycle",
    posClass: "is-pos-recycle",
    title: "Papelera de reciclaje",
    joke: "Aquí tiramos los 14 frameworks de moda y las chapuzas sin contraste. La calidad es cara, pero al menos tu producto no acaba en esta papelera.",
  },
];

export class UnoAssistantComponent {
  constructor(hostEl, windowManager) {
    this.hostEl = hostEl;
    this.windowManager = windowManager;
    this.mode = "prompt"; // "prompt" | "tour" | "minimized"
    this.stepIndex = 0;
  }

  showPrompt() {
    if (!this.hostEl) return;
    this.mode = "prompt";
    this.stepIndex = 0;
    this.hostEl.hidden = false;
    this.render();
  }

  startTour() {
    this.mode = "tour";
    this.stepIndex = 0;
    this.windowManager.open(TOUR_STOPS[0].id);
    this.render();
  }

  nextStop() {
    if (this.stepIndex < TOUR_STOPS.length - 1) {
      this.stepIndex += 1;
      this.windowManager.open(TOUR_STOPS[this.stepIndex].id);
      this.render();
    } else {
      this.windowManager.open("stories");
      this.dismiss();
    }
  }

  dismiss() {
    this.mode = "minimized";
    this.render();
  }

  render() {
    if (!this.hostEl) return;

    this.hostEl.className = "w11-uno-clippy";

    if (this.mode === "minimized") {
      this.hostEl.classList.add("is-minimized");
      this.hostEl.innerHTML = `
        <button type="button" class="w11-uno-recall-btn" id="w11-uno-recall" title="Llamar a UNO para el tour guiado" aria-label="Llamar a UNO para el tour guiado">
          ${PIXEL_SPRITES.unoGoat(28)}
          <span>UNO · Tour</span>
        </button>
      `;
      this.hostEl.querySelector("#w11-uno-recall")?.addEventListener("click", () => this.showPrompt());
      return;
    }

    if (this.mode === "prompt") {
      this.hostEl.classList.add("is-pos-corner");
      this.hostEl.innerHTML = `
        <div class="w11-uno-bubble" role="dialog" aria-label="Asistente UNO de Door OS">
          <div class="w11-uno-bubble-head">
            <strong>UNO · El que gobierna bajo tus órdenes</strong>
          </div>
          <p class="w11-uno-text">
            ¡Bienvenido a Door OS, <strong>Invitado</strong>! Soy UNO, el que gobierna bajo órdenes de Alberto. ¿Quieres que te haga un tour rápido para convencerte de ficharnos, o prefieres curiosear por libre?
          </p>
          <div class="w11-uno-actions">
            <button type="button" class="w11-btn is-accent" id="w11-uno-tour-yes">Sí, hazme el tour</button>
            <button type="button" class="w11-btn" id="w11-uno-tour-no">Ir por libre</button>
          </div>
        </div>
        <div class="w11-uno-avatar w11-pixel-actor--bob">
          ${PIXEL_SPRITES.unoGoat(64)}
        </div>
      `;

      this.hostEl.querySelector("#w11-uno-tour-yes")?.addEventListener("click", () => this.startTour());
      this.hostEl.querySelector("#w11-uno-tour-no")?.addEventListener("click", () => this.dismiss());
      return;
    }

    const stop = TOUR_STOPS[this.stepIndex];
    const isLast = this.stepIndex === TOUR_STOPS.length - 1;
    this.hostEl.classList.add(stop.posClass);

    this.hostEl.innerHTML = `
      <div class="w11-uno-bubble" role="dialog" aria-label="Tour guiado de UNO: ${stop.title}">
        <div class="w11-uno-bubble-head">
          <strong>UNO · ${stop.title}</strong>
          <span class="w11-sys-pill">${this.stepIndex + 1}/${TOUR_STOPS.length}</span>
        </div>
        <p class="w11-uno-text">${stop.joke}</p>
        <div class="w11-uno-actions">
          <button type="button" class="w11-btn is-accent" id="w11-uno-next">
            ${isLast ? "Finalizar tour" : "Siguiente →"}
          </button>
          <button type="button" class="w11-btn" id="w11-uno-exit">Salir</button>
        </div>
      </div>
      <div class="w11-uno-avatar w11-pixel-actor--bob">
        ${PIXEL_SPRITES.unoGoat(64)}
      </div>
    `;

    this.hostEl.querySelector("#w11-uno-next")?.addEventListener("click", () => this.nextStop());
    this.hostEl.querySelector("#w11-uno-exit")?.addEventListener("click", () => this.dismiss());
  }
}
