/* ==========================================================================
   Ardy Petshop — Single-Page Application Logic
   Pure Vanilla JS · Zero External Libraries · Works on file:// & GitHub Pages
   ========================================================================== */

(function () {
  "use strict";

  const DATA = window.ARDY_DATA;
  const ICONS = window.ARDY_ICONS;

  const VALID_VIEWS = ["home", "product", "employee", "contact", "about"];

  const state = {
    view: "home",
    category: "all",
    employeeTab: "managers",
    selectedBranchId: DATA.branches[0].id
  };

  let toastTimer = null;

  function $(sel, root = document) {
    return root.querySelector(sel);
  }

  function $$(sel, root = document) {
    return Array.from(root.querySelectorAll(sel));
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getBranchById(id) {
    return DATA.branches.find((b) => b.id === id) || DATA.branches[0];
  }

  function buildWhatsAppUrl(branch, text) {
    const cleanPhone = String(branch.whatsapp || "").replace(/[^\d]/g, "");
    const encoded = encodeURIComponent(text);
    return `https://wa.me/${cleanPhone}?text=${encoded}`;
  }

  /* ------------------------------------------------------------------------
     Icons & Operating Status
     ------------------------------------------------------------------------ */
  function hydrateIcons() {
    const logoEl = $("#brand-logo");
    if (logoEl) logoEl.innerHTML = ICONS.logoPaw;

    const aboutEmblem = $("#about-emblem");
    if (aboutEmblem) aboutEmblem.innerHTML = ICONS.logoPaw;

    const heroVisual = $("#hero-illustration");
    if (heroVisual) heroVisual.innerHTML = ICONS.heroPets;

    $$("[data-icon]").forEach((el) => {
      const key = el.getAttribute("data-icon");
      if (ICONS[key]) el.innerHTML = ICONS[key];
    });
  }

  function updateStoreStatus() {
    const now = new Date();
    const hour = now.getHours();
    const isOpen = hour >= DATA.brand.openHour && hour < DATA.brand.closeHour;
    const statusPill = $("#hours-status");
    if (!statusPill) return;

    const dot = $(".status-dot", statusPill);
    const full = $(".hours-full", statusPill);
    const short = $(".hours-short", statusPill);

    if (dot) dot.classList.toggle("is-closed", !isOpen);
    if (full) {
      full.textContent = isOpen
        ? `Open Now · ${DATA.brand.hoursLabel}`
        : `Daily ${DATA.brand.hoursLabel}`;
    }
    if (short) short.textContent = DATA.brand.hoursLabel;
  }

  /* ------------------------------------------------------------------------
     Navigation & Hash Routing
     ------------------------------------------------------------------------ */
  function setView(viewName, options = {}) {
    const next = VALID_VIEWS.includes(viewName) ? viewName : "home";
    state.view = next;

    $$(".view").forEach((sec) => {
      const active = sec.getAttribute("data-view") === next;
      sec.hidden = !active;
      sec.classList.toggle("is-active", active);
    });

    $$(".nav-btn, .mnav-btn").forEach((btn) => {
      const active = btn.getAttribute("data-nav") === next;
      btn.classList.toggle("is-active", active);
      if (active) {
        btn.setAttribute("aria-current", "page");
      } else {
        btn.removeAttribute("aria-current");
      }
    });

    // Reset product scroll cleanly when switching back
    if (next === "product") {
      const ps = $("#product-scroll");
      if (ps) ps.scrollTop = 0;
    }

    if (options.updateHash !== false) {
      try {
        history.replaceState(null, "", `#${next}`);
      } catch (_) {
        // Ignore on restricted contexts
      }
    }
  }

  /* ------------------------------------------------------------------------
     Render HOME
     ------------------------------------------------------------------------ */
  function renderHome() {
    const statsEl = $("#home-stats");
    if (statsEl) {
      statsEl.innerHTML = DATA.stats
        .map(
          (s) => `
          <div class="stat-card">
            <span class="stat-value">${escapeHtml(s.value)}</span>
            <span class="stat-label">${escapeHtml(s.label)}</span>
          </div>`
        )
        .join("");
    }

    const branchesEl = $("#home-branches");
    if (branchesEl) {
      branchesEl.innerHTML = DATA.branches
        .map(
          (b, idx) => `
          <button type="button" class="branch-quick-btn" data-jump-branch="${escapeHtml(b.id)}">
            <span class="branch-quick-tag">Branch ${idx + 1}</span>
            <span class="branch-quick-name">${escapeHtml(b.shortName)}</span>
            <span class="branch-quick-lead">${escapeHtml(b.manager)}</span>
          </button>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Render PRODUCT
     ------------------------------------------------------------------------ */
  function renderProductFilters() {
    const bar = $("#product-filters");
    if (!bar) return;

    bar.innerHTML = DATA.categories
      .map((cat) => {
        const active = cat.id === state.category;
        return `
          <button
            type="button"
            class="filter-chip ${active ? "is-active" : ""}"
            data-cat="${escapeHtml(cat.id)}"
            role="tab"
            aria-selected="${active ? "true" : "false"}"
          >
            ${escapeHtml(cat.label)}
          </button>`;
      })
      .join("");
  }

  function renderProducts() {
    const grid = $("#product-grid");
    const countEl = $("#product-count");
    if (!grid) return;

    const list =
      state.category === "all"
        ? DATA.products
        : DATA.products.filter((p) => p.category === state.category);

    if (countEl) {
      countEl.textContent = `${list.length} ${list.length === 1 ? "Item" : "Items"}`;
    }

    grid.innerHTML = list
      .map(
        (p) => `
        <button type="button" class="product-card" data-product-id="${escapeHtml(p.id)}">
          <span class="product-art ${escapeHtml(p.tone)}" aria-hidden="true">
            ${ICONS[p.icon] || ""}
          </span>
          <span class="product-meta">
            <span class="product-cat">${escapeHtml(p.categoryLabel)}</span>
            <span class="product-pet">${escapeHtml(p.pet)}</span>
          </span>
          <span class="product-title">${escapeHtml(p.title)}</span>
          <span class="product-desc">${escapeHtml(p.shortDesc)}</span>
          <span class="product-foot">
            <span class="pack-pill">${escapeHtml(p.pack)}</span>
            <span class="card-arrow" aria-hidden="true">&rarr;</span>
          </span>
        </button>`
      )
      .join("");

    const ps = $("#product-scroll");
    if (ps) ps.scrollTop = 0;
  }

  /* ------------------------------------------------------------------------
     Render EMPLOYEE
     ------------------------------------------------------------------------ */
  function renderEmployees() {
    const mgrGrid = $("#managers-grid");
    if (mgrGrid) {
      mgrGrid.innerHTML = DATA.branches
        .map(
          (b) => `
          <button type="button" class="manager-card" data-manager-branch="${escapeHtml(b.id)}">
            <span class="avatar-circle avatar-manager" aria-hidden="true">${escapeHtml(b.managerInitials)}</span>
            <span class="manager-info">
              <span class="role-kicker">Store Manager</span>
              <span class="manager-name">${escapeHtml(b.manager)}</span>
              <span class="manager-branch">${escapeHtml(b.name)}</span>
            </span>
          </button>`
        )
        .join("");
    }

    const crewGrid = $("#crew-grid");
    if (crewGrid) {
      crewGrid.innerHTML = DATA.crew
        .map(
          (c) => `
          <button type="button" class="crew-card" data-crew-name="${escapeHtml(c.name)}">
            <span class="crew-top">
              <span class="avatar-circle avatar-crew ${escapeHtml(c.tone)}" aria-hidden="true">${escapeHtml(c.initials)}</span>
              <span class="crew-tag">Rotation</span>
            </span>
            <span class="crew-name">${escapeHtml(c.name)}</span>
            <span class="crew-role">Crew · All Branches</span>
          </button>`
        )
        .join("");
    }
  }

  function setEmployeeTab(tab) {
    state.employeeTab = tab === "crew" ? "crew" : "managers";
    const stage = $("#employee-stage");
    if (stage) stage.setAttribute("data-active-emp", state.employeeTab);

    $$("[data-emp-tab]").forEach((btn) => {
      const active = btn.getAttribute("data-emp-tab") === state.employeeTab;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  /* ------------------------------------------------------------------------
     Render CONTACT
     ------------------------------------------------------------------------ */
  function createBranchCardHtml(b, isSelected) {
    const waUrl = buildWhatsAppUrl(
      b,
      `Halo ${b.name}, saya ingin menanyakan ketersediaan produk.`
    );
    return `
      <article class="branch-card ${isSelected ? "is-selected" : ""}" data-select-branch="${escapeHtml(b.id)}">
        <div class="branch-card-info">
          <h3 class="branch-card-title">${escapeHtml(b.name)}</h3>
          <div class="branch-card-meta">
            <span>Lead: <strong>${escapeHtml(b.manager)}</strong></span>
            <span>Daily ${escapeHtml(b.hours)}</span>
          </div>
          <p class="branch-card-addr">${escapeHtml(b.address)}</p>
        </div>
        <div class="branch-card-actions">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="wa-btn">
            ${ICONS.whatsapp}
            <span>WhatsApp</span>
          </a>
          <span class="wa-phone-text">${escapeHtml(b.phoneDisplay)}</span>
          ${b.isDemoContact ? `<span class="demo-tag">Demo number</span>` : ""}
        </div>
      </article>`;
  }

  function renderContact() {
    const selected = getBranchById(state.selectedBranchId);

    // Mobile branch switcher pills
    const tabsEl = $("#contact-branch-tabs");
    if (tabsEl) {
      tabsEl.innerHTML = DATA.branches
        .map(
          (b) => `
          <button
            type="button"
            class="branch-tab-btn ${b.id === selected.id ? "is-active" : ""}"
            data-pick-branch="${escapeHtml(b.id)}"
            role="tab"
            aria-selected="${b.id === selected.id ? "true" : "false"}"
          >
            ${escapeHtml(b.shortName)}
          </button>`
        )
        .join("");
    }

    // Desktop/Tablet stacked cards
    const deskEl = $("#contact-branch-cards");
    if (deskEl) {
      deskEl.innerHTML = DATA.branches
        .map((b) => createBranchCardHtml(b, b.id === selected.id))
        .join("");
    }

    // Mobile active card
    const mobEl = $("#contact-branch-active");
    if (mobEl) {
      mobEl.innerHTML = createBranchCardHtml(selected, true);
    }

    // Sync form dropdown
    const selectEl = $("#input-branch");
    if (selectEl) {
      if (!selectEl.options.length) {
        selectEl.innerHTML = DATA.branches
          .map(
            (b) =>
              `<option value="${escapeHtml(b.id)}">${escapeHtml(b.name)}</option>`
          )
          .join("");
      }
      selectEl.value = selected.id;
    }
  }

  /* ------------------------------------------------------------------------
     Render ABOUT
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const pillarsEl = $("#about-pillars");
    if (pillarsEl) {
      pillarsEl.innerHTML = DATA.pillars
        .map(
          (p) => `
          <article class="pillar-card">
            <span class="pillar-ico" style="background:${p.bg};color:${p.color};" aria-hidden="true">
              ${ICONS[p.icon] || ""}
            </span>
            <h3 class="pillar-title">${escapeHtml(p.title)}</h3>
            <p class="pillar-desc">${escapeHtml(p.desc)}</p>
          </article>`
        )
        .join("");
    }

    const listEl = $("#about-branches-list");
    if (listEl) {
      listEl.innerHTML = DATA.branches
        .map(
          (b) => `
          <div class="mini-branch">
            <div class="mini-branch-name">${escapeHtml(b.shortName)}</div>
            <div class="mini-branch-mgr">${escapeHtml(b.manager)}</div>
          </div>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     Modal & Toast
     ------------------------------------------------------------------------ */
  function openModal(html) {
    const backdrop = $("#modal-backdrop");
    const content = $("#modal-content");
    if (!backdrop || !content) return;

    content.innerHTML = html;
    backdrop.hidden = false;
    const closeBtn = $("#modal-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    const backdrop = $("#modal-backdrop");
    if (backdrop) backdrop.hidden = true;
  }

  function openProductModal(productId) {
    const p = DATA.products.find((item) => item.id === productId);
    if (!p) return;

    const branchButtons = DATA.branches
      .map((b) => {
        const waUrl = buildWhatsAppUrl(
          b,
          `Halo ${b.name}, apakah ${p.title} (${p.pack}) tersedia?`
        );
        return `
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary btn-block" style="justify-content:space-between;padding:10px 14px;border-radius:12px;">
            <span style="font-size:0.84rem;">${escapeHtml(b.name)}</span>
            <span style="display:inline-flex;align-items:center;gap:5px;color:#2b7a62;font-size:0.78rem;">
              ${ICONS.whatsapp}<span>Ask</span>
            </span>
          </a>`;
      })
      .join("");

    openModal(`
      <div class="modal-art ${escapeHtml(p.tone)}" aria-hidden="true">${ICONS[p.icon] || ""}</div>
      <span class="badge-pill badge-accent-soft">${escapeHtml(p.categoryLabel)} · ${escapeHtml(p.pet)}</span>
      <h2 class="modal-title" id="modal-title">${escapeHtml(p.title)}</h2>
      <p class="modal-body">${escapeHtml(p.fullDesc)}</p>
      <div class="modal-specs">
        <span class="pack-pill">Options: ${escapeHtml(p.pack)}</span>
        <span class="pack-pill">Open ${escapeHtml(DATA.brand.hoursLabel)}</span>
      </div>
      <div style="font-size:0.78rem;font-weight:700;color:#5d4639;">Check stock via WhatsApp:</div>
      <div class="modal-branch-links">${branchButtons}</div>
    `);
  }

  function openManagerModal(branchId) {
    const b = getBranchById(branchId);
    const waUrl = buildWhatsAppUrl(
      b,
      `Halo ${b.manager} (${b.name}), saya ingin bertanya tentang Ardy Petshop.`
    );
    openModal(`
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
        <span class="avatar-circle avatar-manager" style="width:58px;height:58px;font-size:1.2rem;">${escapeHtml(b.managerInitials)}</span>
        <div>
          <span class="badge-pill badge-accent-soft" style="margin-bottom:4px;">Store Manager</span>
          <h2 class="modal-title" id="modal-title" style="margin-top:2px;">${escapeHtml(b.manager)}</h2>
        </div>
      </div>
      <p class="modal-body">
        Leads daily operations and customer care at <strong>${escapeHtml(b.name)}</strong>, open every day from ${escapeHtml(b.hours)}.
      </p>
      <div class="modal-specs">
        <span class="pack-pill">${escapeHtml(b.phoneDisplay)}</span>
        ${b.isDemoContact ? `<span class="pack-pill">Demo contact</span>` : ""}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:8px;">
        <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary" style="text-decoration:none;padding:10px 12px;font-size:0.84rem;">
          ${ICONS.whatsapp}<span>WhatsApp</span>
        </a>
        <button type="button" class="btn-secondary" data-modal-contact="${escapeHtml(b.id)}" style="padding:10px 12px;font-size:0.84rem;">
          <span>Message Form</span>
        </button>
      </div>
    `);
  }

  function openCrewModal(name) {
    const c = DATA.crew.find((member) => member.name === name);
    if (!c) return;
    openModal(`
      <div style="display:flex;align-items:center;gap:14px;margin-bottom:12px;">
        <span class="avatar-circle avatar-crew ${escapeHtml(c.tone)}" style="width:56px;height:56px;font-size:1.12rem;">${escapeHtml(c.initials)}</span>
        <div>
          <span class="badge-pill badge-sage" style="margin-bottom:4px;">Rotation Crew</span>
          <h2 class="modal-title" id="modal-title" style="margin-top:2px;">${escapeHtml(c.name)}</h2>
        </div>
      </div>
      <p class="modal-body">
        Part of Ardy Petshop's <strong>8-member rotation system</strong>, supporting customer service, product restocking, and daily pet care across Sekeloa, Teka, and Cigadung branches.
      </p>
      <div class="modal-specs">
        <span class="pack-pill">Cross-Branch Rotation</span>
        <span class="pack-pill">Daily ${escapeHtml(DATA.brand.hoursLabel)}</span>
      </div>
      <button type="button" class="btn-primary btn-block" id="modal-ok-btn" style="padding:10px 16px;">Got it</button>
    `);
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  /* ------------------------------------------------------------------------
     Contact Form Handling
     ------------------------------------------------------------------------ */
  function bindContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const feedback = $("#form-feedback");
    const select = $("#input-branch");

    select.addEventListener("change", () => {
      state.selectedBranchId = select.value;
      renderContact();
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#input-name").value.trim();
      const message = $("#input-message").value.trim();
      const branch = getBranchById(select.value);

      if (!name || !message) {
        feedback.textContent = "Please enter your name and message.";
        feedback.classList.add("is-error");
        return;
      }

      const fullText = `Halo ${branch.name}, saya ${name}. ${message}`;
      const waUrl = buildWhatsAppUrl(branch, fullText);

      feedback.classList.remove("is-error");
      feedback.textContent = `Ready to send to ${branch.name} (${branch.isDemoContact ? "demo WA" : "WhatsApp"}).`;

      showToast(`Opening WhatsApp draft for ${branch.shortName}...`);
      window.open(waUrl, "_blank", "noopener,noreferrer");
      form.reset();
      select.value = branch.id;
    });
  }

  /* ------------------------------------------------------------------------
     Global Event Delegation
     ------------------------------------------------------------------------ */
  function bindEvents() {
    document.addEventListener("click", (e) => {
      const navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        e.preventDefault();
        setView(navBtn.getAttribute("data-nav"));
        return;
      }

      const jumpBranch = e.target.closest("[data-jump-branch]");
      if (jumpBranch) {
        state.selectedBranchId = jumpBranch.getAttribute("data-jump-branch");
        renderContact();
        setView("contact");
        return;
      }

      const catBtn = e.target.closest("[data-cat]");
      if (catBtn) {
        state.category = catBtn.getAttribute("data-cat");
        renderProductFilters();
        renderProducts();
        return;
      }

      const productCard = e.target.closest("[data-product-id]");
      if (productCard) {
        openProductModal(productCard.getAttribute("data-product-id"));
        return;
      }

      const empTab = e.target.closest("[data-emp-tab]");
      if (empTab) {
        setEmployeeTab(empTab.getAttribute("data-emp-tab"));
        return;
      }

      const mgrCard = e.target.closest("[data-manager-branch]");
      if (mgrCard) {
        openManagerModal(mgrCard.getAttribute("data-manager-branch"));
        return;
      }

      const crewCard = e.target.closest("[data-crew-name]");
      if (crewCard) {
        openCrewModal(crewCard.getAttribute("data-crew-name"));
        return;
      }

      const pickBranch = e.target.closest("[data-pick-branch]");
      if (pickBranch) {
        state.selectedBranchId = pickBranch.getAttribute("data-pick-branch");
        renderContact();
        return;
      }

      const desktopBranchCard = e.target.closest("[data-select-branch]");
      if (desktopBranchCard && !e.target.closest("a")) {
        state.selectedBranchId = desktopBranchCard.getAttribute("data-select-branch");
        renderContact();
        return;
      }

      const modalContact = e.target.closest("[data-modal-contact]");
      if (modalContact) {
        state.selectedBranchId = modalContact.getAttribute("data-modal-contact");
        renderContact();
        closeModal();
        setView("contact");
        return;
      }

      if (e.target.id === "modal-ok-btn") {
        closeModal();
        return;
      }

      if (e.target.id === "modal-backdrop") {
        closeModal();
      }
    });

    const closeBtn = $("#modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });

    window.addEventListener("hashchange", () => {
      const hashView = window.location.hash.replace("#", "").toLowerCase();
      if (VALID_VIEWS.includes(hashView)) {
        setView(hashView, { updateHash: false });
      }
    });
  }

  /* ------------------------------------------------------------------------
     Init
     ------------------------------------------------------------------------ */
  function init() {
    hydrateIcons();
    updateStoreStatus();
    renderHome();
    renderProductFilters();
    renderProducts();
    renderEmployees();
    renderContact();
    renderAbout();
    bindContactForm();
    bindEvents();

    const initialHash = window.location.hash.replace("#", "").toLowerCase();
    setView(VALID_VIEWS.includes(initialHash) ? initialHash : "home", {
      updateHash: false
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
