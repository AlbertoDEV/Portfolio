export class NavbarComponent {
  constructor(hostEl, themeService) {
    this.hostEl = hostEl;
    this.themeService = themeService;
  }

  render(data, currentTheme) {
    const linksHtml = data.nav
      .map(
        (item, idx) =>
          `<li><a href="${item.href}" ${idx === 0 ? 'aria-current="true"' : ""}>${item.label}</a></li>`
      )
      .join("");

    this.hostEl.innerHTML = `
      <div class="container navbar-inner">
        <a class="brand-logo" href="#top">${data.brand}</a>
        <div class="nav-controls">
          <nav aria-label="Navegación principal">
            <ul class="nav-list">${linksHtml}</ul>
          </nav>
          <button
            type="button"
            class="theme-toggle"
            id="theme-toggle-btn"
            aria-label="Cambiar entre tema claro y oscuro"
          >
            ${currentTheme === "dark" ? "Tema: Oscuro" : "Tema: Claro"}
          </button>
        </div>
      </div>
    `;

    const navLinks = Array.from(this.hostEl.querySelectorAll(".nav-list a"));
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.forEach((l) => l.removeAttribute("aria-current"));
        link.setAttribute("aria-current", "true");
      });
    });

    const toggleBtn = this.hostEl.querySelector("#theme-toggle-btn");
    toggleBtn?.addEventListener("click", () => {
      const updated = this.themeService.toggle();
      toggleBtn.textContent = updated === "dark" ? "Tema: Oscuro" : "Tema: Claro";
    });
  }
}
