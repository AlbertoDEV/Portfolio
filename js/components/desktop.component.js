export class DesktopComponent {
  constructor(screenEl, wallpaperEl, gridEl, selectionBoxEl, contextMenuEl, windowManager, repository) {
    this.screenEl = screenEl;
    this.wallpaperEl = wallpaperEl;
    this.gridEl = gridEl;
    this.selectionBoxEl = selectionBoxEl;
    this.contextMenuEl = contextMenuEl;
    this.windowManager = windowManager;
    this.repository = repository;
    this.selectedId = null;
  }

  render(apps) {
    this.renderWallpaper();

    this.gridEl.innerHTML = apps
      .map(
        (app) => `
        <button
          type="button"
          class="w11-icon"
          data-app-id="${app.id}"
          role="listitem"
          aria-label="${app.shortLabel}"
        >
          <span class="w11-icon-glyph">${this.repository.getIconSvg(app.iconType, 40)}</span>
          <span class="w11-icon-text">${app.shortLabel}</span>
        </button>
      `
      )
      .join("");

    this.gridEl.querySelectorAll(".w11-icon").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        this.hideContextMenu();
        const id = btn.dataset.appId;
        this.selectIcon(id);
      });

      btn.addEventListener("dblclick", (e) => {
        e.stopPropagation();
        const id = btn.dataset.appId;
        if (id) this.windowManager.open(id);
      });

      btn.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const id = btn.dataset.appId;
          if (id) this.windowManager.open(id);
        }
      });
    });

    this.bindDesktopInteractions(apps);
  }

  selectIcon(id) {
    this.selectedId = id;
    this.gridEl.querySelectorAll(".w11-icon").forEach((el) => {
      el.classList.toggle("is-selected", el.dataset.appId === id);
    });
  }

  bindDesktopInteractions(apps) {
    // Marquee selection box when dragging on empty desktop
    this.screenEl.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      if (
        e.target.closest(".w11-window") ||
        e.target.closest(".w11-icon") ||
        e.target.closest(".win11-taskbar") ||
        e.target.closest(".win11-start") ||
        e.target.closest(".win11-flyout") ||
        e.target.closest(".win11-context-menu")
      ) {
        return;
      }

      this.selectIcon(null);
      this.hideContextMenu();

      const startX = e.clientX;
      const startY = e.clientY;
      let active = false;

      const onMove = (mv) => {
        const dx = mv.clientX - startX;
        const dy = mv.clientY - startY;
        if (!active && Math.hypot(dx, dy) > 4) {
          active = true;
          this.selectionBoxEl.hidden = false;
        }
        if (!active) return;

        const left = Math.min(startX, mv.clientX);
        const top = Math.min(startY, mv.clientY);
        const width = Math.abs(dx);
        const height = Math.abs(dy);

        this.selectionBoxEl.style.left = `${left}px`;
        this.selectionBoxEl.style.top = `${top}px`;
        this.selectionBoxEl.style.width = `${width}px`;
        this.selectionBoxEl.style.height = `${height}px`;
      };

      const onUp = () => {
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        this.selectionBoxEl.hidden = true;
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    // Authentic Windows 11 Right-Click Context Menu
    this.screenEl.addEventListener("contextmenu", (e) => {
      if (e.target.closest(".w11-window")) return;
      e.preventDefault();
      this.showContextMenu(e.clientX, e.clientY, apps);
    });

    document.addEventListener("click", (e) => {
      if (!this.contextMenuEl.contains(e.target)) {
        this.hideContextMenu();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !this.contextMenuEl.hidden) {
        this.hideContextMenu();
      }
    });
  }

  showContextMenu(x, y, apps) {
    this.contextMenuEl.innerHTML = `
      <button type="button" class="w11-ctx-item" data-ctx="open-stories"><span>Abrir Este equipo</span><span>Enter</span></button>
      <button type="button" class="w11-ctx-item" data-ctx="open-factory"><span>Abrir Factoría IA</span></button>
      <div class="w11-ctx-sep"></div>
      <button type="button" class="w11-ctx-item" data-ctx="refresh"><span>Actualizar</span><span>F5</span></button>
      <button type="button" class="w11-ctx-item" data-ctx="open-about"><span>Propiedades del sistema</span></button>
    `;

    const maxX = window.innerWidth - 230;
    const maxY = window.innerHeight - 190;
    this.contextMenuEl.style.left = `${Math.max(8, Math.min(x, maxX))}px`;
    this.contextMenuEl.style.top = `${Math.max(8, Math.min(y, maxY))}px`;
    this.contextMenuEl.hidden = false;

    this.contextMenuEl.querySelectorAll("[data-ctx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const action = btn.dataset.ctx;
        if (action === "open-stories") this.windowManager.open("stories");
        if (action === "open-factory") this.windowManager.open("factory");
        if (action === "open-about") this.windowManager.open("about");
        if (action === "refresh") {
          this.gridEl.style.opacity = "0.35";
          setTimeout(() => {
            this.gridEl.style.opacity = "1";
          }, 90);
        }
        this.hideContextMenu();
      });
    });
  }

  hideContextMenu() {
    this.contextMenuEl.hidden = true;
  }

  renderWallpaper() {
    this.wallpaperEl.innerHTML = `
      <svg viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="w11-sky" cx="50%" cy="50%" r="75%">
            <stop offset="0%" stop-color="#0a2458"/>
            <stop offset="55%" stop-color="#051129"/>
            <stop offset="100%" stop-color="#020713"/>
          </radialGradient>
          <linearGradient id="w11-ribbon-1" x1="15%" y1="10%" x2="85%" y2="90%">
            <stop offset="0%" stop-color="#7dd3fc"/>
            <stop offset="35%" stop-color="#0284c7"/>
            <stop offset="75%" stop-color="#1d4ed8"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="w11-ribbon-2" x1="85%" y1="15%" x2="20%" y2="85%">
            <stop offset="0%" stop-color="#bae6fd"/>
            <stop offset="40%" stop-color="#38bdf8"/>
            <stop offset="80%" stop-color="#1e40af"/>
            <stop offset="100%" stop-color="#091534"/>
          </linearGradient>
          <linearGradient id="w11-ribbon-3" x1="30%" y1="90%" x2="75%" y2="10%">
            <stop offset="0%" stop-color="#0369a1"/>
            <stop offset="50%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#93c5fd"/>
          </linearGradient>
        </defs>
        <rect width="1920" height="1080" fill="url(#w11-sky)"/>
        <g transform="translate(970, 520)">
          <path d="M-260,-40 C-290,-240 -50,-360 150,-280 C350,-200 410,40 240,180 C70,320 -230,160 -260,-40 Z" fill="url(#w11-ribbon-1)" opacity="0.88"/>
          <path d="M-110,-220 C80,-350 370,-230 390,-10 C410,210 150,350 -50,250 C-250,150 -300,-90 -110,-220 Z" fill="url(#w11-ribbon-2)" opacity="0.82"/>
          <path d="M-320,70 C-240,-140 40,-250 220,-120 C400,10 310,280 90,320 C-130,360 -400,280 -320,70 Z" fill="url(#w11-ribbon-3)" opacity="0.72"/>
          <path d="M-90,-110 C40,-210 240,-130 230,30 C220,190 20,230 -100,120 C-220,10 -220,-10 -90,-110 Z" fill="#e0f2fe" opacity="0.18"/>
          <g opacity="0.22">
            <rect x="-56" y="-88" width="112" height="176" rx="6" fill="none" stroke="#bae6fd" stroke-width="3"/>
            <path d="M-46,-78 L36,-64 L36,68 L-46,78 Z" fill="#7dd3fc" opacity="0.28"/>
            <circle cx="24" cy="4" r="4" fill="#e0f2fe"/>
          </g>
        </g>
      </svg>
    `;
  }
}
