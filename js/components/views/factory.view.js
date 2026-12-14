export function renderFactoryView(container, factoryData) {
  let overclocked = false;

  const orbitIcons = factoryData.orbitIcons || [];
  const pillars = factoryData.pillars || [];

  container.innerHTML = `
    <div class="w11-banner w11-cosmic-banner">
      <div class="w11-cosmic-top-row">
        <span class="w11-badge w11-cosmic-badge">${factoryData.eyebrow}</span>
        <button type="button" class="w11-btn is-accent" id="w11-overclock-btn" aria-pressed="false">
          ⚡ Activar Overclock Divino
        </button>
      </div>
      <h1 class="w11-cosmic-heading">${factoryData.title}</h1>
      <p style="margin-bottom:0;">${factoryData.lead}</p>
    </div>

    <section class="w11-cosmic-stage" aria-label="Representación cósmica del cerebro director y su marioneta de IA">
      <div class="w11-brain-rig" id="w11-brain-rig" role="button" tabindex="0" aria-label="Activar o desactivar Overclock Divino en la órbita cuántica" aria-pressed="false" title="Haz clic para acelerar la órbita cuántica">
        <div class="w11-cosmic-ring w11-cosmic-ring--outer" aria-hidden="true"></div>
        <div class="w11-cosmic-ring w11-cosmic-ring--middle" aria-hidden="true"></div>
        <div class="w11-cosmic-ring w11-cosmic-ring--inner" aria-hidden="true"></div>

        <div class="w11-gold-sparks" aria-hidden="true">
          <span>✦</span><span>✧</span><span>⚡</span><span>✦</span><span>✧</span><span>✨</span><span>✦</span><span>⚡</span>
        </div>

        <div class="w11-orbit-track" aria-hidden="true">
          ${orbitIcons
            .map(
              (item, idx) => `
              <div class="w11-orbit-node" style="--i:${idx}; --total:${orbitIcons.length};" title="${item.label}">
                <span class="w11-orbit-glyph">${item.symbol}</span>
              </div>
            `
            )
            .join("")}
        </div>

        <div class="w11-brain-core">
          <div class="w11-brain-halo" aria-hidden="true"></div>
          <div class="w11-brain-crown" aria-hidden="true">👑</div>
          <div class="w11-brain-emoji" aria-hidden="true">🧠</div>
          <div class="w11-puppet-rig" aria-hidden="true">
            <div class="w11-puppet-crossbar"></div>
            <div class="w11-puppet-strings">
              <span class="w11-puppet-thread is-left"></span>
              <span class="w11-puppet-thread is-mid"></span>
              <span class="w11-puppet-thread is-right"></span>
            </div>
            <div class="w11-puppet-doll">🤖 IA.exe (Marioneta)</div>
          </div>
        </div>
      </div>

      <div class="w11-cosmic-manifesto">
        <div class="w11-lesson w11-cosmic-quote">
          ${factoryData.puppetManifesto}
        </div>
        <div class="w11-cosmic-pillars">
          ${pillars
            .map(
              (p) => `
              <article class="w11-card w11-pillar-card">
                <div class="w11-card-meta">
                  <span>${p.icon} ${p.tag}</span>
                  <span>8K · OMNISCIENTE</span>
                </div>
                <h3>${p.title}</h3>
                <p style="margin-bottom:0;">${p.description}</p>
              </article>
            `
            )
            .join("")}
        </div>
      </div>
    </section>

    <div class="w11-grid" style="margin-top:14px;">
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

  const rig = container.querySelector("#w11-brain-rig");
  const btn = container.querySelector("#w11-overclock-btn");

  const toggleOverclock = () => {
    overclocked = !overclocked;
    if (rig) {
      rig.classList.toggle("is-overclocked", overclocked);
      rig.setAttribute("aria-pressed", String(overclocked));
    }
    if (btn) {
      btn.setAttribute("aria-pressed", String(overclocked));
      btn.textContent = overclocked ? "🔥 Modo Deidad 8K: ACTIVADO" : "⚡ Activar Overclock Divino";
    }
  };

  if (rig) {
    rig.addEventListener("click", toggleOverclock);
    rig.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleOverclock();
      }
    });
  }
  if (btn) {
    btn.addEventListener("click", toggleOverclock);
  }
}
