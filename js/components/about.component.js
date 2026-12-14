export class AboutComponent {
  constructor(hostEl) {
    this.hostEl = hostEl;
  }

  render(aboutData) {
    const paragraphsHtml = aboutData.paragraphs.map((p) => `<p>${p}</p>`).join("");
    const archListHtml = aboutData.archSummary.map((line) => `<li>${line}</li>`).join("");

    this.hostEl.innerHTML = `
      <div id="sobre-mi" class="container section-wrapper">
        <div class="section-header">
          <span class="section-eyebrow">${aboutData.eyebrow}</span>
          <h2 id="about-heading" class="section-title">${aboutData.title}</h2>
        </div>

        <div class="about-grid">
          <div class="about-copy">${paragraphsHtml}</div>
          <aside class="arch-card" aria-label="Arquitectura modular del portfolio">
            <h3>Arquitectura de esta página (Vanilla JS estilo Angular)</h3>
            <ul>${archListHtml}</ul>
          </aside>
        </div>
      </div>
    `;
  }
}
