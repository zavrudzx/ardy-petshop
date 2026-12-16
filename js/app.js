/* =========================================================
   Ardy Petshop - Aplikasi Utama SPA (Single-Page Application)
   File: js/app.js
   ========================================================= */
(function () {
  "use strict";

  const FALLBACK_ICONS = {
    petCat: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="20" fill="#FFB085"/><path d="M16 22L14 10L25 17Z" fill="#FFB085"/><path d="M48 22L50 10L39 17Z" fill="#FFB085"/><circle cx="25" cy="32" r="2.8" fill="#2B2623"/><circle cx="39" cy="32" r="2.8" fill="#2B2623"/><path d="M29 38Q32 41 35 38" stroke="#2B2623" stroke-width="2.5" stroke-linecap="round"/></svg>',
    petDog: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="20" fill="#D9A066"/><ellipse cx="13" cy="32" rx="6" ry="13" fill="#9C6635"/><ellipse cx="51" cy="32" rx="6" ry="13" fill="#9C6635"/><circle cx="25" cy="31" r="2.8" fill="#2B2623"/><circle cx="39" cy="31" r="2.8" fill="#2B2623"/><ellipse cx="32" cy="37" rx="4" ry="3" fill="#2B2623"/></svg>',
    petRabbit: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="24" cy="17" rx="5" ry="13" fill="#F3DCE2"/><ellipse cx="40" cy="17" rx="5" ry="13" fill="#F3DCE2"/><circle cx="32" cy="38" r="18" fill="#F8ECEF"/><circle cx="26" cy="36" r="2.6" fill="#2B2623"/><circle cx="38" cy="36" r="2.6" fill="#2B2623"/><circle cx="32" cy="41" r="2.5" fill="#E87A90"/></svg>',
    petHamster: '<svg viewBox="0 0 64 64" fill="none"><circle cx="18" cy="21" r="6" fill="#F2B880"/><circle cx="46" cy="21" r="6" fill="#F2B880"/><circle cx="32" cy="36" r="19" fill="#FAD2A8"/><circle cx="22" cy="40" r="5" fill="#FFAE9E" opacity="0.6"/><circle cx="42" cy="40" r="5" fill="#FFAE9E" opacity="0.6"/><circle cx="25" cy="33" r="2.6" fill="#2B2623"/><circle cx="39" cy="33" r="2.6" fill="#2B2623"/></svg>',
    petAccessory: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="18" fill="#9BD1F5"/><path d="M22 34H42M32 24V44" stroke="#1F6CA8" stroke-width="3.5" stroke-linecap="round"/></svg>',
    paw: '<svg viewBox="0 0 64 64" fill="none"><circle cx="20" cy="22" r="5.5" fill="currentColor"/><circle cx="32" cy="18" r="5.5" fill="currentColor"/><circle cx="44" cy="22" r="5.5" fill="currentColor"/><path d="M20 39C20 32 25 28 32 28C39 28 44 32 44 39C44 45 39 48 32 48C25 48 20 45 20 39Z" fill="currentColor"/></svg>'
  };

  function iconSvg(name) {
    if (window.ARDY_ICONS && typeof window.ARDY_ICONS[name] === "string") {
      return window.ARDY_ICONS[name];
    }
    return FALLBACK_ICONS[name] || FALLBACK_ICONS.paw;
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const state = {
    currentView: "home",
    productCategory: "all",
    blogCategory: "all",
    allBlogPosts: []
  };

  /* =========================================================
     1. TEMA GELAP / TERANG
     ========================================================= */
  function initTheme() {
    const saved = localStorage.getItem("ardy_petshop_theme");
    const prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    const initial = saved || (prefersDark ? "dark" : "light");
    applyTheme(initial);

    const btn = document.getElementById("ap-theme-toggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || "light";
        applyTheme(current === "dark" ? "light" : "dark");
      });
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ardy_petshop_theme", theme);
    } catch (_) {}
    const iconEl = document.getElementById("ap-theme-icon");
    if (iconEl) {
      iconEl.textContent = theme === "dark" ? "☀️" : "🌙";
    }
  }

  /* =========================================================
     2. STATUS JAM BUKA TOKO (WIB / UTC+7)
     ========================================================= */
  function updateStoreStatus() {
    const data = window.ARDY_DATA;
    const statusEl = document.getElementById("ap-store-status");
    if (!data || !statusEl) return;

    const nowUtc = new Date();
    const wibHour = (nowUtc.getUTCHours() + 7) % 24;
    const isOpen = wibHour >= data.store.openHour && wibHour < data.store.closeHour;

    statusEl.textContent = isOpen ? "Buka • 08.00–21.00 WIB" : "Tutup • Buka 08.00 WIB";
    statusEl.classList.toggle("is-open", isOpen);
    statusEl.classList.toggle("is-closed", !isOpen);
  }

  /* =========================================================
     3. NAVIGASI SPA & HASH ROUTING
     ========================================================= */
  function switchView(viewName, updateHash) {
    const validViews = ["home", "products", "blog", "game", "employees", "contact", "about"];
    const target = validViews.includes(viewName) ? viewName : "home";
    state.currentView = target;

    document.querySelectorAll(".ap-view").forEach((sec) => {
      const match = sec.id === `view-${target}`;
      sec.hidden = !match;
      sec.classList.toggle("is-active", match);
      sec.classList.toggle("active", match);
    });

    document.querySelectorAll(".ap-nav-btn").forEach((btn) => {
      const navTarget = btn.getAttribute("data-nav");
      btn.classList.toggle("is-active", navTarget === target);
    });

    const mainEl = document.getElementById("ap-main");
    if (mainEl) mainEl.scrollTop = 0;

    if (updateHash !== false) {
      try {
        history.replaceState(null, "", target === "home" ? "#" : `#${target}`);
      } catch (_) {}
    }
  }

  function initNavigation() {
    document.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-nav]");
      if (!trigger) return;
      e.preventDefault();
      const target = trigger.getAttribute("data-nav");
      switchView(target, true);
    });

    window.addEventListener("hashchange", () => {
      const hash = (window.location.hash || "").replace("#", "").trim();
      if (hash) switchView(hash, false);
    });

    const initialHash = (window.location.hash || "").replace("#", "").trim();
    switchView(initialHash || "home", false);
  }

  /* =========================================================
     4. MODAL DETAIL
     ========================================================= */
  function openModal(html) {
    const modal = document.getElementById("ap-modal");
    const body = document.getElementById("ap-modal-body");
    if (!modal || !body) return;
    body.innerHTML = html;
    modal.hidden = false;
  }

  function closeModal() {
    const modal = document.getElementById("ap-modal");
    if (modal) modal.hidden = true;
  }

  function initModal() {
    const modal = document.getElementById("ap-modal");
    const closeBtn = document.getElementById("ap-modal-close");
    if (closeBtn) closeBtn.addEventListener("click", closeModal);
    if (modal) {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
    }
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
  }

  /* =========================================================
     5. RENDER KATALOG PRODUK
     ========================================================= */
  function renderProducts() {
    const data = window.ARDY_DATA;
    if (!data) return;

    const filterWrap = document.getElementById("ap-product-filters");
    const gridWrap = document.getElementById("ap-product-grid");
    if (!filterWrap || !gridWrap) return;

    filterWrap.innerHTML = data.productCategories
      .map(
        (cat) => `
          <button type="button" class="ap-filter-chip ${state.productCategory === cat.id ? "is-active" : ""}" data-prod-cat="${cat.id}">
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    filterWrap.querySelectorAll("[data-prod-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.productCategory = btn.getAttribute("data-prod-cat");
        renderProducts();
      });
    });

    const filtered =
      state.productCategory === "all"
        ? data.products
        : data.products.filter((p) => p.category === state.productCategory);

    gridWrap.innerHTML = filtered
      .map(
        (item) => `
          <article class="ap-item-card">
            <div class="ap-item-top">
              <span class="ap-icon-box ap-tone-${escapeHtml(item.tone || "peach")}">
                ${iconSvg(item.icon)}
              </span>
              <span class="ap-tag-pill">${escapeHtml(item.badge || item.categoryLabel)}</span>
            </div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${escapeHtml(item.summary)}</p>
            <button type="button" class="ap-link-btn" data-prod-id="${escapeHtml(item.id)}">
              Detail Produk →
            </button>
          </article>
        `
      )
      .join("");

    gridWrap.querySelectorAll("[data-prod-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-prod-id");
        const prod = data.products.find((p) => p.id === id);
        if (!prod) return;
        openModal(`
          <div class="ap-modal-head">
            <span class="ap-icon-box ap-tone-${escapeHtml(prod.tone || "peach")}">${iconSvg(prod.icon)}</span>
            <div>
              <span class="ap-tag-pill">${escapeHtml(prod.categoryLabel)} • ${escapeHtml(prod.badge)}</span>
              <h3 id="ap-modal-title" style="margin:6px 0 0;">${escapeHtml(prod.name)}</h3>
            </div>
          </div>
          <p class="ap-modal-text">${escapeHtml(prod.summary)}</p>
          <p class="ap-modal-text">${escapeHtml(prod.details)}</p>
          <div class="ap-hero-cta" style="margin-top:14px;">
            <button type="button" class="ap-btn ap-btn-primary" id="ap-modal-ask-branch">Tanya Stok Cabang</button>
          </div>
        `);
        const askBtn = document.getElementById("ap-modal-ask-branch");
        if (askBtn) {
          askBtn.addEventListener("click", () => {
            closeModal();
            switchView("contact", true);
          });
        }
      });
    });
  }

  /* =========================================================
     6. RENDER BLOG & ARTIKEL OTOMATIS (articles.json)
     ========================================================= */
  async function loadAllBlogPosts() {
    const data = window.ARDY_DATA;
    const basePosts = data && Array.isArray(data.blogPosts) ? data.blogPosts.slice() : [];

    try {
      const res = await fetch(`./articles.json?v=${Date.now()}`);
      if (res.ok) {
        const payload = await res.json();
        const rawList = Array.isArray(payload) ? payload : Array.isArray(payload.articles) ? payload.articles : [];

        const normalized = rawList
          .filter((a) => a && a.title)
          .map((a, idx) => {
            const cat = (a.category || "perawatan").toLowerCase();
            const iconMap = {
              kucing: "petCat",
              anjing: "petDog",
              kelinci: "petRabbit",
              hamster: "petHamster"
            };
            const toneMap = {
              kucing: "peach",
              anjing: "mint",
              kelinci: "sky",
              hamster: "butter"
            };
            const paragraphs = Array.isArray(a.paragraphs)
              ? a.paragraphs
              : typeof a.content === "string"
                ? a.content.split(/\n+/).filter(Boolean)
                : [a.excerpt || ""];

            return {
              id: a.id || `auto-${idx}`,
              title: a.title,
              category: cat,
              categoryLabel: a.categoryLabel || cat.charAt(0).toUpperCase() + cat.slice(1),
              tone: a.tone || toneMap[cat] || "peach",
              icon: a.icon || iconMap[cat] || "paw",
              readTime: a.readTime || "3 mnt baca",
              date: a.date || "Terbaru",
              author: a.author || "Tim Ardy Petshop",
              excerpt: a.excerpt || paragraphs[0] || "",
              paragraphs,
              tips: Array.isArray(a.tips) ? a.tips : []
            };
          });

        const seenTitles = new Set(normalized.map((p) => p.title.toLowerCase().trim()));
        const uniqueBase = basePosts.filter((p) => !seenTitles.has(p.title.toLowerCase().trim()));
        state.allBlogPosts = [...normalized, ...uniqueBase];
        renderBlog();
        return;
      }
    } catch (_) {}

    state.allBlogPosts = basePosts;
    renderBlog();
  }

  function renderBlog() {
    const data = window.ARDY_DATA;
    const filterWrap = document.getElementById("ap-blog-filters");
    const gridWrap = document.getElementById("ap-blog-grid");
    if (!data || !filterWrap || !gridWrap) return;

    filterWrap.innerHTML = data.blogCategories
      .map(
        (cat) => `
          <button type="button" class="ap-filter-chip ${state.blogCategory === cat.id ? "is-active" : ""}" data-blog-cat="${cat.id}">
            ${escapeHtml(cat.label)}
          </button>
        `
      )
      .join("");

    filterWrap.querySelectorAll("[data-blog-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.blogCategory = btn.getAttribute("data-blog-cat");
        renderBlog();
      });
    });

    const filtered =
      state.blogCategory === "all"
        ? state.allBlogPosts
        : state.allBlogPosts.filter((post) => post.category === state.blogCategory);

    gridWrap.innerHTML = filtered
      .map(
        (post) => `
          <article class="ap-item-card">
            <div class="ap-item-top">
              <span class="ap-icon-box ap-tone-${escapeHtml(post.tone || "peach")}">
                ${iconSvg(post.icon)}
              </span>
              <span class="ap-tag-pill">${escapeHtml(post.categoryLabel)} • ${escapeHtml(post.readTime)}</span>
            </div>
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.excerpt)}</p>
            <div class="ap-card-foot">
              <small>${escapeHtml(post.date)}</small>
              <button type="button" class="ap-link-btn" data-blog-id="${escapeHtml(post.id)}">
                Baca Artikel →
              </button>
            </div>
          </article>
        `
      )
      .join("");

    gridWrap.querySelectorAll("[data-blog-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-blog-id");
        const post = state.allBlogPosts.find((p) => p.id === id);
        if (!post) return;

        const parasHtml = (post.paragraphs || [])
          .map((p) => `<p class="ap-modal-text">${escapeHtml(p)}</p>`)
          .join("");

        const tipsHtml =
          post.tips && post.tips.length
            ? `
              <div class="ap-modal-tips">
                <strong>Tips Praktis:</strong>
                <ul>
                  ${post.tips.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
                </ul>
              </div>
            `
            : "";

        openModal(`
          <div class="ap-modal-head">
            <span class="ap-icon-box ap-tone-${escapeHtml(post.tone || "peach")}">${iconSvg(post.icon)}</span>
            <div>
              <span class="ap-tag-pill">${escapeHtml(post.categoryLabel)} • ${escapeHtml(post.date)} • ${escapeHtml(post.readTime)}</span>
              <h3 id="ap-modal-title" style="margin:6px 0 0;">${escapeHtml(post.title)}</h3>
            </div>
          </div>
          ${parasHtml}
          ${tipsHtml}
        `);
      });
    });
  }

  /* =========================================================
     7. RENDER TIM & KARYAWAN (KEPALA TOKO + CREW)
     ========================================================= */
  function renderEmployees() {
    const data = window.ARDY_DATA;
    if (!data || !Array.isArray(data.employees)) return;

    const managersWrap = document.getElementById("ap-managers-grid");
    const crewWrap = document.getElementById("ap-crew-grid");
    if (!managersWrap || !crewWrap) return;

    const renderCard = (emp) => {
      const socialsHtml =
        emp.socials && emp.socials.length
          ? emp.socials
              .map((s) =>
                s.url
                  ? `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="ap-social-pill">${escapeHtml(s.label)}: ${escapeHtml(s.handle)}</a>`
                  : `<span class="ap-social-pill">${escapeHtml(s.handle)}</span>`
              )
              .join("")
          : "";

      return `
        <article class="ap-emp-card">
          <div class="ap-emp-top">
            <div class="ap-avatar ap-tone-${escapeHtml(emp.tone || "peach")}">
              <img
                src="${escapeHtml(emp.photo)}"
                alt="${escapeHtml(emp.name)}"
                loading="lazy"
                onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
              />
              <span class="ap-avatar-initials" style="display:none;">${escapeHtml(emp.initials)}</span>
            </div>
            <div>
              <span class="ap-tag-pill">${escapeHtml(emp.roleLabel)} • ${escapeHtml(emp.branch)}</span>
              <h3>${escapeHtml(emp.name)}</h3>
              <em class="ap-emp-quote">“${escapeHtml(emp.quote)}”</em>
            </div>
          </div>
          <p>${escapeHtml(emp.bio)}</p>
          ${socialsHtml ? `<div class="ap-emp-socials">${socialsHtml}</div>` : ""}
        </article>
      `;
    };

    const managers = data.employees.filter((e) => e.roleType === "manager");
    const crew = data.employees.filter((e) => e.roleType !== "manager");

    managersWrap.innerHTML = managers.map(renderCard).join("");
    crewWrap.innerHTML = crew.map(renderCard).join("");
  }

  /* =========================================================
     8. RENDER CABANG & KONTAK
     ========================================================= */
  function renderBranches() {
    const data = window.ARDY_DATA;
    const grid = document.getElementById("ap-branches-grid");
    if (!data || !grid) return;

    grid.innerHTML = data.branches
      .map(
        (b) => `
          <article class="ap-branch-card">
            <div class="ap-branch-top">
              <span class="ap-icon-box ap-tone-${escapeHtml(b.tone || "peach")}">${iconSvg("paw")}</span>
              <div>
                <h3>${escapeHtml(b.name)}</h3>
                <small>Kepala Toko: <strong>${escapeHtml(b.manager)}</strong></small>
              </div>
            </div>
            <p class="ap-branch-addr">${escapeHtml(b.address)}</p>
            <p class="ap-branch-hours">${escapeHtml(b.hours)}</p>
            <div class="ap-branch-actions">
              <a href="${escapeHtml(b.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="ap-btn ap-btn-mint ap-btn-sm">
                WhatsApp (${escapeHtml(b.whatsappDisplay)})
              </a>
              <a href="${escapeHtml(b.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="ap-btn ap-btn-soft ap-btn-sm">
                Google Maps
              </a>
            </div>
          </article>
        `
      )
      .join("");
  }

  /* =========================================================
     9. INISIALISASI IKON STATIS & SERVICE WORKER
     ========================================================= */
  function hydrateStaticIcons() {
    const brandLogo = document.getElementById("ap-brand-logo");
    if (brandLogo) brandLogo.innerHTML = iconSvg("paw");

    document.querySelectorAll("[data-icon]").forEach((el) => {
      const name = el.getAttribute("data-icon");
      el.innerHTML = iconSvg(name);
    });

    const yearEl = document.getElementById("ap-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    hydrateStaticIcons();
    updateStoreStatus();
    initModal();
    initNavigation();
    renderProducts();
    renderEmployees();
    renderBranches();
    loadAllBlogPosts();
    registerServiceWorker();
  });
})();
