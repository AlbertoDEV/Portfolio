export class FactoryComponent {
  constructor(hostEl) {
    this.hostEl = hostEl;
  }

  render(factoryData) {
    const beforeHtml = factoryData.beforeItems.map((i) => `<li>${i}</li>`).join("");
    const nowHtml = factoryData.nowItems.map((i) => `<li>${i}</li>`).join("");

    this.hostEl.innerHTML = `
      <div id="factoria" class="container section-wrapper">
        <div class="section-header">
          <span class="section-eyebrow">${factoryData.eyebrow}</span>
          <h2 id="factory-heading" class="section-title">${factoryData.title}</h2>
          <p class="section-lead">${factoryData.lead}</p>
        </div>

        <div class="contrast-grid">
          <article class="contrast-panel">
            <h3>${factoryData.beforeTitle}</h3>
            <ul>${beforeHtml}</ul>
          </article>
          <article class="contrast-panel">
            <h3>${factoryData.nowTitle}</h3>
            <ul>${nowHtml}</ul>
          </article>
        </div>
      </div>
    `;
  }
}
