import { PIXEL_SPRITES } from "../../core/pixel-sprites.js?v=13";

export function renderStoriesView(container, data, windowManager, repository) {
  let activeFilter = "all";
  const selectedCaptureIdx = new Map();
  let expandedCapture = null; // { storyId, idx }

  function getSelectedIdx(story) {
    if (!story.captures || !story.captures.length) return 0;
    const cur = selectedCaptureIdx.get(story.id) ?? 0;
    return Math.min(cur, story.captures.length - 1);
  }

  function draw() {
    const visible =
      activeFilter === "all"
        ? data.stories
        : data.stories.filter((s) => s.era === activeFilter);

    const activeStoryForModal = expandedCapture
      ? data.stories.find((s) => s.id === expandedCapture.storyId)
      : null;
    const activeCapForModal =
      activeStoryForModal && activeStoryForModal.captures
        ? activeStoryForModal.captures[expandedCapture.idx] || activeStoryForModal.captures[0]
        : null;

    container.innerHTML = `
      <div class="w11-banner">
        <span class="w11-badge">${data.hero.eyebrow}</span>
        <h1>${data.hero.title}</h1>
        <p>${data.hero.subtitle}</p>
        <div class="w11-btn-row">
          <button type="button" class="w11-btn is-accent" data-open-id="${data.hero.primaryCta.targetAppId}">
            ${data.hero.primaryCta.label}
          </button>
          <button type="button" class="w11-btn" data-open-id="${data.hero.secondaryCta.targetAppId}">
            ${data.hero.secondaryCta.label}
          </button>
        </div>
      </div>

      <div class="w11-pixel-dock" aria-label="Mascota del explorador">
        <div class="w11-pixel-dock-track">
          <div class="w11-pixel-actor w11-pixel-actor--patrol">
            ${activeFilter === "ahora" ? PIXEL_SPRITES.unoGoat(44) : PIXEL_SPRITES.octopus(42)}
            <span class="w11-pixel-tag">${activeFilter === "ahora" ? "UNO" : "Claudito"}</span>
          </div>
        </div>
        <div class="w11-pixel-bubble">
          ${
            activeFilter === "antes"
              ? "<strong>Claudito (Pulpo-Code):</strong> Patrullando el archivo de 2023: cuando juntábamos front y back a pulso."
              : activeFilter === "ahora"
                ? "<strong>UNO (El que gobierna bajo mis órdenes):</strong> Aquí tomamos las riendas: menos frameworks sueltos, más arquitectura, UX y modelos IA a nuestras órdenes."
                : "<strong>Claudito (Pulpo-Code):</strong> Recorriendo las 6 historias de Door OS bajo la mirada de UNO. Haz clic en cualquier captura para ampliarla."
          }<span class="w11-pixel-cursor" aria-hidden="true"></span>
        </div>
      </div>

      <div class="w11-filters" role="group" aria-label="Filtrar etapas">
        <button type="button" class="w11-chip" data-filter="all" aria-pressed="${activeFilter === "all"}">
          Todos los proyectos (${data.stories.length})
        </button>
        <button type="button" class="w11-chip" data-filter="antes" aria-pressed="${activeFilter === "antes"}">
          El antes (Full-Stack Junior)
        </button>
        <button type="button" class="w11-chip" data-filter="ahora" aria-pressed="${activeFilter === "ahora"}">
          El giro (UX y Factoría IA)
        </button>
      </div>

      <div class="w11-story-stack">
        ${visible
          .map((s) => {
            const hasCaptures = Array.isArray(s.captures) && s.captures.length > 0;
            const curIdx = getSelectedIdx(s);
            const curCap = hasCaptures ? s.captures[curIdx] : null;
            const iconSvg = repository ? repository.getIconSvg(s.iconType || "folder", 28) : "";

            return `
            <article class="w11-story-panel">
              <div class="w11-story-header">
                <div class="w11-story-sys-icon">${iconSvg}</div>
                <div class="w11-story-title-group">
                  <div class="w11-story-meta-row">
                    <span class="w11-sys-pill">${s.sysCode || "SYS-ITEM"}</span>
                    <span>${s.eraLabel}</span>
                    <span>${s.year}</span>
                  </div>
                  <h3>${s.title}</h3>
                  <div class="w11-story-ref-path">${s.sysPath || ""}</div>
                </div>
              </div>

              <div class="w11-story-body-grid ${hasCaptures ? "has-media" : "no-media"}">
                <div class="w11-story-copy">
                  <p>${s.summary}</p>
                  <div class="w11-lesson">${s.lesson}</div>
                  <ul class="w11-tags">
                    ${s.tags.map((t) => `<li>${t}</li>`).join("")}
                  </ul>
                  ${
                    s.demoUrl
                      ? `<div class="w11-btn-row" style="margin-top:10px;">
                           <a class="w11-btn" href="${s.demoUrl}" target="_blank" rel="noopener noreferrer">Ver demo histórica ↗</a>
                         </div>`
                      : ""
                  }
                </div>

                ${
                  hasCaptures && curCap
                    ? `
                  <div class="w11-capture-stage">
                    <div class="w11-capture-toolbar">
                      <span class="w11-capture-filename">${curCap.fileName}</span>
                      <button
                        type="button"
                        class="w11-zoom-btn"
                        data-expand-story="${s.id}"
                        data-expand-idx="${curIdx}"
                        title="Ampliar captura"
                      >
                        Ampliar (${curIdx + 1}/${s.captures.length})
                      </button>
                    </div>

                    <div
                      class="w11-capture-frame"
                      data-expand-story="${s.id}"
                      data-expand-idx="${curIdx}"
                      role="button"
                      tabindex="0"
                      title="Haz clic para ver la captura a gran tamaño"
                    >
                      <img src="${curCap.src}" alt="${curCap.caption}" loading="lazy" />
                    </div>

                    <p class="w11-capture-caption">${curCap.caption}</p>

                    <div class="w11-capture-thumbs" role="group" aria-label="Capturas de ${s.title}">
                      ${s.captures
                        .map(
                          (cap, idx) => `
                          <button
                            type="button"
                            class="w11-thumb-btn ${idx === curIdx ? "is-selected" : ""}"
                            data-select-story="${s.id}"
                            data-select-idx="${idx}"
                            title="${cap.fileName}"
                          >
                            <img src="${cap.src}" alt="${cap.fileName}" loading="lazy" />
                            <span>${cap.fileName}</span>
                          </button>
                        `
                        )
                        .join("")}
                    </div>
                  </div>
                `
                    : ""
                }
              </div>
            </article>
          `;
          })
          .join("")}
      </div>

      ${
        activeStoryForModal && activeCapForModal
          ? `
          <div class="w11-lightbox-backdrop" role="dialog" aria-modal="true" aria-label="${activeCapForModal.fileName}">
            <div class="w11-lightbox-window">
              <header class="w11-lightbox-bar">
                <span>${activeStoryForModal.sysCode} · ${activeCapForModal.fileName}</span>
                <button type="button" class="w11-lightbox-close" id="w11-lightbox-close-btn" aria-label="Cerrar vista ampliada">✕</button>
              </header>
              <div class="w11-lightbox-body">
                <img src="${activeCapForModal.src}" alt="${activeCapForModal.caption}" />
                <p>${activeCapForModal.caption}</p>
              </div>
            </div>
          </div>
        `
          : ""
      }
    `;

    container.querySelectorAll("[data-open-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.openId;
        if (id) windowManager.open(id);
      });
    });

    container.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter || "all";
        draw();
      });
    });

    container.querySelectorAll("[data-select-story]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const sid = btn.dataset.selectStory;
        const idx = parseInt(btn.dataset.selectIdx || "0", 10);
        selectedCaptureIdx.set(sid, idx);
        draw();
      });
    });

    container.querySelectorAll("[data-expand-story]").forEach((el) => {
      const openModal = () => {
        expandedCapture = {
          storyId: el.dataset.expandStory,
          idx: parseInt(el.dataset.expandIdx || "0", 10),
        };
        draw();
      };
      el.addEventListener("click", openModal);
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal();
        }
      });
    });

    const closeBtn = container.querySelector("#w11-lightbox-close-btn");
    if (closeBtn) {
      closeBtn.focus();
      closeBtn.addEventListener("click", () => {
        expandedCapture = null;
        draw();
      });
    }
    const backdrop = container.querySelector(".w11-lightbox-backdrop");
    if (backdrop) {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          expandedCapture = null;
          draw();
        }
      });
    }
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && expandedCapture) {
      expandedCapture = null;
      draw();
    }
  });

  draw();
}
