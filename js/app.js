/* =========================================================
   Logika Aplikasi Single-Page Ardy Petshop (Bahasa Indonesia)
   ========================================================= */
(function () {
  const DATA = window.ARDY_DATA;
  const ICONS = window.ARDY_ICONS;
  const PANELS = ["home", "product", "employee", "contact", "about"];

  const state = {
    activePanel: "home",
    productCategory: "all",
    productSearch: "",
    productPage: 1,
    employeeFilter: "all"
  };

  const els = {
    brandLogo: document.getElementById("brand-logo-icon"),
    heroIllustration: document.getElementById("hero-illustration"),
    statusPill: document.getElementById("store-status-pill"),
    productFilters: document.getElementById("product-filters"),
    productSearch: document.getElementById("product-search"),
    productGrid: document.getElementById("product-grid"),
    prodPrev: document.getElementById("prod-prev"),
    prodNext: document.getElementById("prod-next"),
    prodPageInfo: document.getElementById("prod-page-info"),
    productPager: document.getElementById("product-pager"),
    employeeFilters: document.getElementById("employee-filters"),
    employeeStage: document.getElementById("employee-stage"),
    branchGrid: document.getElementById("branch-grid"),
    officialSocials: document.getElementById("shop-official-socials"),
    footerDots: document.getElementById("footer-dots"),
    currentYear: document.getElementById("current-year"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    toast: document.getElementById("toast")
  };

  let toastTimer = null;

  function escapeHtml(text) {
    return String(text ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      els.toast.hidden = true;
    }, 3400);
  }

  function isRealUrl(url) {
    return typeof url === "string" && /^https?:\/\//i.test(url.trim());
  }

  function getSocialIcon(platform) {
    if (platform === "instagram") return ICONS.instagram;
    if (platform === "tiktok") return ICONS.tiktok;
    if (platform === "twitter") return ICONS.twitter;
    if (platform === "github") return ICONS.github;
    return ICONS.external;
  }

  function getSocialLabel(platform) {
    if (platform === "instagram") return "Instagram";
    if (platform === "tiktok") return "TikTok";
    if (platform === "twitter") return "Twitter";
    if (platform === "github") return "GitHub";
    return "Media Sosial";
  }

  /* ---------- Status Buka / Tutup (WIB = UTC+7) ---------- */
  function updateStoreStatus() {
    const now = new Date();
    const wibHour = (now.getUTCHours() + 7) % 24;
    const isOpen = wibHour >= DATA.store.openHour && wibHour < DATA.store.closeHour;
    els.statusPill.classList.toggle("is-closed", !isOpen);
    const label = els.statusPill.querySelector(".status-label");
    if (label) {
      label.textContent = isOpen ? "Buka • 08.00–21.00" : "Tutup • Buka 08.00";
    }
  }

  /* ---------- Injeksi Ikon Statis ---------- */
  function hydrateIcons() {
    if (els.brandLogo) els.brandLogo.innerHTML = ICONS.paw;
    if (els.heroIllustration) els.heroIllustration.innerHTML = ICONS.heroCollage;
    document.querySelectorAll("[data-icon]").forEach((node) => {
      const key = node.getAttribute("data-icon");
      if (ICONS[key]) node.innerHTML = ICONS[key];
    });
  }

  /* ---------- Navigasi Antar Panel ---------- */
  function renderDots() {
    els.footerDots.innerHTML = PANELS.map((id) => {
      const labels = {
        home: "Beranda",
        product: "Produk",
        employee: "Karyawan",
        contact: "Kontak",
        about: "Tentang"
      };
      return `<button type="button" class="dot-btn ${state.activePanel === id ? "is-active" : ""}" data-nav="${id}" aria-label="Buka bagian ${labels[id]}"></button>`;
    }).join("");
  }

  function switchPanel(panelId) {
    if (!PANELS.includes(panelId)) return;
    state.activePanel = panelId;

    document.querySelectorAll(".panel").forEach((panel) => {
      const active = panel.getAttribute("data-panel") === panelId;
      panel.classList.toggle("is-active", active);
      if (active && window.innerWidth <= 960) {
        panel.scrollTop = 0;
      }
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-btn") || btn.classList.contains("mob-btn") || btn.classList.contains("dot-btn")) {
        btn.classList.toggle("is-active", btn.getAttribute("data-nav") === panelId);
      }
    });
  }

  /* ---------- Produk ---------- */
  function getProductsPerPage() {
    if (window.innerWidth <= 960) return 10; // mobile tampilkan semua dengan scroll panel
    if (window.innerHeight <= 700) return 4;
    return 8;
  }

  function renderProductFilters() {
    els.productFilters.innerHTML = DATA.productCategories.map((cat) => {
      const active = state.productCategory === cat.id ? "is-active" : "";
      return `<button type="button" class="chip ${active}" data-prod-cat="${cat.id}" role="tab" aria-selected="${active ? "true" : "false"}">${escapeHtml(cat.label)}</button>`;
    }).join("");
  }

  function getFilteredProducts() {
    const q = state.productSearch.trim().toLowerCase();
    return DATA.products.filter((item) => {
      const matchCat = state.productCategory === "all" || item.category === state.productCategory;
      const matchQuery = !q ||
        item.name.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.categoryLabel.toLowerCase().includes(q) ||
        item.badge.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  function renderProducts() {
    const items = getFilteredProducts();
    const perPage = getProductsPerPage();
    const totalPages = Math.max(1, Math.ceil(items.length / perPage));
    if (state.productPage > totalPages) state.productPage = totalPages;

    const start = (state.productPage - 1) * perPage;
    const pageItems = items.slice(start, start + perPage);

    els.productPager.style.visibility = totalPages > 1 ? "visible" : "hidden";
    els.prodPageInfo.textContent = `${state.productPage} / ${totalPages}`;
    els.prodPrev.disabled = state.productPage <= 1;
    els.prodNext.disabled = state.productPage >= totalPages;

    if (!pageItems.length) {
      els.productGrid.innerHTML = `<div class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>`;
      return;
    }

    els.productGrid.innerHTML = pageItems.map((item) => `
      <button type="button" class="product-card" data-product-id="${escapeHtml(item.id)}">
        <div class="product-top">
          <span class="product-art">${ICONS[item.icon] || ICONS.petAccessory}</span>
          <span class="pill-badge tone-${escapeHtml(item.tone)}">${escapeHtml(item.badge)}</span>
        </div>
        <h3>${escapeHtml(item.name)}</h3>
        <p>${escapeHtml(item.summary)}</p>
        <div class="product-foot">
          <span>${escapeHtml(item.categoryLabel)}</span>
          <span>Lihat detail &rarr;</span>
        </div>
      </button>
    `).join("");
  }

  function openProductModal(productId) {
    const item = DATA.products.find((p) => p.id === productId);
    if (!item) return;

    els.modalBody.innerHTML = `
      <div class="modal-header">
        <div class="modal-avatar">${ICONS[item.icon] || ICONS.petAccessory}</div>
        <div>
          <h3 class="modal-title" id="modal-title">${escapeHtml(item.name)}</h3>
          <div class="modal-badges">
            <span class="pill-badge tone-${escapeHtml(item.tone)}">${escapeHtml(item.categoryLabel)}</span>
            <span class="pill-badge tone-butter">${escapeHtml(item.badge)}</span>
          </div>
        </div>
      </div>
      <p class="modal-text">${escapeHtml(item.summary)} ${escapeHtml(item.details)}</p>
      <div class="modal-social-box">
        <h4>Ketersediaan</h4>
        <div class="modal-hint" style="margin-top:0">
          Tersedia di <strong>Ardy Petshop Sekeloa</strong>, <strong>Teka Petshop</strong>, dan <strong>Ardy Petshop Cigadung</strong>. Hubungi cabang terdekat untuk memastikan stok dan varian ukuran.
        </div>
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close-secondary">Tutup</button>
        <button type="button" class="btn btn-primary btn-sm" data-modal-nav="contact">Tanyakan ke Cabang</button>
      </div>
    `;
    openModal();
  }

  /* ---------- Karyawan ---------- */
  function hasPhoto(emp) {
    return typeof emp.photo === "string" && emp.photo.trim().length > 0;
  }

  function renderAvatarContent(emp) {
    if (hasPhoto(emp)) {
      const safeInitials = escapeHtml(emp.initials);
      return `<img src="${escapeHtml(emp.photo)}" alt="Foto ${escapeHtml(emp.name)}" class="avatar-photo" loading="lazy" onerror="if(!this.dataset.triedJpg && /\.jpeg$/i.test(this.src)){this.dataset.triedJpg='1';this.src=this.src.replace(/\.jpeg$/i,'.jpg');return;}this.parentElement.classList.remove('has-photo');this.outerHTML='<span>${safeInitials}</span>';" />`;
    }
    return `<span>${escapeHtml(emp.initials)}</span>`;
  }

  function buildSocialButton(emp, social, compact) {
    const pName = getSocialLabel(social.platform);
    const hasUrl = isRealUrl(social.url);
    const ariaLabel = `Kenalan dengan ${emp.nickname} via ${pName}`;
    const cls = `social-btn is-${escapeHtml(social.platform)} ${compact ? "icon-only" : ""}`;
    const inner = compact
      ? `${getSocialIcon(social.platform)}`
      : `${getSocialIcon(social.platform)}<span>${escapeHtml(pName)}</span>`;

    if (hasUrl) {
      return `<a href="${escapeHtml(social.url)}" target="_blank" rel="noopener noreferrer" class="${cls}" title="${escapeHtml(ariaLabel)} (${escapeHtml(social.handle)})" aria-label="${escapeHtml(ariaLabel)}" data-stop-card="true">${inner}</a>`;
    }

    return `<button type="button" class="${cls}" title="${escapeHtml(ariaLabel)}" aria-label="${escapeHtml(ariaLabel)}" data-emp-social="${escapeHtml(emp.id)}" data-social-platform="${escapeHtml(social.platform)}" data-stop-card="true">${inner}</button>`;
  }

  function buildEmployeeCard(emp) {
    const isManager = emp.roleType === "manager";
    const socials = Array.isArray(emp.socials) ? emp.socials : [];
    const compactIcons = isManager && socials.length > 1;
    const socialsHtml = socials.map((s) => buildSocialButton(emp, s, compactIcons)).join("");
    const quoteHtml = emp.quote
      ? `<p class="emp-quote" title="${escapeHtml(emp.quote)}">&ldquo;${escapeHtml(emp.quote)}&rdquo;</p>`
      : "";

    const rightActionHtml = isManager || socials.length === 0
      ? `<span class="bio-hint">Lihat bio &rarr;</span>`
      : `<div class="social-row">${socialsHtml}</div>`;

    return `
      <article class="emp-card ${isManager ? "is-manager" : ""}" data-employee-id="${escapeHtml(emp.id)}" tabindex="0" role="button" aria-label="Lihat profil ${escapeHtml(emp.name)}">
        <div class="emp-top">
          <div class="avatar tone-${escapeHtml(emp.tone)} ${hasPhoto(emp) ? "has-photo" : ""}" aria-hidden="true">${renderAvatarContent(emp)}</div>
          <div class="emp-meta">
            <h3 class="emp-name" title="${escapeHtml(emp.name)}">${escapeHtml(emp.name)}</h3>
            <p class="emp-branch" title="${escapeHtml(emp.branch)}">${escapeHtml(emp.branch)}</p>
          </div>
        </div>
        ${quoteHtml}
        <div class="emp-bottom">
          <span class="role-badge ${isManager ? "role-manager" : "role-crew"}">${escapeHtml(emp.roleLabel)}</span>
          ${rightActionHtml}
        </div>
      </article>
    `;
  }

  function renderEmployees() {
    const managers = DATA.employees.filter((e) => e.roleType === "manager");
    const crew = DATA.employees.filter((e) => e.roleType === "crew");
    let html = "";

    if (state.employeeFilter === "all" || state.employeeFilter === "manager") {
      html += `
        <div>
          <div class="emp-group-label">Kepala Toko (3 Cabang)</div>
          <div class="manager-grid">${managers.map(buildEmployeeCard).join("")}</div>
        </div>
      `;
    }

    if (state.employeeFilter === "all" || state.employeeFilter === "crew") {
      html += `
        <div>
          <div class="emp-group-label">Tim Crew</div>
          <div class="crew-grid">${crew.map(buildEmployeeCard).join("")}</div>
        </div>
      `;
    }

    els.employeeStage.innerHTML = html;
  }

  function openEmployeeModal(empId) {
    const emp = DATA.employees.find((e) => e.id === empId);
    if (!emp) return;
    const isManager = emp.roleType === "manager";
    const socials = Array.isArray(emp.socials) ? emp.socials : [];
    const quoteBanner = emp.quote
      ? `<div class="modal-quote">&ldquo;${escapeHtml(emp.quote)}&rdquo;</div>`
      : "";

    if (isManager || socials.length === 0) {
      els.modalBody.innerHTML = `
        <div class="modal-manager-hero">
          <div class="modal-photo-frame tone-${escapeHtml(emp.tone)} ${hasPhoto(emp) ? "has-photo" : ""}">
            ${renderAvatarContent(emp)}
          </div>
          <h3 class="modal-title" id="modal-title">${escapeHtml(emp.name)}</h3>
          <p class="modal-sub">${escapeHtml(emp.branch)}</p>
          <div class="modal-badges">
            <span class="role-badge role-manager">${escapeHtml(emp.roleLabel)}</span>
          </div>
          ${quoteBanner}
        </div>
        <div class="modal-bio-card">
          <h4>Tentang Kepala Toko</h4>
          <p class="modal-bio-text">${escapeHtml(emp.bio)}</p>
        </div>
        <div class="modal-actions">
          <button type="button" class="btn btn-primary btn-sm" id="modal-close-secondary">Tutup</button>
        </div>
      `;
      openModal();
      return;
    }

    const socialItems = socials.map((s) => {
      const pName = getSocialLabel(s.platform);
      const hasUrl = isRealUrl(s.url);
      if (hasUrl) {
        return `
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="modal-social-link is-${escapeHtml(s.platform)}">
            <span class="modal-social-left">${getSocialIcon(s.platform)}<span>${escapeHtml(pName)} &bull; ${escapeHtml(s.handle)}</span></span>
            <span class="modal-social-right">Buka profil ${ICONS.external}</span>
          </a>
        `;
      }
      return `
        <button type="button" class="modal-social-link is-${escapeHtml(s.platform)}" data-placeholder-notice="${escapeHtml(emp.name)}|${escapeHtml(pName)}">
          <span class="modal-social-left">${getSocialIcon(s.platform)}<span>${escapeHtml(pName)} &bull; ${escapeHtml(s.handle)}</span></span>
          <span class="modal-social-right">Belum diisi</span>
        </button>
      `;
    }).join("");

    const hasPendingLink = socials.some((s) => !isRealUrl(s.url));

    els.modalBody.innerHTML = `
      <div class="modal-header">
        <div class="modal-avatar tone-${escapeHtml(emp.tone)} ${hasPhoto(emp) ? "has-photo" : ""}">${renderAvatarContent(emp)}</div>
        <div>
          <h3 class="modal-title" id="modal-title">${escapeHtml(emp.name)}</h3>
          <p class="modal-sub">${escapeHtml(emp.branch)}</p>
          <div class="modal-badges">
            <span class="role-badge role-crew">${escapeHtml(emp.roleLabel)}</span>
          </div>
        </div>
      </div>
      ${quoteBanner}
      <p class="modal-text">${escapeHtml(emp.bio)}</p>
      <div class="modal-social-box">
        <h4>Yuk Saling Berkenalan</h4>
        <div class="modal-social-list">${socialItems}</div>
        ${hasPendingLink ? `<p class="modal-hint">Catatan pemilik: tautan profil asli belum diisi. Tambahkan <code>url</code> dan <code>handle</code> di file <code>js/data.js</code> agar tombol langsung membuka akun asli.</p>` : ""}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-primary btn-sm" id="modal-close-secondary">Tutup</button>
      </div>
    `;
    openModal();
  }

  /* ---------- Kontak & Cabang ---------- */
  function renderBranches() {
    els.branchGrid.innerHTML = DATA.branches.map((branch) => {
      const hasWa = isRealUrl(branch.whatsappUrl);
      const hasMaps = isRealUrl(branch.mapsUrl);

      const waBtn = hasWa
        ? `<a href="${escapeHtml(branch.whatsappUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm"><span class="btn-icon">${ICONS.phone}</span><span>WhatsApp</span></a>`
        : `<button type="button" class="btn btn-primary btn-sm" data-branch-notice="Nomor WhatsApp ${escapeHtml(branch.name)} belum diisi. Perbarui di file js/data.js."><span class="btn-icon">${ICONS.phone}</span><span>WhatsApp</span></button>`;

      const mapsBtn = hasMaps
        ? `<a href="${escapeHtml(branch.mapsUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary btn-sm"><span class="btn-icon">${ICONS.pin}</span><span>Buka Peta</span></a>`
        : `<button type="button" class="btn btn-secondary btn-sm" data-branch-notice="Tautan Google Maps ${escapeHtml(branch.name)} belum diisi. Perbarui di file js/data.js."><span class="btn-icon">${ICONS.pin}</span><span>Buka Peta</span></button>`;

      return `
        <article class="branch-card">
          <div class="branch-head">
            <div class="branch-icon tone-${escapeHtml(branch.tone)}">${ICONS.store}</div>
            <div>
              <h3>${escapeHtml(branch.name)}</h3>
              <small>Kepala Toko: ${escapeHtml(branch.manager)}</small>
            </div>
          </div>
          <div class="branch-details">
            <div class="detail-line">${ICONS.clock}<span>${escapeHtml(branch.hours)}</span></div>
            <div class="detail-line">${ICONS.pin}<span>${escapeHtml(branch.address)}</span></div>
            <div class="detail-line">${ICONS.phone}<span>${escapeHtml(branch.whatsappDisplay)}</span></div>
          </div>
          <div class="branch-actions">
            ${waBtn}
            ${mapsBtn}
          </div>
        </article>
      `;
    }).join("");

    els.officialSocials.innerHTML = DATA.store.officialSocials.map((s) => {
      const pName = getSocialLabel(s.platform);
      if (isRealUrl(s.url)) {
        return `<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-btn is-${escapeHtml(s.platform)}">${getSocialIcon(s.platform)}<span>${escapeHtml(s.label)}</span></a>`;
      }
      return `<button type="button" class="social-btn is-${escapeHtml(s.platform)}" data-branch-notice="Tautan ${escapeHtml(pName)} resmi Ardy Petshop belum diisi di file js/data.js.">${getSocialIcon(s.platform)}<span>${escapeHtml(s.label)}</span></button>`;
    }).join("");
  }

  /* ---------- Modal Helper ---------- */
  function openModal() {
    els.modalBackdrop.hidden = false;
    els.modalClose.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    els.modalBody.innerHTML = "";
  }

  /* ---------- Event Listeners ---------- */
  document.addEventListener("click", (e) => {
    // 1. Klik navigasi antar panel
    const navTarget = e.target.closest("[data-nav]");
    if (navTarget) {
      switchPanel(navTarget.getAttribute("data-nav"));
      return;
    }

    // 2. Navigasi dari dalam modal
    const modalNav = e.target.closest("[data-modal-nav]");
    if (modalNav) {
      closeModal();
      switchPanel(modalNav.getAttribute("data-modal-nav"));
      return;
    }

    // 3. Tutup modal tombol sekunder
    if (e.target.closest("#modal-close-secondary")) {
      closeModal();
      return;
    }

    // 4. Filter produk
    const prodCat = e.target.closest("[data-prod-cat]");
    if (prodCat) {
      state.productCategory = prodCat.getAttribute("data-prod-cat");
      state.productPage = 1;
      renderProductFilters();
      renderProducts();
      return;
    }

    // 5. Filter karyawan
    const empFilter = e.target.closest("[data-emp-filter]");
    if (empFilter) {
      state.employeeFilter = empFilter.getAttribute("data-emp-filter");
      els.employeeFilters.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("is-active", c === empFilter);
      });
      renderEmployees();
      return;
    }

    // 6. Klik tombol sosmed karyawan (belum ada URL -> tampilkan pemberitahuan & buka profil)
    const empSocial = e.target.closest("[data-emp-social]");
    if (empSocial) {
      e.stopPropagation();
      const empId = empSocial.getAttribute("data-emp-social");
      const platform = empSocial.getAttribute("data-social-platform");
      const emp = DATA.employees.find((x) => x.id === empId);
      if (emp) {
        openEmployeeModal(empId);
        showToast(`Tautan ${getSocialLabel(platform)} ${emp.nickname} dapat diisi di file js/data.js.`);
      }
      return;
    }

    // 7. Klik link sosmed eksternal di dalam kartu -> jangan buka modal kartu
    if (e.target.closest("[data-stop-card]")) {
      return;
    }

    // 8. Klik pemberitahuan placeholder di modal
    const placeholderNotice = e.target.closest("[data-placeholder-notice]");
    if (placeholderNotice) {
      const [name, platform] = placeholderNotice.getAttribute("data-placeholder-notice").split("|");
      showToast(`Tautan ${platform} ${name} belum diisi. Edit bagian url di js/data.js.`);
      return;
    }

    // 9. Klik pemberitahuan cabang
    const branchNotice = e.target.closest("[data-branch-notice]");
    if (branchNotice) {
      showToast(branchNotice.getAttribute("data-branch-notice"));
      return;
    }

    // 10. Klik kartu produk
    const prodCard = e.target.closest("[data-product-id]");
    if (prodCard) {
      openProductModal(prodCard.getAttribute("data-product-id"));
      return;
    }

    // 11. Klik kartu karyawan
    const empCard = e.target.closest("[data-employee-id]");
    if (empCard) {
      openEmployeeModal(empCard.getAttribute("data-employee-id"));
      return;
    }
  });

  // Keyboard support untuk kartu karyawan
  els.employeeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-employee-id]");
      if (card && e.target === card) {
        e.preventDefault();
        openEmployeeModal(card.getAttribute("data-employee-id"));
      }
    }
  });

  els.productSearch.addEventListener("input", (e) => {
    state.productSearch = e.target.value;
    state.productPage = 1;
    renderProducts();
  });

  els.prodPrev.addEventListener("click", () => {
    if (state.productPage > 1) {
      state.productPage -= 1;
      renderProducts();
    }
  });

  els.prodNext.addEventListener("click", () => {
    state.productPage += 1;
    renderProducts();
  });

  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.modalBackdrop.hidden) {
      closeModal();
      return;
    }
    // Abaikan panah kiri/kanan saat mengetik di input atau modal terbuka
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || !els.modalBackdrop.hidden) return;
    const idx = PANELS.indexOf(state.activePanel);
    if (e.key === "ArrowRight" && idx < PANELS.length - 1) {
      switchPanel(PANELS[idx + 1]);
    } else if (e.key === "ArrowLeft" && idx > 0) {
      switchPanel(PANELS[idx - 1]);
    }
  });

  window.addEventListener("resize", () => {
    renderProducts();
  });

  /* ---------- Inisialisasi ---------- */
  if (els.currentYear) {
    els.currentYear.textContent = String(new Date().getFullYear());
  }
  hydrateIcons();
  updateStoreStatus();
  renderDots();
  renderProductFilters();
  renderProducts();
  renderEmployees();
  renderBranches();
})();
