export class ThemeService {
  constructor(storageKey = "gonzdev-w11-theme") {
    this.storageKey = storageKey;
  }

  init() {
    const saved = localStorage.getItem(this.storageKey);
    const initial = saved || "dark";
    this.apply(initial);
    return initial;
  }

  toggle() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    this.apply(next);
    localStorage.setItem(this.storageKey, next);
    return next;
  }

  apply(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }
}
