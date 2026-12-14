export class TaskbarComponent {
  constructor(hostEl, flyoutEl, windowManager, themeService, startMenu, repository) {
    this.hostEl = hostEl;
    this.flyoutEl = flyoutEl;
    this.windowManager = windowManager;
    this.themeService = themeService;
    this.startMenu = startMenu;
    this.repository = repository;
    this.flyoutOpen = false;
  }

  render(state, currentTheme) {
    this.hostEl.innerHTML = `
      <div class="w11-tb-left">
        <button type="button" class="w11-widgets-btn" id="w11-widgets-btn" title="Widgets · Factoría IA">
          <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#38bdf8;"></span>
          <span>Factoría IA · 100%</span>
        </button>
      </div>

      <div class="w11-tb-center">
        <button
          type="button"
          class="w11-tb-icon-btn"
          id="w11-start-trigger"
          title="Inicio · Door OS"
          aria-label="Inicio · Door OS"
          aria-expanded="false"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="1.5" width="16" height="21" rx="1.8" stroke="#7DD3FC" stroke-opacity="0.45" stroke-width="1"/>
            <rect x="5.5" y="3" width="5.8" height="8.2" rx="0.8" fill="#0078D4"/>
            <rect x="12.7" y="3" width="5.8" height="8.2" rx="0.8" fill="#28A8EA"/>
            <rect x="5.5" y="12.4" width="5.8" height="8.6" rx="0.8" fill="#0067B8"/>
            <rect x="12.7" y="12.4" width="5.8" height="8.6" rx="0.8" fill="#50E6FF"/>
            <circle cx="17.2" cy="12" r="1.15" fill="#F8FAFC"/>
          </svg>
        </button>

        <button type="button" class="w11-search-pill" id="w11-search-trigger" aria-label="Buscar">
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
            <circle cx="8.5" cy="8.5" r="5.5" stroke="currentColor" stroke-width="1.8"/>
            <line x1="12.8" y1="12.8" x2="17" y2="17" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
          </svg>
          <span>Buscar</span>
        </button>

        <div id="w11-pinned-taskbar" style="display:flex;align-items:center;gap:4px;"></div>
      </div>

      <div class="w11-tb-right">
        <span class="w11-tray-btn" title="Idioma del teclado: Español (España)">ESP</span>
        <button type="button" class="w11-tray-btn" id="w11-qs-trigger" title="Red, volumen y tema" aria-label="Configuración rápida: red, volumen y tema" aria-expanded="false">
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M2.5 7.5C6.8 4 13.2 4 17.5 7.5M5.5 11C8.2 8.8 11.8 8.8 14.5 11M8.8 14.2C9.5 13.6 10.5 13.6 11.2 14.2" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
          </svg>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none">
            <path d="M3 8H6.5L11 4.5V15.5L6.5 12H3V8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M14 7.5C15.2 8.8 15.2 11.2 14 12.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
        <button type="button" class="w11-clock-btn" id="w11-clock" aria-label="Fecha y hora"></button>
      </div>
    `;

    this.renderQuickSettings(currentTheme);
    this.updateApps(state);
    this.bindEvents();
    this.startClock();
  }

  renderQuickSettings(theme) {
    this.flyoutEl.innerHTML = `
      <div class="w11-qs-grid">
        <button type="button" class="w11-qs-tile is-on"><span>Wi-Fi</span><small>Factoría-5G</small></button>
        <button type="button" class="w11-qs-tile is-on"><span>Copilotos</span><small>5 activos</small></button>
        <button type="button" class="w11-qs-tile ${theme === "dark" ? "is-on" : ""}" id="w11-theme-tile">
          <span>${theme === "dark" ? "Modo oscuro" : "Modo claro"}</span>
          <small>Cambiar</small>
        </button>
      </div>
      <div style="font-size:11.5px;color:var(--text-3);display:flex;justify-content:space-between;">
        <span>Alberto GonzDev · Door OS</span>
        <span>100% batería</span>
      </div>
    `;

    this.flyoutEl.querySelector("#w11-theme-tile")?.addEventListener("click", () => {
      const next = this.themeService.toggle();
      this.renderQuickSettings(next);
    });
  }

  updateApps(state) {
    const container = this.hostEl.querySelector("#w11-pinned-taskbar");
    if (!container) return;

    container.innerHTML = state.windows
      .map(
        (w) => `
        <button
          type="button"
          class="w11-tb-icon-btn ${w.isOpen ? "is-open" : ""} ${state.activeId === w.id && !w.isMinimized ? "is-active" : ""}"
          data-tb-app="${w.id}"
          title="${w.title}"
          aria-label="${w.shortLabel}"
        >
          ${this.repository.getIconSvg(w.iconType, 24)}
        </button>
      `
      )
      .join("");

    container.querySelectorAll("[data-tb-app]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.tbApp;
        if (!id) return;
        const win = state.windows.find((w) => w.id === id);
        if (!win || !win.isOpen) {
          this.windowManager.open(id);
        } else {
          this.windowManager.toggleMinimize(id);
        }
      });
    });
  }

  bindEvents() {
    const startBtn = this.hostEl.querySelector("#w11-start-trigger");
    const searchBtn = this.hostEl.querySelector("#w11-search-trigger");
    const qsBtn = this.hostEl.querySelector("#w11-qs-trigger");
    const widgetsBtn = this.hostEl.querySelector("#w11-widgets-btn");

    const onStartToggle = (e) => {
      e.stopPropagation();
      this.flyoutOpen = false;
      this.flyoutEl.hidden = true;
      const opened = this.startMenu.toggle();
      startBtn?.setAttribute("aria-expanded", String(opened));
    };

    startBtn?.addEventListener("click", onStartToggle);
    searchBtn?.addEventListener("click", onStartToggle);
    widgetsBtn?.addEventListener("click", () => this.windowManager.open("factory"));

    qsBtn?.addEventListener("click", (e) => {
      e.stopPropagation();
      this.startMenu.close();
      startBtn?.setAttribute("aria-expanded", "false");
      this.flyoutOpen = !this.flyoutOpen;
      this.flyoutEl.hidden = !this.flyoutOpen;
      qsBtn.setAttribute("aria-expanded", String(this.flyoutOpen));
    });

    document.addEventListener("click", (e) => {
      if (
        !this.startMenu.hostEl.contains(e.target) &&
        !startBtn?.contains(e.target) &&
        !searchBtn?.contains(e.target)
      ) {
        this.startMenu.close();
        startBtn?.setAttribute("aria-expanded", "false");
      }

      if (!this.flyoutEl.contains(e.target) && !qsBtn?.contains(e.target)) {
        this.flyoutOpen = false;
        this.flyoutEl.hidden = true;
        qsBtn?.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (this.startMenu.isOpen) {
        this.startMenu.close();
        startBtn?.setAttribute("aria-expanded", "false");
        startBtn?.focus();
      }
      if (this.flyoutOpen) {
        this.flyoutOpen = false;
        this.flyoutEl.hidden = true;
        qsBtn?.setAttribute("aria-expanded", "false");
        qsBtn?.focus();
      }
    });
  }

  startClock() {
    const el = this.hostEl.querySelector("#w11-clock");
    const tick = () => {
      if (!el) return;
      const now = new Date();
      const hhmm = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      const ddmmyyyy = now.toLocaleDateString([], { day: "2-digit", month: "2-digit", year: "numeric" });
      el.innerHTML = `<span>${hhmm}</span><span>${ddmmyyyy}</span>`;
    };
    tick();
    setInterval(tick, 1000);
  }
}
