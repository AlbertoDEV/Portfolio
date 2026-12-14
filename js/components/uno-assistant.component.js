import { PIXEL_SPRITES } from "../core/pixel-sprites.js?v=21";

const TOUR_STOPS = [
  {
    id: "stories",
    posClass: "is-pos-stories",
    flipped: false,
    title: "Este equipo · Historias",
    joke: "Primera parada: los cimientos de 2023. Empezamos juntando piezas a mano; hoy cobramos por evitarle ese dolor de cabeza a tu empresa.",
  },
  {
    id: "factory",
    posClass: "is-pos-factory",
    flipped: true,
    title: "Factoría IA · Cuartel",
    joke: "Aquí muevo los hilos de Claudito, Geminiano, Cepeteo, Copi-Clip y Llama-Turbo. ¿Barato? No, lo barato sale caro; aquí se paga criterio y velocidad.",
  },
  {
    id: "about",
    posClass: "is-pos-about",
    flipped: true,
    title: "Sobre-Mi.txt",
    joke: "El currículum en Bloc de notas, sin relleno de RRHH. Si buscas un perfil que domine Front, UX e IA a la vez, ya estás tardando en hacer la oferta.",
  },
  {
    id: "contact",
    posClass: "is-pos-contact",
    flipped: false,
    title: "LinkedIn · Contacto",
    joke: "La puerta más rentable de Door OS: cero formularios eternos. Un clic al LinkedIn de Alberto y hablamos de proyecto, fechas y tarifa.",
  },
  {
    id: "recycle",
    posClass: "is-pos-recycle",
    flipped: false,
    title: "Papelera de reciclaje",
    joke: "Aquí tiramos los 14 frameworks de moda y las chapuzas sin contraste. La calidad es cara, pero al menos tu producto no acaba en esta papelera.",
  },
];

export class UnoAssistantComponent {
  constructor(hostEl, lockEl, cursorEl, windowManager) {
    this.hostEl = hostEl;
    this.lockEl = lockEl;
    this.cursorEl = cursorEl;
    this.windowManager = windowManager;
    this.mode = "prompt"; // "prompt" | "tour" | "minimized"
    this.stepIndex = 0;
    this.isAnimating = false;
  }

  showPrompt() {
    if (!this.hostEl) return;
    this.mode = "prompt";
    this.stepIndex = 0;
    this.hostEl.hidden = false;
    this.render();
  }

  startTour() {
    this.goToStop(0);
  }

  nextStop() {
    if (this.stepIndex < TOUR_STOPS.length - 1) {
      this.goToStop(this.stepIndex + 1);
    } else {
      this.windowManager.minimizeAll();
      this.dismiss();
    }
  }

  exitTour() {
    this.windowManager.minimizeAll();
    this.dismiss();
  }

  goToStop(index) {
    if (this.isAnimating) return;
    const stop = TOUR_STOPS[index];
    if (!stop) return;

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    if (reducedMotion || !this.cursorEl || !this.lockEl) {
      this.mode = "tour";
      this.stepIndex = index;
      this.windowManager.open(stop.id);
      this.render();
      return;
    }

    this.isAnimating = true;
    this.lockEl.hidden = false;

    const targetEl =
      document.querySelector(`.w11-tb-icon-btn[data-tb-app="${stop.id}"]`) ||
      document.querySelector(`.w11-icon[data-app-id="${stop.id}"]`);

    const unoRect = this.hostEl.getBoundingClientRect();
    const startX = Math.max(20, unoRect.left + unoRect.width * 0.5);
    const startY = Math.max(20, unoRect.top + unoRect.height * 0.5);

    const targetRect = targetEl?.getBoundingClientRect();
    const endX = targetRect ? targetRect.left + targetRect.width / 2 : window.innerWidth / 2;
    const endY = targetRect ? targetRect.top + targetRect.height / 2 : window.innerHeight - 24;

    this.cursorEl.style.transition = "none";
    this.cursorEl.style.left = `${startX}px`;
    this.cursorEl.style.top = `${startY}px`;
    this.cursorEl.classList.remove("is-clicking");
    this.cursorEl.hidden = false;

    // Force layout before animating cursor glide
    void this.cursorEl.offsetWidth;

    this.cursorEl.style.transition = "left 1.85s cubic-bezier(0.22, 1, 0.36, 1), top 1.85s cubic-bezier(0.22, 1, 0.36, 1)";
    this.cursorEl.style.left = `${endX}px`;
    this.cursorEl.style.top = `${endY}px`;

    setTimeout(() => {
      this.cursorEl?.classList.add("is-clicking");
      targetEl?.classList.add("is-ghost-pressed");

      setTimeout(() => {
        targetEl?.classList.remove("is-ghost-pressed");
        this.mode = "tour";
        this.stepIndex = index;
        this.windowManager.open(stop.id);
        this.render();

        if (this.cursorEl) this.cursorEl.hidden = true;
        if (this.lockEl) this.lockEl.hidden = true;
        this.isAnimating = false;
      }, 520);
    }, 1900);
  }

  dismiss() {
    this.mode = "minimized";
    document.body.classList.remove("is-uno-tour");
    if (this.lockEl) this.lockEl.hidden = true;
    if (this.cursorEl) this.cursorEl.hidden = true;
    this.isAnimating = false;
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
      document.body.classList.add("is-uno-tour");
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
    document.body.classList.add("is-uno-tour");
    this.hostEl.classList.add("is-fairy", stop.posClass);
    if (stop.flipped) this.hostEl.classList.add("is-flipped");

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
      <div class="w11-uno-avatar w11-pixel-actor--fairy">
        ${PIXEL_SPRITES.unoGoat(64)}
      </div>
    `;

    this.hostEl.querySelector("#w11-uno-next")?.addEventListener("click", () => this.nextStop());
    this.hostEl.querySelector("#w11-uno-exit")?.addEventListener("click", () => this.exitTour());
  }
}
