const fs = require("fs");
const path = require("path");

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Error: GEMINI_API_KEY tidak ditemukan.");
  process.exit(1);
}

const ARTICLES_PATH = path.join(__dirname, "..", "articles.json");
const API_BASE = "https://generativelanguage.googleapis.com/v1beta";

// Model utama tetap memakai model yang sudah dikonfigurasi sebelumnya.
// Bisa diubah lewat env/GitHub Variable GEMINI_MODEL atau GEMINI_MODELS (pisahkan dengan koma).
const DEFAULT_PRIMARY_MODEL = "gemini-3.5-flash-lite";
const REQUEST_TIMEOUT_MS = 45000;
const PRIMARY_MAX_ATTEMPTS = 4;
const FALLBACK_MAX_ATTEMPTS = 2;
const MAX_DISCOVERED_FALLBACKS = 3;
const RETRYABLE_STATUSES = new Set([429, 500, 502, 503, 504]);

const TOPICS = [
  { category: "kucing", categoryLabel: "Kucing", tone: "peach", icon: "petCat" },
  { category: "anjing", categoryLabel: "Anjing", tone: "mint", icon: "petDog" },
  { category: "kelinci", categoryLabel: "Kelinci", tone: "sky", icon: "petRabbit" },
  { category: "hamster", categoryLabel: "Hamster", tone: "butter", icon: "petHamster" },
  { category: "perawatan", categoryLabel: "Perawatan", tone: "peach", icon: "paw" }
];

const BULAN_ID = [
  "Jan", "Feb", "Mar", "Apr", "Mei", "Jun",
  "Jul", "Agu", "Sep", "Okt", "Nov", "Des"
];

function getFormattedDateWIB() {
  const wib = new Date(Date.now() + 7 * 60 * 60 * 1000);
  const day = wib.getUTCDate();
  const month = BULAN_ID[wib.getUTCMonth()];
  const year = wib.getUTCFullYear();
  return `${day} ${month} ${year}`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getRetryDelayMs(attempt, retryAfterHeader) {
  if (retryAfterHeader) {
    const seconds = Number(retryAfterHeader);
    if (Number.isFinite(seconds) && seconds > 0) {
      return Math.min(seconds * 1000, 60000);
    }
  }
  const baseMs = 4000 * Math.pow(2, attempt - 1); // 4s, 8s, 16s
  const jitterMs = Math.floor(Math.random() * 2500);
  return Math.min(baseMs + jitterMs, 35000);
}

function normalizeModelId(model) {
  return String(model || "").trim().replace(/^models\//i, "");
}

function getConfiguredModels() {
  const listEnv = (process.env.GEMINI_MODELS || "").trim();
  const singleEnv = (process.env.GEMINI_MODEL || "").trim();

  const rawList = [];
  if (listEnv) {
    rawList.push(...listEnv.split(","));
  }
  if (singleEnv) {
    rawList.unshift(singleEnv);
  }
  if (rawList.length === 0) {
    rawList.push(DEFAULT_PRIMARY_MODEL);
  }

  const seen = new Set();
  const result = [];
  for (const item of rawList) {
    const id = normalizeModelId(item);
    if (id && !seen.has(id)) {
      seen.add(id);
      result.push(id);
    }
  }
  return result;
}

function extractVersionScore(modelId) {
  const m = modelId.match(/^gemini-(\d+(?:\.\d+)?)/i);
  return m ? parseFloat(m[1]) : 0;
}

function rankFallbackModel(modelId) {
  const lower = modelId.toLowerCase();
  const isUnstable = /preview|exp|experimental/i.test(lower);
  const isFlashLite = lower.includes("flash-lite");
  const isFlash = lower.includes("flash");

  let tier = 0;
  if (isFlashLite && !isUnstable) tier = 5;
  else if (isFlash && !isUnstable) tier = 4;
  else if (isFlashLite && isUnstable) tier = 3;
  else if (isFlash && isUnstable) tier = 2;
  else if (!isUnstable) tier = 1;

  return tier * 100 + extractVersionScore(lower);
}

async function discoverFallbackModels(excludeSet) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${API_BASE}/models?pageSize=200`, {
      method: "GET",
      headers: { "x-goog-api-key": API_KEY },
      signal: controller.signal
    });

    if (!res.ok) {
      console.warn(`Gagal mengecek daftar model cadangan (HTTP ${res.status}).`);
      return [];
    }

    const data = await res.json();
    const models = Array.isArray(data.models) ? data.models : [];
    const excludePattern = /tts|image|imagen|veo|audio|embed|live|aqa|learnlm|robotics|computer-use|deep-research|customtools|dialog|native|vision|transcribe|music|gemma/i;

    const candidates = models
      .filter((m) => {
        const methods = Array.isArray(m.supportedGenerationMethods)
          ? m.supportedGenerationMethods
          : [];
        if (!methods.includes("generateContent")) return false;
        const id = normalizeModelId(m.name);
        if (!id.toLowerCase().startsWith("gemini-")) return false;
        if (excludeSet.has(id)) return false;
        if (excludePattern.test(id)) return false;
        return true;
      })
      .map((m) => normalizeModelId(m.name))
      .sort((a, b) => rankFallbackModel(b) - rankFallbackModel(a));

    return candidates.slice(0, MAX_DISCOVERED_FALLBACKS);
  } catch (err) {
    console.warn("Gagal mengambil daftar model cadangan:", err.message);
    return [];
  } finally {
    clearTimeout(timer);
  }
}

function extractTextFromResponse(data) {
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return "";
  return parts
    .filter((p) => p && !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();
}

function parseArticleJson(rawText) {
  let cleaned = String(rawText || "").trim();
  // Hapus bungkus markdown code fence bila model tetap menyertakannya
  cleaned = cleaned
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();

  let parsed;
  try {
    parsed = JSON.parse(cleaned);
  } catch (_) {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start === -1 || end === -1 || end <= start) {
      throw new Error("Format JSON artikel tidak valid.");
    }
    parsed = JSON.parse(cleaned.slice(start, end + 1));
  }

  const title = typeof parsed.title === "string" ? parsed.title.trim() : "";
  const excerpt = typeof parsed.excerpt === "string" ? parsed.excerpt.trim() : "";
  const paragraphs = Array.isArray(parsed.paragraphs)
    ? parsed.paragraphs.map((p) => String(p).trim()).filter(Boolean)
    : typeof parsed.paragraphs === "string" && parsed.paragraphs.trim()
      ? [parsed.paragraphs.trim()]
      : [];
  const tips = Array.isArray(parsed.tips)
    ? parsed.tips.map((t) => String(t).trim()).filter(Boolean)
    : [];

  if (!title || !excerpt || paragraphs.length === 0) {
    throw new Error("Isi JSON artikel tidak lengkap (title/excerpt/paragraphs kosong).");
  }

  return {
    title,
    readTime:
      typeof parsed.readTime === "string" && parsed.readTime.trim()
        ? parsed.readTime.trim()
        : "3 mnt baca",
    excerpt,
    paragraphs,
    tips
  };
}

async function callGeminiModel(modelId, prompt, maxAttempts) {
  let useJsonMimeType = true;
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const generationConfig = { temperature: 0.85 };
      if (useJsonMimeType) {
        generationConfig.responseMimeType = "application/json";
      }

      console.log(
        `[${modelId}] Percobaan ${attempt}/${maxAttempts}...`
      );

      const response = await fetch(
        `${API_BASE}/models/${encodeURIComponent(modelId)}:generateContent`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-goog-api-key": API_KEY
          },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig
          }),
          signal: controller.signal
        }
      );

      if (response.ok) {
        const data = await response.json();
        const rawText = extractTextFromResponse(data);
        if (!rawText) {
          throw new Error(`Respons AI kosong dari model ${modelId}.`);
        }
        const parsed = parseArticleJson(rawText);
        return parsed;
      }

      const errText = await response.text();
      const status = response.status;
      lastError = new Error(`Gemini API Error (${status}) [${modelId}]: ${errText}`);
      lastError.status = status;

      // Jika model tidak mendukung responseMimeType JSON, ulangi sekali tanpa opsi tersebut
      if (
        status === 400 &&
        useJsonMimeType &&
        /responseMimeType|JSON mode/i.test(errText) &&
        attempt < maxAttempts
      ) {
        console.warn(`[${modelId}] JSON mode tidak didukung, mencoba ulang tanpa responseMimeType...`);
        useJsonMimeType = false;
        continue;
      }

      // 404 (model tidak ada / dihentikan) atau auth/bad request permanen: langsung hentikan retry pada model ini
      if (!RETRYABLE_STATUSES.has(status)) {
        lastError.noFallback = status === 401 || status === 403;
        throw lastError;
      }

      if (attempt < maxAttempts) {
        const delayMs = getRetryDelayMs(attempt, response.headers.get("retry-after"));
        console.warn(
          `[${modelId}] HTTP ${status} (server padat/sementara). Menunggu ${(delayMs / 1000).toFixed(1)} detik sebelum coba lagi...`
        );
        await sleep(delayMs);
      }
    } catch (err) {
      if (err && typeof err.status === "number" && !RETRYABLE_STATUSES.has(err.status)) {
        throw err;
      }

      const isAbort = err && err.name === "AbortError";
      lastError = isAbort
        ? new Error(`Timeout setelah ${REQUEST_TIMEOUT_MS / 1000} detik [${modelId}].`)
        : err;

      if (attempt < maxAttempts && !lastError.status) {
        const delayMs = getRetryDelayMs(attempt, null);
        console.warn(
          `[${modelId}] Gangguan koneksi/timeout (${lastError.message}). Menunggu ${(delayMs / 1000).toFixed(1)} detik...`
        );
        await sleep(delayMs);
      }
    } finally {
      clearTimeout(timer);
    }
  }

  throw lastError || new Error(`Gagal menghasilkan artikel dengan model ${modelId}.`);
}

async function generateWithFallback(prompt) {
  const configuredModels = getConfiguredModels();
  const triedModels = new Set();
  const errors = [];

  // 1) Coba model utama / yang dikonfigurasi
  for (const modelId of configuredModels) {
    triedModels.add(modelId);
    try {
      const parsed = await callGeminiModel(modelId, prompt, PRIMARY_MAX_ATTEMPTS);
      return { modelId, parsed };
    } catch (err) {
      console.warn(`Gagal memakai model ${modelId}: ${err.message}`);
      errors.push(err.message);
      if (err.noFallback) {
        throw err;
      }
    }
  }

  // 2) Jika semua model utama gagal karena 503/429/404/timeout, cari model cadangan aktif otomatis
  console.log("Mencari model Gemini cadangan yang aktif via ListModels...");
  const discovered = await discoverFallbackModels(triedModels);
  if (discovered.length > 0) {
    console.log("Model cadangan ditemukan:", discovered.join(", "));
  } else {
    console.warn("Tidak ada model cadangan tambahan yang tersedia.");
  }

  for (const modelId of discovered) {
    triedModels.add(modelId);
    try {
      const parsed = await callGeminiModel(modelId, prompt, FALLBACK_MAX_ATTEMPTS);
      return { modelId, parsed };
    } catch (err) {
      console.warn(`Model cadangan ${modelId} gagal: ${err.message}`);
      errors.push(err.message);
      if (err.noFallback) {
        throw err;
      }
    }
  }

  throw new Error(
    `Semua percobaan gagal (${errors.length} model dicoba). Detail terakhir: ${errors[errors.length - 1] || "Tidak diketahui"}`
  );
}

async function generateArticle() {
  let articles = [];
  if (fs.existsSync(ARTICLES_PATH)) {
    try {
      articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, "utf8"));
      if (!Array.isArray(articles)) articles = [];
    } catch (_) {
      articles = [];
    }
  }

  const recentTitles = articles.slice(0, 20).map((a) => a.title).join("; ");
  const chosen = TOPICS[Math.floor(Math.random() * TOPICS.length)];

  const prompt = `Kamu adalah penulis konten edukasi profesional untuk "Ardy Petshop" (toko kebutuhan hewan peliharaan di Bandung yang menjual dry food & wet food kucing/anjing, pelet & rumput hay kelinci, campuran biji-bijian, serbuk alas/bedding & pasir mandi hamster, serta aksesori anabul).

Tugas: Buat 1 artikel blog berbahasa Indonesia yang informatif, hangat, praktis, dan ramah bagi pemilik hewan peliharaan.
Kategori wajib: "${chosen.categoryLabel}"
Hindari topik yang mirip dengan judul-judul berikut: [${recentTitles}]

Keluarkan HANYA objek JSON valid tanpa markdown dengan struktur persis seperti berikut:
{
  "title": "Judul artikel yang menarik dan jelas (maksimal 78 karakter)",
  "readTime": "3 mnt baca",
  "excerpt": "Ringkasan 1-2 kalimat yang menarik untuk kartu pratinjau (maksimal 165 karakter)",
  "paragraphs": [
    "Paragraf pembuka yang relevan dengan keseharian pemilik anabul...",
    "Paragraf pembahasan inti dengan penjelasan nutrisi atau perawatan yang mudah dipahami..."
  ],
  "tips": [
    "Poin tips praktis pertama...",
    "Poin tips praktis kedua...",
    "Poin tips praktis ketiga..."
  ]
}`;

  const { modelId, parsed } = await generateWithFallback(prompt);

  const newEntry = {
    id: `auto-${Date.now()}`,
    title: parsed.title,
    category: chosen.category,
    categoryLabel: chosen.categoryLabel,
    tone: chosen.tone,
    icon: chosen.icon,
    readTime: parsed.readTime,
    date: getFormattedDateWIB(),
    author: "Tim Ardy Petshop",
    excerpt: parsed.excerpt,
    paragraphs: parsed.paragraphs,
    tips: parsed.tips
  };

  articles.unshift(newEntry);
  if (articles.length > 90) articles = articles.slice(0, 90);

  fs.writeFileSync(ARTICLES_PATH, JSON.stringify(articles, null, 2), "utf8");
  console.log(`Artikel baru berhasil ditambahkan (model: ${modelId}):`, newEntry.title);
}

generateArticle().catch((err) => {
  console.error(err);
  process.exit(1);
});
