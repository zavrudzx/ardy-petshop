/* =========================================================
   Mesin Permainan Zona Anabul — Ardy Petshop
   1. Tangkap Pakan Anabul (Canvas Arcade: Touch, Mouse, Keyboard)
   2. Cocokkan Kartu Anabul (Memory Match: 3 Tingkat Kesulitan)
   ========================================================= */
(function () {
  const STORAGE_KEY = "ardy-petshop-game-records-v1";

  const records = loadRecords();

  function loadRecords() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          catcherBest: Number(parsed.catcherBest) || 0,
          memoryBestMoves: {
            easy: parsed.memoryBestMoves?.easy ? Number(parsed.memoryBestMoves.easy) : null,
            medium: parsed.memoryBestMoves?.medium ? Number(parsed.memoryBestMoves.medium) : null,
            hard: parsed.memoryBestMoves?.hard ? Number(parsed.memoryBestMoves.hard) : null
          },
          soundEnabled: parsed.soundEnabled !== false
        };
      }
    } catch (_) {}
    return {
      catcherBest: 0,
      memoryBestMoves: { easy: null, medium: null, hard: null },
      soundEnabled: true
    };
  }

  function saveRecords() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch (_) {}
  }

  /* ---------- Efek Suara Sintetis Ringan (Web Audio API) ---------- */
  const SoundFX = (function () {
    let ctx = null;

    function getContext() {
      if (!records.soundEnabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!ctx) ctx = new AudioCtx();
      if (ctx.state === "suspended") {
        ctx.resume().catch(() => {});
      }
      return ctx;
    }

    function playTone(freq, endFreq, duration, type = "sine", gainVal = 0.08, delay = 0) {
      const audio = getContext();
      if (!audio) return;
      const now = audio.currentTime + delay;
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq && endFreq !== freq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(gainVal, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    }

    return {
      unlock() {
        getContext();
      },
      catch() {
        playTone(520, 780, 0.11, "triangle", 0.08);
      },
      bonus() {
        playTone(620, 880, 0.1, "triangle", 0.08, 0);
        playTone(880, 1180, 0.14, "sine", 0.08, 0.07);
      },
      heal() {
        playTone(587, 880, 0.16, "sine", 0.09, 0);
        playTone(880, 1046, 0.18, "sine", 0.08, 0.09);
      },
      hurt() {
        playTone(220, 120, 0.22, "sawtooth", 0.07);
      },
      flip() {
        playTone(430, 510, 0.06, "sine", 0.05);
      },
      match() {
        playTone(523.25, 659.25, 0.12, "triangle", 0.08, 0);
        playTone(659.25, 783.99, 0.15, "triangle", 0.08, 0.08);
      },
      win() {
        playTone(523.25, 523.25, 0.11, "triangle", 0.08, 0);
        playTone(659.25, 659.25, 0.11, "triangle", 0.08, 0.1);
        playTone(783.99, 783.99, 0.12, "triangle", 0.08, 0.2);
        playTone(1046.5, 1046.5, 0.26, "triangle", 0.09, 0.31);
      }
    };
  })();

  /* ---------- Ilustrasi SVG Hub ---------- */
  const HUB_ARTS = {
    catcher: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="24" fill="#fdece3"/>
      <circle cx="36" cy="28" r="9" fill="#e06b3a" opacity="0.85"/>
      <circle cx="76" cy="22" r="7" fill="#5e87c4" opacity="0.85"/>
      <path d="M54 44c6-6 16-6 22 0l5 4-5 4c-6 6-16 6-22 0l-5-4 5-4Z" fill="#4783c9"/>
      <path d="M81 48l7-5v10l-7-5Z" fill="#4783c9"/>
      <circle cx="60" cy="47" r="1.6" fill="#fff"/>
      <path d="M26 78h68l-8 22H34l-8-22Z" fill="#e06b3a"/>
      <rect x="23" y="73" width="74" height="7" rx="3.5" fill="#c85626"/>
      <ellipse cx="60" cy="89" rx="11" ry="6" fill="#FFF8F0" opacity="0.9"/>
    </svg>`,
    memory: `<svg viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="120" height="120" rx="24" fill="#e6f4ee"/>
      <g transform="rotate(-8 44 62)">
        <rect x="20" y="28" width="46" height="62" rx="12" fill="#e06b3a" stroke="#fff" stroke-width="3"/>
        <circle cx="43" cy="59" r="11" fill="#FFF8F0" opacity="0.92"/>
      </g>
      <g transform="rotate(8 76 62)">
        <rect x="54" y="28" width="46" height="62" rx="12" fill="#fff" stroke="#6f9c86" stroke-width="3"/>
        <circle cx="77" cy="54" r="12" fill="#fdece3"/>
        <circle cx="73" cy="52" r="2" fill="#2d241e"/>
        <circle cx="81" cy="52" r="2" fill="#2d241e"/>
        <path d="M73 58c2 2 6 2 8 0" stroke="#2d241e" stroke-width="2" stroke-linecap="round"/>
      </g>
    </svg>`
  };

  /* ---------- Elemen Utama ---------- */
  const views = {
    hub: document.getElementById("game-view-hub"),
    catcher: document.getElementById("game-view-catcher"),
    memory: document.getElementById("game-view-memory")
  };

  let activeView = "hub";

  function syncSoundButtons() {
    const icon = records.soundEnabled ? "🔊" : "🔇";
    const title = records.soundEnabled ? "Suara aktif (klik untuk senyap)" : "Suara senyap (klik untuk aktifkan)";
    ["catcher-sound-icon", "memory-sound-icon"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.textContent = icon;
    });
    ["catcher-sound-btn", "memory-sound-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) btn.setAttribute("title", title);
    });
  }

  function updateHubRecords() {
    const hubCatcher = document.getElementById("hub-best-catcher");
    const cardCatcher = document.getElementById("card-best-catcher");
    if (hubCatcher) hubCatcher.textContent = `Rekor Tangkap: ${records.catcherBest}`;
    if (cardCatcher) cardCatcher.textContent = `Skor Terbaik: ${records.catcherBest}`;

    const bestEasy = records.memoryBestMoves.easy;
    const bestMed = records.memoryBestMoves.medium;
    const bestHard = records.memoryBestMoves.hard;
    const bestSummary = bestEasy
      ? `${bestEasy} Langkah`
      : bestMed
      ? `${bestMed} Langkah`
      : bestHard
      ? `${bestHard} Langkah`
      : "-";

    const hubMem = document.getElementById("hub-best-memory");
    const cardMem = document.getElementById("card-best-memory");
    if (hubMem) hubMem.textContent = `Rekor Kartu: ${bestSummary}`;
    if (cardMem) {
      cardMem.textContent = bestSummary === "-" ? "Belum dimainkan" : `Terbaik: ${bestSummary}`;
    }
  }

  function switchGameView(targetView) {
    activeView = targetView;
    Object.keys(views).forEach((key) => {
      if (views[key]) {
        views[key].hidden = key !== targetView;
      }
    });

    if (targetView === "hub") {
      CatcherGame.stopLoop();
      MemoryGame.pauseTimer();
      updateHubRecords();
    } else if (targetView === "catcher") {
      MemoryGame.pauseTimer();
      CatcherGame.prepareScreen();
    } else if (targetView === "memory") {
      CatcherGame.stopLoop();
      MemoryGame.initIfNeeded();
    }
  }

  /* =========================================================
     GAME 1: TANGKAP PAKAN ANABUL
     ========================================================= */
  const CatcherGame = (function () {
    const arena = document.getElementById("catcher-arena");
    const canvas = document.getElementById("catcher-canvas");
    const ctx = canvas ? canvas.getContext("2d") : null;

    const startOverlay = document.getElementById("catcher-start-overlay");
    const pauseOverlay = document.getElementById("catcher-pause-overlay");
    const overOverlay = document.getElementById("catcher-gameover-overlay");

    const scoreEl = document.getElementById("catcher-score");
    const livesEl = document.getElementById("catcher-lives");
    const levelEl = document.getElementById("catcher-level");
    const bestEl = document.getElementById("catcher-best");
    const pauseIconEl = document.getElementById("catcher-pause-icon");

    const state = {
      status: "idle", // idle | playing | paused | gameover
      mascot: "cat",
      score: 0,
      lives: 3,
      level: 1,
      caughtCount: 0,
      combo: 0,
      maxCombo: 0,
      width: 600,
      height: 400,
      bowl: {
        x: 300,
        targetX: 300,
        y: 350,
        width: 96,
        height: 42,
        squash: 0,
        shake: 0
      },
      items: [],
      particles: [],
      popups: [],
      spawnTimer: 0,
      keys: { left: false, right: false },
      rafId: null,
      lastTime: 0
    };

    const MASCOT_THEMES = {
      cat: { bowl: "#e06b3a", rim: "#c85626", ear: "#e06b3a", face: "#fdece3", label: "Kucing" },
      dog: { bowl: "#3b9670", rim: "#27634a", ear: "#6f9c86", face: "#e6f4ee", label: "Anjing" },
      rabbit: { bowl: "#4783c9", rim: "#2d5f99", ear: "#f4bcc4", face: "#e8f1fb", label: "Kelinci" },
      hamster: { bowl: "#d49022", rim: "#8a5c14", ear: "#e3ac62", face: "#fdf3dc", label: "Hamster" }
    };

    function resizeCanvas() {
      if (!arena || !canvas || !ctx) return;
      const rect = arena.getBoundingClientRect();
      if (rect.width < 10 || rect.height < 10) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      state.width = rect.width;
      state.height = rect.height;
      canvas.width = Math.round(rect.width * dpr);
      canvas.height = Math.round(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      state.bowl.width = Math.max(76, Math.min(112, state.width * 0.17));
      state.bowl.height = Math.round(state.bowl.width * 0.42);
      state.bowl.y = state.height - state.bowl.height - 14;

      const halfW = state.bowl.width / 2 + 8;
      state.bowl.x = Math.max(halfW, Math.min(state.width - halfW, state.bowl.x));
      state.bowl.targetX = Math.max(halfW, Math.min(state.width - halfW, state.bowl.targetX));

      if (state.status !== "playing") {
        renderScene();
      }
    }

    function updateHud() {
      if (scoreEl) scoreEl.textContent = String(state.score);
      if (livesEl) {
        const hearts = "♥".repeat(Math.max(0, state.lives)) + "♡".repeat(Math.max(0, 3 - state.lives));
        livesEl.textContent = hearts;
      }
      if (levelEl) levelEl.textContent = String(state.level);
      if (bestEl) bestEl.textContent = String(Math.max(records.catcherBest, state.score));
    }

    function prepareScreen() {
      stopLoop();
      state.status = "idle";
      startOverlay.hidden = false;
      pauseOverlay.hidden = true;
      overOverlay.hidden = true;
      if (pauseIconEl) pauseIconEl.textContent = "⏸";
      updateHud();
      requestAnimationFrame(() => {
        resizeCanvas();
        state.bowl.x = state.width / 2;
        state.bowl.targetX = state.width / 2;
        renderScene();
      });
    }

    function startNewGame() {
      SoundFX.unlock();
      resizeCanvas();
      state.status = "playing";
      state.score = 0;
      state.lives = 3;
      state.level = 1;
      state.caughtCount = 0;
      state.combo = 0;
      state.maxCombo = 0;
      state.items = [];
      state.particles = [];
      state.popups = [];
      state.spawnTimer = 0.25;
      state.bowl.x = state.width / 2;
      state.bowl.targetX = state.width / 2;
      state.bowl.squash = 0;
      state.bowl.shake = 0;

      startOverlay.hidden = true;
      pauseOverlay.hidden = true;
      overOverlay.hidden = true;
      if (pauseIconEl) pauseIconEl.textContent = "⏸";
      updateHud();

      state.lastTime = performance.now();
      state.rafId = requestAnimationFrame(loop);
    }

    function pauseGame(forcePause) {
      if (state.status === "playing") {
        state.status = "paused";
        stopLoop();
        pauseOverlay.hidden = false;
        if (pauseIconEl) pauseIconEl.textContent = "▶";
      } else if (state.status === "paused" && !forcePause) {
        resumeGame();
      }
    }

    function resumeGame() {
      if (state.status !== "paused") return;
      state.status = "playing";
      pauseOverlay.hidden = true;
      if (pauseIconEl) pauseIconEl.textContent = "⏸";
      state.lastTime = performance.now();
      state.rafId = requestAnimationFrame(loop);
    }

    function stopLoop() {
      if (state.rafId) {
        cancelAnimationFrame(state.rafId);
        state.rafId = null;
      }
    }

    function triggerGameOver() {
      state.status = "gameover";
      stopLoop();

      const isNewRecord = state.score > records.catcherBest && state.score > 0;
      if (isNewRecord) {
        records.catcherBest = state.score;
        saveRecords();
        updateHubRecords();
      }
      updateHud();

      const badge = document.getElementById("catcher-result-badge");
      const title = document.getElementById("catcher-result-title");
      const finalScore = document.getElementById("catcher-final-score");
      const finalBest = document.getElementById("catcher-final-best");
      const finalCaught = document.getElementById("catcher-final-caught");
      const finalCombo = document.getElementById("catcher-final-combo");

      if (badge) badge.textContent = isNewRecord ? "Rekor Baru! 🎉" : "Permainan Selesai";
      if (title) {
        title.textContent = isNewRecord
          ? "Luar Biasa, Rekor Terpecahkan!"
          : state.score >= 150
          ? "Anabul Sangat Senang!"
          : "Yuk Coba Tangkap Lebih Banyak!";
      }
      if (finalScore) finalScore.textContent = String(state.score);
      if (finalBest) finalBest.textContent = String(records.catcherBest);
      if (finalCaught) finalCaught.textContent = String(state.caughtCount);
      if (finalCombo) finalCombo.textContent = `${state.maxCombo}x`;

      overOverlay.hidden = false;
    }

    function spawnItem() {
      const margin = 28;
      const x = margin + Math.random() * Math.max(40, state.width - margin * 2);
      const roll = Math.random();
      const hazardChance = Math.min(0.28, 0.14 + (state.level - 1) * 0.02);

      let type = "kibble";
      let radius = 17;
      let points = 10;
      let isHazard = false;

      if (roll < hazardChance) {
        type = Math.random() < 0.5 ? "yarn" : "chili";
        radius = 18;
        isHazard = true;
      } else if (roll < hazardChance + 0.06 && state.lives < 3) {
        type = "vitamin";
        radius = 17;
        points = 25;
      } else if (roll < hazardChance + 0.18) {
        type = "wetfood";
        radius = 19;
        points = 35;
      } else if (roll < hazardChance + 0.48) {
        const treats = ["fish", "bone", "carrot"];
        type = treats[Math.floor(Math.random() * treats.length)];
        radius = 18;
        points = 20;
      } else {
        type = "kibble";
        radius = 16;
        points = 10;
      }

      const baseSpeed = Math.max(155, state.height * 0.34);
      const speed = (baseSpeed + (state.level - 1) * 26) * (0.9 + Math.random() * 0.25);

      state.items.push({
        type,
        x,
        y: -24,
        radius,
        points,
        isHazard,
        speed,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 3.2
      });
    }

    function addPopup(x, y, text, color) {
      state.popups.push({
        x,
        y,
        text,
        color,
        life: 0.85,
        maxLife: 0.85
      });
    }

    function addBurst(x, y, color, count = 8) {
      for (let i = 0; i < count; i++) {
        const ang = (Math.PI * 2 * i) / count + Math.random() * 0.4;
        const spd = 60 + Math.random() * 110;
        state.particles.push({
          x,
          y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 35,
          r: 3 + Math.random() * 3,
          color,
          life: 0.45,
          maxLife: 0.45
        });
      }
    }

    function update(dt) {
      // Gerakan keyboard
      const keySpeed = Math.max(440, state.width * 0.85);
      if (state.keys.left) state.bowl.targetX -= keySpeed * dt;
      if (state.keys.right) state.bowl.targetX += keySpeed * dt;

      const halfW = state.bowl.width / 2 + 8;
      state.bowl.targetX = Math.max(halfW, Math.min(state.width - halfW, state.bowl.targetX));

      // Interpolasi posisi mangkuk agar super mulus
      const lerpFactor = 1 - Math.exp(-22 * dt);
      state.bowl.x += (state.bowl.targetX - state.bowl.x) * lerpFactor;

      if (state.bowl.squash > 0) state.bowl.squash = Math.max(0, state.bowl.squash - dt * 3.5);
      if (state.bowl.shake > 0) state.bowl.shake = Math.max(0, state.bowl.shake - dt * 4);

      // Spawn item berkala
      state.spawnTimer -= dt;
      if (state.spawnTimer <= 0) {
        spawnItem();
        const interval = Math.max(0.42, 1.05 - (state.level - 1) * 0.08);
        state.spawnTimer = interval * (0.85 + Math.random() * 0.3);
      }

      const catchTop = state.bowl.y - 6;
      const catchBottom = state.bowl.y + state.bowl.height * 0.65;
      const catchHalfW = state.bowl.width * 0.54;

      for (let i = state.items.length - 1; i >= 0; i--) {
        const item = state.items[i];
        item.y += item.speed * dt;
        item.angle += item.spin * dt;

        // Cek tabrakan dengan mangkuk
        const hitX = Math.abs(item.x - state.bowl.x) <= catchHalfW + item.radius * 0.55;
        const hitY = item.y + item.radius * 0.6 >= catchTop && item.y - item.radius * 0.4 <= catchBottom;

        if (hitX && hitY) {
          state.items.splice(i, 1);

          if (item.isHazard) {
            state.lives -= 1;
            state.combo = 0;
            state.bowl.shake = 1;
            SoundFX.hurt();
            if (navigator.vibrate) {
              try { navigator.vibrate(45); } catch (_) {}
            }
            addBurst(item.x, catchTop, "#e24c4b", 10);
            addPopup(item.x, catchTop - 12, "Aduh! -1 Nyawa", "#e24c4b");
            updateHud();
            if (state.lives <= 0) {
              triggerGameOver();
              return;
            }
          } else {
            state.caughtCount += 1;
            state.combo += 1;
            if (state.combo > state.maxCombo) state.maxCombo = state.combo;
            state.bowl.squash = 1;

            if (item.type === "vitamin") {
              if (state.lives < 3) {
                state.lives += 1;
                SoundFX.heal();
                addBurst(item.x, catchTop, "#3b9670", 10);
                addPopup(item.x, catchTop - 12, "+1 Nyawa ❤️", "#27634a");
              } else {
                state.score += 40;
                SoundFX.bonus();
                addBurst(item.x, catchTop, "#e06b3a", 10);
                addPopup(item.x, catchTop - 12, "+40 Bonus!", "#e06b3a");
              }
            } else {
              const mult = state.combo >= 8 ? 2 : state.combo >= 4 ? 1.5 : 1;
              const gained = Math.round(item.points * mult);
              state.score += gained;
              if (item.type === "wetfood") {
                SoundFX.bonus();
                addBurst(item.x, catchTop, "#e5a93b", 10);
              } else {
                SoundFX.catch();
                addBurst(item.x, catchTop, "#e06b3a", 7);
              }
              const comboTag = mult > 1 ? ` (x${mult})` : "";
              addPopup(item.x, catchTop - 12, `+${gained}${comboTag}`, "#e06b3a");
            }

            state.level = 1 + Math.floor(state.score / 120);
            updateHud();
          }
          continue;
        }

        // Item jatuh melewati lantai
        if (item.y - item.radius > state.height) {
          state.items.splice(i, 1);
          if (!item.isHazard) {
            state.combo = 0;
            addBurst(item.x, state.height - 6, "#c5b5a8", 4);
          }
        }
      }

      // Update partikel
      for (let i = state.particles.length - 1; i >= 0; i--) {
        const p = state.particles[i];
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 240 * dt;
        p.life -= dt;
        if (p.life <= 0) state.particles.splice(i, 1);
      }

      // Update popup skor
      for (let i = state.popups.length - 1; i >= 0; i--) {
        const pop = state.popups[i];
        pop.y -= 42 * dt;
        pop.life -= dt;
        if (pop.life <= 0) state.popups.splice(i, 1);
      }
    }

    function drawItem(item) {
      ctx.save();
      ctx.translate(item.x, item.y);
      ctx.rotate(item.angle);

      if (item.type === "kibble") {
        // Kibble berbentuk bintang/segitiga membulat hangat
        ctx.fillStyle = "#b8622a";
        ctx.beginPath();
        ctx.arc(0, 0, 13, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#e08444";
        ctx.beginPath();
        ctx.arc(-3, -3, 6, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === "fish") {
        // Ikan tuna
        ctx.fillStyle = "#4783c9";
        ctx.beginPath();
        ctx.ellipse(-2, 0, 15, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(11, 0);
        ctx.lineTo(19, -7);
        ctx.lineTo(19, 7);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(-9, -2, 2.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (item.type === "bone") {
        // Camilan tulang
        ctx.fillStyle = "#f5e6cf";
        ctx.strokeStyle = "#c9a87c";
        ctx.lineWidth = 2;
        ctx.fillRect(-11, -4, 22, 8);
        [
          [-12, -5], [-12, 5], [12, -5], [12, 5]
        ].forEach(([cx, cy]) => {
          ctx.beginPath();
          ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        });
      } else if (item.type === "carrot") {
        // Wortel kelinci
        ctx.fillStyle = "#3b9670";
        ctx.beginPath();
        ctx.arc(-13, 0, 5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#f07830";
        ctx.beginPath();
        ctx.moveTo(-10, -7);
        ctx.lineTo(16, 0);
        ctx.lineTo(-10, 7);
        ctx.closePath();
        ctx.fill();
      } else if (item.type === "wetfood") {
        // Kaleng wet food emas
        ctx.fillStyle = "#f2b84b";
        ctx.strokeStyle = "#b87c19";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(-14, -11, 28, 22, 6);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = "#e06b3a";
        ctx.fillRect(-14, -3, 28, 7);
      } else if (item.type === "vitamin") {
        // Hati vitamin
        ctx.fillStyle = "#e24c4b";
        ctx.beginPath();
        ctx.moveTo(0, 11);
        ctx.bezierCurveTo(-16, 0, -14, -13, 0, -5);
        ctx.bezierCurveTo(14, -13, 16, 0, 0, 11);
        ctx.fill();
      } else if (item.type === "yarn") {
        // Bola benang kusut (Hazard)
        ctx.fillStyle = "#8e5ea2";
        ctx.beginPath();
        ctx.arc(0, 0, 15, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = "#d9bce6";
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(-2, -2, 9, 0.3, 2.5);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(3, 3, 8, 3.3, 5.6);
        ctx.stroke();
      } else if (item.type === "chili") {
        // Cabai pedas (Hazard)
        ctx.strokeStyle = "#2f9b6f";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(-8, -8);
        ctx.lineTo(-14, -13);
        ctx.stroke();
        ctx.fillStyle = "#d9383a";
        ctx.beginPath();
        ctx.ellipse(2, 2, 14, 7, 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    function drawBowl() {
      const theme = MASCOT_THEMES[state.mascot] || MASCOT_THEMES.cat;
      const b = state.bowl;
      const shakeOffset = b.shake > 0 ? Math.sin(b.shake * 38) * 7 * b.shake : 0;
      const scaleX = 1 + b.squash * 0.14;
      const scaleY = 1 - b.squash * 0.14;

      ctx.save();
      ctx.translate(b.x + shakeOffset, b.y + b.height / 2);
      ctx.scale(scaleX, scaleY);

      const hw = b.width / 2;
      const hh = b.height / 2;

      // Kepala maskot mengintip di balik mangkuk
      ctx.fillStyle = theme.face;
      ctx.beginPath();
      ctx.arc(0, -hh - 6, 17, Math.PI, 0);
      ctx.fill();

      // Telinga maskot
      ctx.fillStyle = theme.ear;
      if (state.mascot === "rabbit") {
        ctx.beginPath();
        ctx.ellipse(-7, -hh - 22, 4, 11, -0.15, 0, Math.PI * 2);
        ctx.ellipse(7, -hh - 22, 4, 11, 0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (state.mascot === "dog") {
        ctx.beginPath();
        ctx.ellipse(-15, -hh - 10, 5, 9, 0.3, 0, Math.PI * 2);
        ctx.ellipse(15, -hh - 10, 5, 9, -0.3, 0, Math.PI * 2);
        ctx.fill();
      } else if (state.mascot === "hamster") {
        ctx.beginPath();
        ctx.arc(-12, -hh - 17, 5.5, 0, Math.PI * 2);
        ctx.arc(12, -hh - 17, 5.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.moveTo(-14, -hh - 10);
        ctx.lineTo(-10, -hh - 23);
        ctx.lineTo(-3, -hh - 14);
        ctx.moveTo(14, -hh - 10);
        ctx.lineTo(10, -hh - 23);
        ctx.lineTo(3, -hh - 14);
        ctx.fill();
      }

      // Mata maskot
      ctx.fillStyle = "#2d241e";
      ctx.beginPath();
      ctx.arc(-6, -hh - 10, 2.2, 0, Math.PI * 2);
      ctx.arc(6, -hh - 10, 2.2, 0, Math.PI * 2);
      ctx.fill();

      // Badan mangkuk trapesium membulat
      ctx.fillStyle = theme.bowl;
      ctx.beginPath();
      ctx.moveTo(-hw, -hh + 4);
      ctx.lineTo(hw, -hh + 4);
      ctx.lineTo(hw * 0.78, hh);
      ctx.lineTo(-hw * 0.78, hh);
      ctx.closePath();
      ctx.fill();

      // Bibir atas mangkuk
      ctx.fillStyle = theme.rim;
      ctx.beginPath();
      ctx.roundRect(-hw - 3, -hh, b.width + 6, 8, 4);
      ctx.fill();

      // Lencana kecil di tengah mangkuk
      ctx.fillStyle = "#FFF8F0";
      ctx.beginPath();
      ctx.arc(0, 3, 7, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }

    function renderScene() {
      if (!ctx) return;
      ctx.clearRect(0, 0, state.width, state.height);

      // Garis lantai lembut
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";
      ctx.fillStyle = isDark ? "rgba(255,255,255,0.04)" : "rgba(224,107,58,0.07)";
      ctx.fillRect(0, state.height - 14, state.width, 14);

      // Gambar semua item jatuh
      for (const item of state.items) {
        drawItem(item);
      }

      // Gambar mangkuk & maskot
      drawBowl();

      // Gambar partikel
      for (const p of state.particles) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Gambar popup skor
      for (const pop of state.popups) {
        ctx.save();
        ctx.globalAlpha = Math.max(0, pop.life / pop.maxLife);
        ctx.font = "800 14px 'Plus Jakarta Sans', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = pop.color;
        ctx.fillText(pop.text, pop.x, pop.y);
        ctx.restore();
      }
    }

    function loop(now) {
      if (state.status !== "playing") return;
      const dt = Math.min(0.05, (now - state.lastTime) / 1000);
      state.lastTime = now;
      update(dt);
      if (state.status === "playing") {
        renderScene();
        state.rafId = requestAnimationFrame(loop);
      }
    }

    function movePointer(clientX) {
      if (!arena) return;
      const rect = arena.getBoundingClientRect();
      state.bowl.targetX = clientX - rect.left;
    }

    if (arena) {
      arena.addEventListener("pointerdown", (e) => {
        if (state.status !== "playing") return;
        movePointer(e.clientX);
      });

      arena.addEventListener("pointermove", (e) => {
        if (state.status !== "playing") return;
        movePointer(e.clientX);
      });
    }

    window.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        state.keys.left = true;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        state.keys.right = true;
      }
    });

    window.addEventListener("keyup", (e) => {
      if (e.key === "ArrowLeft" || e.key === "a" || e.key === "A") {
        state.keys.left = false;
      } else if (e.key === "ArrowRight" || e.key === "d" || e.key === "D") {
        state.keys.right = false;
      }
    });

    if (window.ResizeObserver && arena) {
      const ro = new ResizeObserver(() => resizeCanvas());
      ro.observe(arena);
    }
    window.addEventListener("resize", resizeCanvas);

    return {
      isPlaying: () => state.status === "playing",
      setMascot(m) {
        if (MASCOT_THEMES[m]) {
          state.mascot = m;
          renderScene();
        }
      },
      prepareScreen,
      startNewGame,
      pauseGame,
      resumeGame,
      stopLoop
    };
  })();

  /* =========================================================
     GAME 2: COCOKKAN KARTU ANABUL
     ========================================================= */
  const MemoryGame = (function () {
    const boardEl = document.getElementById("memory-board");
    const pairsEl = document.getElementById("memory-pairs");
    const movesEl = document.getElementById("memory-moves");
    const timerEl = document.getElementById("memory-timer");
    const winOverlay = document.getElementById("memory-win-overlay");

    const ICONS = window.ARDY_ICONS || {};

    const CARD_CATALOG = [
      { id: "cat", label: "Kucing", tone: "peach", svg: ICONS.petCat },
      { id: "dog", label: "Anjing", tone: "mint", svg: ICONS.petDog },
      { id: "rabbit", label: "Kelinci", tone: "sky", svg: ICONS.petRabbit },
      { id: "hamster", label: "Hamster", tone: "butter", svg: ICONS.petHamster },
      { id: "toy", label: "Mainan", tone: "peach", svg: ICONS.petAccessory },
      {
        id: "fish",
        label: "Ikan Tuna",
        tone: "sky",
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#e8f1fb"/><ellipse cx="30" cy="32" rx="15" ry="9" fill="#4783c9"/><path d="M43 32l9-7v14l-9-7Z" fill="#4783c9"/><circle cx="22" cy="30" r="2.2" fill="#fff"/></svg>`
      },
      {
        id: "carrot",
        label: "Wortel",
        tone: "peach",
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#fdece3"/><path d="M22 22c-3-4 2-8 6-4 3-4 8 0 4 4" stroke="#3b9670" stroke-width="3" stroke-linecap="round"/><path d="M22 24 44 42 28 46 22 24Z" fill="#e06b3a"/></svg>`
      },
      {
        id: "bone",
        label: "Camilan",
        tone: "butter",
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#fdf3dc"/><rect x="20" y="28" width="24" height="8" rx="4" fill="#d9a157"/><circle cx="19" cy="27" r="4.5" fill="#d9a157"/><circle cx="19" cy="37" r="4.5" fill="#d9a157"/><circle cx="45" cy="27" r="4.5" fill="#d9a157"/><circle cx="45" cy="37" r="4.5" fill="#d9a157"/></svg>`
      },
      {
        id: "bowl",
        label: "Mangkuk",
        tone: "mint",
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#e6f4ee"/><path d="M16 28h32l-4 14H20l-4-14Z" fill="#3b9670"/><rect x="14" y="25" width="36" height="5" rx="2.5" fill="#27634a"/></svg>`
      },
      {
        id: "paw",
        label: "Tapak Ardy",
        tone: "peach",
        svg: `<svg viewBox="0 0 64 64" fill="none"><circle cx="32" cy="32" r="24" fill="#fdece3"/><ellipse cx="22" cy="26" rx="3.5" ry="4.8" fill="#e06b3a"/><ellipse cx="32" cy="21" rx="3.3" ry="4.5" fill="#e06b3a"/><ellipse cx="42" cy="26" rx="3.5" ry="4.8" fill="#e06b3a"/><path d="M22 39c0-4.8 4.5-8.5 10-8.5s10 3.7 10 8.5c0 3.6-2.8 6-6.2 6-1.5 0-2.3-.5-3.8-.5s-2.3.5-3.8.5c-3.4 0-6.2-2.4-6.2-6Z" fill="#e06b3a"/></svg>`
      }
    ];

    const DIFFICULTIES = {
      easy: { pairs: 6, label: "Santai", par: 10 },
      medium: { pairs: 8, label: "Seru", par: 14 },
      hard: { pairs: 10, label: "Tantangan", par: 18 }
    };

    const state = {
      initialized: false,
      difficulty: "easy",
      cards: [],
      flippedIndices: [],
      matchedCount: 0,
      moves: 0,
      seconds: 0,
      timerRunning: false,
      timerId: null,
      isLocked: false
    };

    function formatTime(sec) {
      const m = String(Math.floor(sec / 60)).padStart(2, "0");
      const s = String(sec % 60).padStart(2, "0");
      return `${m}:${s}`;
    }

    function updateHud() {
      const totalPairs = DIFFICULTIES[state.difficulty].pairs;
      if (pairsEl) pairsEl.textContent = `${state.matchedCount}/${totalPairs}`;
      if (movesEl) movesEl.textContent = String(state.moves);
      if (timerEl) timerEl.textContent = formatTime(state.seconds);
    }

    function startTimer() {
      if (state.timerRunning) return;
      state.timerRunning = true;
      state.timerId = setInterval(() => {
        state.seconds += 1;
        if (timerEl) timerEl.textContent = formatTime(state.seconds);
      }, 1000);
    }

    function pauseTimer() {
      state.timerRunning = false;
      if (state.timerId) {
        clearInterval(state.timerId);
        state.timerId = null;
      }
    }

    function shuffle(arr) {
      const copy = arr.slice();
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function startNewRound(diff) {
      if (diff && DIFFICULTIES[diff]) {
        state.difficulty = diff;
      }
      pauseTimer();
      state.initialized = true;
      state.flippedIndices = [];
      state.matchedCount = 0;
      state.moves = 0;
      state.seconds = 0;
      state.isLocked = false;
      if (winOverlay) winOverlay.hidden = true;

      document.querySelectorAll("[data-mem-diff]").forEach((btn) => {
        btn.classList.toggle("is-active", btn.getAttribute("data-mem-diff") === state.difficulty);
      });

      const cfg = DIFFICULTIES[state.difficulty];
      const chosen = shuffle(CARD_CATALOG).slice(0, cfg.pairs);
      const deck = shuffle([...chosen, ...chosen]).map((item, idx) => ({
        uid: idx,
        pairId: item.id,
        label: item.label,
        tone: item.tone,
        svg: item.svg,
        flipped: false,
        matched: false
      }));

      state.cards = deck;
      updateHud();
      renderBoard();
    }

    function renderBoard() {
      if (!boardEl) return;
      boardEl.className = `memory-board diff-${state.difficulty}`;
      const pawSvg = ICONS.paw || "";

      boardEl.innerHTML = state.cards
        .map(
          (card, idx) => `
          <button type="button" class="mem-card" data-card-idx="${idx}" aria-label="Kartu tertutup ${idx + 1}">
            <div class="mem-card-inner">
              <div class="mem-face mem-front">
                <span class="mem-front-paw">${pawSvg}</span>
                <span class="mem-front-tag">ARDY</span>
              </div>
              <div class="mem-face mem-back tone-${card.tone}">
                <span class="mem-art">${card.svg}</span>
                <span class="mem-label">${card.label}</span>
              </div>
            </div>
          </button>
        `
        )
        .join("");
    }

    function handleCardClick(idx) {
      if (state.isLocked) return;
      const card = state.cards[idx];
      if (!card || card.flipped || card.matched) return;

      SoundFX.unlock();
      if (!state.timerRunning && state.matchedCount < DIFFICULTIES[state.difficulty].pairs) {
        startTimer();
      }

      card.flipped = true;
      state.flippedIndices.push(idx);
      SoundFX.flip();

      const cardEl = boardEl.querySelector(`[data-card-idx="${idx}"]`);
      if (cardEl) {
        cardEl.classList.add("is-flipped");
        cardEl.setAttribute("aria-label", `Kartu ${card.label}`);
      }

      if (state.flippedIndices.length === 2) {
        state.moves += 1;
        updateHud();

        const [firstIdx, secondIdx] = state.flippedIndices;
        const firstCard = state.cards[firstIdx];
        const secondCard = state.cards[secondIdx];

        if (firstCard.pairId === secondCard.pairId) {
          firstCard.matched = true;
          secondCard.matched = true;
          state.matchedCount += 1;
          state.flippedIndices = [];
          SoundFX.match();

          [firstIdx, secondIdx].forEach((mIdx) => {
            const el = boardEl.querySelector(`[data-card-idx="${mIdx}"]`);
            if (el) el.classList.add("is-matched");
          });

          updateHud();

          if (state.matchedCount === DIFFICULTIES[state.difficulty].pairs) {
            handleVictory();
          }
        } else {
          state.isLocked = true;
          setTimeout(() => {
            firstCard.flipped = false;
            secondCard.flipped = false;
            [firstIdx, secondIdx].forEach((fIdx) => {
              const el = boardEl.querySelector(`[data-card-idx="${fIdx}"]`);
              if (el) {
                el.classList.remove("is-flipped");
                el.setAttribute("aria-label", `Kartu tertutup ${fIdx + 1}`);
              }
            });
            state.flippedIndices = [];
            state.isLocked = false;
          }, 650);
        }
      }
    }

    function handleVictory() {
      pauseTimer();
      SoundFX.win();

      const cfg = DIFFICULTIES[state.difficulty];
      const prevBest = records.memoryBestMoves[state.difficulty];
      const isNewRecord = prevBest === null || state.moves < prevBest;
      if (isNewRecord) {
        records.memoryBestMoves[state.difficulty] = state.moves;
        saveRecords();
        updateHubRecords();
      }

      const stars =
        state.moves <= cfg.par ? "⭐⭐⭐" : state.moves <= cfg.par + 5 ? "⭐⭐" : "⭐";

      const badge = document.getElementById("memory-win-badge");
      const starsEl = document.getElementById("memory-win-stars");
      const movesRes = document.getElementById("memory-final-moves");
      const timeRes = document.getElementById("memory-final-time");
      const modeRes = document.getElementById("memory-final-mode");
      const bestRes = document.getElementById("memory-final-best");

      if (badge) badge.textContent = isNewRecord ? "Rekor Langkah Baru! 🎉" : "Selesai!";
      if (starsEl) starsEl.textContent = stars;
      if (movesRes) movesRes.textContent = `${state.moves} Langkah`;
      if (timeRes) timeRes.textContent = formatTime(state.seconds);
      if (modeRes) modeRes.textContent = cfg.label;
      if (bestRes) bestRes.textContent = `${records.memoryBestMoves[state.difficulty]} Langkah`;

      if (winOverlay) winOverlay.hidden = false;
    }

    if (boardEl) {
      boardEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-card-idx]");
        if (!btn) return;
        const idx = Number.parseInt(btn.getAttribute("data-card-idx"), 10);
        if (!Number.isNaN(idx)) {
          handleCardClick(idx);
        }
      });
    }

    return {
      initIfNeeded() {
        if (!state.initialized) {
          startNewRound(state.difficulty);
        }
      },
      startNewRound,
      pauseTimer
    };
  })();

  /* ---------- Event Binding Global Zona Game ---------- */
  function bindEvents() {
    // Hub cards
    document.querySelectorAll("[data-launch-game]").forEach((card) => {
      card.addEventListener("click", () => {
        SoundFX.unlock();
        switchGameView(card.getAttribute("data-launch-game"));
      });
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          SoundFX.unlock();
          switchGameView(card.getAttribute("data-launch-game"));
        }
      });
    });

    // Tombol kembali ke hub
    ["catcher-back-btn", "catcher-pause-hub-btn", "catcher-over-hub-btn", "memory-back-btn", "memory-win-hub-btn"].forEach(
      (id) => {
        const btn = document.getElementById(id);
        if (btn) btn.addEventListener("click", () => switchGameView("hub"));
      }
    );

    // Maskot Catcher
    document.querySelectorAll("[data-mascot]").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("[data-mascot]").forEach((b) => {
          const active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-checked", active ? "true" : "false");
        });
        CatcherGame.setMascot(btn.getAttribute("data-mascot"));
      });
    });

    // Kontrol Catcher
    const startBtn = document.getElementById("catcher-start-btn");
    if (startBtn) startBtn.addEventListener("click", () => CatcherGame.startNewGame());

    const retryBtn = document.getElementById("catcher-retry-btn");
    if (retryBtn) retryBtn.addEventListener("click", () => CatcherGame.startNewGame());

    const pauseBtn = document.getElementById("catcher-pause-btn");
    if (pauseBtn) pauseBtn.addEventListener("click", () => CatcherGame.pauseGame(false));

    const resumeBtn = document.getElementById("catcher-resume-btn");
    if (resumeBtn) resumeBtn.addEventListener("click", () => CatcherGame.resumeGame());

    // Kontrol Memory
    document.querySelectorAll("[data-mem-diff]").forEach((btn) => {
      btn.addEventListener("click", () => {
        MemoryGame.startNewRound(btn.getAttribute("data-mem-diff"));
      });
    });

    const memRestart = document.getElementById("memory-restart-btn");
    if (memRestart) memRestart.addEventListener("click", () => MemoryGame.startNewRound());

    const memWinRetry = document.getElementById("memory-win-retry-btn");
    if (memWinRetry) memWinRetry.addEventListener("click", () => MemoryGame.startNewRound());

    // Toggle Suara
    ["catcher-sound-btn", "memory-sound-btn"].forEach((id) => {
      const btn = document.getElementById(id);
      if (btn) {
        btn.addEventListener("click", () => {
          records.soundEnabled = !records.soundEnabled;
          saveRecords();
          syncSoundButtons();
          if (records.soundEnabled) SoundFX.catch();
        });
      }
    });
  }

  /* ---------- Inisialisasi ---------- */
  const artCatcher = document.getElementById("hub-art-catcher");
  const artMemory = document.getElementById("hub-art-memory");
  if (artCatcher) artCatcher.innerHTML = HUB_ARTS.catcher;
  if (artMemory) artMemory.innerHTML = HUB_ARTS.memory;

  syncSoundButtons();
  updateHubRecords();
  bindEvents();

  window.ARDY_GAME = {
    isPlaying() {
      return activeView === "catcher" && CatcherGame.isPlaying();
    },
    onEnterPanel() {
      updateHubRecords();
      if (activeView === "catcher") {
        CatcherGame.prepareScreen();
      }
    },
    onLeavePanel() {
      if (activeView === "catcher" && CatcherGame.isPlaying()) {
        CatcherGame.pauseGame(true);
      }
      if (activeView === "memory") {
        MemoryGame.pauseTimer();
      }
    }
  };
})();
