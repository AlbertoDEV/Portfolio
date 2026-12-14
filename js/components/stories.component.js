export class StoriesComponent {
  constructor(hostEl, eventBus) {
    this.hostEl = hostEl;
    this.eventBus = eventBus;
    this.activeFilter = "all";
  }

  render(stories) {
    this.stories = stories;
    this.hostEl.innerHTML = `
      <div id="historias" class="container section-wrapper">
        <div class="section-header">
          <span class="section-eyebrow">Historias y aprendizaje</span>
          <h2 id="stories-heading" class="section-title">Del collage full-stack a liderar factorías con IA</h2>
          <p class="section-lead">
            Un recorrido breve y honesto por lo que aprendí en proyectos anteriores frente a mi forma actual de trabajar.
          </p>
        </div>

        <div class="filter-bar" role="group" aria-label="Filtrar historias por etapa">
          <button type="button" class="filter-chip" data-filter="all" aria-pressed="true">Todas (${stories.length})</button>
          <button type="button" class="filter-chip" data-filter="antes" aria-pressed="false">El caos anterior</button>
          <button type="button" class="filter-chip" data-filter="ahora" aria-pressed="false">Factoría IA y UX</button>
        </div>

        <div id="stories-cards-container" class="stories-grid"></div>
      </div>
    `;

    this.bindFilters();
    this.renderCards();
  }

  bindFilters() {
    const buttons = Array.from(this.hostEl.querySelectorAll(".filter-chip"));
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        this.activeFilter = btn.dataset.filter || "all";
        buttons.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
        this.renderCards();
        this.eventBus.emit("stories:filtered", { filter: this.activeFilter });
      });
    });
  }

  renderCards() {
    const listContainer = this.hostEl.querySelector("#stories-cards-container");
    const visibleStories =
      this.activeFilter === "all"
        ? this.stories
        : this.stories.filter((s) => s.era === this.activeFilter);

    listContainer.innerHTML = visibleStories
      .map(
        (story) => `
        <article class="story-card">
          <div class="story-meta">
            <span>${story.eraLabel}</span>
            <span>${story.year}</span>
          </div>
          <h3>${story.title}</h3>
          <p>${story.summary}</p>
          <div class="story-lesson">${story.lesson}</div>
          <ul class="story-tags" aria-label="Etiquetas">
            ${story.tags.map((tag) => `<li>${tag}</li>`).join("")}
          </ul>
        </article>
      `
      )
      .join("");
  }
}
