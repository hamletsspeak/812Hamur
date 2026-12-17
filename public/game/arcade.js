(() => {
  "use strict";
  const canvas = document.getElementById("unity-canvas");
  const stage = document.getElementById("arcade-stage");
  const overlay = document.getElementById("arcade-overlay");
  const heading = document.getElementById("arcade-heading");
  const status = document.getElementById("arcade-status");
  const progress = document.getElementById("arcade-progress");
  const start = document.getElementById("arcade-start");
  const fullscreen = document.getElementById("arcade-fullscreen");
  const reset = document.getElementById("arcade-reset");
  const notice = document.getElementById("arcade-notice");
  let phase = "idle";
  let alertTimer;
  let loadWatchdog;

  function waitForProgress() {
    window.clearTimeout(loadWatchdog);
    loadWatchdog = window.setTimeout(failed, 35000);
  }

  function displayNotice(message) {
    notice.textContent = message;
    notice.hidden = false;
    window.clearTimeout(alertTimer);
    alertTimer = window.setTimeout(() => { notice.hidden = true; }, 4000);
  }

  function failed() {
    if (phase === "error") return;
    phase = "error";
    window.clearTimeout(loadWatchdog);
    canvas.hidden = true;
    overlay.hidden = false;
    fullscreen.hidden = true;
    reset.hidden = true;
    progress.hidden = true;
    heading.textContent = "Игра не запустилась";
    status.textContent = "Проверьте соединение и поддержку WebGL 2 в браузере.";
    start.textContent = "Попробовать снова";
    start.hidden = false;
    start.focus({ preventScroll: true });
  }

  function runtimeBanner(message, type) {
    if (type === "error") {
      failed();
      return;
    }
    // Unity can report general compatibility warnings on devices where gameplay still works.
    if (type === "warning") console.warn(message);
  }

  function loadGame() {
    phase = "loading";
    waitForProgress();
    heading.textContent = "Запускаем игру";
    status.textContent = "Загружаем файлы…";
    progress.hidden = false;
    start.hidden = true;
    canvas.hidden = false; // Unity needs a sized canvas even behind the loading screen.
    const loader = document.createElement("script");
    loader.src = "Build/game.loader.js";
    loader.addEventListener("error", failed, { once: true });
    loader.addEventListener("load", async () => {
      if (phase !== "loading") return;
      waitForProgress();
      if (typeof window.createUnityInstance !== "function") return failed();
      try {
        await window.createUnityInstance(canvas, {
          dataUrl: "Build/game.data",
          frameworkUrl: "Build/game.framework.js",
          codeUrl: "Build/game.wasm",
          streamingAssetsUrl: "StreamingAssets",
          companyName: "DefaultCompany",
          productName: "DiplomGame",
          productVersion: "0.1",
          devicePixelRatio: Math.min(window.devicePixelRatio || 1, matchMedia("(pointer: coarse)").matches ? 1.5 : 2),
          showBanner: runtimeBanner,
        }, (value) => {
          if (phase !== "loading") return;
          const next = Math.min(100, Math.max(progress.value, Math.round(value * 100)));
          if (next > progress.value) waitForProgress();
          progress.value = next;
          if (next >= 90) status.textContent = "Готовим игровое поле…";
        });
        if (phase !== "loading") return;
        phase = "playing";
        window.clearTimeout(loadWatchdog);
        overlay.hidden = true;
        reset.hidden = false;
        fullscreen.hidden = !document.fullscreenEnabled || typeof stage.requestFullscreen !== "function";
        canvas.focus({ preventScroll: true });
      } catch {
        failed();
      }
    }, { once: true });
    document.head.appendChild(loader);
  }

  start.addEventListener("click", () => {
    if (phase === "error") {
      sessionStorageStart();
      return;
    }
    if (phase === "idle") loadGame();
  });

  function sessionStorageStart() {
    try { sessionStorage.setItem("march3:restart", "1"); } catch { /* Reload is still usable. */ }
    window.location.reload();
  }
  reset.addEventListener("click", sessionStorageStart);

  fullscreen.addEventListener("click", async () => {
    try {
      if (document.fullscreenElement === stage) await document.exitFullscreen();
      else await stage.requestFullscreen();
    } catch {
      displayNotice("Браузер не открыл полноэкранный режим.");
    }
  });
  document.addEventListener("fullscreenchange", () => {
    fullscreen.textContent = document.fullscreenElement === stage ? "Выйти из полноэкранного режима" : "Во весь экран";
  });
  canvas.addEventListener("webglcontextlost", (event) => {
    event.preventDefault();
    failed();
  });
  // The shipped Unity build reliably handles a held mouse drag. Translate a single
  // finger into that same gesture; blocking the original touch avoids double moves.
  let finger = null;
  let lastPoint = null;
  function mouseFromTouch(type, point) {
    canvas.dispatchEvent(new MouseEvent(type, {
      bubbles: true,
      cancelable: true,
      view: window,
      clientX: point.clientX,
      clientY: point.clientY,
      screenX: point.screenX,
      screenY: point.screenY,
      button: 0,
      buttons: type === "mouseup" ? 0 : 1,
    }));
  }
  function handleTouch(event) {
    if (phase !== "playing") return;
    if (event.cancelable) event.preventDefault();
    event.stopImmediatePropagation();
    if (event.type === "touchstart") {
      if (finger !== null || event.touches.length !== 1) return;
      lastPoint = event.changedTouches[0];
      if (!lastPoint) return;
      finger = lastPoint.identifier;
      canvas.focus({ preventScroll: true });
      mouseFromTouch("mousemove", lastPoint);
      mouseFromTouch("mousedown", lastPoint);
      return;
    }
    const point = Array.from(event.changedTouches).find((touch) => touch.identifier === finger);
    if (!point) return;
    lastPoint = point;
    mouseFromTouch("mousemove", point);
    if (event.type !== "touchmove") {
      mouseFromTouch("mouseup", point);
      lastPoint = null;
      finger = null;
    }
  }
  for (const type of ["touchstart", "touchmove", "touchend", "touchcancel"]) {
    canvas.addEventListener(type, handleTouch, { capture: true, passive: false });
  }
  window.addEventListener("blur", () => {
    if (lastPoint && finger !== null) mouseFromTouch("mouseup", lastPoint);
    lastPoint = null;
    finger = null;
  });

  window.addEventListener("offline", () => {
    if (phase === "loading") failed();
  });

  try {
    if (sessionStorage.getItem("march3:restart") === "1") {
      sessionStorage.removeItem("march3:restart");
      loadGame();
    }
  } catch { /* Private mode still supports manual launch. */ }
})();
