/* ============================================================================
   ARDY PETSHOP — Application Logic (js/app.js)
   Fitur:
   - Navigasi SPA 5 halaman (Home, Product, Employee, Contact, About)
   - Zero Vertical Scroll dengan kalkulasi grid & paginasi dinamis
   - Touch swipe & keyboard arrow navigation
   - Modal detail produk & profil tim + salin sosial media
   - Form pesan Contact dengan validasi klien
   ============================================================================ */

(function () {
  "use strict";

  var DATA = window.ArdyData;
  var ICONS = window.ArdyIcons;
  if (!DATA || !ICONS) return;

  var VALID_VIEWS = ["home", "product", "employee", "contact", "about"];

  var state = {
    view: "home",
    category: "semua",
    productPage: 0,
    productPerPage: 8,
    empTab: "manager",
    crewPage: 0,
    crewPerPage: 4,
    contactTab: "info",
    aboutTab: "story",
    toastTimer: null,
    activeProduct: null,
    activeEmployee: null
  };

  var el = {};

  function cacheElements() {
    el.headerBrandLogo = document.getElementById("headerBrandLogo");
    el.drawerBrandLogo = document.getElementById("drawerBrandLogo");
    el.heroIllustration = document.getElementById("heroIllustration");

    el.menuToggle = document.getElementById("menuToggle");
    el.drawerClose = document.getElementById("drawerClose");
    el.drawerBackdrop = document.getElementById("drawerBackdrop");
    el.mobileDrawer = document.getElementById("mobileDrawer");

    el.productFilterBar = document.getElementById("productFilterBar");
    el.productStage = document.getElementById("productStage");
    el.productGrid = document.getElementById("productGrid");
    el.productPager = document.getElementById("productPager");
    el.productPrev = document.getElementById("productPrev");
    el.productNext = document.getElementById("productNext");
    el.productDots = document.getElementById("productDots");
    el.productPageLabel = document.getElementById("productPageLabel");

    el.viewEmployee = document.getElementById("view-employee");
    el.empTabs = document.getElementById("empTabs");
    el.managerGrid = document.getElementById("managerGrid");
    el.crewStage = document.getElementById("crewStage");
    el.crewGrid = document.getElementById("crewGrid");
    el.crewPager = document.getElementById("crewPager");
    el.crewPrev = document.getElementById("crewPrev");
    el.crewNext = document.getElementById("crewNext");
    el.crewDots = document.getElementById("crewDots");
    el.crewPageLabel = document.getElementById("crewPageLabel");

    el.contactLayout = document.getElementById("contactLayout");
    el.contactTabs = document.getElementById("contactTabs");
    el.branchList = document.getElementById("branchList");
    el.contactForm = document.getElementById("contactForm");
    el.inputName = document.getElementById("inputName");
    el.inputPhone = document.getElementById("inputPhone");
    el.inputBranch = document.getElementById("inputBranch");
    el.inputMessage = document.getElementById("inputMessage");
    el.formError = document.getElementById("formError");

    el.aboutLayout = document.getElementById("aboutLayout");
    el.aboutTabs = document.getElementById("aboutTabs");
    el.aboutPillarsPanel = document.getElementById("aboutPillarsPanel");

    el.productModalBackdrop = document.getElementById("productModalBackdrop");
    el.productModalClose = document.getElementById("productModalClose");
    el.productModalVisual = document.getElementById("productModalVisual");
    el.productModalCat = document.getElementById("productModalCat");
    el.productModalTitle = document.getElementById("productModalTitle");
    el.productModalVariant = document.getElementById("productModalVariant");
    el.productModalDesc = document.getElementById("productModalDesc");
    el.productModalHighlights = document.getElementById("productModalHighlights");
    el.productAskBtn = document.getElementById("productAskBtn");

    el.empModalBackdrop = document.getElementById("empModalBackdrop");
    el.empModalClose = document.getElementById("empModalClose");
    el.empModalAvatar = document.getElementById("empModalAvatar");
    el.empModalRole = document.getElementById("empModalRole");
    el.empModalName = document.getElementById("empModalName");
    el.empModalBranch = document.getElementById("empModalBranch");
    el.empModalSocials = document.getElementById("empModalSocials");
    el.empGreetBtn = document.getElementById("empGreetBtn");

    el.toast = document.getElementById("toast");
  }

  function escapeHtml(text) {
    return String(text || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(msg) {
    if (!el.toast) return;
    el.toast.textContent = msg;
    el.toast.classList.add("is-show");
    el.toast.setAttribute("aria-hidden", "false");
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      el.toast.classList.remove("is-show");
      el.toast.setAttribute("aria-hidden", "true");
    }, 2400);
  }

  function copyText(value, label) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(
        function () {
          showToast(label + " disalin: " + value);
        },
        function () {
          fallbackCopy(value, label);
        }
      );
    } else {
      fallbackCopy(value, label);
    }
  }

  function fallbackCopy(value, label) {
    try {
      var ta = document.createElement("textarea");
      ta.value = value;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      showToast(label + " disalin: " + value);
    } catch (err) {
      showToast(label + ": " + value);
    }
  }

  /* ---------------- Drawer ---------------- */
  function openDrawer() {
    if (!el.mobileDrawer) return;
    el.mobileDrawer.classList.add("is-open");
    el.drawerBackdrop.classList.add("is-open");
    el.mobileDrawer.setAttribute("aria-hidden", "false");
    el.drawerBackdrop.setAttribute("aria-hidden", "false");
    el.menuToggle.setAttribute("aria-expanded", "true");
  }

  function closeDrawer() {
    if (!el.mobileDrawer) return;
    el.mobileDrawer.classList.remove("is-open");
    el.drawerBackdrop.classList.remove("is-open");
    el.mobileDrawer.setAttribute("aria-hidden", "true");
    el.drawerBackdrop.setAttribute("aria-hidden", "true");
    el.menuToggle.setAttribute("aria-expanded", "false");
  }

  /* ---------------- SPA Routing ---------------- */
  function setView(viewName, updateHash) {
    if (VALID_VIEWS.indexOf(viewName) === -1) viewName = "home";
    state.view = viewName;
    closeDrawer();

    var sections = document.querySelectorAll(".view");
    for (var i = 0; i < sections.length; i++) {
      var isTarget = sections[i].getAttribute("data-view") === viewName;
      sections[i].classList.toggle("is-active", isTarget);
    }

    var navItems = document.querySelectorAll("[data-nav]");
    for (var j = 0; j < navItems.length; j++) {
      var item = navItems[j];
      var match = item.getAttribute("data-nav") === viewName;
      if (item.classList.contains("nav-link") || item.classList.contains("drawer-link")) {
        item.classList.toggle("is-active", match);
        if (match) {
          item.setAttribute("aria-current", "page");
        } else {
          item.removeAttribute("aria-current");
        }
      }
    }

    if (updateHash !== false) {
      try {
        window.location.hash = "#" + viewName;
      } catch (err) {
        /* ignore if blocked by iframe sandbox */
      }
    }

    requestAnimationFrame(function () {
      if (viewName === "product") {
        layoutAndRenderProducts();
      } else if (viewName === "employee") {
        syncEmployeeTabUI();
        layoutAndRenderCrew();
      }
    });
  }

  function readInitialHash() {
    try {
      var raw = (window.location.hash || "").replace("#", "").trim().toLowerCase();
      return VALID_VIEWS.indexOf(raw) !== -1 ? raw : "home";
    } catch (err) {
      return "home";
    }
  }

  /* ---------------- Products ---------------- */
  function renderFilters() {
    if (!el.productFilterBar) return;
    var html = DATA.categories.map(function (cat) {
      var active = state.category === cat.id;
      return (
        '<button type="button" class="filter-pill' + (active ? " is-active" : "") + '"' +
        ' data-cat="' + escapeHtml(cat.id) + '" role="tab" aria-selected="' + active + '">' +
        escapeHtml(cat.label) +
        "</button>"
      );
    }).join("");
    el.productFilterBar.innerHTML = html;
  }

  function getFilteredProducts() {
    if (state.category === "semua") return DATA.products;
    return DATA.products.filter(function (item) {
      return item.category === state.category;
    });
  }

  function computeProductGridLayout() {
    var box = el.productStage;
    var w = box ? box.clientWidth : window.innerWidth;
    var h = box ? box.clientHeight : window.innerHeight - 200;
    var isShortLandscape = window.innerHeight <= 500 && window.innerWidth > window.innerHeight;

    var cols = 4;
    var rows = 2;

    if (isShortLandscape) {
      cols = w >= 720 ? 4 : 3;
      rows = 1;
    } else if (w < 540) {
      cols = 2;
      if (h >= 560) {
        rows = 3;
      } else if (h >= 340) {
        rows = 2;
      } else {
        rows = 1;
      }
    } else if (w < 840) {
      cols = 3;
      if (h >= 660) {
        rows = 3;
      } else if (h >= 380) {
        rows = 2;
      } else {
        rows = 1;
      }
    } else {
      cols = 4;
      rows = h >= 390 ? 2 : 1;
    }

    return { cols: cols, rows: rows, perPage: Math.max(1, cols * rows) };
  }

  function layoutAndRenderProducts() {
    if (!el.productGrid) return;
    var layout = computeProductGridLayout();
    state.productPerPage = layout.perPage;

    var list = getFilteredProducts();
    var totalPages = Math.max(1, Math.ceil(list.length / state.productPerPage));
    if (state.productPage >= totalPages) state.productPage = totalPages - 1;
    if (state.productPage < 0) state.productPage = 0;

    el.productGrid.style.gridTemplateColumns = "repeat(" + layout.cols + ", minmax(0, 1fr))";
    el.productGrid.style.gridTemplateRows = "repeat(" + layout.rows + ", minmax(0, 1fr))";

    var start = state.productPage * state.productPerPage;
    var slice = list.slice(start, start + state.productPerPage);

    el.productGrid.innerHTML = slice.map(function (p) {
      return (
        '<article class="product-card" tabindex="0" data-product-id="' + escapeHtml(p.id) + '" aria-label="Lihat detail ' + escapeHtml(p.name) + '">' +
          '<div class="product-art product-art--' + escapeHtml(p.category) + '">' +
            ICONS.getProductSvg(p.icon) +
          "</div>" +
          '<div class="product-meta-top">' +
            '<span class="badge-pill badge--' + escapeHtml(p.category) + '">' + escapeHtml(p.categoryLabel) + "</span>" +
            '<span class="product-size">' + escapeHtml(p.sizeLabel) + "</span>" +
          "</div>" +
          '<h3 class="product-title">' + escapeHtml(p.name) + "</h3>" +
          '<p class="product-sub">' + escapeHtml(p.shortDesc) + "</p>" +
          '<div class="product-foot">' +
            '<span class="product-type">' + escapeHtml(p.typeLabel) + "</span>" +
            '<span class="product-detail-chip">Detail &rarr;</span>' +
          "</div>" +
        "</article>"
      );
    }).join("");

    renderPager(el.productPager, el.productDots, el.productPageLabel, el.productPrev, el.productNext, state.productPage, totalPages);
  }

  /* ---------------- Employees ---------------- */
  function renderManagers() {
    if (!el.managerGrid) return;
    el.managerGrid.innerHTML = DATA.managers.map(function (m) {
      return (
        '<article class="emp-card emp-card--manager" tabindex="0" data-emp-type="manager" data-emp-id="' + escapeHtml(m.id) + '" aria-label="Profil Store Manager ' + escapeHtml(m.name) + '">' +
          '<div class="emp-avatar" style="background:' + escapeHtml(m.color) + '">' + escapeHtml(ICONS.getInitials(m.name)) + "</div>" +
          '<div class="emp-info">' +
            '<span class="role-badge role-badge--manager">' + escapeHtml(m.role) + "</span>" +
            '<h3 class="emp-name">' + escapeHtml(m.name) + "</h3>" +
            '<p class="emp-branch">' + escapeHtml(m.branch) + "</p>" +
            '<div class="emp-socials">' +
              '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(m.instagram) + '" data-copy-lbl="Instagram">' + ICONS.ui.instagram + "<span>IG</span></button>" +
              '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(m.tiktok) + '" data-copy-lbl="TikTok">' + ICONS.ui.tiktok + "<span>TT</span></button>" +
              '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(m.whatsapp) + '" data-copy-lbl="WhatsApp">' + ICONS.ui.whatsapp + "<span>WA</span></button>" +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function syncEmployeeTabUI() {
    if (!el.viewEmployee) return;
    el.viewEmployee.setAttribute("data-emp-active", state.empTab);
    if (!el.empTabs) return;
    var tabs = el.empTabs.querySelectorAll("[data-emp-tab]");
    for (var i = 0; i < tabs.length; i++) {
      var active = tabs[i].getAttribute("data-emp-tab") === state.empTab;
      tabs[i].classList.toggle("is-active", active);
      tabs[i].setAttribute("aria-selected", String(active));
    }
  }

  function computeCrewGridLayout() {
    var box = el.crewStage;
    var w = box ? box.clientWidth : window.innerWidth;
    var h = box ? box.clientHeight : 220;
    var isMobile = window.innerWidth <= 680;
    var isShortLandscape = window.innerHeight <= 500 && window.innerWidth > window.innerHeight;
    var isTabletPortrait = window.innerWidth > 680 && window.innerWidth <= 960 && window.innerHeight > window.innerWidth;

    if (isShortLandscape) {
      return { cols: w >= 700 ? 4 : 3, rows: 1, perPage: w >= 700 ? 4 : 3 };
    }

    if (isMobile) {
      var mRows = h >= 440 ? 4 : (h >= 300 ? 3 : 2);
      return { cols: 1, rows: mRows, perPage: mRows };
    }

    if (isTabletPortrait) {
      var tRows = h >= 360 ? 2 : 1;
      return { cols: 2, rows: tRows, perPage: 2 * tRows };
    }

    // Desktop & Tablet Landscape
    var dCols = w >= 900 ? 4 : 2;
    var dRows = h >= 390 ? 2 : 1;
    return { cols: dCols, rows: dRows, perPage: dCols * dRows };
  }

  function layoutAndRenderCrew() {
    if (!el.crewGrid) return;
    var layout = computeCrewGridLayout();
    state.crewPerPage = layout.perPage;

    var totalPages = Math.max(1, Math.ceil(DATA.crew.length / state.crewPerPage));
    if (state.crewPage >= totalPages) state.crewPage = totalPages - 1;
    if (state.crewPage < 0) state.crewPage = 0;

    el.crewGrid.style.gridTemplateColumns = "repeat(" + layout.cols + ", minmax(0, 1fr))";
    el.crewGrid.style.gridTemplateRows = "repeat(" + layout.rows + ", minmax(0, 1fr))";

    var start = state.crewPage * state.crewPerPage;
    var slice = DATA.crew.slice(start, start + state.crewPerPage);

    el.crewGrid.innerHTML = slice.map(function (c) {
      return (
        '<article class="emp-card emp-card--crew" tabindex="0" data-emp-type="crew" data-emp-id="' + escapeHtml(c.id) + '" aria-label="Profil Crew ' + escapeHtml(c.name) + '">' +
          '<div class="emp-avatar emp-avatar--crew" style="background:' + escapeHtml(c.color) + '">' + escapeHtml(ICONS.getInitials(c.name)) + "</div>" +
          '<div class="emp-info">' +
            '<span class="role-badge role-badge--crew">' + escapeHtml(c.role) + "</span>" +
            '<h3 class="emp-name">' + escapeHtml(c.name) + "</h3>" +
            '<p class="emp-branch emp-branch--rotate">Rotasi Lintas 3 Cabang</p>' +
          "</div>" +
          '<div class="emp-socials">' +
            '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(c.instagram) + '" data-copy-lbl="Instagram">' + ICONS.ui.instagram + "<span>IG</span></button>" +
            '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(c.tiktok) + '" data-copy-lbl="TikTok">' + ICONS.ui.tiktok + "<span>TT</span></button>" +
            '<button type="button" class="social-btn" data-copy-val="' + escapeHtml(c.whatsapp) + '" data-copy-lbl="WhatsApp">' + ICONS.ui.whatsapp + "<span>WA</span></button>" +
          "</div>" +
        "</article>"
      );
    }).join("");

    renderPager(el.crewPager, el.crewDots, el.crewPageLabel, el.crewPrev, el.crewNext, state.crewPage, totalPages);
  }

  /* ---------------- Shared Pager Renderer ---------------- */
  function renderPager(bar, dotsEl, labelEl, prevBtn, nextBtn, current, total) {
    if (!bar) return;
    bar.classList.toggle("is-hidden", total <= 1);
    prevBtn.disabled = current <= 0;
    nextBtn.disabled = current >= total - 1;
    labelEl.textContent = (current + 1) + " / " + total;

    var dotsHtml = "";
    for (var i = 0; i < total; i++) {
      dotsHtml += '<button type="button" class="pager-dot' + (i === current ? " is-active" : "") + '" data-page-idx="' + i + '" aria-label="Halaman ' + (i + 1) + '"></button>';
    }
    dotsEl.innerHTML = dotsHtml;
  }

  /* ---------------- Contact & About ---------------- */
  function renderBranches() {
    if (el.branchList) {
      el.branchList.innerHTML = DATA.branches.map(function (b) {
        return (
          '<article class="branch-card">' +
            '<div class="branch-head">' +
              '<h3 class="branch-name">' + escapeHtml(b.name) + "</h3>" +
              '<span class="branch-hours">' + escapeHtml(b.hours) + "</span>" +
            "</div>" +
            '<p class="branch-meta">' + escapeHtml(b.address) + "</p>" +
            '<div class="branch-foot">' +
              '<span class="branch-manager-tag">Store Manager: ' + escapeHtml(b.manager) + "</span>" +
              '<button type="button" class="copy-mini-btn" data-copy-val="' + escapeHtml(b.whatsapp) + '" data-copy-lbl="WhatsApp ' + escapeHtml(b.name) + '">Salin WA</button>' +
            "</div>" +
          "</article>"
        );
      }).join("");
    }

    if (el.inputBranch) {
      el.inputBranch.innerHTML = DATA.branches.map(function (b) {
        return '<option value="' + escapeHtml(b.name) + '">' + escapeHtml(b.name) + "</option>";
      }).join("");
    }
  }

  function renderPillars() {
    if (!el.aboutPillarsPanel) return;
    el.aboutPillarsPanel.innerHTML = DATA.pillars.map(function (item) {
      return (
        '<article class="pillar-card">' +
          '<div class="pillar-icon" style="background:' + escapeHtml(item.bg) + ";color:" + escapeHtml(item.color) + '">' +
            (ICONS.ui[item.icon] || ICONS.ui.sparkle) +
          "</div>" +
          '<h3 class="pillar-title">' + escapeHtml(item.title) + "</h3>" +
          '<p class="pillar-desc">' + escapeHtml(item.desc) + "</p>" +
        "</article>"
      );
    }).join("");
  }

  /* ---------------- Modals ---------------- */
  function openProductModal(productId) {
    var found = DATA.products.find(function (p) { return p.id === productId; });
    if (!found) return;
    state.activeProduct = found;

    el.productModalVisual.className = "modal-visual product-art--" + found.category;
    el.productModalVisual.innerHTML = ICONS.getProductSvg(found.icon);
    el.productModalCat.className = "badge-pill badge--" + found.category;
    el.productModalCat.textContent = found.categoryLabel;
    el.productModalTitle.textContent = found.name;
    el.productModalVariant.textContent = found.typeLabel + " · " + found.sizeLabel;
    el.productModalDesc.textContent = found.fullDesc;
    el.productModalHighlights.innerHTML = found.highlights.map(function (h) {
      return "<li>" + escapeHtml(h) + "</li>";
    }).join("");

    el.productModalBackdrop.classList.add("is-open");
    el.productModalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeProductModal() {
    el.productModalBackdrop.classList.remove("is-open");
    el.productModalBackdrop.setAttribute("aria-hidden", "true");
    state.activeProduct = null;
  }

  function openEmployeeModal(type, empId) {
    var pool = type === "manager" ? DATA.managers : DATA.crew;
    var found = pool.find(function (e) { return e.id === empId; });
    if (!found) return;
    state.activeEmployee = found;

    el.empModalAvatar.style.background = found.color;
    el.empModalAvatar.textContent = ICONS.getInitials(found.name);
    el.empModalRole.className = "role-badge " + (type === "manager" ? "role-badge--manager" : "role-badge--crew");
    el.empModalRole.textContent = found.role;
    el.empModalName.textContent = found.name;
    el.empModalBranch.textContent = type === "manager"
      ? found.branch
      : "Rotating Crew · Lintas 3 Cabang (Sekeloa, Teka, Cigadung)";

    var socialList = [
      { key: "Instagram", icon: ICONS.ui.instagram, value: found.instagram },
      { key: "TikTok", icon: ICONS.ui.tiktok, value: found.tiktok },
      { key: "WhatsApp", icon: ICONS.ui.whatsapp, value: found.whatsapp }
    ];

    el.empModalSocials.innerHTML = socialList.map(function (s) {
      return (
        '<div class="modal-social-row">' +
          '<div class="modal-social-left">' +
            s.icon +
            '<div><span class="modal-social-label">' + escapeHtml(s.key) + '</span>' +
            '<span class="modal-social-val">' + escapeHtml(s.value) + "</span></div>" +
          "</div>" +
          '<button type="button" class="copy-mini-btn" data-copy-val="' + escapeHtml(s.value) + '" data-copy-lbl="' + escapeHtml(s.key) + '">Salin</button>' +
        "</div>"
      );
    }).join("");

    el.empModalBackdrop.classList.add("is-open");
    el.empModalBackdrop.setAttribute("aria-hidden", "false");
  }

  function closeEmployeeModal() {
    el.empModalBackdrop.classList.remove("is-open");
    el.empModalBackdrop.setAttribute("aria-hidden", "true");
    state.activeEmployee = null;
  }

  /* ---------------- Swipe Helper ---------------- */
  function attachSwipe(container, onPrev, onNext) {
    if (!container) return;
    var startX = 0;
    var startY = 0;
    container.addEventListener("touchstart", function (e) {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
    }, { passive: true });

    container.addEventListener("touchend", function (e) {
      if (!e.changedTouches || !e.changedTouches.length) return;
      var dx = e.changedTouches[0].clientX - startX;
      var dy = e.changedTouches[0].clientY - startY;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        if (dx < 0) onNext();
        else onPrev();
      }
    }, { passive: true });
  }

  /* ---------------- Event Binding ---------------- */
  function bindEvents() {
    // Global click delegation
    document.addEventListener("click", function (e) {
      var copyBtn = e.target.closest("[data-copy-val]");
      if (copyBtn) {
        e.stopPropagation();
        copyText(copyBtn.getAttribute("data-copy-val"), copyBtn.getAttribute("data-copy-lbl") || "Info");
        return;
      }

      var navBtn = e.target.closest("[data-nav]");
      if (navBtn) {
        e.preventDefault();
        setView(navBtn.getAttribute("data-nav"));
        return;
      }

      var filterGo = e.target.closest("[data-filter-go]");
      if (filterGo) {
        state.category = filterGo.getAttribute("data-filter-go");
        state.productPage = 0;
        renderFilters();
        setView("product");
        return;
      }

      var filterBtn = e.target.closest("[data-cat]");
      if (filterBtn) {
        state.category = filterBtn.getAttribute("data-cat");
        state.productPage = 0;
        renderFilters();
        layoutAndRenderProducts();
        return;
      }

      var empTabBtn = e.target.closest("[data-emp-tab]");
      if (empTabBtn) {
        state.empTab = empTabBtn.getAttribute("data-emp-tab");
        syncEmployeeTabUI();
        if (state.empTab === "crew") {
          requestAnimationFrame(layoutAndRenderCrew);
        }
        return;
      }

      var contactTabBtn = e.target.closest("[data-contact-tab]");
      if (contactTabBtn) {
        state.contactTab = contactTabBtn.getAttribute("data-contact-tab");
        el.contactLayout.setAttribute("data-active-tab", state.contactTab);
        var cTabs = el.contactTabs.querySelectorAll("[data-contact-tab]");
        for (var i = 0; i < cTabs.length; i++) {
          var isAct = cTabs[i].getAttribute("data-contact-tab") === state.contactTab;
          cTabs[i].classList.toggle("is-active", isAct);
          cTabs[i].setAttribute("aria-selected", String(isAct));
        }
        return;
      }

      var aboutTabBtn = e.target.closest("[data-about-tab]");
      if (aboutTabBtn) {
        state.aboutTab = aboutTabBtn.getAttribute("data-about-tab");
        el.aboutLayout.setAttribute("data-active-tab", state.aboutTab);
        var aTabs = el.aboutTabs.querySelectorAll("[data-about-tab]");
        for (var j = 0; j < aTabs.length; j++) {
          var aAct = aTabs[j].getAttribute("data-about-tab") === state.aboutTab;
          aTabs[j].classList.toggle("is-active", aAct);
          aTabs[j].setAttribute("aria-selected", String(aAct));
        }
        return;
      }

      var prodCard = e.target.closest("[data-product-id]");
      if (prodCard) {
        openProductModal(prodCard.getAttribute("data-product-id"));
        return;
      }

      var empCard = e.target.closest("[data-emp-id]");
      if (empCard) {
        openEmployeeModal(empCard.getAttribute("data-emp-type"), empCard.getAttribute("data-emp-id"));
        return;
      }
    });

    // Keyboard activation for cards & Escape/Arrows
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        closeDrawer();
        closeProductModal();
        closeEmployeeModal();
        return;
      }

      if (e.key === "Enter" || e.key === " ") {
        var card = e.target.closest && e.target.closest(".product-card, .emp-card");
        if (card) {
          e.preventDefault();
          card.click();
          return;
        }
      }

      if (el.productModalBackdrop.classList.contains("is-open") || el.empModalBackdrop.classList.contains("is-open")) {
        return;
      }

      var tag = (document.activeElement && document.activeElement.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (e.key === "ArrowRight") {
        if (state.view === "product") el.productNext.click();
        else if (state.view === "employee") el.crewNext.click();
      } else if (e.key === "ArrowLeft") {
        if (state.view === "product") el.productPrev.click();
        else if (state.view === "employee") el.crewPrev.click();
      }
    });

    // Drawer controls
    el.menuToggle.addEventListener("click", openDrawer);
    el.drawerClose.addEventListener("click", closeDrawer);
    el.drawerBackdrop.addEventListener("click", closeDrawer);

    // Product pager
    el.productPrev.addEventListener("click", function () {
      if (state.productPage > 0) {
        state.productPage -= 1;
        layoutAndRenderProducts();
      }
    });
    el.productNext.addEventListener("click", function () {
      var total = Math.ceil(getFilteredProducts().length / state.productPerPage);
      if (state.productPage < total - 1) {
        state.productPage += 1;
        layoutAndRenderProducts();
      }
    });
    el.productDots.addEventListener("click", function (e) {
      var dot = e.target.closest("[data-page-idx]");
      if (!dot) return;
      state.productPage = Number(dot.getAttribute("data-page-idx")) || 0;
      layoutAndRenderProducts();
    });

    // Crew pager
    el.crewPrev.addEventListener("click", function () {
      if (state.crewPage > 0) {
        state.crewPage -= 1;
        layoutAndRenderCrew();
      }
    });
    el.crewNext.addEventListener("click", function () {
      var total = Math.ceil(DATA.crew.length / state.crewPerPage);
      if (state.crewPage < total - 1) {
        state.crewPage += 1;
        layoutAndRenderCrew();
      }
    });
    el.crewDots.addEventListener("click", function (e) {
      var dot = e.target.closest("[data-page-idx]");
      if (!dot) return;
      state.crewPage = Number(dot.getAttribute("data-page-idx")) || 0;
      layoutAndRenderCrew();
    });

    // Touch swipe on paged stages
    attachSwipe(el.productStage, function () { el.productPrev.click(); }, function () { el.productNext.click(); });
    attachSwipe(el.crewStage, function () { el.crewPrev.click(); }, function () { el.crewNext.click(); });

    // Modal controls
    el.productModalClose.addEventListener("click", closeProductModal);
    el.productModalBackdrop.addEventListener("click", function (e) {
      if (e.target === el.productModalBackdrop) closeProductModal();
    });
    el.productAskBtn.addEventListener("click", function () {
      var p = state.activeProduct;
      closeProductModal();
      state.contactTab = "form";
      el.contactLayout.setAttribute("data-active-tab", "form");
      if (p) {
        el.inputMessage.value = "Halo Ardy Petshop, saya ingin tanya stok " + p.name + " (" + p.sizeLabel + ").";
      }
      setView("contact");
      var tabs = el.contactTabs.querySelectorAll("[data-contact-tab]");
      for (var i = 0; i < tabs.length; i++) {
        var active = tabs[i].getAttribute("data-contact-tab") === "form";
        tabs[i].classList.toggle("is-active", active);
        tabs[i].setAttribute("aria-selected", String(active));
      }
    });

    el.empModalClose.addEventListener("click", closeEmployeeModal);
    el.empModalBackdrop.addEventListener("click", function (e) {
      if (e.target === el.empModalBackdrop) closeEmployeeModal();
    });
    el.empGreetBtn.addEventListener("click", function () {
      var emp = state.activeEmployee;
      closeEmployeeModal();
      state.contactTab = "form";
      el.contactLayout.setAttribute("data-active-tab", "form");
      if (emp) {
        if (emp.branch && el.inputBranch) el.inputBranch.value = emp.branch;
        el.inputMessage.value = "Halo " + emp.name + ", saya ingin bertanya seputar produk di Ardy Petshop.";
      }
      setView("contact");
      var tabs = el.contactTabs.querySelectorAll("[data-contact-tab]");
      for (var i = 0; i < tabs.length; i++) {
        var active = tabs[i].getAttribute("data-contact-tab") === "form";
        tabs[i].classList.toggle("is-active", active);
        tabs[i].setAttribute("aria-selected", String(active));
      }
    });

    // Contact form validation
    el.contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = (el.inputName.value || "").trim();
      var phone = (el.inputPhone.value || "").trim();
      var branch = el.inputBranch.value || "Ardy Petshop Sekeloa";
      var msg = (el.inputMessage.value || "").trim();

      if (name.length < 2) {
        el.formError.textContent = "Mohon isi nama kamu minimal 2 karakter.";
        el.inputName.focus();
        return;
      }
      if (!/^[0-9+\-\s]{8,18}$/.test(phone)) {
        el.formError.textContent = "Mohon masukkan nomor WhatsApp yang valid.";
        el.inputPhone.focus();
        return;
      }
      if (msg.length < 6) {
        el.formError.textContent = "Mohon tulis pesan atau nama produk yang dicari.";
        el.inputMessage.focus();
        return;
      }

      el.formError.textContent = "";
      el.contactForm.reset();
      showToast("Pesan demo tersimpan untuk " + branch + "!");
    });

    // Browser hash change (Back/Forward buttons)
    window.addEventListener("hashchange", function () {
      setView(readInitialHash(), false);
    });

    // Responsive recalculation on resize / orientation change
    var resizeTimer = null;
    window.addEventListener("resize", function () {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(function () {
        if (state.view === "product") layoutAndRenderProducts();
        if (state.view === "employee") layoutAndRenderCrew();
      }, 90);
    });
  }

  function init() {
    cacheElements();

    // Inject SVG brand marks & hero artwork
    if (el.headerBrandLogo) el.headerBrandLogo.innerHTML = ICONS.brandLogo;
    if (el.drawerBrandLogo) el.drawerBrandLogo.innerHTML = ICONS.brandLogo;
    if (el.heroIllustration) el.heroIllustration.innerHTML = ICONS.heroScene;

    renderFilters();
    renderManagers();
    renderBranches();
    renderPillars();
    bindEvents();

    var initial = readInitialHash();
    setView(initial, false);
    // Pre-layout hidden stages once on idle so first switch is instant
    layoutAndRenderProducts();
    layoutAndRenderCrew();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
