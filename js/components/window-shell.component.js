import { renderStoriesView } from "./views/stories.view.js?v=13";
import { renderFactoryView } from "./views/factory.view.js?v=13";
import { renderAboutView } from "./views/about.view.js?v=13";
import { renderContactView } from "./views/contact.view.js?v=13";
import { renderRecycleView } from "./views/recycle.view.js?v=13";

export class WindowShellComponent {
  constructor(hostEl, windowManager, repository) {
    this.hostEl = hostEl;
    this.windowManager = windowManager;
    this.repository = repository;
    this.windowElements = new Map();
  }

  mountAll(data, state) {
    this.hostEl.innerHTML = state.windows
      .map(
        (win) => `
        <article class="w11-window is-closed" data-window-id="${win.id}" aria-label="${win.title}">
          <header class="w11-titlebar" data-drag-handle="${win.id}">
            <div class="w11-tab">
              ${this.repository.getIconSvg(win.iconType, 15)}
              <span class="w11-tab-title">${win.title}</span>
            </div>
            <div class="w11-caption-group">
              <button type="button" class="w11-cap-btn" data-action="minimize" data-id="${win.id}" title="Minimizar" aria-label="Minimizar">
                <svg width="10" height="10" viewBox="0 0 10 10"><line x1="1" y1="5" x2="9" y2="5" stroke="currentColor" stroke-width="1.2"/></svg>
              </button>
              <button type="button" class="w11-cap-btn" data-action="maximize" data-id="${win.id}" title="Maximizar" aria-label="Maximizar">
                <svg width="10" height="10" viewBox="0 0 10 10"><rect x="1.5" y="1.5" width="7" height="7" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
              </button>
              <button type="button" class="w11-cap-btn is-close" data-action="close" data-id="${win.id}" title="Cerrar" aria-label="Cerrar">
                <svg width="10" height="10" viewBox="0 0 10 10"><path d="M1.5 1.5L8.5 8.5M8.5 1.5L1.5 8.5" stroke="currentColor" stroke-width="1.2"/></svg>
              </button>
            </div>
          </header>

          <div class="w11-explorer-bar" aria-hidden="true">
            <div class="w11-nav-arrows"><span>←</span><span>→</span><span>↑</span></div>
            <div class="w11-breadcrumb">${win.path}</div>
          </div>

          <div class="w11-window-split">
            <nav class="w11-sidebar" aria-label="Acceso rápido">
              <div class="w11-side-label">Acceso rápido</div>
              ${data.apps
                .map(
                  (app) => `
                  <button
                    type="button"
                    class="w11-side-item ${app.id === win.id ? "is-active" : ""}"
                    data-side-jump="${app.id}"
                  >
                    ${this.repository.getIconSvg(app.iconType, 16)}
                    <span>${app.shortLabel}</span>
                  </button>
                `
                )
                .join("")}
            </nav>
            <div class="w11-content" id="w11-body-${win.id}"></div>
          </div>

          <footer class="w11-statusbar">
            <span>${this.getStatusSummary(win.id, data)} | Alberto GonzDev</span>
            <span>Door OS · Vanilla JS</span>
          </footer>
        </article>
      `
      )
      .join("");

    state.windows.forEach((win) => {
      const winEl = this.hostEl.querySelector(`[data-window-id="${win.id}"]`);
      const bodyEl = this.hostEl.querySelector(`#w11-body-${win.id}`);
      if (winEl) this.windowElements.set(win.id, winEl);
      if (!bodyEl) return;

      if (win.id === "stories") renderStoriesView(bodyEl, data, this.windowManager, this.repository);
      if (win.id === "factory") renderFactoryView(bodyEl, data.factory);
      if (win.id === "about") renderAboutView(bodyEl, data.aboutText);
      if (win.id === "contact") renderContactView(bodyEl, data.contact);
      if (win.id === "recycle") renderRecycleView(bodyEl, data.recycleBin);
    });

    this.bindEvents();
    this.sync(state);
  }

  getStatusSummary(winId, data) {
    if (winId === "stories") return `${(data.stories || []).length} proyectos`;
    if (winId === "factory") return `${(data.factory?.pillars || []).length} pilares · Factoría IA`;
    if (winId === "about") return "Bloc de notas · UTF-8";
    if (winId === "contact") return "Microsoft Edge · LinkedIn";
    if (winId === "recycle") return `${(data.recycleBin?.items || []).length} elementos`;
    return `${(data.apps || []).length} elementos`;
  }

  sync(state) {
    state.windows.forEach((win) => {
      const el = this.windowElements.get(win.id);
      if (!el) return;

      el.classList.toggle("is-closed", !win.isOpen);
      el.classList.toggle("is-minimized", win.isMinimized);
      el.classList.toggle("is-maximized", win.isMaximized);
      el.classList.toggle("is-focused", state.activeId === win.id && !win.isMinimized);
      el.style.zIndex = String(win.zIndex);

      if (!win.isMaximized) {
        el.style.transform = `translate3d(${win.x}px, ${win.y}px, 0px)`;
      }
    });
  }

  bindEvents() {
    this.windowElements.forEach((winEl, id) => {
      winEl.addEventListener("pointerdown", () => {
        this.windowManager.focus(id);
      });
    });

    this.hostEl.querySelectorAll("[data-side-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.sideJump;
        if (target) this.windowManager.open(target);
      });
    });

    this.hostEl.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("pointerdown", (e) => e.stopPropagation());
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const { action, id } = btn.dataset;
        if (!id) return;
        if (action === "minimize") this.windowManager.toggleMinimize(id);
        if (action === "maximize") this.windowManager.toggleMaximize(id);
        if (action === "close") this.windowManager.close(id);
      });
    });

    this.hostEl.querySelectorAll("[data-drag-handle]").forEach((handle) => {
      handle.addEventListener("dblclick", (e) => {
        if (e.target.closest("button")) return;
        const id = handle.dataset.dragHandle;
        if (id) this.windowManager.toggleMaximize(id);
      });

      handle.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button") || e.button !== 0) return;
        const id = handle.dataset.dragHandle;
        const winEl = this.windowElements.get(id);
        if (!winEl || winEl.classList.contains("is-maximized")) return;

        this.windowManager.focus(id);
        winEl.classList.add("is-dragging");
        handle.setPointerCapture(e.pointerId);

        const match = winEl.style.transform.match(/translate3d\(([-\d.]+)px,\s*([-\d.]+)px/);
        const origX = match ? parseFloat(match[1]) : 116;
        const origY = match ? parseFloat(match[2]) : 20;
        const startX = e.clientX;
        const startY = e.clientY;
        const maxX = Math.max(0, this.hostEl.clientWidth - 160);
        const maxY = Math.max(0, this.hostEl.clientHeight - 36);

        let curX = origX;
        let curY = origY;
        let rafPending = false;

        const onPointerMove = (mv) => {
          curX = Math.min(maxX, Math.max(0, origX + (mv.clientX - startX)));
          curY = Math.min(maxY, Math.max(0, origY + (mv.clientY - startY)));
          if (!rafPending) {
            rafPending = true;
            requestAnimationFrame(() => {
              winEl.style.transform = `translate3d(${curX}px, ${curY}px, 0px)`;
              rafPending = false;
            });
          }
        };

        const onPointerUp = () => {
          winEl.classList.remove("is-dragging");
          handle.removeEventListener("pointermove", onPointerMove);
          handle.removeEventListener("pointerup", onPointerUp);
          this.windowManager.setPosition(id, curX, curY);
        };

        handle.addEventListener("pointermove", onPointerMove);
        handle.addEventListener("pointerup", onPointerUp);
      });
    });
  }
}
