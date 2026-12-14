export class StartMenuComponent {
  constructor(hostEl, windowManager, repository) {
    this.hostEl = hostEl;
    this.windowManager = windowManager;
    this.repository = repository;
    this.isOpen = false;
    this.apps = [];
  }

  render(apps) {
    this.apps = apps;
    this.hostEl.innerHTML = `
      <div class="w11-start-body">
        <input
          type="search"
          class="w11-start-search"
          id="w11-start-search"
          placeholder="Buscar aplicaciones, archivos y configuración"
          aria-label="Buscar en Inicio"
        />
        <div class="w11-start-header">
          <span>Anclado</span>
          <span style="font-size:11.5px;color:var(--text-3);font-weight:400;">Todas las aplicaciones ›</span>
        </div>
        <div class="w11-start-grid" id="w11-start-grid"></div>

        <div class="w11-start-header">
          <span>Recomendado</span>
          <span style="font-size:11.5px;color:var(--text-3);font-weight:400;">Más ›</span>
        </div>
        <div class="w11-recommended-list">
          <button type="button" class="w11-rec-item" data-rec-app="factory">
            ${this.repository.getIconSvg("factory", 26)}
            <div class="w11-rec-meta">
              <strong>Factoría IA · Manifiesto</strong>
              <span>Abierto recientemente</span>
            </div>
          </button>
          <button type="button" class="w11-rec-item" data-rec-app="about">
            ${this.repository.getIconSvg("notepad", 26)}
            <div class="w11-rec-meta">
              <strong>Sobre-Mi.txt</strong>
              <span>Bloc de notas · 2 KB</span>
            </div>
          </button>
        </div>
      </div>

      <div class="w11-start-footer">
        <div class="w11-user-pill">
          <span class="w11-avatar" aria-hidden="true">AG</span>
          <span>Alberto GonzDev</span>
        </div>
        <button type="button" class="w11-power-btn" id="w11-power-btn" title="Door OS Pro · Build 26100" aria-label="Estado de energía de Door OS">⏻</button>
      </div>
      <div class="w11-power-toast" id="w11-power-toast" hidden>
        Door OS nunca se apaga: UNO sigue moviendo los hilos en segundo plano.
      </div>
    `;

    this.renderGrid(this.apps);

    this.hostEl.querySelector("#w11-start-search")?.addEventListener("input", (e) => {
      const q = e.target.value.trim().toLowerCase();
      const filtered = q
        ? this.apps.filter(
            (a) =>
              a.shortLabel.toLowerCase().includes(q) ||
              a.title.toLowerCase().includes(q)
          )
        : this.apps;
      this.renderGrid(filtered);
    });

    this.hostEl.querySelectorAll("[data-rec-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.recApp;
        if (id) this.windowManager.open(id);
        this.close();
      });
    });

    const powerBtn = this.hostEl.querySelector("#w11-power-btn");
    const powerToast = this.hostEl.querySelector("#w11-power-toast");
    powerBtn?.addEventListener("click", () => {
      if (!powerToast) return;
      powerToast.hidden = !powerToast.hidden;
    });
  }

  renderGrid(list) {
    const grid = this.hostEl.querySelector("#w11-start-grid");
    if (!grid) return;

    grid.innerHTML = list
      .map(
        (app) => `
        <button type="button" class="w11-start-item" data-start-id="${app.id}">
          ${this.repository.getIconSvg(app.iconType, 32)}
          <span>${app.shortLabel}</span>
        </button>
      `
      )
      .join("");

    grid.querySelectorAll("[data-start-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.startId;
        if (id) this.windowManager.open(id);
        this.close();
      });
    });
  }

  toggle() {
    this.isOpen = !this.isOpen;
    this.hostEl.hidden = !this.isOpen;
    if (this.isOpen) {
      this.hostEl.querySelector("#w11-start-search")?.focus();
    }
    return this.isOpen;
  }

  close() {
    this.isOpen = false;
    this.hostEl.hidden = true;
    const toast = this.hostEl.querySelector("#w11-power-toast");
    if (toast) toast.hidden = true;
  }
}
