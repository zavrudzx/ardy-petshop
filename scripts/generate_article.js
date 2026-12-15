const fs = require('fs');
const path = require('path');

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) {
  console.error('Error: GEMINI_API_KEY tidak ditemukan.');
  process.exit(1);
}

const ARTICLES_PATH = path.join(__dirname, '..', 'articles.json');

const CATEGORIES = [
  'Kucing',
  'Anjing',
  'Kelinci & Hamster',
  'Tips Perawatan'
];

async function generateArticle() {
  let articles = [];
  if (fs.existsSync(ARTICLES_PATH)) {
    articles = JSON.parse(fs.readFileSync(ARTICLES_PATH, 'utf8'));
  }

  const recentTitles = articles.slice(0, 15).map(a => a.title).join('; ');
  const chosenCategory = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];

  const prompt = `Kamu adalah penulis konten edukasi profesional untuk "Ardy Petshop" (toko kebutuhan anabul yang menjual dry/wet food kucing & anjing, pakan kelinci & hamster, pasir mandi hamster, serbuk kayu, serta mainan dan aksesoris kucing/anjing).

Tugas: Buat 1 artikel blog berbahasa Indonesia yang menarik, informatif, ramah, dan bermanfaat bagi pemilik hewan peliharaan.
Kategori wajib: "${chosenCategory}"
Hindari topik yang mirip dengan judul-judul berikut: [${recentTitles}]

Keluarkan HANYA objek JSON valid tanpa format markdown (\`\`\`json) dengan struktur persis seperti ini:
{
  "title": "Judul artikel yang menarik (maksimal 80 karakter)",
  "category": "${chosenCategory}",
  "readTime": "3 menit baca",
  "excerpt": "Ringkasan singkat 1-2 kalimat yang memancing rasa ingin tahu (maksimal 160 karakter)",
  "content": [
    "Paragraf pembuka yang hangat dan relevan...",
    "Paragraf pembahasan poin pertama secara jelas...",
    "Paragraf pembahasan poin kedua atau tips praktis...",
    "Paragraf penutup dengan saran perawatan dari Ardy Petshop..."
  ]
}`;

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          temperature: 0.85,
          responseMimeType: 'application/json'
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
  if (!rawText) throw new Error('Respons AI kosong.');

  const newArticle = JSON.parse(rawText);

  // Format tanggal WIB (UTC+7)
  const wibDate = new Date(Date.now() + 7 * 60 * 60 * 1000)
    .toISOString()
    .split('T')[0];

  const slug = newArticle.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');

  const finalEntry = {
    id: `${wibDate}-${slug}-${Date.now().toString().slice(-4)}`,
    title: newArticle.title,
    category: newArticle.category || chosenCategory,
    date: wibDate,
    readTime: newArticle.readTime || '3 menit baca',
    excerpt: newArticle.excerpt,
    content: Array.isArray(newArticle.content) ? newArticle.content : [String(newArticle.content)]
  };

  // Tambahkan artikel terbaru di urutan paling atas (maksimal simpan 100 artikel terbaru)
  articles.unshift(finalEntry);
  if (articles.length > 100) articles = articles.slice(0, 100);

  fs.writeFileSync(ARTICLES_PATH, JSON.stringify(articles, null, 2), 'utf8');
  console.log('Berhasil membuat artikel:', finalEntry.title);
}

generateArticle().catch(err => {
  console.error(err);
  process.exit(1);
});
