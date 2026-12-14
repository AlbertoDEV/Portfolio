export class WindowManagerService {
  constructor(eventBus) {
    this.eventBus = eventBus;
    this.windows = new Map();
    this.zCounter = 20;
    this.activeId = null;
  }

  register(id, meta) {
    this.windows.set(id, {
      id,
      title: meta.title,
      shortLabel: meta.shortLabel,
      path: meta.path,
      iconType: meta.iconType,
      isOpen: Boolean(meta.isOpen),
      isMinimized: false,
      isMaximized: false,
      zIndex: ++this.zCounter,
      x: meta.x ?? 116,
      y: meta.y ?? 20,
    });
    if (meta.isOpen) {
      this.activeId = id;
    }
  }

  open(id) {
    const win = this.windows.get(id);
    if (!win) return;
    for (const other of this.windows.values()) {
      if (other.id !== id && other.isOpen && !other.isMinimized) {
        other.isMinimized = true;
      }
    }
    win.isOpen = true;
    win.isMinimized = false;
    win.zIndex = ++this.zCounter;
    this.activeId = id;
    this.eventBus.emit("windows:changed", this.getState());
  }

  minimizeAll() {
    for (const w of this.windows.values()) {
      if (w.isOpen && !w.isMinimized) {
        w.isMinimized = true;
      }
    }
    this.activeId = null;
    this.eventBus.emit("windows:changed", this.getState());
  }

  focus(id) {
    const win = this.windows.get(id);
    if (!win || !win.isOpen) return;
    if (this.activeId === id && !win.isMinimized) return;
    win.isMinimized = false;
    win.zIndex = ++this.zCounter;
    this.activeId = id;
    this.eventBus.emit("windows:changed", this.getState());
  }

  setPosition(id, x, y) {
    const win = this.windows.get(id);
    if (!win) return;
    win.x = x;
    win.y = y;
  }

  toggleMinimize(id) {
    const win = this.windows.get(id);
    if (!win || !win.isOpen) return;
    if (this.activeId === id && !win.isMinimized) {
      win.isMinimized = true;
      this.activeId = this.findTopVisibleId(id);
    } else {
      win.isMinimized = false;
      win.zIndex = ++this.zCounter;
      this.activeId = id;
    }
    this.eventBus.emit("windows:changed", this.getState());
  }

  toggleMaximize(id) {
    const win = this.windows.get(id);
    if (!win || !win.isOpen) return;
    win.isMaximized = !win.isMaximized;
    win.zIndex = ++this.zCounter;
    this.activeId = id;
    this.eventBus.emit("windows:changed", this.getState());
  }

  close(id) {
    const win = this.windows.get(id);
    if (!win) return;
    win.isOpen = false;
    win.isMinimized = false;
    win.isMaximized = false;
    if (this.activeId === id) {
      this.activeId = this.findTopVisibleId(id);
    }
    this.eventBus.emit("windows:changed", this.getState());
  }

  findTopVisibleId(excludeId) {
    let topWin = null;
    for (const w of this.windows.values()) {
      if (w.id !== excludeId && w.isOpen && !w.isMinimized) {
        if (!topWin || w.zIndex > topWin.zIndex) {
          topWin = w;
        }
      }
    }
    return topWin ? topWin.id : null;
  }

  getState() {
    return {
      windows: Array.from(this.windows.values()),
      activeId: this.activeId,
    };
  }
}
