/* ============================================================
   Khaled Mostafa — App Wiring (Menus, Content, Player, Resume)
   ============================================================ */

(function () {
  const data = window.PORTFOLIO_DATA;
  const wm = window.XPWindowManager;
  const desktop = document.getElementById("desktop");
  const startMenu = document.getElementById("startMenu");
  const startBtn = document.getElementById("startBtn");
  const ctxMenu = document.getElementById("ctxMenu");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Start Menu & Right-Click Context Menu ---------- */
  function closeCtx() {
    if (!ctxMenu) return;
    ctxMenu.classList.remove("open");
  }

  function toggleStart(force) {
    if (!startMenu || !startBtn) return;
    const next = typeof force === "boolean" ? force : !startMenu.classList.contains("open");
    if (next) closeCtx();
    startMenu.classList.toggle("open", next);
    startBtn.classList.toggle("open", next);
    startBtn.setAttribute("aria-expanded", next ? "true" : "false");
  }

  function openCtx(x, y) {
    if (!ctxMenu) return;
    toggleStart(false);
    ctxMenu.classList.add("open");
    const rect = ctxMenu.getBoundingClientRect();
    const taskbar = document.querySelector(".xp-taskbar");
    const tbH = taskbar ? taskbar.getBoundingClientRect().height : 38;
    const maxX = Math.max(6, window.innerWidth - rect.width - 6);
    const maxY = Math.max(6, window.innerHeight - rect.height - tbH - 6);
    ctxMenu.style.left = Math.min(Math.max(6, x), maxX) + "px";
    ctxMenu.style.top = Math.min(Math.max(6, y), maxY) + "px";
  }

  if (startBtn) {
    startBtn.addEventListener("click", () => toggleStart());
  }

  if (desktop) {
    desktop.addEventListener("contextmenu", (e) => {
      if (e.target.closest("input, textarea, [contenteditable]")) return;
      e.preventDefault();
      openCtx(e.clientX, e.clientY);
    });

    desktop.addEventListener("click", (e) => {
      if (!e.target.closest("#startMenu") && !e.target.closest("#startBtn")) toggleStart(false);
      if (!e.target.closest("#ctxMenu")) closeCtx();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (lightboxEl && !lightboxEl.hidden) {
      if (e.key === "Escape") { closeLightbox(); return; }
      if (e.key === "ArrowLeft") { stepLightbox(-1); return; }
      if (e.key === "ArrowRight") { stepLightbox(1); return; }
    }
    if (e.key === "Escape") {
      closeCtx();
      toggleStart(false);
    }
  });

  window.addEventListener("resize", closeCtx);

  /* ---------- Declarative click bindings ---------- */
  document.addEventListener("click", (e) => {
    const openBtn = e.target.closest("[data-open]");
    if (openBtn) {
      const targetWin = openBtn.getAttribute("data-open");
      const filter = openBtn.getAttribute("data-filter");
      wm.openWin(targetWin);
      if (filter && targetWin === "ps") applyProjectFilter(filter, { pushHash: false });
      toggleStart(false);
      closeCtx();
      return;
    }

    const actionBtn = e.target.closest("[data-win-action]");
    if (actionBtn) {
      e.stopPropagation();
      const act = actionBtn.getAttribute("data-win-action");
      const id = actionBtn.getAttribute("data-win-id");
      if (act === "min") wm.minWin(id);
      if (act === "max") wm.toggleMax(id);
      if (act === "close") wm.closeWin(id);
      return;
    }

    if (e.target.closest("[data-close-start]")) {
      toggleStart(false);
    }

    if (e.target.closest("[data-social-close]")) {
      toggleStart(false);
      closeCtx();
    }
  });

  /* ---------- Live System Tray Clock ---------- */
  function tickClock() {
    const clockEl = document.getElementById("clock");
    if (!clockEl) return;
    const d = new Date();
    let h = d.getHours();
    const m = String(d.getMinutes()).padStart(2, "0");
    const ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    clockEl.textContent = `${h}:${m} ${ap}`;
  }
  tickClock();
  setInterval(tickClock, 15000);

  /* ---------- Render Dynamic Data (easy editing via portfolio-data.js) ---------- */
  function renderProfile() {
    if (!data || !data.profile) return;
    const p = data.profile;

    const bioEl = document.getElementById("bioCopy");
    if (bioEl) {
      bioEl.innerHTML = p.bio.map((line) => `<p>${line}</p>`).join("");
    }

    const specEl = document.getElementById("specialtyTags");
    if (specEl) {
      specEl.innerHTML = p.specialties
        .map((s) => `<span class="tag-pill ${s.tone}">${s.label}</span>`)
        .join("");
    }

    const strengthEl = document.getElementById("strengthGrid");
    if (strengthEl) {
      strengthEl.innerHTML = p.strengths
        .map((s) => `<div class="strength-card"><strong>${s.title}</strong><span>${s.desc}</span></div>`)
        .join("");
    }

    document.querySelectorAll("[data-link='email']").forEach((el) => {
      el.setAttribute("href", "mailto:" + p.email);
    });
    document.querySelectorAll("[data-link='whatsapp']").forEach((el) => {
      el.setAttribute("href", p.whatsappHref);
    });
    document.querySelectorAll("[data-link='linkedin']").forEach((el) => {
      el.setAttribute("href", p.linkedinHref);
    });
    document.querySelectorAll("[data-link='instagram']").forEach((el) => {
      el.setAttribute("href", p.instagramHref);
    });
    document.querySelectorAll("[data-link='phone']").forEach((el) => {
      el.setAttribute("href", p.phoneHref);
    });
  }

  /* ---------- Projects Grid & Extra-Large Icon Gallery ---------- */
  const psCardsView = document.getElementById("psCardsView");
  const psGalleryView = document.getElementById("psGalleryView");
  const galleryBackBtn = document.getElementById("galleryBackBtn");
  const galleryTitle = document.getElementById("galleryTitle");
  const galleryCount = document.getElementById("galleryCount");
  const galleryGrid = document.getElementById("galleryGrid");
  const psContentEl = document.querySelector("#win-ps .xp-content");

  const lightboxEl = document.getElementById("xpLightbox");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCounter = document.getElementById("lightboxCounter");
  const lightboxCloseBtn = document.getElementById("lightboxCloseBtn");
  const lightboxPrevBtn = document.getElementById("lightboxPrevBtn");
  const lightboxNextBtn = document.getElementById("lightboxNextBtn");

  let activeGalleryItems = [];
  let activeGalleryLabel = "";
  let lightboxIndex = 0;
  let activeParentProject = null;
  let bpResizeObserver = null;
  const routeStack = [];

  function trackRoute(route, opts = {}) {
    if (opts.pushHash === false || opts.fromHistory) return;
    if (routeStack[routeStack.length - 1] !== route) {
      routeStack.push(route);
      if (routeStack.length > 40) routeStack.shift();
    }
    if (wm && typeof wm.setRoute === "function") wm.setRoute(route);
  }

  function disconnectBlueprintObserver() {
    if (bpResizeObserver) {
      bpResizeObserver.disconnect();
      bpResizeObserver = null;
    }
  }

  function closeProjectGallery(opts = {}) {
    if (!psCardsView || !psGalleryView) return;
    disconnectBlueprintObserver();
    activeParentProject = null;
    if (psContentEl) psContentEl.classList.remove("is-blueprint");
    psGalleryView.hidden = true;
    psCardsView.hidden = false;
    const activeChip = document.querySelector(".filter-chip.active");
    const filter = activeChip ? activeChip.getAttribute("data-filter-btn") : "all";
    const statusEl = document.getElementById("psStatus");
    if (statusEl && data && data.projects) {
      const count = filter === "all"
        ? data.projects.length
        : data.projects.filter((p) => p.category === filter).length;
      statusEl.textContent = `${count} project${count === 1 ? "" : "s"} shown`;
    }
    trackRoute("ps", opts);
  }

  function drawBlueprintArrows(rootEl = galleryGrid) {
    const board = rootEl && rootEl.querySelector(".bp-board");
    const svg = board && board.querySelector(".bp-arrows");
    if (!board || !svg) return;

    const nodes = Array.from(board.querySelectorAll("[data-bp-step]"))
      .sort((a, b) => Number(a.getAttribute("data-bp-step")) - Number(b.getAttribute("data-bp-step")));
    if (nodes.length < 2) { svg.innerHTML = ""; return; }

    const bRect = board.getBoundingClientRect();
    if (bRect.width === 0 || bRect.height === 0) return;

    svg.setAttribute("viewBox", `0 0 ${bRect.width} ${bRect.height}`);
    svg.setAttribute("width", String(bRect.width));
    svg.setAttribute("height", String(bRect.height));

    const defs = `
      <defs>
        <marker id="bpArrowHead" markerWidth="14" markerHeight="14" refX="10" refY="7" orient="auto" markerUnits="userSpaceOnUse">
          <path d="M2,2.2 L10.5,6.8 L2.6,11.6" fill="none" stroke="#1d2d44" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
        </marker>
      </defs>`;

    const paths = [];
    for (let i = 0; i < nodes.length - 1; i++) {
      // Connect image cluster directly to next image cluster
      const aEl = nodes[i].querySelector(".bp-media") || nodes[i];
      const bEl = nodes[i + 1].querySelector(".bp-media") || nodes[i + 1];
      const a = aEl.getBoundingClientRect();
      const b = bEl.getBoundingClientRect();

      const aL = a.left - bRect.left;
      const aR = a.right - bRect.left;
      const aT = a.top - bRect.top;
      const aB = a.bottom - bRect.top;
      const aCx = (aL + aR) / 2;
      const aCy = (aT + aB) / 2;

      const bL = b.left - bRect.left;
      const bR = b.right - bRect.left;
      const bT = b.top - bRect.top;
      const bB = b.bottom - bRect.top;
      const bCx = (bL + bR) / 2;
      const bCy = (bT + bB) / 2;

      const sameRow = Math.abs(aCy - bCy) < Math.min(a.height, b.height) * 0.65;
      let d = "";

      if (sameRow && bCx > aCx) {
        // Left -> Right gentle hand-drawn curve
        const sx = nodes[i].getBoundingClientRect().right - bRect.left + 8;
        const ex = bL - 10;
        const sy = Math.round(aCy);
        const ey = Math.round(bCy);
        const mx = Math.round((sx + ex) / 2);
        const my = Math.round((sy + ey) / 2) - 10;
        d = `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
      } else if (sameRow && bCx < aCx) {
        // Right -> Left gentle hand-drawn curve
        const sx = aL - 8;
        const ex = nodes[i + 1].getBoundingClientRect().right - bRect.left + 10;
        const sy = Math.round(aCy);
        const ey = Math.round(bCy);
        const mx = Math.round((sx + ex) / 2);
        const my = Math.round((sy + ey) / 2) + 10;
        d = `M ${sx} ${sy} Q ${mx} ${my} ${ex} ${ey}`;
      } else {
        // Downward slight organic S/C curve from one cluster to the next
        const sx = Math.round(aCx);
        const sy = aB + 10;
        const ex = Math.round(bCx);
        const ey = bT - 12;
        const wobble = (i % 2 === 0 ? 18 : -18);
        const midX = Math.round((sx + ex) / 2) + (Math.abs(sx - ex) < 16 ? wobble : 0);
        const midY = Math.round((sy + ey) / 2);
        d = `M ${sx} ${sy} Q ${midX} ${midY} ${ex} ${ey}`;
      }

      paths.push(`<path d="${d}" fill="none" stroke="#1d2d44" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" marker-end="url(#bpArrowHead)"/>`);
    }

    svg.innerHTML = defs + paths.join("");
  }

  function openProjectBlueprint(projectId, parentId = null, opts = {}) {
    if (!psCardsView || !psGalleryView || !galleryGrid || !data || !data.projects) return;
    let proj = null;
    let parent = null;
    if (parentId) {
      parent = data.projects.find((p) => p.id === parentId);
      proj = parent && Array.isArray(parent.collections)
        ? parent.collections.find((c) => c.id === projectId)
        : null;
    } else {
      proj = data.projects.find((p) => p.id === projectId);
    }
    if (!proj || !proj.blueprint || !Array.isArray(proj.blueprint.components)) return;

    disconnectBlueprintObserver();
    activeParentProject = parent;
    activeGalleryLabel = proj.title;

    const flatItems = [];
    const compHtml = proj.blueprint.components.map((comp, stepIdx) => {
      const thumbsHtml = comp.items.map((item) => {
        const idx = flatItems.length;
        flatItems.push({ src: item.src, title: `${comp.name} — ${item.title}` });
        return `
          <button class="bp-img-btn" type="button" data-gallery-idx="${idx}" aria-label="View ${item.title}">
            <img src="${item.src}" alt="${item.title}" loading="lazy">
          </button>`;
      }).join("");

      return `
        <div class="bp-node bp-step-${stepIdx + 1}" data-bp-step="${stepIdx}">
          <div class="bp-media ${comp.layout || "grid-2"}">
            ${thumbsHtml}
          </div>
          <span class="bp-side-label">${comp.name}</span>
        </div>`;
    }).join("");

    activeGalleryItems = flatItems;
    setGalleryCrumb(parent
      ? ["Selected Work", parent.title, proj.title]
      : ["Selected Work", proj.title]);
    if (galleryCount) galleryCount.textContent = proj.blueprint.totalLabel || `${flatItems.length} images`;

    galleryGrid.className = "bp-shell";
    galleryGrid.setAttribute("aria-label", `${proj.title} hand-drawn diagram`);
    galleryGrid.innerHTML = `
      <div class="bp-header">
        <span class="bp-sketch-title">${proj.blueprint.title || proj.title}</span>
        <span class="bp-legend">click any image to zoom</span>
      </div>
      <div class="bp-board">
        <svg class="bp-arrows" aria-hidden="true"></svg>
        <div class="bp-flow">
          ${compHtml}
        </div>
      </div>`;

    if (psContentEl) psContentEl.classList.add("is-blueprint");
    psCardsView.hidden = true;
    psGalleryView.hidden = false;
    if (psContentEl) psContentEl.scrollTop = 0;

    const statusEl = document.getElementById("psStatus");
    if (statusEl) {
      statusEl.textContent = `${proj.blueprint.components.length} components · ${flatItems.length} images`;
    }

    trackRoute(parent ? `ps/${parent.id}/${proj.id}` : `ps/${proj.id}`, opts);

    requestAnimationFrame(() => {
      drawBlueprintArrows();
      const board = galleryGrid.querySelector(".bp-board");
      if (board && typeof ResizeObserver !== "undefined") {
        bpResizeObserver = new ResizeObserver(() => requestAnimationFrame(drawBlueprintArrows));
        bpResizeObserver.observe(board);
      }
      board && board.querySelectorAll("img").forEach((img) => {
        if (!img.complete) img.addEventListener("load", () => requestAnimationFrame(drawBlueprintArrows), { once: true });
      });
    });
  }

  window.addEventListener("resize", () => {
    if (galleryGrid && galleryGrid.classList.contains("bp-shell")) {
      requestAnimationFrame(drawBlueprintArrows);
    }
  });

  function handleGalleryBack() {
    const parentRoute = (
      activeParentProject &&
      galleryGrid &&
      (galleryGrid.classList.contains("xp-icon-grid") || galleryGrid.classList.contains("bp-shell"))
    )
      ? `ps/${activeParentProject.id}`
      : "ps";

    // Use native history.back() when the previous history entry matches the parent route
    if (routeStack.length >= 2 && routeStack[routeStack.length - 2] === parentRoute) {
      routeStack.pop();
      try {
        history.back();
        return;
      } catch (e) { /* fall through */ }
    }

    if (parentRoute !== "ps" && activeParentProject) {
      openProjectCollections(activeParentProject.id);
    } else {
      closeProjectGallery();
    }
  }

  function setGalleryCrumb(parts) {
    const crumbEl = document.querySelector(".xp-gallery-crumb");
    if (!crumbEl) return;
    crumbEl.innerHTML = parts.map((text, idx) =>
      idx === parts.length - 1
        ? `<strong>${text}</strong>`
        : `<span>${text}</span><span aria-hidden="true">›</span>`
    ).join("");
  }

  function openProjectCollections(projectId, opts = {}) {
    if (!psCardsView || !psGalleryView || !galleryGrid || !data || !data.projects) return;
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj || !Array.isArray(proj.collections) || proj.collections.length === 0) return;

    disconnectBlueprintObserver();
    if (psContentEl) psContentEl.classList.remove("is-blueprint");
    activeParentProject = proj;
    activeGalleryItems = [];
    activeGalleryLabel = proj.title;

    setGalleryCrumb(["Selected Work", proj.title]);
    const isBlueprintGroup = proj.collections.every((c) => Boolean(c.blueprint));
    const unitLabel = isBlueprintGroup ? "projects" : "campaigns";
    if (galleryCount) galleryCount.textContent = `${proj.collections.length} ${unitLabel}`;

    galleryGrid.className = "proj-grid xp-collection-grid";
    galleryGrid.setAttribute("aria-label", `${proj.title} ${unitLabel}`);
    galleryGrid.innerHTML = proj.collections.map((col) => {
      const hasBp = Boolean(col.blueprint && Array.isArray(col.blueprint.components));
      const count = hasBp
        ? col.blueprint.components.reduce((sum, c) => sum + c.items.length, 0)
        : (Array.isArray(col.gallery) ? col.gallery.length : 0);
      const thumbClass = col.squareCover ? "proj-thumb is-square" : "proj-thumb";
      const imgPos = col.objectPosition ? ` style="object-position:${col.objectPosition}"` : "";
      const dataAttr = hasBp ? `data-collection-bp="${col.id}"` : `data-collection-id="${col.id}"`;
      const metaLeft = col.deliverables || `${count} Designs`;
      const metaRight = hasBp ? "Open →" : `Open ${count} →`;
      return `
        <article class="proj-card is-clickable" ${dataAttr} role="button" tabindex="0" aria-label="Open ${col.title} (${count} images)">
          <div class="${thumbClass}">
            <img src="${col.image}" alt="${col.title}"${imgPos} loading="lazy">
          </div>
          <div class="proj-body">
            <h3>${col.title}</h3>
            <p>${col.description || ""}</p>
            <div class="proj-meta"><span>${metaLeft}</span><span class="proj-open-hint">${metaRight}</span></div>
          </div>
        </article>`;
    }).join("");

    psCardsView.hidden = true;
    psGalleryView.hidden = false;
    if (psContentEl) psContentEl.scrollTop = 0;

    const statusEl = document.getElementById("psStatus");
    if (statusEl) {
      statusEl.textContent = `${proj.collections.length} ${unitLabel} · ${proj.title}`;
    }

    trackRoute(`ps/${proj.id}`, opts);
  }

  function openProjectGallery(projectId, parentId = null, opts = {}) {
    if (!psCardsView || !psGalleryView || !galleryGrid || !data || !data.projects) return;
    let proj = null;
    let parent = null;

    if (parentId) {
      parent = data.projects.find((p) => p.id === parentId);
      proj = parent && Array.isArray(parent.collections)
        ? parent.collections.find((c) => c.id === projectId)
        : null;
    } else {
      proj = data.projects.find((p) => p.id === projectId);
    }

    if (!proj || !Array.isArray(proj.gallery) || proj.gallery.length === 0) return;

    disconnectBlueprintObserver();
    if (psContentEl) psContentEl.classList.remove("is-blueprint");
    activeParentProject = parent;
    activeGalleryItems = proj.gallery;
    activeGalleryLabel = proj.title;

    setGalleryCrumb(parent
      ? ["Selected Work", parent.title, proj.title]
      : ["Selected Work", proj.title]);

    const unit = parent ? "design" : "poster";
    if (galleryCount) {
      galleryCount.textContent = `${proj.gallery.length} ${unit}${proj.gallery.length === 1 ? "" : "s"}`;
    }

    galleryGrid.className = "xp-icon-grid";
    galleryGrid.setAttribute("aria-label", `${proj.title} extra large icons`);
    galleryGrid.innerHTML = proj.gallery.map((item, idx) => `
      <button class="xp-icon-tile" type="button" data-gallery-idx="${idx}" aria-label="Open ${proj.title} — ${item.title}">
        <span class="xp-icon-frame">
          <img src="${item.src}" alt="${proj.title} — ${item.title}" loading="lazy">
        </span>
        <span class="xp-icon-label">${item.title}</span>
      </button>
    `).join("");

    psCardsView.hidden = true;
    psGalleryView.hidden = false;
    if (psContentEl) psContentEl.scrollTop = 0;

    const statusEl = document.getElementById("psStatus");
    if (statusEl) {
      statusEl.textContent = `${proj.gallery.length} ${unit}${proj.gallery.length === 1 ? "" : "s"} · ${proj.title}`;
    }

    trackRoute(parent ? `ps/${parent.id}/${proj.id}` : `ps/${proj.id}`, opts);
  }

  function renderLightbox() {
    if (!lightboxEl || !activeGalleryItems.length) return;
    const item = activeGalleryItems[lightboxIndex];
    if (lightboxImg) {
      lightboxImg.src = item.src;
      lightboxImg.alt = `${activeGalleryLabel} — ${item.title}`;
    }
    if (lightboxTitle) lightboxTitle.textContent = `${activeGalleryLabel} — ${item.title}`;
    if (lightboxCounter) lightboxCounter.textContent = `${lightboxIndex + 1} / ${activeGalleryItems.length}`;
  }

  function openLightbox(idx) {
    if (!lightboxEl || !activeGalleryItems.length) return;
    lightboxIndex = (idx + activeGalleryItems.length) % activeGalleryItems.length;
    renderLightbox();
    lightboxEl.hidden = false;
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightboxEl) return;
    lightboxEl.hidden = true;
    if (lightboxImg) lightboxImg.src = "";
  }

  function stepLightbox(delta) {
    if (!activeGalleryItems.length) return;
    lightboxIndex = (lightboxIndex + delta + activeGalleryItems.length) % activeGalleryItems.length;
    renderLightbox();
  }

  if (galleryBackBtn) galleryBackBtn.addEventListener("click", handleGalleryBack);
  if (galleryGrid) {
    galleryGrid.addEventListener("click", (e) => {
      const colBp = e.target.closest("[data-collection-bp]");
      if (colBp && activeParentProject) {
        openProjectBlueprint(colBp.getAttribute("data-collection-bp"), activeParentProject.id);
        return;
      }
      const colCard = e.target.closest("[data-collection-id]");
      if (colCard && activeParentProject) {
        openProjectGallery(colCard.getAttribute("data-collection-id"), activeParentProject.id);
        return;
      }
      const tile = e.target.closest("[data-gallery-idx]");
      if (!tile) return;
      openLightbox(Number(tile.getAttribute("data-gallery-idx")));
    });
    galleryGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const colBp = e.target.closest("[data-collection-bp]");
      if (colBp && activeParentProject) {
        e.preventDefault();
        openProjectBlueprint(colBp.getAttribute("data-collection-bp"), activeParentProject.id);
        return;
      }
      const colCard = e.target.closest("[data-collection-id]");
      if (!colCard || !activeParentProject) return;
      e.preventDefault();
      openProjectGallery(colCard.getAttribute("data-collection-id"), activeParentProject.id);
    });
  }
  if (lightboxCloseBtn) lightboxCloseBtn.addEventListener("click", closeLightbox);
  if (lightboxPrevBtn) lightboxPrevBtn.addEventListener("click", () => stepLightbox(-1));
  if (lightboxNextBtn) lightboxNextBtn.addEventListener("click", () => stepLightbox(1));
  if (lightboxEl) {
    lightboxEl.addEventListener("click", (e) => {
      if (e.target === lightboxEl) closeLightbox();
    });
  }

  function openProjectBeforeAfter(projectId, opts = {}) {
    if (!psCardsView || !psGalleryView || !galleryGrid || !data || !data.projects) return;
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj || !Array.isArray(proj.beforeAfter) || proj.beforeAfter.length === 0) return;

    disconnectBlueprintObserver();
    if (psContentEl) psContentEl.classList.remove("is-blueprint");
    activeParentProject = null;
    activeGalleryLabel = proj.title;

    const flatItems = [];
    const rowsHtml = proj.beforeAfter.map((pair, pairIdx) => {
      const beforeIdx = flatItems.length;
      flatItems.push({ src: pair.before, title: `${pair.title} (Before)` });
      const afterIdx = flatItems.length;
      flatItems.push({ src: pair.after, title: `${pair.title} (After)` });

      return `
        <article class="ba-row">
          <div class="ba-title-row">
            <span class="ba-num">${String(pairIdx + 1).padStart(2, "0")}</span>
            <h3>${pair.title}</h3>
          </div>
          <div class="ba-pair">
            <button class="ba-card" type="button" data-gallery-idx="${beforeIdx}" aria-label="View ${pair.title} before image">
              <span class="ba-badge">Before</span>
              <span class="ba-frame"><img src="${pair.before}" alt="${pair.title} — Before" loading="lazy"></span>
            </button>
            <div class="ba-arrow" aria-hidden="true">
              <svg class="ba-arrow-h" width="54" height="24" viewBox="0 0 54 24" fill="none">
                <path d="M3 13 C 16 8, 34 8, 49 12" stroke="#1d2d44" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M40 6 L50 12 L41 18" stroke="#1d2d44" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <svg class="ba-arrow-v" width="24" height="40" viewBox="0 0 24 40" fill="none">
                <path d="M12 3 C 15 14, 15 24, 12 35" stroke="#1d2d44" stroke-width="2.4" stroke-linecap="round"/>
                <path d="M6 27 L12 36 L18 27" stroke="#1d2d44" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </div>
            <button class="ba-card is-after" type="button" data-gallery-idx="${afterIdx}" aria-label="View ${pair.title} after image">
              <span class="ba-badge is-after">After</span>
              <span class="ba-frame"><img src="${pair.after}" alt="${pair.title} — After" loading="lazy"></span>
            </button>
          </div>
        </article>`;
    }).join("");

    activeGalleryItems = flatItems;
    setGalleryCrumb(["Selected Work", proj.title]);
    if (galleryCount) galleryCount.textContent = `${proj.beforeAfter.length} pairs`;

    galleryGrid.className = "ba-list";
    galleryGrid.setAttribute("aria-label", `${proj.title} before and after comparisons`);
    galleryGrid.innerHTML = rowsHtml;

    psCardsView.hidden = true;
    psGalleryView.hidden = false;
    if (psContentEl) psContentEl.scrollTop = 0;

    const statusEl = document.getElementById("psStatus");
    if (statusEl) {
      statusEl.textContent = `${proj.beforeAfter.length} before & after pairs · ${proj.title}`;
    }

    trackRoute(`ps/${proj.id}`, opts);
  }

  function renderProjects(filter = "all") {
    const grid = document.getElementById("projectGrid");
    if (!grid || !data || !data.projects) return;

    const items = filter === "all"
      ? data.projects
      : data.projects.filter((p) => p.category === filter);

    grid.innerHTML = items.map((proj) => {
      const hasGallery = Array.isArray(proj.gallery) && proj.gallery.length > 0;
      const hasCollections = Array.isArray(proj.collections) && proj.collections.length > 0;
      const hasBlueprint = Boolean(proj.blueprint && Array.isArray(proj.blueprint.components));
      const hasBeforeAfter = Array.isArray(proj.beforeAfter) && proj.beforeAfter.length > 0;
      const isInteractive = hasGallery || hasCollections || hasBlueprint || hasBeforeAfter;
      const imgPos = proj.objectPosition ? ` style="object-position:${proj.objectPosition}"` : "";
      const thumbInner = proj.image
        ? `<img src="${proj.image}" alt="${proj.title}"${imgPos} loading="lazy">`
        : `<span class="thumb-cat">${proj.eyebrow}</span><span class="thumb-title">${proj.thumbTitle}</span>`;

      let cardAttrs = "";
      let metaRight = "";
      if (hasBeforeAfter) {
        cardAttrs = ` data-open-ba="${proj.id}" role="button" tabindex="0" aria-label="Open ${proj.title} (${proj.beforeAfter.length} before and after pairs)"`;
        metaRight = `<span class="proj-open-hint">Open ${proj.beforeAfter.length} →</span>`;
      } else if (hasBlueprint) {
        const compCount = proj.blueprint.components.length;
        cardAttrs = ` data-open-blueprint="${proj.id}" role="button" tabindex="0" aria-label="Open ${proj.title} blueprint (${compCount} components)"`;
        metaRight = `<span class="proj-open-hint">Blueprint →</span>`;
      } else if (hasCollections) {
        cardAttrs = ` data-open-collections="${proj.id}" role="button" tabindex="0" aria-label="Open ${proj.title} (${proj.collections.length} campaigns)"`;
        metaRight = `<span class="proj-open-hint">Open ${proj.collections.length} →</span>`;
      } else if (hasGallery) {
        cardAttrs = ` data-gallery-id="${proj.id}" role="button" tabindex="0" aria-label="Open ${proj.title} gallery (${proj.gallery.length} posters)"`;
        metaRight = `<span class="proj-open-hint">Open ${proj.gallery.length} →</span>`;
      }

      return `
        <article class="proj-card${isInteractive ? " is-clickable" : ""}" data-category="${proj.category}"${cardAttrs}>
          <div class="proj-thumb ${proj.theme}">
            ${thumbInner}
          </div>
          <div class="proj-body">
            <h3>${proj.title}</h3>
            <p>${proj.description}</p>
            <div class="proj-meta"><span>${proj.deliverables}</span>${metaRight}</div>
          </div>
        </article>`;
    }).join("");

    const statusEl = document.getElementById("psStatus");
    if (statusEl) {
      statusEl.textContent = `${items.length} project${items.length === 1 ? "" : "s"} shown`;
    }
  }

  const projectGridEl = document.getElementById("projectGrid");
  if (projectGridEl) {
    projectGridEl.addEventListener("click", (e) => {
      const baCard = e.target.closest("[data-open-ba]");
      if (baCard) { openProjectBeforeAfter(baCard.getAttribute("data-open-ba")); return; }
      const bpCard = e.target.closest("[data-open-blueprint]");
      if (bpCard) { openProjectBlueprint(bpCard.getAttribute("data-open-blueprint")); return; }
      const colCard = e.target.closest("[data-open-collections]");
      if (colCard) { openProjectCollections(colCard.getAttribute("data-open-collections")); return; }
      const card = e.target.closest("[data-gallery-id]");
      if (card) openProjectGallery(card.getAttribute("data-gallery-id"));
    });
    projectGridEl.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const baCard = e.target.closest("[data-open-ba]");
      if (baCard) { e.preventDefault(); openProjectBeforeAfter(baCard.getAttribute("data-open-ba")); return; }
      const bpCard = e.target.closest("[data-open-blueprint]");
      if (bpCard) { e.preventDefault(); openProjectBlueprint(bpCard.getAttribute("data-open-blueprint")); return; }
      const colCard = e.target.closest("[data-open-collections]");
      if (colCard) { e.preventDefault(); openProjectCollections(colCard.getAttribute("data-open-collections")); return; }
      const card = e.target.closest("[data-gallery-id]");
      if (!card) return;
      e.preventDefault();
      openProjectGallery(card.getAttribute("data-gallery-id"));
    });
  }

  function applyProjectFilter(filter, opts = {}) {
    closeProjectGallery({ pushHash: opts.pushHash !== false });
    document.querySelectorAll(".filter-chip").forEach((chip) => {
      const active = chip.getAttribute("data-filter-btn") === filter;
      chip.classList.toggle("active", active);
      chip.setAttribute("aria-pressed", active ? "true" : "false");
    });
    renderProjects(filter);
  }

  document.querySelectorAll(".filter-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      applyProjectFilter(chip.getAttribute("data-filter-btn"));
    });
  });

  /* ---------- Brand Identity (Ai) Window — 2 Projects + Graph Paper Sketches ---------- */
  const aiContentEl = document.getElementById("aiContent");
  const aiCardsView = document.getElementById("aiCardsView");
  const aiSketchView = document.getElementById("aiSketchView");
  const aiProjectGrid = document.getElementById("aiProjectGrid");
  const aiBackBtn = document.getElementById("aiBackBtn");
  const aiCrumb = document.getElementById("aiCrumb");
  const aiCount = document.getElementById("aiCount");
  const aiSketchContainer = document.getElementById("aiSketchContainer");
  const aiStatus = document.getElementById("aiStatus");
  let aiResizeObserver = null;

  function disconnectAiObserver() {
    if (aiResizeObserver) {
      aiResizeObserver.disconnect();
      aiResizeObserver = null;
    }
  }

  function renderAiProjects() {
    if (!aiProjectGrid || !data || !Array.isArray(data.brandProjects)) return;
    aiProjectGrid.innerHTML = data.brandProjects.map((proj) => `
      <article class="proj-card is-clickable" data-ai-project="${proj.id}" role="button" tabindex="0" aria-label="Open ${proj.title} brand identity">
        <div class="proj-thumb">
          <img src="${proj.image}" alt="${proj.title}" loading="lazy">
        </div>
        <div class="proj-body">
          <h3>${proj.title}</h3>
          <p>${proj.description || ""}</p>
          <div class="proj-meta"><span>${proj.deliverables}</span><span class="proj-open-hint">Open →</span></div>
        </div>
      </article>
    `).join("");
    if (aiStatus) {
      aiStatus.textContent = `${data.brandProjects.length} projects shown`;
    }
  }

  function closeAiSketch(opts = {}) {
    if (!aiCardsView || !aiSketchView) return;
    disconnectAiObserver();
    if (aiContentEl) aiContentEl.classList.remove("is-blueprint");
    aiSketchView.hidden = true;
    aiCardsView.hidden = false;
    if (aiStatus && data && Array.isArray(data.brandProjects)) {
      aiStatus.textContent = `${data.brandProjects.length} projects shown`;
    }
    trackRoute("ai", opts);
  }

  function openAiSketch(projectId, opts = {}) {
    if (!aiCardsView || !aiSketchView || !aiSketchContainer || !data || !Array.isArray(data.brandProjects)) return;
    const proj = data.brandProjects.find((p) => p.id === projectId);
    if (!proj || !proj.blueprint || !Array.isArray(proj.blueprint.components)) return;

    disconnectAiObserver();
    activeGalleryLabel = proj.title;

    const flatItems = [];
    const compHtml = proj.blueprint.components.map((comp, stepIdx) => {
      const thumbsHtml = comp.items.map((item) => {
        const idx = flatItems.length;
        flatItems.push({ src: item.src, title: `${comp.name} — ${item.title}` });
        return `
          <button class="bp-img-btn" type="button" data-gallery-idx="${idx}" aria-label="View ${item.title}">
            <img src="${item.src}" alt="${item.title}" loading="lazy">
          </button>`;
      }).join("");

      return `
        <div class="bp-node bp-step-${stepIdx + 1}" data-bp-step="${stepIdx}">
          <div class="bp-media ${comp.layout || "grid-2"}">
            ${thumbsHtml}
          </div>
          <span class="bp-side-label">${comp.name}</span>
        </div>`;
    }).join("");

    activeGalleryItems = flatItems;
    if (aiCrumb) {
      aiCrumb.innerHTML = `<span>Brand Identity</span><span aria-hidden="true">›</span><strong>${proj.title}</strong>`;
    }
    if (aiCount) aiCount.textContent = proj.blueprint.totalLabel || `${flatItems.length} images`;

    aiSketchContainer.className = "bp-shell";
    aiSketchContainer.setAttribute("aria-label", `${proj.title} hand-drawn diagram`);
    aiSketchContainer.innerHTML = `
      <div class="bp-header">
        <span class="bp-sketch-title">${proj.blueprint.title || proj.title}</span>
        <span class="bp-legend">click any image to zoom</span>
      </div>
      <div class="bp-board">
        <svg class="bp-arrows" aria-hidden="true"></svg>
        <div class="bp-flow">
          ${compHtml}
        </div>
      </div>`;

    if (aiContentEl) aiContentEl.classList.add("is-blueprint");
    aiCardsView.hidden = true;
    aiSketchView.hidden = false;
    if (aiContentEl) aiContentEl.scrollTop = 0;

    if (aiStatus) {
      aiStatus.textContent = `${proj.blueprint.components.length} components · ${flatItems.length} images`;
    }

    trackRoute(`ai/${proj.id}`, opts);

    requestAnimationFrame(() => {
      drawBlueprintArrows(aiSketchContainer);
      const board = aiSketchContainer.querySelector(".bp-board");
      if (board && typeof ResizeObserver !== "undefined") {
        aiResizeObserver = new ResizeObserver(() => requestAnimationFrame(() => drawBlueprintArrows(aiSketchContainer)));
        aiResizeObserver.observe(board);
      }
      board && board.querySelectorAll("img").forEach((img) => {
        if (!img.complete) img.addEventListener("load", () => requestAnimationFrame(() => drawBlueprintArrows(aiSketchContainer)), { once: true });
      });
    });
  }

  if (aiProjectGrid) {
    aiProjectGrid.addEventListener("click", (e) => {
      const card = e.target.closest("[data-ai-project]");
      if (card) openAiSketch(card.getAttribute("data-ai-project"));
    });
    aiProjectGrid.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.key !== " ") return;
      const card = e.target.closest("[data-ai-project]");
      if (!card) return;
      e.preventDefault();
      openAiSketch(card.getAttribute("data-ai-project"));
    });
  }

  if (aiSketchContainer) {
    aiSketchContainer.addEventListener("click", (e) => {
      const tile = e.target.closest("[data-gallery-idx]");
      if (tile) openLightbox(Number(tile.getAttribute("data-gallery-idx")));
    });
  }

  if (aiBackBtn) {
    aiBackBtn.addEventListener("click", () => {
      if (routeStack.length >= 2 && routeStack[routeStack.length - 2] === "ai") {
        routeStack.pop();
        try { history.back(); return; } catch (e) { /* fall through */ }
      }
      closeAiSketch();
    });
  }

  window.addEventListener("resize", () => {
    if (aiSketchContainer && aiSketchContainer.classList.contains("bp-shell") && aiSketchView && !aiSketchView.hidden) {
      requestAnimationFrame(() => drawBlueprintArrows(aiSketchContainer));
    }
  });

  function renderIdentity() {
    renderAiProjects();
  }

  /* ---------- Motion Preview Player ---------- */
  const playBtn = document.getElementById("playBtn");
  const motionScreen = document.getElementById("motionScreen");
  const scrubFill = document.getElementById("scrubFill");
  const tcNow = document.getElementById("tcNow");
  let playing = false;
  let elapsed = 0;
  let playTimer = null;
  const DURATION = 12;

  function renderPlayer() {
    if (!playBtn || !motionScreen || !scrubFill || !tcNow) return;
    scrubFill.style.width = (elapsed / DURATION) * 100 + "%";
    tcNow.textContent = "0:" + String(elapsed).padStart(2, "0");
    playBtn.textContent = playing ? "❚❚" : "▶";
    playBtn.setAttribute("aria-label", playing ? "Pause motion preview" : "Play motion preview");
    motionScreen.classList.toggle("playing", playing && !reducedMotion);
  }

  if (playBtn) {
    playBtn.addEventListener("click", () => {
      playing = !playing;
      if (playing) {
        if (elapsed >= DURATION) elapsed = 0;
        playTimer = setInterval(() => {
          elapsed++;
          if (elapsed >= DURATION) {
            elapsed = DURATION;
            playing = false;
            clearInterval(playTimer);
          }
          renderPlayer();
        }, 1000);
      } else {
        clearInterval(playTimer);
      }
      renderPlayer();
    });
  }

  /* ---------- Resume Zoom, Print & Copy Email ---------- */
  let zoom = 100;
  const zoomPct = document.getElementById("zoomPct");
  const resumePaper = document.getElementById("resumePaper");
  const zoomInBtn = document.getElementById("zoomInBtn");
  const zoomOutBtn = document.getElementById("zoomOutBtn");
  const printBtn = document.getElementById("printResumeBtn");
  const copyBtn = document.getElementById("copyEmailBtn");

  function renderZoom() {
    if (!zoomPct || !resumePaper) return;
    zoomPct.textContent = zoom + "%";
    resumePaper.style.setProperty("--doc", (13.5 * zoom / 100) + "px");
  }

  if (zoomInBtn) zoomInBtn.addEventListener("click", () => { zoom = Math.min(140, zoom + 10); renderZoom(); });
  if (zoomOutBtn) zoomOutBtn.addEventListener("click", () => { zoom = Math.max(80, zoom - 10); renderZoom(); });
  if (printBtn) printBtn.addEventListener("click", () => window.print());

  if (copyBtn && data && data.profile) {
    copyBtn.addEventListener("click", () => {
      const email = data.profile.email;
      const done = () => {
        copyBtn.textContent = "Copied ✓";
        setTimeout(() => { copyBtn.textContent = "Copy email"; }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, done);
      } else {
        const ta = document.createElement("textarea");
        ta.value = email;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  }

  renderProfile();
  renderProjects("all");
  renderIdentity();
  renderPlayer();

  // Connect browser Back/Forward arrows to every sub-view inside Ps
  if (wm && typeof wm.registerPsRouter === "function") {
    wm.registerPsRouter((subId, childId, opts = {}) => {
      if (lightboxEl && !lightboxEl.hidden) closeLightbox();
      if (opts.closeLightboxOnly) return;

      if (!subId) {
        closeProjectGallery({ fromHistory: true });
        return;
      }

      const proj = data && data.projects ? data.projects.find((p) => p.id === subId) : null;
      if (!proj) {
        closeProjectGallery({ fromHistory: true });
        return;
      }

      if (childId && Array.isArray(proj.collections)) {
        const col = proj.collections.find((c) => c.id === childId);
        if (col && col.blueprint) {
          openProjectBlueprint(childId, subId, { fromHistory: true });
          return;
        }
        if (col && Array.isArray(col.gallery)) {
          openProjectGallery(childId, subId, { fromHistory: true });
          return;
        }
      }

      if (Array.isArray(proj.beforeAfter) && proj.beforeAfter.length) {
        openProjectBeforeAfter(subId, { fromHistory: true });
      } else if (Array.isArray(proj.collections) && proj.collections.length) {
        openProjectCollections(subId, { fromHistory: true });
      } else if (proj.blueprint) {
        openProjectBlueprint(subId, null, { fromHistory: true });
      } else if (Array.isArray(proj.gallery) && proj.gallery.length) {
        openProjectGallery(subId, null, { fromHistory: true });
      }
    });
    if (typeof wm.registerAiRouter === "function") {
      wm.registerAiRouter((subId, opts = {}) => {
        if (lightboxEl && !lightboxEl.hidden) closeLightbox();
        if (!subId) {
          closeAiSketch({ fromHistory: true });
          return;
        }
        openAiSketch(subId, { fromHistory: true });
      });
    }
    wm.syncRoute();
  }
})();
