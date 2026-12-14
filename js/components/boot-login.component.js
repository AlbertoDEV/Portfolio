export class BootLoginComponent {
  constructor(hostEl) {
    this.hostEl = hostEl;
    this.timers = [];
  }

  start(onComplete) {
    if (!this.hostEl) {
      onComplete?.();
      return;
    }

    const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;

    this.hostEl.hidden = false;
    this.hostEl.innerHTML = `
      <div class="w11-boot-card" id="w11-boot-stage">
        <div class="w11-boot-logo" aria-hidden="true">
          <svg width="56" height="56" viewBox="0 0 24 24" fill="none">
            <rect x="4" y="1.5" width="16" height="21" rx="1.8" stroke="#7DD3FC" stroke-opacity="0.55" stroke-width="1"/>
            <rect x="5.5" y="3" width="5.8" height="8.2" rx="0.8" fill="#0078D4"/>
            <rect x="12.7" y="3" width="5.8" height="8.2" rx="0.8" fill="#28A8EA"/>
            <rect x="5.5" y="12.4" width="5.8" height="8.6" rx="0.8" fill="#0067B8"/>
            <rect x="12.7" y="12.4" width="5.8" height="8.6" rx="0.8" fill="#50E6FF"/>
            <circle cx="17.2" cy="12" r="1.15" fill="#F8FAFC"/>
          </svg>
        </div>
        <h2 class="w11-boot-title">Door OS</h2>
        <p class="w11-boot-sub" id="w11-boot-status">Iniciando servicios del sistema...</p>
        <div class="w11-boot-bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" id="w11-boot-bar">
          <div class="w11-boot-fill" id="w11-boot-fill"></div>
        </div>
        <span class="w11-boot-pct" id="w11-boot-pct">0%</span>
        <button type="button" class="w11-btn w11-boot-skip" id="w11-boot-skip">Saltar intro</button>
      </div>

      <div class="w11-login-card" id="w11-login-stage" hidden>
        <div class="w11-login-avatar" aria-hidden="true">IN</div>
        <h2 class="w11-login-name">Invitado</h2>
        <p class="w11-login-sub" id="w11-login-status">Preparando credenciales de cortesía...</p>
        <div class="w11-login-fields">
          <label class="w11-login-field">
            <span>Usuario</span>
            <input type="text" id="w11-login-user" value="" readonly aria-label="Usuario" />
          </label>
          <label class="w11-login-field">
            <span>Contraseña</span>
            <input type="password" id="w11-login-pass" value="" readonly aria-label="Contraseña" />
          </label>
        </div>
        <button type="button" class="w11-btn is-accent" id="w11-login-submit">Entrar ahora</button>
      </div>
    `;

    const finish = () => {
      this.clearTimers();
      this.hostEl.classList.add("is-leaving");
      const doneTimer = setTimeout(() => {
        this.hostEl.hidden = true;
        this.hostEl.innerHTML = "";
        this.hostEl.classList.remove("is-leaving");
        onComplete?.();
      }, reducedMotion ? 0 : 220);
      this.timers.push(doneTimer);
    };

    this.hostEl.querySelector("#w11-boot-skip")?.addEventListener("click", finish);
    this.hostEl.querySelector("#w11-login-submit")?.addEventListener("click", finish);

    if (reducedMotion) {
      this.showLoginStage("Invitado", "••••••••", finish, true);
      return;
    }

    const fillEl = this.hostEl.querySelector("#w11-boot-fill");
    const pctEl = this.hostEl.querySelector("#w11-boot-pct");
    const barEl = this.hostEl.querySelector("#w11-boot-bar");
    const statusEl = this.hostEl.querySelector("#w11-boot-status");

    let pct = 0;
    const stepMs = 140;
    const bootInterval = setInterval(() => {
      pct = Math.min(100, pct + 2);
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${pct}%`;
      barEl?.setAttribute("aria-valuenow", String(pct));
      if (statusEl) {
        if (pct >= 75) statusEl.textContent = "Despertando a UNO y los copilotos...";
        else if (pct >= 40) statusEl.textContent = "Cargando escritorio Door OS...";
      }
      if (pct >= 100) {
        clearInterval(bootInterval);
        const nextTimer = setTimeout(() => {
          this.showLoginStage("Invitado", "••••••••", finish, false);
        }, 900);
        this.timers.push(nextTimer);
      }
    }, stepMs);
    this.timers.push(bootInterval);
  }

  showLoginStage(targetUser, targetPass, finish, instant) {
    const bootStage = this.hostEl.querySelector("#w11-boot-stage");
    const loginStage = this.hostEl.querySelector("#w11-login-stage");
    const userInput = this.hostEl.querySelector("#w11-login-user");
    const passInput = this.hostEl.querySelector("#w11-login-pass");
    const loginStatus = this.hostEl.querySelector("#w11-login-status");

    if (bootStage) bootStage.hidden = true;
    if (loginStage) loginStage.hidden = false;

    if (instant) {
      if (userInput) userInput.value = targetUser;
      if (passInput) passInput.value = targetPass;
      if (loginStatus) loginStatus.textContent = "Acceso concedido. Bienvenido, Invitado.";
      const t = setTimeout(finish, 300);
      this.timers.push(t);
      return;
    }

    let uIdx = 0;
    const startTypingTimer = setTimeout(() => {
      const userTimer = setInterval(() => {
        uIdx += 1;
        if (userInput) userInput.value = targetUser.slice(0, uIdx);
        if (uIdx >= targetUser.length) {
          clearInterval(userTimer);
          const pauseBeforePass = setTimeout(() => {
            let pIdx = 0;
            const passTimer = setInterval(() => {
              pIdx += 1;
              if (passInput) passInput.value = targetPass.slice(0, pIdx);
              if (pIdx >= targetPass.length) {
                clearInterval(passTimer);
                if (loginStatus) loginStatus.textContent = "Acceso concedido. Pase y vea, Invitado (presupuesto aparte).";
                const enterTimer = setTimeout(finish, 1800);
                this.timers.push(enterTimer);
              }
            }, 140);
            this.timers.push(passTimer);
          }, 450);
          this.timers.push(pauseBeforePass);
        }
      }, 185);
      this.timers.push(userTimer);
    }, 750);
    this.timers.push(startTypingTimer);
  }

  clearTimers() {
    this.timers.forEach((id) => {
      clearTimeout(id);
      clearInterval(id);
    });
    this.timers = [];
  }
}
