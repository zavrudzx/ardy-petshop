/* =========================================================
   Ardy Petshop - Modul Mini Games (V1)
   File: js/game.js
   Pilihan Game:
   1. Tangkap Pakan Anabul (Arcade Refleks & Maskot)
   2. Kuis Sahabat Anabul (Trivia Nutrisi & Perawatan)
   ========================================================= */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    catcherBest: "ardy_petshop_game_catcher_best_v1",
    quizBest: "ardy_petshop_game_quiz_best_v1"
  };

  /* Fallback SVG ringan jika ikon belum ada di window.ARDY_ICONS */
  const FALLBACK_SVGS = {
    petCat: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="20" fill="#FFB085"/><path d="M16 22L14 10L25 17Z" fill="#FFB085"/><path d="M48 22L50 10L39 17Z" fill="#FFB085"/><circle cx="25" cy="32" r="2.8" fill="#2B2623"/><circle cx="39" cy="32" r="2.8" fill="#2B2623"/><path d="M29 38Q32 41 35 38" stroke="#2B2623" stroke-width="2.5" stroke-linecap="round"/></svg>',
    petDog: '<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="34" r="20" fill="#D9A066"/><ellipse cx="13" cy="32" rx="6" ry="13" fill="#9C6635"/><ellipse cx="51" cy="32" rx="6" ry="13" fill="#9C6635"/><circle cx="25" cy="31" r="2.8" fill="#2B2623"/><circle cx="39" cy="31" r="2.8" fill="#2B2623"/><ellipse cx="32" cy="37" rx="4" ry="3" fill="#2B2623"/></svg>',
    petRabbit: '<svg viewBox="0 0 64 64" fill="none"><ellipse cx="24" cy="17" rx="5" ry="13" fill="#F3DCE2"/><ellipse cx="40" cy="17" rx="5" ry="13" fill="#F3DCE2"/><circle cx="32" cy="38" r="18" fill="#F8ECEF"/><circle cx="26" cy="36" r="2.6" fill="#2B2623"/><circle cx="38" cy="36" r="2.6" fill="#2B2623"/><circle cx="32" cy="41" r="2.5" fill="#E87A90"/></svg>',
    petHamster: '<svg viewBox="0 0 64 64" fill="none"><circle cx="18" cy="21" r="6" fill="#F2B880"/><circle cx="46" cy="21" r="6" fill="#F2B880"/><circle cx="32" cy="36" r="19" fill="#FAD2A8"/><circle cx="22" cy="40" r="5" fill="#FFAE9E" opacity="0.6"/><circle cx="42" cy="40" r="5" fill="#FFAE9E" opacity="0.6"/><circle cx="25" cy="33" r="2.6" fill="#2B2623"/><circle cx="39" cy="33" r="2.6" fill="#2B2623"/></svg>',
    paw: '<svg viewBox="0 0 64 64" fill="none"><circle cx="20" cy="22" r="5.5" fill="currentColor"/><circle cx="32" cy="18" r="5.5" fill="currentColor"/><circle cx="44" cy="22" r="5.5" fill="currentColor"/><path d="M20 39C20 32 25 28 32 28C39 28 44 32 44 39C44 45 39 48 32 48C25 48 20 45 20 39Z" fill="currentColor"/></svg>'
  };

  function getIconSvg(name) {
    if (window.ARDY_ICONS && typeof window.ARDY_ICONS[name] === "string") {
      return window.ARDY_ICONS[name];
    }
    return FALLBACK_SVGS[name] || FALLBACK_SVGS.paw;
  }

  function getBestScore(key) {
    try {
      return parseInt(localStorage.getItem(key) || "0", 10) || 0;
    } catch (_) {
      return 0;
    }
  }

  function setBestScore(key, val) {
    try {
      const prev = getBestScore(key);
      if (val > prev) {
        localStorage.setItem(key, String(val));
        return true;
      }
    } catch (_) {}
    return false;
  }

  /* =========================================================
     DATA GAME 1: TANGKAP PAKAN ANABUL
     ========================================================= */
  const PET_PROFILES = [
    { id: "cat", name: "Kucing", icon: "petCat", favEmoji: "🐟", extraEmoji: "🥫" },
    { id: "dog", name: "Anjing", icon: "petDog", favEmoji: "🦴", extraEmoji: "🥩" },
    { id: "rabbit", name: "Kelinci", icon: "petRabbit", favEmoji: "🥕", extraEmoji: "🥬" },
    { id: "hamster", name: "Hamster", icon: "petHamster", favEmoji: "🌻", extraEmoji: "🥜" }
  ];

  const HAZARDS = ["🧶", "🌵", "🥫"];

  /* =========================================================
     DATA GAME 2: KUIS SAHABAT ANABUL (15 Bank Soal Edukasi)
     ========================================================= */
  const QUIZ_BANK = [
    {
      category: "Kucing",
      question: "Mengapa mengombinasikan dry food dengan wet food sangat baik bagi kucing dewasa?",
      options: [
        "Membantu menambah asupan cairan harian dan menjaga saluran kemih",
        "Supaya kucing berhenti minum air putih sepenuhnya",
        "Agar gigi kucing tidak perlu mengunyah makanan",
        "Karena wet food bisa disimpan terbuka selama seminggu"
      ],
      answer: 0,
      fact: "Kucing secara alami memiliki dorongan minum yang rendah, sehingga wet food membantu menjaga hidrasi tubuhnya."
    },
    {
      category: "Kucing",
      question: "Di mana sebaiknya posisi mangkuk air minum kucing ditempatkan?",
      options: [
        "Terpisah dan agak jauh dari litter box (kotak pasir)",
        "Tepat menempel di samping kotak pasir",
        "Di tempat tertutup tanpa cahaya",
        "Di dalam kandang yang sempit"
      ],
      answer: 0,
      fact: "Kucing cenderung enggan minum jika wadah airnya berada terlalu dekat dengan area buang air."
    },
    {
      category: "Kucing",
      question: "Berapa hari waktu ideal untuk melakukan transisi merek pakan baru pada kucing?",
      options: [
        "5–7 hari secara bertahap",
        "Langsung diganti 100% dalam sekali makan",
        "Cukup 1 jam saja",
        "Harus menunggu 2 bulan"
      ],
      answer: 0,
      fact: "Transisi bertahap selama 5–7 hari membantu sistem pencernaan kucing beradaptasi tanpa kaget."
    },
    {
      category: "Anjing",
      question: "Pada hari ke-1 dan ke-2 transisi pakan anjing, berapa perbandingan campuran yang disarankan?",
      options: [
        "75% pakan lama dan 25% pakan baru",
        "10% pakan lama dan 90% pakan baru",
        "100% pakan baru dicampur air es",
        "50% camilan dan 50% vitamin"
      ],
      answer: 0,
      fact: "Memulai dengan porsi 75% pakan lama mencegah risiko perut kembung atau feses lembek pada anjing."
    },
    {
      category: "Anjing",
      question: "Apa manfaat utama memberikan camilan kunyah (dental/training snack) secara terukur pada anjing?",
      options: [
        "Mendukung latihan kepatuhan dan membantu membersihkan plak gigi",
        "Menggantikan seluruh kebutuhan air minum harian",
        "Membuat anjing tidur sepanjang hari",
        "Menghilangkan kebutuhan pakan utama"
      ],
      answer: 0,
      fact: "Camilan anjing efektif sebagai hadiah positif saat melatih perintah dasar sekaligus stimulasi mengunyah."
    },
    {
      category: "Kelinci",
      question: "Lebih dari 70% menu harian kelinci idealnya berasal dari jenis pakan apa?",
      options: [
        "Rumput hay berserat tinggi (seperti Timothy Hay)",
        "Biji-bijian berminyak dan roti",
        "Buah-buahan manis dalam jumlah banyak",
        "Pakan kucing berprotein tinggi"
      ],
      answer: 0,
      fact: "Serat kasar pada rumput hay wajib tersedia setiap hari untuk menjaga gerak usus dan mengikis gigi kelinci yang terus tumbuh."
    },
    {
      category: "Kelinci",
      question: "Mengapa kelinci perlu terus mengunyah serat panjang seperti rumput hay?",
      options: [
        "Karena gigi kelinci terus tumbuh sepanjang hidupnya",
        "Karena kelinci tidak memiliki gigi geraham",
        "Supaya telinga kelinci tetap berdiri tegak",
        "Agar kelinci tidak perlu minum air"
      ],
      answer: 0,
      fact: "Gerakan mengunyah serat panjang membantu mengikis gigi kelinci secara alami agar tidak tumbuh berlebih."
    },
    {
      category: "Hamster",
      question: "Bagaimana cara yang aman membersihkan bulu dan minyak berlebih pada hamster?",
      options: [
        "Menyediakan pasir mandi khusus hamster (bathing sand)",
        "Memandikannya dengan air hangat dan sampo",
        "Menyemprotkan parfum ruangan ke kandang",
        "Menggunakan pasir kucing yang menggumpal"
      ],
      answer: 0,
      fact: "Hamster tidak boleh dimandikan dengan air karena berisiko hipotermia dan stres; gunakan pasir mandi halus bebas debu."
    },
    {
      category: "Hamster",
      question: "Mengapa pasir kucing menggumpal tidak boleh dipakai sebagai pasir mandi hamster?",
      options: [
        "Berisiko tertelan dan menyumbat saluran pencernaan hamster",
        "Karena warnanya terlalu cerah",
        "Membuat hamster tumbuh terlalu besar",
        "Karena pasir kucing cepat menguap"
      ],
      answer: 0,
      fact: "Hamster sering memasukkan bahan ke kantong pipinya, sehingga pasir menggumpal sangat berbahaya jika masuk ke mulut."
    },
    {
      category: "Perawatan",
      question: "Seberapa sering air minum di mangkuk anabul sebaiknya diganti?",
      options: [
        "Minimal 2 kali sehari agar tetap segar dan bebas remah pakan",
        "Seminggu sekali saat mangkuk kosong",
        "Sebulan sekali saja",
        "Hanya saat cuaca mendung"
      ],
      answer: 0,
      fact: "Air yang bersih dan segar mendorong anabul lebih rajin minum setiap hari."
    },
    {
      category: "Perawatan",
      question: "Apa langkah pertama saat membawa pulang anabul baru ke rumah di hari pertama?",
      options: [
        "Menyiapkan ruang tenang dengan wadah makan, minum, dan alas tidur siap pakai",
        "Langsung memandikannya dengan air dingin",
        "Mengajaknya bermain ramai-ramai tanpa henti",
        "Mengganti langsung semua jenis pakannya"
      ],
      answer: 0,
      fact: "Lingkungan yang tenang dan perlengkapan yang sudah siap membantu anabul cepat merasa aman di rumah barunya."
    },
    {
      category: "Kucing",
      question: "Nutrisi apa yang harus berada di urutan teratas komposisi pakan kucing?",
      options: [
        "Sumber protein hewani (seperti ayam, ikan, atau daging)",
        "Gula dan pemanis buatan",
        "Pewarna makanan sintetis",
        "Garam dapur tinggi"
      ],
      answer: 0,
      fact: "Kucing adalah karnivora obligat yang membutuhkan protein hewani sebagai fondasi utama nutrisinya."
    },
    {
      category: "Aksesori",
      question: "Apa fungsi utama mainan interaktif seperti tongkat bulu atau bola krincing untuk anabul rumahan?",
      options: [
        "Melatih gerak fisik dan mencegah stres akibat kebosanan",
        "Menggantikan kebutuhan nutrisi harian",
        "Membuat anabul lupa waktu makan",
        "Hanya sebagai hiasan lemari"
      ],
      answer: 0,
      fact: "Bermain aktif 10–15 menit setiap hari menjaga berat badan ideal sekaligus mempererat ikatan dengan pemilik."
    },
    {
      category: "Hamster",
      question: "Kapan waktu aktif alami sebagian besar jenis hamster (seperti Syrian & Winter White)?",
      options: [
        "Sore menjelang malam hari (krepuskular/nokturnal)",
        "Tepat pukul 12 siang di bawah terik matahari",
        "Hanya saat hujan deras",
        "Hamster aktif 24 jam tanpa tidur"
      ],
      answer: 0,
      fact: "Hamster beristirahat di siang hari dan mulai aktif bermain atau berlari di roda putar pada sore hingga malam hari."
    },
    {
      category: "Ardy Petshop",
      question: "Pukul berapa jam operasional harian seluruh cabang Ardy Petshop?",
      options: [
        "Setiap hari pukul 08.00–21.00 WIB",
        "Hanya hari Minggu pukul 10.00–14.00 WIB",
        "Buka 24 jam khusus hari Senin",
        "Pukul 13.00–17.00 WIB"
      ],
      answer: 0,
      fact: "Ardy Petshop Sekeloa, Teka Petshop, dan Ardy Petshop Cigadung melayani kebutuhan anabul setiap hari pukul 08.00–21.00 WIB."
    }
  ];

  /* =========================================================
     STATE KONTROLER UTAMA
     ========================================================= */
  let rootEl = null;
  let activeScreen = "lobby"; // 'lobby' | 'catcher' | 'quiz'
  let catcherState = null;
  let quizState = null;

  function stopCatcherLoop() {
    if (!catcherState) return;
    catcherState.running = false;
    if (catcherState.rafId) {
      cancelAnimationFrame(catcherState.rafId);
      catcherState.rafId = null;
    }
    if (catcherState.keyHandlerDown) {
      window.removeEventListener("keydown", catcherState.keyHandlerDown);
    }
    if (catcherState.keyHandlerUp) {
      window.removeEventListener("keyup", catcherState.keyHandlerUp);
    }
  }

  function clearQuizTimer() {
    if (quizState && quizState.timerId) {
      clearInterval(quizState.timerId);
      quizState.timerId = null;
    }
  }

  /* =========================================================
     RENDER 1: LOBBY PILIHAN GAME
     ========================================================= */
  function renderLobby() {
    stopCatcherLoop();
    clearQuizTimer();
    activeScreen = "lobby";

    const catcherBest = getBestScore(STORAGE_KEYS.catcherBest);
    const quizBest = getBestScore(STORAGE_KEYS.quizBest);

    rootEl.innerHTML = `
      <div class="ap-game-shell">
        <div class="ap-game-hero">
          <div class="ap-game-hero-text">
            <h2>Zona Main Anabul</h2>
            <p>Pilih permainan ringan sambil menemani waktu santai anabul kesayanganmu.</p>
          </div>
          <span class="ap-game-badge">2 Mini-Game Gratis</span>
        </div>

        <div class="ap-game-lobby-grid">
          <article class="ap-game-card">
            <div>
              <div class="ap-game-card-top">
                <div class="ap-game-icon-wrap ap-tone-peach">
                  ${getIconSvg("petCat")}
                </div>
                <span class="ap-game-record-pill">Rekor: ${catcherBest}</span>
              </div>
              <h3 style="margin-top:12px;">1. Tangkap Pakan Anabul</h3>
              <p>Pilih maskot kucing, anjing, kelinci, atau hamster. Geser kiri–kanan untuk menangkap pakan bergizi dan hindari rintangan!</p>
              <div class="ap-game-tags">
                <span class="ap-game-tag">Refleks Cepat</span>
                <span class="ap-game-tag">4 Maskot</span>
                <span class="ap-game-tag">3 Nyawa</span>
              </div>
            </div>
            <button type="button" class="ap-game-btn ap-game-btn-primary" data-start-game="catcher">
              Mainkan Tangkap Pakan
            </button>
          </article>

          <article class="ap-game-card">
            <div>
              <div class="ap-game-card-top">
                <div class="ap-game-icon-wrap ap-tone-mint">
                  ${getIconSvg("petDog")}
                </div>
                <span class="ap-game-record-pill">Rekor: ${quizBest}</span>
              </div>
              <h3 style="margin-top:12px;">2. Kuis Sahabat Anabul</h3>
              <p>Uji pengetahuanmu lewat 6 pertanyaan singkat seputar nutrisi, kebiasaan, dan perawatan hewan peliharaan.</p>
              <div class="ap-game-tags">
                <span class="ap-game-tag">6 Soal Acak</span>
                <span class="ap-game-tag">Fakta Edukatif</span>
                <span class="ap-game-tag">Santai</span>
              </div>
            </div>
            <button type="button" class="ap-game-btn ap-game-btn-mint" data-start-game="quiz">
              Mulai Kuis Anabul
            </button>
          </article>
        </div>
      </div>
    `;

    rootEl.querySelector('[data-start-game="catcher"]').addEventListener("click", () => {
      renderCatcherScreen();
    });
    rootEl.querySelector('[data-start-game="quiz"]').addEventListener("click", () => {
      startQuizGame();
    });
  }

  /* =========================================================
     RENDER 2: TANGKAP PAKAN ANABUL
     ========================================================= */
  function renderCatcherScreen(selectedPetId) {
    stopCatcherLoop();
    clearQuizTimer();
    activeScreen = "catcher";

    const petId = selectedPetId || (catcherState && catcherState.petId) || "cat";
    const pet = PET_PROFILES.find((p) => p.id === petId) || PET_PROFILES[0];
    const best = getBestScore(STORAGE_KEYS.catcherBest);

    catcherState = {
      petId: pet.id,
      pet: pet,
      running: false,
      score: 0,
      lives: 3,
      combo: 0,
      playerX: 50, // persen 10..90
      moveDir: 0,  // -1 kiri, 1 kanan, 0 diam
      items: [],
      nextId: 1,
      spawnTimer: 0,
      lastTime: 0,
      rafId: null,
      keyHandlerDown: null,
      keyHandlerUp: null
    };

    const petButtonsHtml = PET_PROFILES.map(
      (p) => `
        <button type="button" class="ap-pet-chip ${p.id === pet.id ? "is-selected" : ""}" data-pick-pet="${p.id}">
          ${getIconSvg(p.icon)}
          <span>${p.name}</span>
        </button>
      `
    ).join("");

    rootEl.innerHTML = `
      <div class="ap-game-shell">
        <div class="ap-game-topbar">
          <button type="button" class="ap-game-btn ap-game-btn-ghost" id="ap-catcher-back">
            ← Pilih Game
          </button>
          <div class="ap-game-hud">
            <span class="ap-hud-chip">Skor: <strong id="ap-c-score">0</strong></span>
            <span class="ap-hud-chip">Rekor: <strong id="ap-c-best">${best}</strong></span>
            <span class="ap-hud-chip">Nyawa: <span class="ap-hearts" id="ap-c-lives">♥♥♥</span></span>
          </div>
        </div>

        <div class="ap-catcher-wrap">
          <div class="ap-pet-selector" id="ap-pet-selector">
            ${petButtonsHtml}
          </div>

          <div class="ap-catcher-arena" id="ap-catcher-arena">
            <div class="ap-catcher-player" id="ap-catcher-player" style="left: 50%;">
              ${getIconSvg(pet.icon)}
            </div>

            <div class="ap-catcher-overlay" id="ap-catcher-overlay">
              <h4>Tangkap ${pet.favEmoji} ${pet.extraEmoji} & Hindari ${HAZARDS.join(" ")}</h4>
              <p>Geser jari di layar arena, pakai tombol panah kiri/kanan di bawah, atau tombol keyboard <strong>← →</strong>.</p>
              <button type="button" class="ap-game-btn ap-game-btn-primary" id="ap-catcher-start">
                Mulai Main
              </button>
            </div>
          </div>

          <div class="ap-catcher-controls">
            <button type="button" class="ap-pad-btn" id="ap-pad-left">◀ Geser Kiri</button>
            <button type="button" class="ap-pad-btn" id="ap-pad-right">Geser Kanan ▶</button>
          </div>
        </div>
      </div>
    `;

    const arenaEl = rootEl.querySelector("#ap-catcher-arena");
    const playerEl = rootEl.querySelector("#ap-catcher-player");
    const overlayEl = rootEl.querySelector("#ap-catcher-overlay");
    const scoreEl = rootEl.querySelector("#ap-c-score");
    const bestEl = rootEl.querySelector("#ap-c-best");
    const livesEl = rootEl.querySelector("#ap-c-lives");

    rootEl.querySelector("#ap-catcher-back").addEventListener("click", renderLobby);

    rootEl.querySelectorAll("[data-pick-pet]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (catcherState && catcherState.running) return;
        renderCatcherScreen(btn.getAttribute("data-pick-pet"));
      });
    });

    function updateHud() {
      scoreEl.textContent = String(catcherState.score);
      livesEl.textContent = "♥".repeat(Math.max(0, catcherState.lives)) + "♡".repeat(Math.max(0, 3 - catcherState.lives));
    }

    function spawnFloatText(xPct, yPx, text, cls) {
      const tag = document.createElement("div");
      tag.className = `ap-float-score ${cls}`;
      tag.style.left = `${xPct}%`;
      tag.style.top = `${yPx}px`;
      tag.textContent = text;
      arenaEl.appendChild(tag);
      setTimeout(() => tag.remove(), 660);
    }

    function setPlayerPercentFromClientX(clientX) {
      const rect = arenaEl.getBoundingClientRect();
      if (!rect.width) return;
      const rel = ((clientX - rect.left) / rect.width) * 100;
      catcherState.playerX = Math.max(9, Math.min(91, rel));
      playerEl.style.left = `${catcherState.playerX}%`;
    }

    /* Kontrol sentuh & pointer langsung di arena */
    arenaEl.addEventListener("pointerdown", (e) => {
      if (!catcherState.running) return;
      setPlayerPercentFromClientX(e.clientX);
    });
    arenaEl.addEventListener("pointermove", (e) => {
      if (!catcherState.running) return;
      if (e.pointerType === "mouse" && e.buttons === 0) return;
      setPlayerPercentFromClientX(e.clientX);
    });

    /* Tombol pad bawah (tahan tekan) */
    const leftBtn = rootEl.querySelector("#ap-pad-left");
    const rightBtn = rootEl.querySelector("#ap-pad-right");

    const bindHold = (btn, dir) => {
      btn.addEventListener("pointerdown", (e) => {
        e.preventDefault();
        if (catcherState) catcherState.moveDir = dir;
      });
      const release = () => {
        if (catcherState && catcherState.moveDir === dir) catcherState.moveDir = 0;
      };
      btn.addEventListener("pointerup", release);
      btn.addEventListener("pointerleave", release);
      btn.addEventListener("pointercancel", release);
    };
    bindHold(leftBtn, -1);
    bindHold(rightBtn, 1);

    /* Kontrol keyboard desktop */
    catcherState.keyHandlerDown = (e) => {
      if (!catcherState || !catcherState.running) return;
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        catcherState.moveDir = -1;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        catcherState.moveDir = 1;
      }
    };
    catcherState.keyHandlerUp = (e) => {
      if (!catcherState) return;
      if ((e.key === "ArrowLeft" || e.key === "a" || e.key === "A") && catcherState.moveDir === -1) {
        catcherState.moveDir = 0;
      } else if ((e.key === "ArrowRight" || e.key === "d" || e.key === "D") && catcherState.moveDir === 1) {
        catcherState.moveDir = 0;
      }
    };
    window.addEventListener("keydown", catcherState.keyHandlerDown);
    window.addEventListener("keyup", catcherState.keyHandlerUp);

    function finishCatcherGame() {
      stopCatcherLoop();
      const isNewRecord = setBestScore(STORAGE_KEYS.catcherBest, catcherState.score);
      const updatedBest = getBestScore(STORAGE_KEYS.catcherBest);
      bestEl.textContent = String(updatedBest);

      overlayEl.style.display = "flex";
      overlayEl.innerHTML = `
        <h4>${isNewRecord ? "Rekor Baru Tercetak!" : "Permainan Selesai"}</h4>
        <p>${catcherState.pet.name} berhasil mengumpulkan <strong>${catcherState.score} poin</strong>${isNewRecord ? " — rekor tertinggi barumu!" : "."}</p>
        <div class="ap-quiz-actions">
          <button type="button" class="ap-game-btn ap-game-btn-primary" id="ap-catcher-retry">Main Lagi</button>
          <button type="button" class="ap-game-btn ap-game-btn-ghost" id="ap-catcher-lobby">Ganti Game</button>
        </div>
      `;
      overlayEl.querySelector("#ap-catcher-retry").addEventListener("click", () => {
        renderCatcherScreen(catcherState.petId);
      });
      overlayEl.querySelector("#ap-catcher-lobby").addEventListener("click", renderLobby);
    }

    function spawnItem() {
      const roll = Math.random();
      let type = "food";
      let emoji = Math.random() < 0.55 ? catcherState.pet.favEmoji : catcherState.pet.extraEmoji;

      if (roll < 0.14) {
        type = "bonus";
        emoji = "⭐";
      } else if (roll > 0.72) {
        type = "hazard";
        emoji = HAZARDS[Math.floor(Math.random() * HAZARDS.length)];
      }

      const el = document.createElement("div");
      el.className = `ap-falling-item type-${type}`;
      el.textContent = emoji;

      const x = 10 + Math.random() * 80;
      const baseSpeed = 135 + Math.min(150, catcherState.score * 0.7);
      const speed = baseSpeed * (0.88 + Math.random() * 0.28);

      el.style.left = `${x}%`;
      el.style.top = "-24px";
      arenaEl.appendChild(el);

      catcherState.items.push({
        id: catcherState.nextId++,
        type,
        x,
        y: -24,
        speed,
        el
      });
    }

    function gameLoop(now) {
      if (!catcherState || !catcherState.running) return;
      const dt = Math.min(0.05, (now - catcherState.lastTime) / 1000);
      catcherState.lastTime = now;

      /* Gerak pemain */
      if (catcherState.moveDir !== 0) {
        catcherState.playerX = Math.max(
          9,
          Math.min(91, catcherState.playerX + catcherState.moveDir * 82 * dt)
        );
        playerEl.style.left = `${catcherState.playerX}%`;
      }

      /* Interval spawn makin cepat seiring skor */
      const spawnInterval = Math.max(0.42, 0.92 - catcherState.score * 0.0018);
      catcherState.spawnTimer += dt;
      if (catcherState.spawnTimer >= spawnInterval) {
        catcherState.spawnTimer = 0;
        spawnItem();
      }

      const arenaHeight = arenaEl.clientHeight || 300;
      const arenaWidth = arenaEl.clientWidth || 360;
      const playerCenterX = (catcherState.playerX / 100) * arenaWidth;
      const playerTopY = arenaHeight - 78;

      for (let i = catcherState.items.length - 1; i >= 0; i--) {
        const item = catcherState.items[i];
        item.y += item.speed * dt;
        item.el.style.top = `${item.y}px`;

        const itemCenterX = (item.x / 100) * arenaWidth;
        const hitX = Math.abs(itemCenterX - playerCenterX) < 42;
        const hitY = item.y >= playerTopY && item.y <= arenaHeight - 14;

        if (hitX && hitY) {
          item.el.remove();
          catcherState.items.splice(i, 1);

          if (item.type === "food") {
            catcherState.combo += 1;
            const mult = catcherState.combo >= 5 ? 2 : 1;
            const gained = 10 * mult;
            catcherState.score += gained;
            spawnFloatText(item.x, playerTopY, mult > 1 ? `+${gained} (2x!)` : `+${gained}`, "is-good");
          } else if (item.type === "bonus") {
            catcherState.combo += 1;
            catcherState.score += 25;
            spawnFloatText(item.x, playerTopY, "+25 Bonus!", "is-bonus");
          } else {
            catcherState.combo = 0;
            catcherState.lives -= 1;
            spawnFloatText(item.x, playerTopY, "-1 Nyawa", "is-bad");
          }

          updateHud();
          if (catcherState.lives <= 0) {
            finishCatcherGame();
            return;
          }
          continue;
        }

        if (item.y > arenaHeight + 28) {
          item.el.remove();
          catcherState.items.splice(i, 1);
        }
      }

      catcherState.rafId = requestAnimationFrame(gameLoop);
    }

    rootEl.querySelector("#ap-catcher-start").addEventListener("click", () => {
      overlayEl.style.display = "none";
      catcherState.items.forEach((it) => it.el.remove());
      catcherState.items = [];
      catcherState.score = 0;
      catcherState.lives = 3;
      catcherState.combo = 0;
      catcherState.running = true;
      catcherState.lastTime = performance.now();
      updateHud();
      spawnItem();
      catcherState.rafId = requestAnimationFrame(gameLoop);
    });
  }

  /* =========================================================
     RENDER 3: KUIS SAHABAT ANABUL
     ========================================================= */
  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function startQuizGame() {
    stopCatcherLoop();
    clearQuizTimer();
    activeScreen = "quiz";

    const picked = shuffleArray(QUIZ_BANK).slice(0, 6).map((item) => {
      const indexedOptions = item.options.map((text, idx) => ({
        text,
        isCorrect: idx === item.answer
      }));
      return {
        category: item.category,
        question: item.question,
        fact: item.fact,
        options: shuffleArray(indexedOptions)
      };
    });

    quizState = {
      questions: picked,
      index: 0,
      score: 0,
      correctCount: 0,
      answered: false,
      timeLeft: 15,
      timerId: null
    };

    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    clearQuizTimer();
    const total = quizState.questions.length;
    const current = quizState.questions[quizState.index];
    const pct = Math.round(((quizState.index + 1) / total) * 100);
    const letters = ["A", "B", "C", "D"];

    const optionsHtml = current.options
      .map(
        (opt, idx) => `
          <button type="button" class="ap-quiz-option" data-opt-idx="${idx}">
            <span class="ap-quiz-letter">${letters[idx]}</span>
            <span>${opt.text}</span>
          </button>
        `
      )
      .join("");

    rootEl.innerHTML = `
      <div class="ap-game-shell">
        <div class="ap-game-topbar">
          <button type="button" class="ap-game-btn ap-game-btn-ghost" id="ap-quiz-back">
            ← Pilih Game
          </button>
          <div class="ap-game-hud">
            <span class="ap-hud-chip">Soal: <strong>${quizState.index + 1}/${total}</strong></span>
            <span class="ap-hud-chip">Skor: <strong id="ap-q-score">${quizState.score}</strong></span>
            <span class="ap-hud-chip">Waktu: <strong id="ap-q-time">15d</strong></span>
          </div>
        </div>

        <div class="ap-quiz-card">
          <div class="ap-quiz-progress-bar">
            <div class="ap-quiz-progress-fill" style="width: ${pct}%;"></div>
          </div>

          <div class="ap-quiz-meta">
            <span class="ap-quiz-category">Topik: ${current.category}</span>
            <span>+15 Poin + Bonus Cepat</span>
          </div>

          <h3 class="ap-quiz-question">${current.question}</h3>

          <div class="ap-quiz-options" id="ap-quiz-options">
            ${optionsHtml}
          </div>

          <div id="ap-quiz-feedback-slot"></div>
        </div>
      </div>
    `;

    rootEl.querySelector("#ap-quiz-back").addEventListener("click", renderLobby);

    const timeEl = rootEl.querySelector("#ap-q-time");
    quizState.timeLeft = 15;
    quizState.answered = false;

    quizState.timerId = setInterval(() => {
      if (!quizState || quizState.answered) return;
      quizState.timeLeft -= 1;
      if (timeEl) timeEl.textContent = `${Math.max(0, quizState.timeLeft)}d`;
      if (quizState.timeLeft <= 0) {
        handleQuizAnswer(-1);
      }
    }, 1000);

    rootEl.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-opt-idx"), 10);
        handleQuizAnswer(idx);
      });
    });
  }

  function handleQuizAnswer(selectedIdx) {
    if (!quizState || quizState.answered) return;
    quizState.answered = true;
    clearQuizTimer();

    const current = quizState.questions[quizState.index];
    const isCorrect = selectedIdx >= 0 && current.options[selectedIdx] && current.options[selectedIdx].isCorrect;

    if (isCorrect) {
      const speedBonus = Math.min(5, Math.ceil(quizState.timeLeft / 3));
      quizState.score += 15 + speedBonus;
      quizState.correctCount += 1;
      const scoreEl = rootEl.querySelector("#ap-q-score");
      if (scoreEl) scoreEl.textContent = String(quizState.score);
    }

    rootEl.querySelectorAll("[data-opt-idx]").forEach((btn) => {
      const idx = parseInt(btn.getAttribute("data-opt-idx"), 10);
      btn.disabled = true;
      if (current.options[idx].isCorrect) {
        btn.classList.add("is-correct");
      } else if (idx === selectedIdx) {
        btn.classList.add("is-wrong");
      }
    });

    const isLast = quizState.index >= quizState.questions.length - 1;
    const statusLabel = selectedIdx === -1
      ? "Waktu habis! "
      : isCorrect
        ? "Tepat sekali! "
        : "Kurang tepat. ";

    const slot = rootEl.querySelector("#ap-quiz-feedback-slot");
    slot.innerHTML = `
      <div class="ap-quiz-feedback">
        <p><strong>${statusLabel}</strong>${current.fact}</p>
        <button type="button" class="ap-game-btn ap-game-btn-mint" id="ap-quiz-next">
          ${isLast ? "Lihat Hasil" : "Soal Berikutnya →"}
        </button>
      </div>
    `;

    slot.querySelector("#ap-quiz-next").addEventListener("click", () => {
      if (isLast) {
        renderQuizSummary();
      } else {
        quizState.index += 1;
        renderQuizQuestion();
      }
    });
  }

  function renderQuizSummary() {
    clearQuizTimer();
    const total = quizState.questions.length;
    const isNewRecord = setBestScore(STORAGE_KEYS.quizBest, quizState.score);
    const best = getBestScore(STORAGE_KEYS.quizBest);

    let title = "Sahabat Anabul Pemula";
    if (quizState.correctCount >= 5) {
      title = "Master Perawatan Ardy Petshop!";
    } else if (quizState.correctCount >= 3) {
      title = "Perawat Anabul Andal!";
    }

    rootEl.innerHTML = `
      <div class="ap-game-shell">
        <div class="ap-quiz-card">
          <div class="ap-quiz-summary">
            <div class="ap-game-icon-wrap ap-tone-butter" style="width:64px;height:64px;">
              ${getIconSvg("paw")}
            </div>
            <span class="ap-game-badge">${isNewRecord ? "Rekor Baru!" : `Rekor Terbaik: ${best}`}</span>
            <h3>${title}</h3>
            <p>Kamu menjawab benar <strong>${quizState.correctCount} dari ${total} soal</strong> dengan total skor <strong>${quizState.score} poin</strong>.</p>
            <div class="ap-quiz-actions">
              <button type="button" class="ap-game-btn ap-game-btn-mint" id="ap-quiz-again">Main Kuis Lagi</button>
              <button type="button" class="ap-game-btn ap-game-btn-ghost" id="ap-quiz-to-lobby">Pilih Game Lain</button>
            </div>
          </div>
        </div>
      </div>
    `;

    rootEl.querySelector("#ap-quiz-again").addEventListener("click", startQuizGame);
    rootEl.querySelector("#ap-quiz-to-lobby").addEventListener("click", renderLobby);
  }

  /* =========================================================
     INISIALISASI & PENGAWAS TAB AKTIF
     ========================================================= */
  function initArdyGame() {
    rootEl = document.getElementById("game-root");
    if (!rootEl) return;

    renderLobby();

    /* Hentikan loop game jika pengunjung berpindah ke tab menu lain */
    const viewSection = document.getElementById("view-game");
    if (viewSection && typeof MutationObserver !== "undefined") {
      const observer = new MutationObserver(() => {
        const isHidden =
          viewSection.hidden ||
          viewSection.style.display === "none" ||
          !viewSection.classList.contains("active");
        if (isHidden && activeScreen === "catcher" && catcherState && catcherState.running) {
          renderLobby();
        }
      });
      observer.observe(viewSection, { attributes: true, attributeFilter: ["class", "hidden", "style"] });
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initArdyGame);
  } else {
    initArdyGame();
  }
})();
