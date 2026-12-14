import { EventBusService } from "./core/event-bus.service.js?v=18";
import { ThemeService } from "./core/theme.service.js?v=18";
import { WindowManagerService } from "./core/window-manager.service.js?v=18";
import { PortfolioRepository } from "./data/portfolio.repository.js?v=18";
import { DesktopComponent } from "./components/desktop.component.js?v=18";
import { WindowShellComponent } from "./components/window-shell.component.js?v=18";
import { StartMenuComponent } from "./components/start-menu.component.js?v=18";
import { TaskbarComponent } from "./components/taskbar.component.js?v=18";
import { BootLoginComponent } from "./components/boot-login.component.js?v=18";
import { UnoAssistantComponent } from "./components/uno-assistant.component.js?v=18";

class AppModule {
  constructor() {
    this.eventBus = new EventBusService();
    this.themeService = new ThemeService();
    this.windowManager = new WindowManagerService(this.eventBus);
    this.repository = new PortfolioRepository();
  }

  bootstrap() {
    const data = this.repository.getData();
    const initialTheme = this.themeService.init();

    data.apps.forEach((app, idx) => {
      this.windowManager.register(app.id, {
        title: app.title,
        shortLabel: app.shortLabel,
        path: app.path,
        iconType: app.iconType,
        isOpen: idx === 0,
        x: app.x,
        y: app.y,
      });
    });

    const desktop = new DesktopComponent(
      document.getElementById("win11-screen"),
      document.getElementById("win11-wallpaper"),
      document.getElementById("win11-desktop-grid"),
      document.getElementById("win11-selection-box"),
      document.getElementById("win11-context-menu"),
      this.windowManager,
      this.repository
    );

    const windowShell = new WindowShellComponent(
      document.getElementById("win11-windows"),
      this.windowManager,
      this.repository
    );

    const startMenu = new StartMenuComponent(
      document.getElementById("win11-start"),
      this.windowManager,
      this.repository
    );

    const taskbar = new TaskbarComponent(
      document.getElementById("win11-taskbar"),
      document.getElementById("win11-quick-settings"),
      this.windowManager,
      this.themeService,
      startMenu,
      this.repository
    );

    const unoAssistant = new UnoAssistantComponent(
      document.getElementById("win11-uno-clippy"),
      document.getElementById("win11-tour-lock"),
      document.getElementById("win11-ghost-cursor"),
      this.windowManager
    );

    const bootLogin = new BootLoginComponent(document.getElementById("win11-boot-overlay"));

    const initialState = this.windowManager.getState();
    desktop.render(data.apps);
    windowShell.mountAll(data, initialState);
    startMenu.render(data.apps);
    taskbar.render(initialState, initialTheme);

    this.eventBus.on("windows:changed", (state) => {
      windowShell.sync(state);
      taskbar.updateApps(state);
    });

    bootLogin.start(() => {
      unoAssistant.showPrompt();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new AppModule().bootstrap();
});
