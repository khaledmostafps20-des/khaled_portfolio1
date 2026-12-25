/* ============================================================
   Windows XP Luna Window Manager
   Handles open / focus / minimize / maximize / close / drag
   and taskbar tab synchronization.
   ============================================================ */

(function () {
  const WINDOW_META = {
    me: { label: "Me — About", cls: "tile-me", code: "Me" },
    ps: { label: "Ps — Graphics", cls: "tile-ps", code: "Ps" },
    ai: { label: "Ai — Identity", cls: "tile-ai", code: "Ai" },
    pr: { label: "Pr — Motion", cls: "tile-pr", code: "Pr" },
    contact: { label: "Resume & Contact", cls: "tile-cv", code: "CV" }
  };

  const openSet = new Set();
  let activeId = null;
  let topZ = 30;
  let psRouter = null;
  let aiRouter = null;
  let currentRoute = "";

  const desktop = document.getElementById("desktop");
  const taskList = document.getElementById("taskList");
  const isMobile = () => window.matchMedia("(max-width: 680px)").matches;

  function getWin(id) {
    return document.getElementById("win-" + id);
  }

  function normalizeRoute(raw) {
    return String(raw || "").replace(/^#+/, "").replace(/\/+$/, "").toLowerCase();
  }

  function syncUI() {
    if (!taskList || !desktop) return;
    taskList.innerHTML = "";

    openSet.forEach((id) => {
      const meta = WINDOW_META[id];
      const winEl = getWin(id);
      if (!meta || !winEl) return;

      const isVisible = !winEl.classList.contains("minimized");
      const tab = document.createElement("button");
      tab.type = "button";
      tab.className = "xp-task-tab" + (activeId === id && isVisible ? " active" : "");
      tab.setAttribute("aria-pressed", activeId === id && isVisible ? "true" : "false");
      tab.innerHTML =
        `<span class="gloss-tile xs ${meta.cls}" aria-hidden="true"><span>${meta.code}</span></span>` +
        `<span class="tab-label">${meta.label}</span>`;

      tab.addEventListener("click", () => {
        if (activeId === id && !winEl.classList.contains("minimized")) {
          minWin(id);
        } else {
          openWin(id);
        }
      });

      taskList.appendChild(tab);
    });

    Object.keys(WINDOW_META).forEach((id) => {
      const winEl = getWin(id);
      if (winEl) winEl.classList.toggle("inactive", activeId !== id);
    });

    const anyVisible = [...openSet].some((id) => {
      const winEl = getWin(id);
      return winEl && !winEl.classList.contains("minimized");
    });
    desktop.classList.toggle("window-open", anyVisible);
  }

  function setRoute(route, opts = {}) {
    const clean = normalizeRoute(route);
    currentRoute = clean;
    const targetHash = clean ? "#" + clean : "";
    try {
      const targetUrl = clean ? targetHash : (location.pathname + location.search);
      if (normalizeRoute(location.hash) !== clean) {
        if (opts.replace) {
          history.replaceState({ route: clean }, "", targetUrl);
        } else {
          history.pushState({ route: clean }, "", targetUrl);
        }
      }
    } catch (e) {
      /* ignore history restrictions in sandboxed contexts */
    }
  }

  function updateHash(id) {
    setRoute(id || "");
  }

  function openWin(id, opts = {}) {
    if (!WINDOW_META[id]) return;
    const winEl = getWin(id);
    if (!winEl) return;

    const wasOpen = openSet.has(id);

    // On mobile, keep only one visible window to stay clean and readable
    if (isMobile()) {
      openSet.forEach((otherId) => {
        if (otherId !== id) {
          const otherEl = getWin(otherId);
          if (otherEl) otherEl.classList.add("minimized");
        }
      });
    }

    openSet.add(id);
    winEl.classList.remove("minimized");

    // Open windows maximized by default on desktop (user can still restore with □)
    if (!wasOpen && opts.maximize !== false && !isMobile()) {
      winEl.classList.add("maximized");
    }

    focusWin(id, { pushHash: opts.pushHash !== false });
  }

  function focusWin(id, opts = {}) {
    const winEl = getWin(id);
    if (!winEl) return;
    activeId = id;
    winEl.style.zIndex = ++topZ;
    syncUI();
    if (opts.pushHash) updateHash(id);
  }

  function minWin(id) {
    const winEl = getWin(id);
    if (!winEl) return;
    winEl.classList.add("minimized");
    if (activeId === id) {
      activeId = [...openSet].reverse().find((wId) => {
        const el = getWin(wId);
        return el && !el.classList.contains("minimized");
      }) || null;
    }
    syncUI();
  }

  function toggleMax(id) {
    if (isMobile()) return;
    const winEl = getWin(id);
    if (!winEl) return;
    winEl.classList.toggle("maximized");
    focusWin(id, { pushHash: false });
  }

  function closeWin(id) {
    const winEl = getWin(id);
    if (!winEl) return;
    openSet.delete(id);
    winEl.classList.add("minimized");
    winEl.classList.remove("maximized");
    if (activeId === id) {
      activeId = [...openSet].reverse().find((wId) => {
        const el = getWin(wId);
        return el && !el.classList.contains("minimized");
      }) || null;
    }
    syncUI();
    updateHash(activeId);
  }

  function setupDragging() {
    const stage = document.querySelector(".xp-stage");
    if (!stage) return;

    Object.keys(WINDOW_META).forEach((id) => {
      const winEl = getWin(id);
      if (!winEl) return;
      const titlebar = winEl.querySelector(".xp-titlebar");
      if (!titlebar) return;

      winEl.addEventListener("pointerdown", () => {
        if (activeId !== id) focusWin(id, { pushHash: false });
      });

      titlebar.addEventListener("dblclick", (e) => {
        if (e.target.closest(".xp-ctrl")) return;
        toggleMax(id);
      });

      let dragging = false;
      let startX = 0;
      let startY = 0;
      let origLeft = 0;
      let origTop = 0;

      titlebar.addEventListener("pointerdown", (e) => {
        if (e.button !== 0 || e.target.closest(".xp-ctrl") || isMobile() || winEl.classList.contains("maximized")) {
          return;
        }
        dragging = true;
        const rect = winEl.getBoundingClientRect();
        const stageRect = stage.getBoundingClientRect();
        origLeft = rect.left - stageRect.left;
        origTop = rect.top - stageRect.top;
        startX = e.clientX;
        startY = e.clientY;
        winEl.classList.add("dragging");
        titlebar.setPointerCapture(e.pointerId);
      });

      titlebar.addEventListener("pointermove", (e) => {
        if (!dragging) return;
        const stageRect = stage.getBoundingClientRect();
        const winRect = winEl.getBoundingClientRect();
        const nextLeft = origLeft + (e.clientX - startX);
        const nextTop = origTop + (e.clientY - startY);
        const maxLeft = Math.max(0, stageRect.width - Math.min(winRect.width, 160));
        const maxTop = Math.max(0, stageRect.height - 44);
        winEl.style.left = Math.max(-winRect.width + 160, Math.min(nextLeft, maxLeft)) + "px";
        winEl.style.top = Math.max(0, Math.min(nextTop, maxTop)) + "px";
      });

      const endDrag = () => {
        if (!dragging) return;
        dragging = false;
        winEl.classList.remove("dragging");
      };

      titlebar.addEventListener("pointerup", endDrag);
      titlebar.addEventListener("pointercancel", endDrag);
    });
  }

  function minAll() {
    Object.keys(WINDOW_META).forEach((id) => {
      const winEl = getWin(id);
      if (winEl) winEl.classList.add("minimized");
    });
    activeId = null;
    syncUI();
  }

  function handleHash() {
    const clean = normalizeRoute(location.hash);
    currentRoute = clean;

    if (!clean) {
      if (psRouter) psRouter(null, null, { fromHistory: true, closeLightboxOnly: true });
      minAll();
      return;
    }

    const parts = clean.split("/").filter(Boolean);
    const winId = parts[0];
    const subId = parts[1] || null;
    const childId = parts[2] || null;

    if (!WINDOW_META[winId]) return;

    if (winId === "ps") {
      openWin("ps", { pushHash: false });
      if (psRouter) psRouter(subId, childId, { fromHistory: true });
    } else if (winId === "ai") {
      if (psRouter) psRouter(null, null, { fromHistory: true, closeLightboxOnly: true });
      openWin("ai", { pushHash: false });
      if (aiRouter) aiRouter(subId, { fromHistory: true });
    } else {
      if (psRouter) psRouter(null, null, { fromHistory: true, closeLightboxOnly: true });
      openWin(winId, { pushHash: false });
    }
  }

  function registerPsRouter(fn) {
    psRouter = fn;
  }

  function registerAiRouter(fn) {
    aiRouter = fn;
  }

  function getRoute() {
    return currentRoute;
  }

  window.XPWindowManager = {
    openWin,
    focusWin,
    minWin,
    toggleMax,
    closeWin,
    syncUI,
    setRoute,
    getRoute,
    registerPsRouter,
    registerAiRouter,
    syncRoute: handleHash
  };

  setupDragging();
  syncUI();
  // Defer initial handleHash until app.js registers the Ps sub-route handler
  window.addEventListener("hashchange", handleHash);
  window.addEventListener("popstate", handleHash);
})();
