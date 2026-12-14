# Website Portofolio Ardy Petshop (Bahasa Indonesia)

Website portofolio satu halaman (*single-page*) untuk **Ardy Petshop** dengan konsep **tanpa scroll vertikal di desktop (`100dvh`)**, tampilan hangat bertema petshop, 100% berbahasa Indonesia, serta tombol ikon media sosial pada setiap kartu karyawan untuk saling berkenalan.

## Struktur Folder

```text
ardy-petshop-id/
├── index.html                        # Halaman utama (Beranda, Produk, Karyawan, Kontak, Tentang)
├── css/
│   └── style.css                     # Palet warna hangat, responsif mobile/tablet/desktop
├── js/
│   ├── icons.js                      # Ikon SVG inline (UI, hewan, Instagram, TikTok, Twitter)
│   ├── data.js                       # Sumber data cabang, produk, dan 11 karyawan + sosmed
│   └── app.js                        # Navigasi panel, filter, pencarian, modal, notifikasi
├── assets/
│   └── favicon.svg                   # Ikon tab browser
├── ardy-petshop-preview-tester.html  # Penguji tampilan responsif berbagai ukuran layar
└── README.md                         # Panduan penggunaan & deploy GitHub Pages
```

## Daftar Tim & Ikon Media Sosial

**Kepala Toko (3 Cabang):**
- **Faris** — Ardy Petshop Sekeloa (Instagram & TikTok)
- **Taufik Al Bukkari** — Teka Petshop (Instagram & TikTok)
- **Ikmal** — Ardy Petshop Cigadung (Instagram & TikTok)

**Crew Rotasi Lintas Cabang (8 Orang):**
- **Ai Sinta Nurlaelasari (Ai)** — TikTok
- **Aan Marwati (Aan)** — Instagram
- **Aris Sopiyan (Aris)** — Instagram
- **Yusuf Abdul Rahman (Yusuf)** — Instagram
- **Nurhakiki** — Instagram
- **Wina Andilla (Wina)** — TikTok
- **Saputri Oktaviani Hermansyah (Saputri)** — TikTok
- **Budi Darmawan (Budi)** — Twitter

## Cara Mengisi Username & Tautan Asli

Seluruh data dapat diubah di satu file saja: **`js/data.js`**.

Contoh untuk mengisi tautan media sosial karyawan:
```js
socials: [
  {
    platform: "tiktok",
    label: "TikTok",
    handle: "@ai.sinta",
    url: "https://www.tiktok.com/@ai.sinta"
  }
]
```

Selama `url` masih kosong (`""`), tombol ikon akan membuka modal profil dengan pemberitahuan ramah agar pengunjung tidak diarahkan ke akun yang salah. Begitu `url` diisi dengan `https://...`, tombol langsung berfungsi sebagai tautan eksternal ke profil asli.

Untuk alamat cabang, nomor WhatsApp, dan Google Maps, ubah properti `address`, `whatsappDisplay`, `whatsappUrl`, dan `mapsUrl` pada bagian `branches` di `js/data.js`.

## Cara Uji Coba Lokal & Deploy ke GitHub Pages

1. **Lokal:** Klik dua kali `index.html` untuk membuka langsung, atau buka `ardy-petshop-preview-tester.html` untuk menguji ukuran layar Desktop, Laptop, Tablet, dan Mobile.
2. **GitHub Pages:**
   - Ekstrak semua file di dalam folder ini (pastikan `index.html`, `css/`, `js/`, dan `assets/` berada di root repositori GitHub).
   - Commit dan push ke branch `main`.
   - Buka **Settings → Pages** di repositori GitHub, pilih Source: **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
   - Semua path file sudah menggunakan **path relatif** tanpa modul ES (`type="module"`), sehingga langsung tampil normal baik secara lokal maupun di GitHub Pages.
