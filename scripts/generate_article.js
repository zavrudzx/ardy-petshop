const fs = require("fs");
const path = require("path");

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error("Error: GEMINI_API_KEY tidak ditemukan.");
  process.exit(1);
}

const ARTICLES_PATH = path.join(__dirname, "..", "articles.json");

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

  const response = await fetch(
  `https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
          responseMimeType: "application/json"
        }
      })
    }
  );

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`Gemini API Error (${response.status}): ${errText}`);
  }

  const data = await response.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error("Respons AI kosong.");

  const parsed = JSON.parse(rawText);

  const newEntry = {
    id: `auto-${Date.now()}`,
    title: parsed.title,
    category: chosen.category,
    categoryLabel: chosen.categoryLabel,
    tone: chosen.tone,
    icon: chosen.icon,
    readTime: parsed.readTime || "3 mnt baca",
    date: getFormattedDateWIB(),
    author: "Tim Ardy Petshop",
    excerpt: parsed.excerpt,
    paragraphs: Array.isArray(parsed.paragraphs) ? parsed.paragraphs : [String(parsed.paragraphs)],
    tips: Array.isArray(parsed.tips) ? parsed.tips : []
  };

  articles.unshift(newEntry);
  if (articles.length > 90) articles = articles.slice(0, 90);

  fs.writeFileSync(ARTICLES_PATH, JSON.stringify(articles, null, 2), "utf8");
  console.log("Artikel baru berhasil ditambahkan:", newEntry.title);
}

generateArticle().catch((err) => {
  console.error(err);
  process.exit(1);
});
