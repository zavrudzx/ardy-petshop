# Ardy Petshop

Website front-end *single-page* untuk **Ardy Petshop** (Bandung) dengan pendekatan layout *zero vertical scroll* (`100dvh`) yang responsif di semua ukuran layar mobile (**320px / 5,4 inci hingga 6,9 inci+**), tablet, maupun desktop. Dibangun murni dengan HTML5, CSS3, dan Vanilla JavaScript tanpa framework eksternal sehingga ringan dan siap langsung di-deploy ke GitHub Pages.

> **Live Demo:** `https://<username>.github.io/<nama-repo>/`

## Fitur Utama

- **Layout Zero Vertical Scroll (`100dvh`)**: Antarmuka satu halaman penuh yang menggunakan `100vh / 100svh / 100dvh`, `viewport-fit=cover`, dan `env(safe-area-inset-*)` agar tetap rapi di HP 5,4"–6,9"+ (termasuk *notch*, *gesture bar*, dan layar kompak 320px).
- **Navigasi Responsif**: Bar horizontal di bagian atas untuk tablet/desktop dan bottom navigation bar ramah ibu jari untuk mobile (`Home`, `Product`, `Employee`, `Contact`, `About`) lengkap dengan hash routing (`#home`, `#product`, dll.).
- **Katalog Produk Interaktif**: Filter kategori (`All`, `Dry Food`, `Wet Food`, `Rabbit`, `Hamster`, `Accessories`) beserta modal detail dan tautan WhatsApp per cabang.
- **Manajemen Karyawan**: Pemisahan visual antara **3 Store Manager tetap** (Faris, Taufik Al Bukkari, Ikmal) dan **8 Crew sistem rotasi lintas cabang**.
- **Contact & Form Pesan**: Tab pemilihan cabang, tombol WhatsApp per cabang, dan formulir pesan cepat (font input 16px di mobile untuk mencegah *auto-zoom* iOS Safari).
- **Preview Tester Terintegrasi**: File `ardy-petshop-preview-tester.html` untuk menguji langsung tampilan dari `320×568` hingga `1440×900` lengkap dengan mode rotasi & *auto-fit*.

## Teknologi yang Digunakan

- **HTML5** — Struktur semantik aplikasi satu halaman
- **CSS3** — Grid/Flexbox responsif, `clamp()`, `100dvh`/`100svh`, dan *safe-area inset*
- **Vanilla JavaScript** — Logika navigasi, filter, modal, dan form tanpa framework
- **Inline SVG** — Seluruh ikon dan ilustrasi disimpan di `js/icons.js`
- **GitHub Pages** — Hosting statis tanpa *build step*

## Struktur Repositori

```text
.
├── index.html                        # File utama halaman web
├── css/
│   └── style.css                     # Styling responsif (320px s.d. desktop)
├── js/
│   ├── app.js                        # Logika utama SPA
│   ├── data.js                       # Data cabang, produk, dan karyawan
│   └── icons.js                      # Ikon & ilustrasi inline SVG
├── ardy-petshop-preview-tester.html  # Alat uji ukuran layar (opsional di-upload)
└── README.md                         # Dokumentasi proyek
```

## Menjalankan Secara Lokal

Tidak butuh server lokal, Node.js, maupun instalasi library tambahan:

1. Buka folder proyek, lalu klik dua kali **`index.html`** di browser.
2. Untuk menguji semua ukuran layar sekaligus, buka **`ardy-petshop-preview-tester.html`**.

## Kustomisasi Data & Kontak

- **Data Cabang, Nomor WhatsApp & Alamat**: Edit di `js/data.js`. Pastikan mengganti nomor WhatsApp demo (`+62 812-0000-0101` s.d. `0103`) dan mengubah `isDemoContact: false` jika sudah memakai nomor asli.
- **Katalog Produk & Karyawan**: Tambah atau ubah item langsung di `js/data.js`.
- **Ikon & Ilustrasi SVG**: Edit di `js/icons.js`.
- **Tema Warna & Breakpoint**: Edit variabel `:root` dan blok `@media` di `css/style.css`.

## Deploy ke GitHub Pages

1. Upload **isi folder** (`index.html`, `README.md`, `css/`, `js/`) langsung ke posisi paling luar (*root*) branch `main` di repositori GitHub.
2. Buka **Settings → Pages**.
3. Di bagian **Build and deployment**, pilih **Source: Deploy from a branch**, **Branch: `main`**, folder **`/ (root)`**, lalu klik **Save**.
4. Tunggu 1–3 menit, lalu akses situs di `https://<username>.github.io/<nama-repo>/`.

## Pengembang

Dibuat oleh **<Nama Kamu>** — `https://github.com/<username>`
