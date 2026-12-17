/* =========================================================
   Logika Aplikasi Single-Page Ardy Petshop (Bahasa Indonesia)
   ========================================================= */
(function () {
  const DATA = window.ARDY_DATA;
  const ICONS = window.ARDY_ICONS;
  const PANELS = ["home", "product", "blog", "game", "employee", "contact", "about"];
  const THEME_STORAGE_KEY = "ardy-petshop-theme";
  const MOBILE_MERGE_MQ = window.matchMedia
    ? window.matchMedia("(max-width: 580px)")
    : null;
  let lastFocusedEl = null;


  const state = {
    activePanel: "home",
    productCategory: "all",
    productSubCategory: "dry-food",
    productSearch: "",
    productPage: 1,
    blogCategory: "all",
    blogSearch: "",
    blogPage: 1,
    employeeFilter: "all"
  };

  const els = {
    brandLogo: document.getElementById("brand-logo-icon"),
    heroIllustration: document.getElementById("hero-illustration"),
    themeToggle: document.getElementById("theme-toggle"),
    themeToggleIcon: document.getElementById("theme-toggle-icon"),
    themeToggleLabel: document.getElementById("theme-toggle-label"),
    statusPill: document.getElementById("store-status-pill"),
    productFilters: document.getElementById("product-filters"),
    productSearch: document.getElementById("product-search"),
    productGrid: document.getElementById("product-grid"),
    prodPrev: document.getElementById("prod-prev"),
    prodNext: document.getElementById("prod-next"),
    prodPageInfo: document.getElementById("prod-page-info"),
    productPager: document.getElementById("product-pager"),
    blogFilters: document.getElementById("blog-filters"),
    blogSearch: document.getElementById("blog-search"),
    blogGrid: document.getElementById("blog-grid"),
    blogPrev: document.getElementById("blog-prev"),
    blogNext: document.getElementById("blog-next"),
    blogPageInfo: document.getElementById("blog-page-info"),
    blogPager: document.getElementById("blog-pager"),
    employeeFilters: document.getElementById("employee-filters"),
    employeeStage: document.getElementById("employee-stage"),
    contactPanel: document.getElementById("panel-contact"),
    contactShell: document.querySelector("#panel-contact > .section-shell"),
    aboutPanel: document.getElementById("panel-about"),
    aboutTitle: document.querySelector("#panel-about .about-title"),
    branchGrid: document.getElementById("branch-grid"),
    officialSocials: document.getElementById("shop-official-socials"),
    footerDots: document.getElementById("footer-dots"),
    currentYear: document.getElementById("current-year"),
    modalBackdrop: document.getElementById("modal-backdrop"),
    modalCard: document.querySelector(".modal-card"),
    modalBody: document.getElementById("modal-body"),
    modalClose: document.getElementById("modal-close"),
    toast: document.getElementById("toast"),
    aboutMergedContact: null,
    aboutContactJump: null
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

  function isMobileContactMerged() {
    return MOBILE_MERGE_MQ ? MOBILE_MERGE_MQ.matches : window.innerWidth <= 580;
  }

  function getActivePanelList() {
    return isMobileContactMerged() ? PANELS.filter((id) => id !== "contact") : PANELS;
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

  /* ---------- Manajemen Tema (Light & Dark Mode) ---------- */
  function getCurrentTheme() {
    const attr = document.documentElement.getAttribute("data-theme");
    if (attr === "dark" || attr === "light") return attr;
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "dark" || saved === "light") return saved;
    } catch (_) {}
    return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function applyTheme(theme, persist = false) {
    const normalized = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", normalized);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", normalized === "dark" ? "#15110f" : "#e06b3a");
    }

    const isDark = normalized === "dark";
    if (els.themeToggle) {
      els.themeToggle.setAttribute("aria-pressed", isDark ? "true" : "false");
      els.themeToggle.setAttribute(
        "aria-label",
        isDark ? "Aktifkan mode terang" : "Aktifkan mode gelap"
      );
      els.themeToggle.setAttribute(
        "title",
        isDark ? "Beralih ke Mode Terang" : "Beralih ke Mode Gelap"
      );
    }
    if (els.themeToggleIcon) {
      els.themeToggleIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    }
    if (els.themeToggleLabel) {
      els.themeToggleLabel.textContent = isDark ? "Terang" : "Gelap";
    }

    if (persist) {
      try {
        localStorage.setItem(THEME_STORAGE_KEY, normalized);
      } catch (_) {}
    }
  }

  function initTheme() {
    applyTheme(getCurrentTheme(), false);

    if (els.themeToggle) {
      els.themeToggle.addEventListener("click", () => {
        const nextTheme = getCurrentTheme() === "dark" ? "light" : "dark";
        applyTheme(nextTheme, true);
        showToast(nextTheme === "dark" ? "Mode gelap diaktifkan" : "Mode terang diaktifkan");
      });
    }

    if (window.matchMedia) {
      const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
      const handleSystemChange = (event) => {
        try {
          const saved = localStorage.getItem(THEME_STORAGE_KEY);
          if (saved === "dark" || saved === "light") return;
        } catch (_) {}
        applyTheme(event.matches ? "dark" : "light", false);
      };
      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handleSystemChange);
      } else if (typeof mediaQuery.addListener === "function") {
        mediaQuery.addListener(handleSystemChange);
      }
    }
  }

  /* ---------- Status Buka / Tutup (WIB / Asia/Jakarta) ---------- */
  function getWibHour() {
    try {
      const formatted = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Jakarta",
        hour: "numeric",
        hour12: false
      }).format(new Date());
      const parsed = Number.parseInt(formatted, 10);
      if (!Number.isNaN(parsed)) return parsed % 24;
    } catch (_) {}
    return (new Date().getUTCHours() + 7) % 24;
  }

  function updateStoreStatus() {
    if (!els.statusPill) return;
    const wibHour = getWibHour();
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

  /* ---------- Penggabungan Kontak ke Tentang (Khusus Mobile <= 580px) ---------- */
  function scrollToMergedContact() {
    if (!els.aboutPanel || !els.aboutMergedContact) return;
    const targetTop = els.aboutMergedContact.offsetParent === els.aboutPanel
      ? Math.max(0, els.aboutMergedContact.offsetTop - 12)
      : Math.max(
          0,
          els.aboutPanel.scrollTop +
            (els.aboutMergedContact.getBoundingClientRect().top -
              els.aboutPanel.getBoundingClientRect().top) -
            12
        );
    els.aboutPanel.scrollTo({ top: targetTop, behavior: "smooth" });
  }

  function syncContactLayout() {
    if (!els.contactPanel || !els.contactShell || !els.aboutPanel) return;

    const merged = isMobileContactMerged();

    if (merged) {
      if (!els.aboutMergedContact) {
        const wrapper = document.createElement("div");
        wrapper.className = "about-merged-contact";
        wrapper.id = "about-merged-contact";
        wrapper.setAttribute("aria-label", "Cabang dan Kontak Ardy Petshop");
        els.aboutMergedContact = wrapper;
      }

      if (els.contactShell.parentElement !== els.aboutMergedContact) {
        els.aboutMergedContact.appendChild(els.contactShell);
      }
      if (els.aboutMergedContact.parentElement !== els.aboutPanel) {
        els.aboutPanel.appendChild(els.aboutMergedContact);
      }

      if (els.aboutTitle && !els.aboutContactJump) {
        const jumpBtn = document.createElement("button");
        jumpBtn.type = "button";
        jumpBtn.className = "btn btn-secondary btn-sm about-contact-jump";
        jumpBtn.setAttribute("data-nav", "contact");
        jumpBtn.innerHTML = `<span class="btn-icon">${ICONS.pin || ""}</span><span>Lihat Cabang &amp; Kontak &darr;</span>`;
        els.aboutTitle.insertAdjacentElement("afterend", jumpBtn);
        els.aboutContactJump = jumpBtn;
      }

      if (state.activePanel === "contact") {
        switchPanel("about", { scrollToContact: true });
      }
    } else {
      if (els.contactShell.parentElement !== els.contactPanel) {
        els.contactPanel.appendChild(els.contactShell);
      }
      if (els.aboutMergedContact && els.aboutMergedContact.parentElement) {
        els.aboutMergedContact.remove();
      }
      if (els.aboutContactJump && els.aboutContactJump.parentElement) {
        els.aboutContactJump.remove();
        els.aboutContactJump = null;
      }
    }
  }

  function initContactMerge() {
    syncContactLayout();
    if (MOBILE_MERGE_MQ) {
      if (typeof MOBILE_MERGE_MQ.addEventListener === "function") {
        MOBILE_MERGE_MQ.addEventListener("change", syncContactLayout);
      } else if (typeof MOBILE_MERGE_MQ.addListener === "function") {
        MOBILE_MERGE_MQ.addListener(syncContactLayout);
      }
    }
  }

  /* ---------- Navigasi Antar Panel ---------- */
  function renderDots() {
    els.footerDots.innerHTML = PANELS.map((id) => {
      const labels = {
        home: "Beranda",
        product: "Produk",
        blog: "Blog",
        game: "Game",
        employee: "Karyawan",
        contact: "Kontak",
        about: "Tentang"
      };
      return `<button type="button" class="dot-btn ${state.activePanel === id ? "is-active" : ""}" data-nav="${id}" aria-label="Buka bagian ${labels[id]}"></button>`;
    }).join("");
  }

  function switchPanel(panelId, options = {}) {
    if (!PANELS.includes(panelId)) return;

    const merged = isMobileContactMerged();
    const shouldScrollToContact = Boolean(options.scrollToContact) || (merged && panelId === "contact");
    const targetPanelId = merged && panelId === "contact" ? "about" : panelId;
    const prevPanel = state.activePanel;
    state.activePanel = targetPanelId;

    document.querySelectorAll(".panel").forEach((panel) => {
      const active = panel.getAttribute("data-panel") === targetPanelId;
      panel.classList.toggle("is-active", active);
      if (active && window.innerWidth <= 960 && !shouldScrollToContact) {
        panel.scrollTop = 0;
      }
    });

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      if (btn.classList.contains("nav-btn") || btn.classList.contains("mob-btn") || btn.classList.contains("dot-btn")) {
        btn.classList.toggle("is-active", btn.getAttribute("data-nav") === targetPanelId);
      }
    });

    if (merged && shouldScrollToContact) {
      requestAnimationFrame(() => scrollToMergedContact());
    }

    if (window.ARDY_GAME) {
      if (prevPanel === "game" && targetPanelId !== "game" && typeof window.ARDY_GAME.onLeavePanel === "function") {
        window.ARDY_GAME.onLeavePanel();
      } else if (targetPanelId === "game" && typeof window.ARDY_GAME.onEnterPanel === "function") {
        window.ARDY_GAME.onEnterPanel();
      }
    }
  }

  /* ---------- Produk ---------- */
  function getProductsPerPage() {
    if (window.innerWidth <= 960) return Math.max(20, DATA.products.length); // mobile tampilkan semua dengan scroll panel
    if (window.innerHeight <= 700) return 4;
    return 8;
  }

  function renderProductVisual(imagePath, altText, iconKey) {
    const fallbackSvg = ICONS[iconKey] || ICONS.petAccessory;
    if (typeof imagePath === "string" && imagePath.trim().length > 0) {
      return `
        <img
          src="${escapeHtml(imagePath)}"
          alt="${escapeHtml(altText)}"
          class="product-photo"
          loading="lazy"
          onerror="this.hidden=true;if(this.nextElementSibling){this.nextElementSibling.hidden=false;}"
        />
        <span class="product-fallback-svg" hidden>${fallbackSvg}</span>
      `;
    }
    return fallbackSvg;
  }

  function getBranchShortName(branch) {
    const shortMap = {
      sekeloa: "Sekeloa",
      teka: "Teka",
      cigadung: "Cigadung"
    };
    return shortMap[branch.id] || branch.name;
  }

  function buildBranchWaUrl(branch, productName, variant) {
    if (!isRealUrl(branch.whatsappUrl)) return "";
    const sep = branch.whatsappUrl.includes("?") ? "&" : "?";
    const sizeText = variant.size ? ` (${variant.size})` : "";
    const msg = `Halo ${branch.name}, saya ingin menanyakan stok dan harga ${productName} varian ${variant.name}${sizeText}. Terima kasih!`;
    return `${branch.whatsappUrl}${sep}text=${encodeURIComponent(msg)}`;
  }

  function renderProductFilters() {
    const mainHtml = DATA.productCategories.map((cat) => {
      const active = state.productCategory === cat.id ? "is-active" : "";
      return `<button type="button" class="chip ${active}" data-prod-cat="${cat.id}" role="tab" aria-selected="${active ? "true" : "false"}">${escapeHtml(cat.label)}</button>`;
    }).join("");

    els.productFilters.innerHTML = mainHtml;

    const subMap = DATA.productSubCategories || {};
    const subs = subMap[state.productCategory];
    let subContainer = document.getElementById("product-subfilters");

    if (Array.isArray(subs) && subs.length > 0) {
      if (!subContainer) {
        subContainer = document.createElement("div");
        subContainer.id = "product-subfilters";
        subContainer.className = "chip-group sub-chip-group";
        subContainer.setAttribute("role", "tablist");
        subContainer.setAttribute("aria-label", "Jenis pakan");
        const toolbar = els.productFilters.closest(".toolbar-row");
        if (toolbar && toolbar.parentNode) {
          toolbar.insertAdjacentElement("afterend", subContainer);
        } else {
          els.productFilters.insertAdjacentElement("afterend", subContainer);
        }
      }
      subContainer.hidden = false;
      subContainer.innerHTML = subs.map((sub) => {
        const active = state.productSubCategory === sub.id ? "is-active" : "";
        return `<button type="button" class="chip chip-sub ${active}" data-prod-subcat="${escapeHtml(sub.id)}" role="tab" aria-selected="${active ? "true" : "false"}">${escapeHtml(sub.label)}</button>`;
      }).join("");
    } else if (subContainer) {
      subContainer.hidden = true;
      subContainer.innerHTML = "";
    }
  }

  function getFilteredProducts() {
    const q = state.productSearch.trim().toLowerCase();
    return DATA.products.filter((item) => {
      const matchCat = state.productCategory === "all" || item.category === state.productCategory;
      const matchSubCat = state.productSubCategory === "all" || item.subCategory === state.productSubCategory;
      const matchHighlights = Array.isArray(item.highlights) && item.highlights.some((h) =>
        String(h || "").toLowerCase().includes(q)
      );
      const matchVariant = Array.isArray(item.variants) && item.variants.some((v) =>
        (v.name || "").toLowerCase().includes(q) ||
        (v.stage || "").toLowerCase().includes(q) ||
        (v.size || "").toLowerCase().includes(q) ||
        (v.benefit || "").toLowerCase().includes(q)
      );
      const matchQuery = !q ||
        (item.name || "").toLowerCase().includes(q) ||
        (item.summary || "").toLowerCase().includes(q) ||
        (item.details || "").toLowerCase().includes(q) ||
        (item.categoryLabel || "").toLowerCase().includes(q) ||
        (item.badge || "").toLowerCase().includes(q) ||
        matchHighlights ||
        matchVariant;
      return matchCat && matchSubCat && matchQuery;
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
      const hasQuery = state.productSearch.trim().length > 0;
      if (hasQuery) {
        els.productGrid.innerHTML = `<div class="empty-state">Produk tidak ditemukan. Coba kata kunci atau kategori lain.</div>`;
      } else {
        const activeCat = DATA.productCategories.find((c) => c.id === state.productCategory);
        const catLabel = activeCat && activeCat.id !== "all" ? activeCat.label : "";
        const subMap = DATA.productSubCategories || {};
        const subList = subMap[state.productCategory] || [];
        const activeSub = subList.find((s) => s.id === state.productSubCategory);
        const subLabel = activeSub ? activeSub.label : "";
        const fullLabel = subLabel ? `${catLabel} - ${subLabel}` : catLabel;
        const msg = fullLabel
          ? `Belum ada produk di kategori <strong>${escapeHtml(fullLabel)}</strong>. Produk sedang ditambahkan bertahap — silakan tanyakan ketersediaan stok langsung via WhatsApp cabang.`
          : `Katalog produk sedang ditambahkan bertahap. Silakan tanyakan ketersediaan stok langsung via WhatsApp cabang.`;
        els.productGrid.innerHTML = `<div class="empty-state">${msg}</div>`;
      }
      return;
    }

    els.productGrid.innerHTML = pageItems.map((item) => {
      const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;
      const ctaLabel = hasVariants ? "Pilih varian &rarr;" : "Lihat detail &rarr;";
      const metaLabel = hasVariants
        ? `${escapeHtml(item.categoryLabel)} &bull; ${item.variants.length} varian`
        : escapeHtml(item.categoryLabel);

      return `
        <button type="button" class="product-card" data-product-id="${escapeHtml(item.id)}">
          <div class="product-top">
            <span class="product-art">${renderProductVisual(item.image, item.name, item.icon)}</span>
            <span class="pill-badge tone-${escapeHtml(item.tone)}">${escapeHtml(item.badge)}</span>
          </div>
          <h3>${escapeHtml(item.name)}</h3>
          <p>${escapeHtml(item.summary)}</p>
          <div class="product-foot">
            <span>${metaLabel}</span>
            <span>${ctaLabel}</span>
          </div>
        </button>
      `;
    }).join("");
  }

  function openProductModal(productId) {
    const item = DATA.products.find((p) => p.id === productId);
    if (!item) return;

    const hasVariants = Array.isArray(item.variants) && item.variants.length > 0;

    if (!hasVariants) {
      els.modalBody.innerHTML = `
        <div class="modal-header">
          <div class="modal-avatar">${renderProductVisual(item.image, item.name, item.icon)}</div>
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
      openModal(false);
      return;
    }

    const highlightsHtml = Array.isArray(item.highlights) && item.highlights.length
      ? `<div class="product-highlights">${item.highlights.map((h) => `<span class="product-highlight-chip">${escapeHtml(h)}</span>`).join("")}</div>`
      : "";

    const variantsHtml = item.variants.map((variant) => {
      const priceHtml = typeof variant.price === "string" && variant.price.trim().length > 0
        ? `<span class="variant-price">${escapeHtml(variant.price)}</span>`
        : `<span class="variant-price is-ask">Tanya harga via WA</span>`;

      const waButtonsHtml = DATA.branches.map((branch) => {
        const waUrl = buildBranchWaUrl(branch, item.name, variant);
        const shortName = getBranchShortName(branch);
        if (waUrl) {
          return `<a href="${escapeHtml(waUrl)}" target="_blank" rel="noopener noreferrer" class="variant-wa-btn">${ICONS.phone}<span>${escapeHtml(shortName)}</span></a>`;
        }
        return `<button type="button" class="variant-wa-btn" data-branch-notice="Nomor WhatsApp ${escapeHtml(branch.name)} belum diisi. Perbarui di file js/data.js.">${ICONS.phone}<span>${escapeHtml(shortName)}</span></button>`;
      }).join("");

      return `
        <article class="variant-card">
          <div class="variant-thumb tone-${escapeHtml(variant.tone || item.tone)}">
            ${renderProductVisual(variant.image, `${item.name} ${variant.name}`, item.icon)}
          </div>
          <div class="variant-info">
            <div class="variant-title-row">
              <div>
                <h4 class="variant-name">${escapeHtml(variant.name)}</h4>
                <div class="variant-meta-pills">
                  ${variant.stage ? `<span class="pill-badge tone-${escapeHtml(variant.tone || item.tone)}">${escapeHtml(variant.stage)}</span>` : ""}
                  ${variant.size ? `<span class="variant-size">${escapeHtml(variant.size)}</span>` : ""}
                </div>
              </div>
              ${priceHtml}
            </div>
            <p class="variant-desc">${escapeHtml(variant.benefit || "")}</p>
            <div class="variant-wa-row">
              <span class="variant-wa-label">Tanya stok &amp; harga via WA:</span>
              <div class="variant-wa-buttons">${waButtonsHtml}</div>
            </div>
          </div>
        </article>
      `;
    }).join("");

    els.modalBody.innerHTML = `
      <div class="modal-header product-modal-header">
        <div class="modal-avatar tone-${escapeHtml(item.tone)}">${renderProductVisual(item.image, item.name, item.icon)}</div>
        <div>
          <h3 class="modal-title" id="modal-title">${escapeHtml(item.name)}</h3>
          <div class="modal-badges">
            <span class="pill-badge tone-${escapeHtml(item.tone)}">${escapeHtml(item.categoryLabel)}</span>
            <span class="pill-badge tone-butter">${item.variants.length} Varian</span>
          </div>
        </div>
      </div>
      ${highlightsHtml}
      <p class="modal-text product-modal-desc">${escapeHtml(item.details)}</p>
      <div class="variant-section-head">
        <h4>Pilih Varian ${escapeHtml(item.name)}</h4>
      </div>
      <div class="variant-list">${variantsHtml}</div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close-secondary">Tutup</button>
        <button type="button" class="btn btn-primary btn-sm" data-modal-nav="contact">Lihat Alamat Cabang</button>
      </div>
    `;
    openModal("product");
  }

  /* ---------- Blog & Edukasi Anabul ---------- */
  function getBlogsPerPage() {
    if (window.innerWidth <= 960) return 20; // mobile/tablet tampilkan semua dengan scroll panel
    return 3; // desktop 3 kartu sejajar agar tetap zero-scroll
  }

  function renderBlogFilters() {
    if (!els.blogFilters || !Array.isArray(DATA.blogCategories)) return;
    els.blogFilters.innerHTML = DATA.blogCategories.map((cat) => {
      const active = state.blogCategory === cat.id ? "is-active" : "";
      return `<button type="button" class="chip ${active}" data-blog-cat="${cat.id}" role="tab" aria-selected="${active ? "true" : "false"}">${escapeHtml(cat.label)}</button>`;
    }).join("");
  }

  function getFilteredBlogs() {
    const posts = Array.isArray(DATA.blogPosts) ? DATA.blogPosts : [];
    const q = state.blogSearch.trim().toLowerCase();
    return posts.filter((post) => {
      const matchCat = state.blogCategory === "all" || post.category === state.blogCategory;
      const matchQuery = !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.categoryLabel.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }

  function renderBlogs() {
    if (!els.blogGrid) return;
    const items = getFilteredBlogs();
    const perPage = getBlogsPerPage();
    const totalPages = Math.max(1, Math.ceil(items.length / perPage));
    if (state.blogPage > totalPages) state.blogPage = totalPages;

    const start = (state.blogPage - 1) * perPage;
    const pageItems = items.slice(start, start + perPage);

    els.blogPager.style.visibility = totalPages > 1 ? "visible" : "hidden";
    els.blogPageInfo.textContent = `${state.blogPage} / ${totalPages}`;
    els.blogPrev.disabled = state.blogPage <= 1;
    els.blogNext.disabled = state.blogPage >= totalPages;

    if (!pageItems.length) {
      els.blogGrid.innerHTML = `<div class="empty-state">Artikel belum ditemukan. Coba kata kunci atau topik lain.</div>`;
      return;
    }

    els.blogGrid.innerHTML = pageItems.map((post) => `
      <article class="blog-card" data-blog-id="${escapeHtml(post.id)}" tabindex="0" role="button" aria-label="Baca artikel ${escapeHtml(post.title)}">
        <div class="blog-card-top">
          <div class="blog-card-badges">
            <span class="pill-badge tone-${escapeHtml(post.tone)}">${escapeHtml(post.categoryLabel)}</span>
            <span class="blog-read-time">${escapeHtml(post.readTime)}</span>
          </div>
          <span class="blog-art">${ICONS[post.icon] || ICONS.paw}</span>
        </div>
        <h3>${escapeHtml(post.title)}</h3>
        <p>${escapeHtml(post.excerpt)}</p>
        <div class="blog-card-foot">
          <span class="blog-meta-date">${escapeHtml(post.date)}</span>
          <span class="blog-read-cta">Baca artikel &rarr;</span>
        </div>
      </article>
    `).join("");
  }

  function openBlogModal(blogId) {
    const post = (DATA.blogPosts || []).find((b) => b.id === blogId);
    if (!post) return;

    const paragraphsHtml = (post.paragraphs || [])
      .map((p) => `<p class="article-paragraph">${escapeHtml(p)}</p>`)
      .join("");

    const tipsHtml = Array.isArray(post.tips) && post.tips.length
      ? `
        <div class="article-tips-box">
          <h4>Poin Penting Perawatan</h4>
          <ul class="article-tips-list">
            ${post.tips.map((tip) => `<li>${escapeHtml(tip)}</li>`).join("")}
          </ul>
        </div>
      `
      : "";

    els.modalBody.innerHTML = `
      <div class="article-modal-head">
        <div class="modal-badges">
          <span class="pill-badge tone-${escapeHtml(post.tone)}">${escapeHtml(post.categoryLabel)}</span>
          <span class="pill-badge tone-butter">${escapeHtml(post.readTime)}</span>
        </div>
        <h3 class="modal-title article-modal-title" id="modal-title">${escapeHtml(post.title)}</h3>
        <p class="modal-sub">Ditulis oleh ${escapeHtml(post.author)} &bull; ${escapeHtml(post.date)}</p>
      </div>
      <div class="article-modal-body">
        ${paragraphsHtml}
        ${tipsHtml}
      </div>
      <div class="modal-actions">
        <button type="button" class="btn btn-secondary btn-sm" id="modal-close-secondary">Tutup</button>
        <button type="button" class="btn btn-primary btn-sm" data-modal-nav="product">Lihat Pakan &amp; Produk</button>
      </div>
    `;
    openModal(true);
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
      openModal(false);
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
    openModal(false);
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
  function openModal(mode) {
    lastFocusedEl = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const isArticle = mode === true || mode === "article";
    const isProduct = mode === "product";
    if (els.modalCard) {
      els.modalCard.classList.toggle("is-article-modal", isArticle);
      els.modalCard.classList.toggle("is-product-modal", isProduct);
    }
    els.modalBackdrop.hidden = false;
    els.modalClose.focus();
  }

  function closeModal() {
    els.modalBackdrop.hidden = true;
    if (els.modalCard) {
      els.modalCard.classList.remove("is-article-modal", "is-product-modal");
    }
    els.modalBody.innerHTML = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
      lastFocusedEl = null;
    }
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
      const nextCat = prodCat.getAttribute("data-prod-cat");
      state.productCategory = nextCat;
      const subMap = DATA.productSubCategories || {};
      const subs = subMap[nextCat];
      state.productSubCategory = Array.isArray(subs) && subs.length > 0 ? subs[0].id : "all";
      state.productPage = 1;
      renderProductFilters();
      renderProducts();
      return;
    }

    // 4a. Sub-filter jenis pakan (Dry Food / Wet Food Pouch / Wet Food Kaleng)
    const prodSubCat = e.target.closest("[data-prod-subcat]");
    if (prodSubCat) {
      state.productSubCategory = prodSubCat.getAttribute("data-prod-subcat");
      state.productPage = 1;
      renderProductFilters();
      renderProducts();
      return;
    }

    // 4b. Filter blog
    const blogCat = e.target.closest("[data-blog-cat]");
    if (blogCat) {
      state.blogCategory = blogCat.getAttribute("data-blog-cat");
      state.blogPage = 1;
      renderBlogFilters();
      renderBlogs();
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

    // 6. Klik tombol sosmed karyawan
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

    // 10b. Klik kartu blog
    const blogCard = e.target.closest("[data-blog-id]");
    if (blogCard) {
      openBlogModal(blogCard.getAttribute("data-blog-id"));
      return;
    }

    // 11. Klik kartu karyawan
    const empCard = e.target.closest("[data-employee-id]");
    if (empCard) {
      openEmployeeModal(empCard.getAttribute("data-employee-id"));
      return;
    }
  });

  // Keyboard support untuk kartu karyawan & kartu blog
  els.employeeStage.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      const card = e.target.closest("[data-employee-id]");
      if (card && e.target === card) {
        e.preventDefault();
        openEmployeeModal(card.getAttribute("data-employee-id"));
      }
    }
  });

  if (els.blogGrid) {
    els.blogGrid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const card = e.target.closest("[data-blog-id]");
        if (card && e.target === card) {
          e.preventDefault();
          openBlogModal(card.getAttribute("data-blog-id"));
        }
      }
    });
  }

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

  if (els.blogSearch) {
    els.blogSearch.addEventListener("input", (e) => {
      state.blogSearch = e.target.value;
      state.blogPage = 1;
      renderBlogs();
    });
  }

  if (els.blogPrev) {
    els.blogPrev.addEventListener("click", () => {
      if (state.blogPage > 1) {
        state.blogPage -= 1;
        renderBlogs();
      }
    });
  }

  if (els.blogNext) {
    els.blogNext.addEventListener("click", () => {
      state.blogPage += 1;
      renderBlogs();
    });
  }

  els.modalClose.addEventListener("click", closeModal);
  els.modalBackdrop.addEventListener("click", (e) => {
    if (e.target === els.modalBackdrop) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.modalBackdrop.hidden) {
      closeModal();
      return;
    }
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || !els.modalBackdrop.hidden) return;
    if (state.activePanel === "game" && window.ARDY_GAME && typeof window.ARDY_GAME.isPlaying === "function" && window.ARDY_GAME.isPlaying()) {
      return;
    }
    const activePanels = getActivePanelList();
    const idx = activePanels.indexOf(state.activePanel);
    if (e.key === "ArrowRight" && idx < activePanels.length - 1) {
      switchPanel(activePanels[idx + 1]);
    } else if (e.key === "ArrowLeft" && idx > 0) {
      switchPanel(activePanels[idx - 1]);
    }
  });

  window.addEventListener("resize", () => {
    syncContactLayout();
    renderProducts();
    renderBlogs();
  });

  /* ---------- Muat Artikel Otomatis dari articles.json ---------- */
  async function loadDynamicArticles() {
    try {
      const response = await fetch("./articles.json?v=" + Date.now());
      if (!response.ok) return;
      const autoPosts = await response.json();
      if (!Array.isArray(autoPosts) || !autoPosts.length) return;

      const existingIds = new Set((DATA.blogPosts || []).map((p) => p.id));
      const newUniquePosts = autoPosts.filter((p) => p && p.id && !existingIds.has(p.id));

      if (newUniquePosts.length) {
        DATA.blogPosts = [...newUniquePosts, ...(DATA.blogPosts || [])];
        renderBlogs();
      }
    } catch (_) {
      // Tetap gunakan artikel bawaan di js/data.js jika articles.json belum tersedia
    }
  }

  /* ---------- Inisialisasi ---------- */
  if (els.currentYear) {
    els.currentYear.textContent = String(new Date().getFullYear());
  }
  hydrateIcons();
  initTheme();
  updateStoreStatus();
  setInterval(updateStoreStatus, 60000);
  renderDots();
  renderProductFilters();
  renderProducts();
  renderBlogFilters();
  renderBlogs();
  renderEmployees();
  renderBranches();
  initContactMerge();
  loadDynamicArticles();
})();
