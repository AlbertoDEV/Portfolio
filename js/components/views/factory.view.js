import { PIXEL_SPRITES } from "../../core/pixel-sprites.js?v=13";

export function renderFactoryView(container, factoryData) {
  let turboMode = false;

  const pipeline = factoryData.pipeline || [];
  const pillars = factoryData.pillars || [];

  const quotes = {
    uno: "<strong>UNO:</strong> El criterio no se delega: la IA corre a toda máquina, pero la última palabra es nuestra.",
    claudito: "<strong>Claudito (Pulpo-Code):</strong> Con ocho tentáculos refactorizo HTML, CSS y JS a la vez sin romper el diseño.",
    geminiano: "<strong>Geminiano (Gemelo):</strong> Leo el contexto entero en un parpadeo y compruebo que cada pieza cuadre.",
    cepeteo: "<strong>Cepeteo (Nudo-GPT):</strong> Dame un esquema claro y te devuelvo borradores y pruebas en segundos.",
    copiclip: "<strong>Copi-Clip (Clip-Pilot):</strong> ¿Seguro que no quieres abrir otra ventana? Sigo aquí vigilando el código.",
    llama: "<strong>Llama-Turbo (Cohete):</strong> Corriendo en local sin salir del workspace ni gastar de más.",
  };

  const squad = [
    { id: "claudito", name: "Claudito", role: "Marioneta · Pulpo-Code", sprite: PIXEL_SPRITES.octopus(38), anim: "w11-pixel-actor--bob" },
    { id: "geminiano", name: "Geminiano", role: "Marioneta · Gemelo", sprite: PIXEL_SPRITES.gemini(38), anim: "w11-pixel-actor--spin" },
    { id: "cepeteo", name: "Cepeteo", role: "Marioneta · Nudo-GPT", sprite: PIXEL_SPRITES.gpt(38), anim: "w11-pixel-actor--bob" },
    { id: "copiclip", name: "Copi-Clip", role: "Marioneta · Clip-Pilot", sprite: PIXEL_SPRITES.copilot(38), anim: "w11-pixel-actor--hop" },
    { id: "llama", name: "Llama-Turbo", role: "Marioneta · Cohete", sprite: PIXEL_SPRITES.llama(38), anim: "w11-pixel-actor--shake" },
  ];

  container.innerHTML = `
    <div class="w11-banner">
      <div class="w11-factory-top">
        <span class="w11-badge">${factoryData.eyebrow}</span>
        <button type="button" class="w11-btn is-accent" id="w11-overclock-btn" aria-pressed="false">
          Modo factoría: Estándar
        </button>
      </div>
      <h1>${factoryData.title}</h1>
      <p style="margin-bottom:0;">${factoryData.lead}</p>
    </div>

    <section class="w11-pixel-conveyor" id="w11-pixel-conveyor" aria-label="UNO, el que gobierna bajo mis órdenes, moviendo los hilos de los 5 modelos IA">
      <div class="w11-pixel-director">
        <button type="button" class="w11-pixel-director-btn" data-actor="uno" aria-label="Hablar con UNO">
          <div class="w11-pixel-actor w11-pixel-actor--bob">
            ${PIXEL_SPRITES.unoGoat(58)}
          </div>
          <div class="w11-pixel-director-meta">
            <strong style="font-size:13px;color:var(--text-1);">UNO</strong>
            <span class="w11-pixel-tag">El que gobierna bajo mis órdenes</span>
          </div>
        </button>
        <div class="w11-pixel-bubble" id="w11-uno-speech">
          <strong>UNO:</strong> Yo marco el rumbo y muevo los hilos; pulsa sobre cualquiera de nosotros para escucharnos.<span class="w11-pixel-cursor" aria-hidden="true"></span>
        </div>
      </div>

      <div class="w11-pixel-strings" aria-hidden="true">
        <span class="w11-pixel-thread"></span>
        <span class="w11-pixel-thread"></span>
        <span class="w11-pixel-thread"></span>
        <span class="w11-pixel-thread"></span>
        <span class="w11-pixel-thread"></span>
      </div>

      <div class="w11-pixel-squad">
        ${squad
          .map(
            (w) => `
            <button type="button" class="w11-pixel-worker" data-actor="${w.id}" aria-label="Hablar con ${w.name}">
              <div class="w11-pixel-actor ${w.anim}">
                ${w.sprite}
              </div>
              <strong>${w.name}</strong>
              <span>${w.role}</span>
            </button>
          `
          )
          .join("")}
      </div>
    </section>

    <section class="w11-factory-pipeline" id="w11-factory-pipeline" aria-label="Flujo de trabajo de Factoría IA">
      ${pipeline
        .map(
          (step) => `
          <article class="w11-factory-step">
            <div class="w11-factory-step-head">
              <span class="w11-sys-pill">${step.code}</span>
              <span>${step.role}</span>
            </div>
            <strong>${step.title}</strong>
            <p>${step.description}</p>
          </article>
        `
        )
        .join("")}
    </section>

    <div class="w11-lesson">${factoryData.puppetManifesto}</div>

    <div class="w11-factory-pillars">
      ${pillars
        .map(
          (p) => `
          <article class="w11-card">
            <div class="w11-card-meta">
              <span class="w11-sys-pill">${p.code}</span>
              <span>${p.tag}</span>
            </div>
            <h3>${p.title}</h3>
            <p>${p.description}</p>
          </article>
        `
        )
        .join("")}
    </div>

    <div class="w11-grid">
      <article class="w11-card">
        <h3>${factoryData.beforeTitle}</h3>
        <ul style="padding-left:18px;margin:6px 0 0;">
          ${factoryData.beforeItems.map((i) => `<li>${i}</li>`).join("")}
        </ul>
      </article>
      <article class="w11-card">
        <h3>${factoryData.nowTitle}</h3>
        <ul style="padding-left:18px;margin:6px 0 0;">
          ${factoryData.nowItems.map((i) => `<li>${i}</li>`).join("")}
        </ul>
      </article>
    </div>
  `;

  const pipelineEl = container.querySelector("#w11-factory-pipeline");
  const conveyorEl = container.querySelector("#w11-pixel-conveyor");
  const unoSpeechEl = container.querySelector("#w11-uno-speech");
  const btn = container.querySelector("#w11-overclock-btn");

  const setSpeech = (html) => {
    if (unoSpeechEl) {
      unoSpeechEl.innerHTML = `${html}<span class="w11-pixel-cursor" aria-hidden="true"></span>`;
    }
  };

  container.querySelectorAll("[data-actor]").forEach((actorBtn) => {
    actorBtn.addEventListener("click", () => {
      const id = actorBtn.dataset.actor;
      container.querySelectorAll(".w11-pixel-worker").forEach((el) => {
        el.classList.toggle("is-selected", el === actorBtn);
      });
      if (id && quotes[id]) {
        setSpeech(quotes[id]);
      }
    });
  });

  const toggleTurbo = () => {
    turboMode = !turboMode;
    pipelineEl?.querySelectorAll(".w11-factory-step").forEach((el) => {
      el.classList.toggle("is-turbo", turboMode);
    });
    conveyorEl?.classList.toggle("is-turbo", turboMode);
    setSpeech(
      turboMode
        ? "<strong>UNO (Alta producción):</strong> Hilos tensos al máximo: los 5 modelos trabajan en paralelo mientras Door OS mantiene el estilo."
        : "<strong>UNO:</strong> Yo marco el rumbo y muevo los hilos; pulsa sobre cualquiera de nosotros para escucharnos."
    );
    if (btn) {
      btn.setAttribute("aria-pressed", String(turboMode));
      btn.textContent = turboMode ? "Modo factoría: Alta producción" : "Modo factoría: Estándar";
    }
  };

  btn?.addEventListener("click", toggleTurbo);
}
