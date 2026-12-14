# Ardy Petshop — Front-End Web Portfolio

Website front-end satu layar (**single-page, zero vertical scroll `100dvh`**) untuk **Ardy Petshop**, dibangun menggunakan **HTML5, CSS3, dan Vanilla JavaScript** dengan struktur kode terpisah dan rapi tanpa framework maupun bundler sehingga mudah diunggah langsung ke **GitHub Pages**.

## Fitur Utama

- **Zero Vertical Scroll (`100dvh`)**: Seluruh tampilan dikunci presisi mengikuti tinggi layar di desktop, laptop, tablet (portrait & landscape), mobile portrait, hingga layar landscape pendek.
- **Navigasi SPA 5 Halaman**: `Home`, `Product`, `Employee`, `Contact`, dan `About` dengan drawer responsif di mobile serta dukungan URL hash (`#home`, `#product`, dll.).
- **Katalog Produk Lengkap**: Dry Food & Wet Food kucing dan anjing (1 kg, 500 gr, pouch, kaleng), pakan kelinci, pakan & perawatan hamster (250 gr, 100 gr, pasir mandi, serbuk kayu), serta aksesoris & mainan — dilengkapi filter kategori, paginasi dinamis, *swipe* sentuh, navigasi panah keyboard, dan modal detail.
- **Struktur Tim Realistis**: Memisahkan 3 **Store Manager** cabang tetap (**Ardy Petshop Sekeloa**, **Teka Petshop**, **Ardy Petshop Cigadung**) dan 8 **Crew** dengan sistem rotasi lintas cabang, lengkap dengan tombol salin sosial media dan modal profil.
- **Ilustrasi Ringan Tanpa Broken Image**: Seluruh ikon, logo, dan ilustrasi anabul menggunakan inline SVG kustom.
- **Berjalan Di Mana Saja**: Menggunakan classic deferred `<script>` (tanpa ES Modules `import`/`export`) sehingga bebas error CORS baik saat dibuka langsung lewat double-click (`file://`) maupun saat tayang di GitHub Pages.

## Struktur Folder

```text
ardy-petshop/
├── index.html          # Struktur HTML semantik murni
├── css/
│   └── style.css       # Desain, palet warna, layout 100dvh & responsif
├── js/
│   ├── data.js         # Data cabang, tim, produk & sosmed (mudah diedit)
│   ├── icons.js        # Generator ilustrasi & ikon SVG
│   └── app.js          # Logika SPA, filter, paginasi, modal & form
├── assets/
│   └── favicon.svg     # Ikon tab browser
└── README.md           # Dokumentasi proyek
```

## Cara Edit Data Toko & Tim

Buka file `js/data.js` untuk mengubah:
- Alamat & nomor WhatsApp masing-masing cabang (`branches`)
- Handle Instagram, TikTok, dan WhatsApp tim (`managers` & `crew`)
- Daftar & deskripsi produk (`products`)

## Cara Menjalankan di Lokal (Tanpa VS Code)

1. Ekstrak file ZIP.
2. Klik dua kali `index.html` untuk membukanya langsung di browser (Chrome/Brave/Edge/Firefox).
3. Untuk menguji ukuran tablet & mobile portrait: tekan **`Ctrl + Shift + I`** (Windows/Linux) atau **`Cmd + Option + I`** (Mac), lalu klik ikon perangkat (**Toggle Device Toolbar** / **`Ctrl + Shift + M`**).

## Cara Publish ke GitHub Pages Secara Manual

1. Buat repositori baru di GitHub (misalnya `ardy-petshop`).
2. Buka tab **Code** &rarr; klik **Add file** &rarr; **Upload files**.
3. Tarik dan lepas **isi folder** `ardy-petshop/` (`index.html`, folder `css/`, `js/`, `assets/`, dan `README.md`) lalu klik **Commit changes**.
4. Masuk ke **Settings** &rarr; **Pages** &rarr; pada bagian *Build and deployment*, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu beberapa saat sampai link publik `https://<username>.github.io/ardy-petshop/` aktif.

---

> *"happy terus bersama anabul-mu | Ardy Petshop"*
