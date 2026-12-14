export class HeroComponent {
  constructor(hostEl) {
    this.hostEl = hostEl;
  }

  render(heroData) {
    this.hostEl.innerHTML = `
      <div id="inicio" class="container section-wrapper hero-layout">
        <span class="section-eyebrow">${heroData.eyebrow}</span>
        <h1 id="hero-heading" class="hero-title">${heroData.title}</h1>
        <p class="hero-subtitle">${heroData.subtitle}</p>
        <div class="hero-actions">
          <a class="btn btn-primary" href="${heroData.primaryCta.href}">${heroData.primaryCta.label}</a>
          <a class="btn btn-secondary" href="${heroData.secondaryCta.href}">${heroData.secondaryCta.label}</a>
        </div>
      </div>
    `;
  }
}
