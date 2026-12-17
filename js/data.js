/* =========================================================
   Data Utama Website Ardy Petshop (Bahasa Indonesia)
   ---------------------------------------------------------
   PETUNJUK KUSTOMISASI:
   1. Ganti tautan media sosial karyawan pada bagian `employees`:
      - Ubah `handle` (contoh: "@ai.sinta")
      - Ubah `url` ke alamat profil asli (contoh: "https://www.tiktok.com/@ai.sinta")
      - Selama `url` masih kosong (""), tombol akan menampilkan
        pemberitahuan ramah agar tidak mengarah ke akun orang lain.
   2. Foto karyawan sudah terhubung otomatis ke folder `assets/`:
      - Kepala Toko: assets/faris.jpeg, assets/taufik.jpeg, assets/ikmal.jpeg
      - Crew: assets/yusup.jpeg, assets/ai.jpeg, assets/aan.jpeg,
        assets/wina.jpeg, assets/nurhakiki.jpeg, assets/aris.jpeg,
        assets/saputri.jpeg, assets/budi.jpeg
      - Jika file foto belum diunggah ke folder `assets/`, tampilan
        otomatis menampilkan inisial nama tanpa gambar rusak.
   3. Ganti alamat, nomor WhatsApp, dan tautan Maps cabang
      pada bagian `branches`.
   4. Daftar id kategori produk (`productCategories`):
      - "kucing"       : Kucing (sub-kategori: "dry-food", "wet-food-pouch", "wet-food-kaleng")
      - "anjing"       : Anjing (sub-kategori: "dry-food", "wet-food-pouch", "wet-food-kaleng")
      - "kelinci"      : Kelinci
      - "hamster"      : Hamster
      - "aksesori"     : Aksesori
      - "obat-nutrisi" : Obat-obatan & Nutrisi
   5. Untuk produk multi-varian (seperti Cat Choize):
      - Isi `size` sesuai ukuran kemasan asli tiap varian (contoh: "800gr", "1kg").
      - Isi `price` (contoh: "Rp 25.000") jika ingin menampilkan harga.
      - Unggah foto produk ke folder `assets/products/` sesuai nama file
        pada properti `image`. Selama foto belum diunggah, tampilan
        otomatis menampilkan ikon SVG tanpa gambar rusak.
   ========================================================= */
window.ARDY_DATA = {
  store: {
    name: "Ardy Petshop",
    openHour: 8,   // 08.00 WIB
    closeHour: 21, // 21.00 WIB
    hoursText: "Setiap hari, 08.00–21.00 WIB",
    officialSocials: [
      { platform: "instagram", label: "@ardypetshop", handle: "@ardypetshop", url: "https://www.instagram.com/ardypetshop/" }
    ]
  },

  branches: [
    {
      id: "sekeloa",
      name: "Ardy Petshop Sekeloa",
      manager: "Faris Fadillah",
      tone: "peach",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Sekeloa No.19, Sekeloa, Kecamatan Coblong, Kota Bandung, Jawa Barat 40132",
      whatsappDisplay: "085282421177",
      whatsappUrl: "https://wa.me/6285282421177",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ardy+Petshop+Sekeloa,+Jl.+Sekeloa+No.19,+Sekeloa,+Kecamatan+Coblong,+Kota+Bandung,+Jawa+Barat+40132"
    },
    {
      id: "teka",
      name: "Teka Petshop",
      manager: "Taufik Al Bukkari",
      tone: "mint",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Sadang Serang No.11B, Sekeloa, Kecamatan Coblong, Kota Bandung, Jawa Barat 40133",
      whatsappDisplay: "082115026276",
      whatsappUrl: "https://wa.me/6282115026276",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Teka+Petshop,+Jl.+Sadang+Serang+No.11B,+Sekeloa,+Kecamatan+Coblong,+Kota+Bandung,+Jawa+Barat+40133"
    },
    {
      id: "cigadung",
      name: "Ardy Petshop Cigadung",
      manager: "Ikmal",
      tone: "sky",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Jl. Cigadung Raya Timur No.44, Cigadung, Kec. Cibeunying Kaler, Kota Bandung, Jawa Barat 40191",
      whatsappDisplay: "085223093820",
      whatsappUrl: "https://wa.me/6285223093820",
      mapsUrl: "https://www.google.com/maps/search/?api=1&query=Ardy+Petshop+Cigadung,+Jl.+Cigadung+Raya+Timur+No.44,+Cigadung,+Kec.+Cibeunying+Kaler,+Kota+Bandung,+Jawa+Barat+40191"
    }
  ],

  productCategories: [
    { id: "all", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "aksesori", label: "Aksesori" },
    { id: "obat-nutrisi", label: "Obat-obatan & Nutrisi" }
  ],

  productSubCategories: {
    kucing: [
      { id: "dry-food", label: "Dry Food" },
      { id: "wet-food-pouch", label: "Wet Food Pouch" },
      { id: "wet-food-kaleng", label: "Wet Food Kaleng" }
    ],
    anjing: [
      { id: "dry-food", label: "Dry Food" },
      { id: "wet-food-pouch", label: "Wet Food Pouch" },
      { id: "wet-food-kaleng", label: "Wet Food Kaleng" }
    ]
  },

  products: [
    {
      id: "cat-choize",
      name: "Cat Choize",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "5 Varian",
      image: "assets/products/cat-choize.jpg",
      summary: "Dry food kucing tanpa kandungan babi dan tanpa pewarna buatan, tersedia dalam 5 varian (800gr untuk Adult & Mother & Baby, 1kg untuk Kitten).",
      details: "Pilih varian sesuai usia dan kebutuhan nutrisi kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Tanpa Babi", "Tanpa Pewarna Buatan", "Adult & M&B: 800gr", "Kitten: 1kg"],
      variants: [
        {
          id: "cat-choize-adult-tuna",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/cat-choize-adult-tuna.jpg",
          benefit: "Nutrisi harian untuk kucing dewasa guna menjaga kesehatan bulu, pencernaan, dan daya tahan tubuh dengan cita rasa tuna."
        },
        {
          id: "cat-choize-adult-salmon",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/cat-choize-adult-salmon.jpg",
          benefit: "Diformulasikan untuk kucing dewasa dengan rasa salmon untuk mendukung kilau bulu, kulit sehat, dan kesehatan pencernaan."
        },
        {
          id: "cat-choize-mother-baby",
          name: "Mother & Baby",
          stage: "Induk & Anak",
          size: "800gr",
          tone: "butter",
          price: "",
          image: "assets/products/cat-choize-mother-baby.jpg",
          benefit: "Asupan nutrisi tambahan untuk mendukung kebutuhan energi induk kucing serta pertumbuhan awal anak kucing."
        },
        {
          id: "cat-choize-kitten-tuna",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "1kg",
          tone: "mint",
          price: "",
          image: "assets/products/cat-choize-kitten-tuna.jpg",
          benefit: "Mendukung masa pertumbuhan kitten dengan nutrisi seimbang untuk tulang, energi bermain, dan pencernaan rasa tuna."
        },
        {
          id: "cat-choize-kitten-salmon",
          name: "Kitten Salmon",
          stage: "Kitten",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/cat-choize-kitten-salmon.jpg",
          benefit: "Mendukung tumbuh kembang kitten agar tetap aktif dengan nutrisi seimbang untuk bulu lembut dan pencernaan sehat rasa salmon."
        }
      ]
    },
    {
      id: "bolt-cat",
      name: "Bolt Cat",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "sky",
      icon: "petCat",
      badge: "6 Varian",
      image: "assets/products/bolt-cat.jpg",
      summary: "Dry food kucing ekonomis bernutrisi lengkap dalam 6 varian pilihan untuk Dewasa serta Induk & Kitten (kemasan 800gr & 500gr).",
      details: "Pilih varian bentuk kibble (ikan/donat), rasa, dan ukuran kemasan sesuai kebutuhan kucing kesayangan Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Dewasa & Mother & Kitten", "Kibble Ikan & Donat", "Adult: 800gr / 500gr Repack", "M&K: 500gr"],
      variants: [
        {
          id: "bolt-cat-adult-tuna-ikan-800",
          name: "Adult Tuna Ikan",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-ikan-800gr.jpg",
          benefit: "Nutrisi harian untuk kucing dewasa dengan bentuk kibble ikan dan rasa tuna untuk mendukung kesehatan bulu serta pencernaan."
        },
        {
          id: "bolt-cat-adult-tuna-donat-800",
          name: "Adult Tuna Donat",
          stage: "Dewasa",
          size: "800gr",
          tone: "butter",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-donat-800gr.jpg",
          benefit: "Nutrisi harian kucing dewasa dengan bentuk kibble donat renyah rasa tuna yang mudah dikunyah."
        },
        {
          id: "bolt-cat-adult-salmon-800",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/bolt-cat-adult-salmon-800gr.jpg",
          benefit: "Diformulasikan untuk kucing dewasa dengan rasa salmon untuk membantu menjaga kilau bulu dan daya tahan tubuh."
        },
        {
          id: "bolt-cat-mother-kitten-tuna-500",
          name: "Mother & Kitten Tuna",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "mint",
          price: "",
          image: "assets/products/bolt-cat-mother-kitten-tuna-500gr.jpg",
          benefit: "Asupan nutrisi seimbang untuk mendukung pertumbuhan anak kucing dan kebutuhan energi induk menyusui rasa tuna."
        },
        {
          id: "bolt-cat-mother-kitten-salmon-500",
          name: "Mother & Kitten Salmon",
          stage: "Induk & Kitten",
          size: "500gr",
          tone: "peach",
          price: "",
          image: "assets/products/bolt-cat-mother-kitten-salmon-500gr.jpg",
          benefit: "Mendukung tumbuh kembang kitten dan vitalitas induk dengan cita rasa salmon yang lezat."
        },
        {
          id: "bolt-cat-adult-tuna-ikan-500-repack",
          name: "Adult Tuna Ikan (Repack)",
          stage: "Dewasa",
          size: "500gr",
          tone: "sky",
          price: "",
          image: "assets/products/bolt-cat-adult-tuna-ikan-500gr-repack.jpg",
          benefit: "Pilihan kemasan repack praktis 500gr Bolt Cat Adult Tuna bentuk ikan untuk kebutuhan pakan harian."
        }
      ]
    },
    {
      id: "chester",
      name: "Chester",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "1 Varian",
      image: "assets/products/chester.jpg",
      summary: "Dry food kucing rasa tuna dalam kemasan 800gr untuk memenuhi kebutuhan nutrisi harian anabul.",
      details: "Harga dan ketersediaan stok Chester Tuna Flavor dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Rasa Tuna", "Kemasan 800gr"],
      variants: [
        {
          id: "chester-tuna-flavor-800",
          name: "Tuna Flavor",
          stage: "Dewasa",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/chester-tuna-flavor-800gr.jpg",
          benefit: "Nutrisi harian dengan aroma dan rasa tuna yang disukai kucing untuk menjaga vitalitas dan kesehatan bulu."
        }
      ]
    },
    {
      id: "amigo",
      name: "Amigo",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "butter",
      icon: "petCat",
      badge: "2 Varian",
      image: "assets/products/amigo.jpg",
      summary: "Dry food kucing dewasa kemasan 800gr, tersedia dalam pilihan rasa Tuna dan Salmon.",
      details: "Pilih rasa favorit kucing dewasa Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Kucing Dewasa", "Tuna & Salmon", "Kemasan 800gr"],
      variants: [
        {
          id: "amigo-adult-tuna-800",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "800gr",
          tone: "sky",
          price: "",
          image: "assets/products/amigo-adult-tuna-800gr.jpg",
          benefit: "Pakan harian kucing dewasa dengan cita rasa tuna untuk menunjang energi dan pencernaan sehat."
        },
        {
          id: "amigo-adult-salmon-800",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "800gr",
          tone: "peach",
          price: "",
          image: "assets/products/amigo-adult-salmon-800gr.jpg",
          benefit: "Pakan harian kucing dewasa rasa salmon untuk membantu menjaga bulu tetap halus dan sehat."
        }
      ]
    },
    {
      id: "lezato",
      name: "Lezato",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      badge: "3 Varian",
      image: "assets/products/lezato.jpg",
      summary: "Dry food kucing untuk Adult (1kg) dan Kitten (800gr) dengan pilihan rasa Tuna dan Salmon.",
      details: "Tersedia untuk kucing dewasa dan anak kucing sesuai ukuran kemasan aslinya. Harga dan ketersediaan stok dapat ditanyakan langsung via WhatsApp cabang.",
      highlights: ["Adult: 1kg", "Kitten: 800gr", "Tuna & Salmon"],
      variants: [
        {
          id: "lezato-adult-tuna-1kg",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "1kg",
          tone: "sky",
          price: "",
          image: "assets/products/lezato-adult-tuna-1kg.jpg",
          benefit: "Nutrisi harian kucing dewasa kemasan 1kg dengan rasa tuna untuk kesehatan pencernaan dan bulu."
        },
        {
          id: "lezato-adult-salmon-1kg",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/lezato-adult-salmon-1kg.jpg",
          benefit: "Nutrisi harian kucing dewasa kemasan 1kg rasa salmon untuk menjaga vitalitas dan kilau bulu."
        },
        {
          id: "lezato-kitten-tuna-800",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "800gr",
          tone: "mint",
          price: "",
          image: "assets/products/lezato-kitten-tuna-800gr.jpg",
          benefit: "Diformulasikan khusus untuk masa pertumbuhan kitten dengan rasa tuna dalam kemasan 800gr."
        }
      ]
    },
    {
      id: "furlove",
      name: "Furlove",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "mint",
      icon: "petCat",
      badge: "6 Varian",
      image: "assets/products/furlove.jpg",
      summary: "Dry food kucing kemasan 1kg lengkap untuk Adult dan Kitten dengan pilihan rasa Tuna, Chicken, dan Salmon.",
      details: "Pilih varian sesuai usia dan rasa kesukaan kucing Anda. Harga dan ketersediaan stok dapat ditanyakan langsung ke cabang terdekat melalui WhatsApp.",
      highlights: ["Adult & Kitten", "Tuna, Chicken & Salmon", "Kemasan 1kg"],
      variants: [
        {
          id: "furlove-adult-tuna-1kg",
          name: "Adult Tuna",
          stage: "Dewasa",
          size: "1kg",
          tone: "sky",
          price: "",
          image: "assets/products/furlove-adult-tuna-1kg.jpg",
          benefit: "Nutrisi seimbang untuk kucing dewasa rasa tuna guna menjaga kesehatan bulu dan daya tahan tubuh."
        },
        {
          id: "furlove-adult-chicken-1kg",
          name: "Adult Chicken",
          stage: "Dewasa",
          size: "1kg",
          tone: "butter",
          price: "",
          image: "assets/products/furlove-adult-chicken-1kg.jpg",
          benefit: "Pakan harian kucing dewasa rasa ayam untuk mendukung energi aktif dan pencernaan yang sehat."
        },
        {
          id: "furlove-adult-salmon-1kg",
          name: "Adult Salmon",
          stage: "Dewasa",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/furlove-adult-salmon-1kg.jpg",
          benefit: "Diformulasikan untuk kucing dewasa rasa salmon guna membantu menjaga kulit sehat dan kilau bulu."
        },
        {
          id: "furlove-kitten-tuna-1kg",
          name: "Kitten Tuna",
          stage: "Kitten",
          size: "1kg",
          tone: "mint",
          price: "",
          image: "assets/products/furlove-kitten-tuna-1kg.jpg",
          benefit: "Mendukung tumbuh kembang kitten dengan nutrisi seimbang rasa tuna untuk tulang dan energi bermain."
        },
        {
          id: "furlove-kitten-chicken-1kg",
          name: "Kitten Chicken",
          stage: "Kitten",
          size: "1kg",
          tone: "butter",
          price: "",
          image: "assets/products/furlove-kitten-chicken-1kg.jpg",
          benefit: "Asupan protein rasa ayam yang lezat untuk membantu pertumbuhan optimal anak kucing."
        },
        {
          id: "furlove-kitten-salmon-1kg",
          name: "Kitten Salmon",
          stage: "Kitten",
          size: "1kg",
          tone: "peach",
          price: "",
          image: "assets/products/furlove-kitten-salmon-1kg.jpg",
          benefit: "Mendukung perkembangan kitten agar tetap aktif dengan nutrisi seimbang rasa salmon."
        }
      ]
    }

    /* CONTOH TEMPLATE PRODUK BARU (hapus tanda komentar saat ingin menambahkan):
    ,{
      id: "id-produk-unik",
      name: "Nama Produk",
      category: "obat-nutrisi", // kucing | anjing | kelinci | hamster | aksesori | obat-nutrisi
      categoryLabel: "Obat-obatan & Nutrisi",
      tone: "mint", // peach | mint | butter | sky
      icon: "shield", // petCat | petDog | petRabbit | petHamster | petAccessory | shield | heart | paw
      badge: "Label Singkat",
      image: "assets/products/nama-file.jpg",
      summary: "Ringkasan singkat produk.",
      details: "Penjelasan detail produk.",
      highlights: ["Poin 1", "Poin 2"],
      variants: [
        {
          id: "id-produk-unik-varian-1",
          name: "Nama Varian",
          stage: "Semua Usia",
          size: "100ml",
          tone: "mint",
          price: "",
          image: "assets/products/nama-varian.jpg",
          benefit: "Manfaat singkat varian."
        }
      ]
    }
    */
  ],

  blogCategories: [
    { id: "all", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "perawatan", label: "Perawatan" }
  ],

  blogPosts: [
    {
      id: "b1",
      title: "Panduan Memilih Dry Food & Wet Food Sesuai Usia Kucing",
      category: "kucing",
      categoryLabel: "Kucing",
      subCategory: "dry-food",
      subCategoryLabel: "Dry Food",
      tone: "peach",
      icon: "petCat",
      readTime: "4 mnt baca",
      date: "12 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Kebutuhan nutrisi kitten, kucing dewasa, dan senior berbeda jauh. Simak cara memadukan dry food dan wet food agar bulu tetap lebat dan saluran kemih terjaga.",
      paragraphs: [
        "Memilih pakan kucing tidak cukup hanya melihat rasa yang disukai anabul. Pada fase kitten (usia di bawah 12 bulan), kucing membutuhkan kadar protein dan lemak lebih tinggi untuk mendukung pertumbuhan tulang, otot, serta perkembangan otak.",
        "Memasuki usia dewasa, fokus nutrisi bergeser ke menjaga berat badan ideal, kesehatan pencernaan, dan mencegah masalah saluran kemih. Mengombinasikan dry food sebagai pakan utama dengan wet food beberapa kali seminggu membantu menambah asupan cairan harian kucing yang cenderung jarang minum."
      ],
      tips: [
        "Periksa urutan bahan pertama pada kemasan—pastikan sumber protein hewani berada di urutan teratas.",
        "Lakukan transisi merek pakan secara bertahap selama 5–7 hari agar pencernaan kucing tidak kaget.",
        "Selalu sediakan mangkuk air bersih terpisah dari mangkuk makanan untuk mendorong kebiasaan minum."
      ]
    },
    {
      id: "b2",
      title: "Cara Aman Transisi Pakan Baru pada Anjing Tanpa Gangguan Perut",
      category: "anjing",
      categoryLabel: "Anjing",
      tone: "mint",
      icon: "petDog",
      readTime: "3 mnt baca",
      date: "8 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Mengganti merek dog food secara mendadak sering memicu feses lembek atau hilang nafsu makan. Terapkan pola campuran 7 hari berikut agar anjing nyaman beradaptasi.",
      paragraphs: [
        "Sistem pencernaan anjing memiliki keseimbangan mikroflora yang terbiasa dengan komposisi pakan tertentu. Ketika pakan diganti langsung 100% dalam satu waktu, saluran cerna membutuhkan waktu penyesuaian sehingga rentan mengalami kembung atau feses lembek.",
        "Metode paling aman adalah mencampur pakan lama dan pakan baru secara bertahap selama satu minggu penuh sambil memantau nafsu makan, energi, dan kondisi kotoran anjing setiap hari."
      ],
      tips: [
        "Hari 1–2: Campurkan 75% pakan lama dengan 25% pakan baru.",
        "Hari 3–4: Seimbangkan porsi menjadi 50% pakan lama dan 50% pakan baru.",
        "Hari 5–6: Tingkatkan menjadi 25% pakan lama dan 75% pakan baru sebelum beralih penuh di hari ke-7."
      ]
    },
    {
      id: "b3",
      title: "Mengapa Rumput Hay Wajib Tersedia Setiap Hari untuk Kelinci?",
      category: "kelinci",
      categoryLabel: "Kelinci",
      tone: "sky",
      icon: "petRabbit",
      readTime: "4 mnt baca",
      date: "3 Des 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Lebih dari 70% menu harian kelinci idealnya berasal dari serat alami. Ketahui peran vital rumput hay dalam menjaga pencernaan dan mengikis gigi yang terus tumbuh.",
      paragraphs: [
        "Banyak pemilik pemula mengira pakan utama kelinci cukup berupa pelet atau sayuran segar. Padahal, saluran pencernaan kelinci dirancang untuk mencerna serat kasar dalam jumlah besar secara terus-menerus guna mencegah gangguan stasis pencernaan.",
        "Selain itu, gigi kelinci terus tumbuh sepanjang hidupnya. Gerakan mengunyah serat panjang pada rumput hay seperti Timothy Hay membantu mengikis permukaan gigi secara alami sehingga terhindar dari masalah gigi terlalu panjang."
      ],
      tips: [
        "Sediakan rumput hay tanpa batas (unlimited) di rak makan kelinci setiap hari.",
        "Gunakan pelet kelinci sebagai pelengkap nutrisi sesuai takaran berat badan, bukan pengganti hay.",
        "Pilih hay berwarna hijau segar, kering, dan minim serbuk debu agar aman bagi pernapasan."
      ]
    },
    {
      id: "b4",
      title: "Memilih Pasir Mandi & Serbuk Alas yang Aman untuk Hamster",
      category: "hamster",
      categoryLabel: "Hamster",
      tone: "butter",
      icon: "petHamster",
      readTime: "3 mnt baca",
      date: "27 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Hamster tidak boleh dimandikan dengan air. Pelajari cara memilih pasir mandi bebas debu dan bedding yang nyaman agar bulu bersih dan pernapasan tetap sehat.",
      paragraphs: [
        "Berbeda dengan kucing atau anjing, hamster membersihkan minyak berlebih dan kotoran di bulunya dengan cara berguling di atas pasir mandi khusus (bathing sand). Memandikan hamster dengan air justru berisiko membuat tubuhnya kedinginan dan stres.",
        "Untuk alas kandang (bedding), pilih bahan yang mampu menyerap kelembapan dengan baik sekaligus empuk untuk digali karena hamster memiliki naluri alami membuat sarang."
      ],
      tips: [
        "Gunakan pasir mandi khusus hamster berbutir halus dan bebas pewangi menyengat.",
        "Hindari pasir kucing menggumpal karena berisiko tertelan dan menyumbat pencernaan hamster.",
        "Ganti area bedding yang basah setiap 2–3 hari sekali agar kandang tetap kering dan tidak berbau."
      ]
    },
    {
      id: "b5",
      title: "Tanda Anabul Kurang Minum dan Cara Meningkatkan Hidrasi Harian",
      category: "perawatan",
      categoryLabel: "Perawatan",
      tone: "peach",
      icon: "paw",
      readTime: "4 mnt baca",
      date: "20 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Kurang asupan cairan sering tidak disadari hingga anabul tampak lesu. Kenali sinyal awal dehidrasi ringan serta trik sederhana agar hewan peliharaan lebih rajin minum.",
      paragraphs: [
        "Air berperan penting dalam mengatur suhu tubuh, melancarkan sirkulasi nutrisi, dan menjaga fungsi ginjal hewan peliharaan. Pada kucing dan anjing yang dominan mengonsumsi dry food, kebutuhan air minum harian menjadi jauh lebih krusial.",
        "Posisi wadah minum yang terlalu dekat dengan kotak pasir atau mangkuk pakan sering kali membuat kucing enggan menyentuh airnya."
      ],
      tips: [
        "Tempatkan beberapa mangkuk air bersih di sudut berbeda yang tenang dan jauh dari litter box.",
        "Ganti air minum minimal dua kali sehari agar tetap segar dan bebas remah makanan.",
        "Tambahkan wet food atau sedikit air hangat ke dry food saat cuaca panas atau nafsu minum menurun."
      ]
    },
    {
      id: "b6",
      title: "Checklist Perlengkapan Wajib Sebelum Membawa Pulang Anabul Baru",
      category: "perawatan",
      categoryLabel: "Perawatan",
      tone: "mint",
      icon: "paw",
      readTime: "5 mnt baca",
      date: "14 Nov 2026",
      author: "Tim Ardy Petshop",
      excerpt: "Menyambut anggota keluarga berbulu membutuhkan persiapan ruang dan perlengkapan dasar agar masa adaptasi hari pertama berjalan tenang dan menyenangkan.",
      paragraphs: [
        "Hari pertama di lingkungan baru sering kali membuat kucing, anjing, kelinci, maupun hamster merasa waspada. Menyiapkan seluruh perlengkapan sebelum anabul tiba membantu mereka segera mengenali area aman miliknya sendiri.",
        "Pastikan pakan yang disiapkan pada minggu pertama sama dengan pakan yang biasa dikonsumsi sebelumnya sebelum perlahan disesuaikan dengan kebutuhan nutrisinya."
      ],
      tips: [
        "Siapkan wadah makan dan minum terpisah yang stabil dan mudah dibersihkan setiap hari.",
        "Sediakan area istirahat yang hangat, tenang, serta terhindar dari paparan angin langsung.",
        "Lengkapi mainan interaktif sederhana untuk membantu menyalurkan energi dan mengurangi stres adaptasi."
      ]
    }
  ],

  /* Daftar lengkap 11 karyawan Ardy Petshop
     - Kepala Toko (3): Fokus pada foto & bio indah (tanpa media sosial)
     - Crew (8): Dilengkapi sapaan hangat, quotes singkat elegan, serta akun media sosial masing-masing
  */
  employees: [
    // --- KEPALA TOKO (3) ---
    {
      id: "faris",
      name: "Faris Fadillah",
      nickname: "Faris",
      initials: "FF",
      photo: "assets/faris.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Sekeloa",
      tone: "peach",
      quote: "Melayani sepenuh hati.",
      bio: "Memimpin operasional harian di Ardy Petshop Sekeloa dengan dedikasi penuh untuk memastikan setiap pemilik hewan mendapatkan rekomendasi pakan dan nutrisi terbaik bagi sahabat berbulunya.",
      socials: []
    },
    {
      id: "taufik",
      name: "Taufik Al Bukkari",
      nickname: "Taufik",
      initials: "TA",
      photo: "assets/taufik.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Teka Petshop",
      tone: "mint",
      quote: "Tulus dalam karya.",
      bio: "Menjaga ketersediaan produk pilihan serta menghadirkan suasana belanja yang hangat, rapi, dan informatif di Teka Petshop demi kenyamanan setiap pengunjung dan anabul kesayangannya.",
      socials: []
    },
    {
      id: "ikmal",
      name: "Ikmal",
      nickname: "Ikmal",
      initials: "IK",
      photo: "assets/ikmal.jpeg",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Cigadung",
      tone: "sky",
      quote: "Hangat, sigap, terpercaya.",
      bio: "Mengelola cabang Ardy Petshop Cigadung dengan keramahan dan ketelitian, siap mendampingi kebutuhan nutrisi harian maupun perlengkapan terbaik bagi hewan peliharaan Anda.",
      socials: []
    },

    // --- CREW (8) ---
    {
      id: "yusup",
      name: "Yusup Abdul Rahman",
      nickname: "Yusup",
      initials: "YA",
      photo: "assets/yusup.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "butter",
      quote: "Langkah tenang, pasti.",
      bio: "Siap melayani pertanyaan seputar pilihan pakan dan kebutuhan anabul kesayangan Anda dengan ramah. Yuk saling sapa lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@yusuprahmn", url: "https://www.instagram.com/yusuprahmn/" }
      ]
    },
    {
      id: "ai",
      name: "Ai Sinta Nurlaelasari",
      nickname: "Ai",
      initials: "AS",
      photo: "assets/ai.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "peach",
      quote: "Sederhana namun bermakna.",
      bio: "Bagian dari tim crew Ardy Petshop yang siap membantu kebutuhan hewan kesayangan Anda. Yuk saling sapa dan berkenalan lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@wheressisi", url: "https://www.instagram.com/wheressisi/" }
      ]
    },
    {
      id: "aan",
      name: "Aan Marwati",
      nickname: "Aan",
      initials: "AM",
      photo: "assets/aan.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "mint",
      quote: "Senyum membawa hangat.",
      bio: "Siap membantu memilihkan pakan dan perlengkapan harian anabul dengan sepenuh hati. Sapa via Instagram ya!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@wawak_169", url: "https://www.instagram.com/wawak_169/" }
      ]
    },
    {
      id: "wina",
      name: "Wina Andila",
      nickname: "Wina",
      initials: "WA",
      photo: "assets/wina.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "mint",
      quote: "Anggun dalam kesederhanaan.",
      bio: "Tim crew Ardy Petshop yang siap menemani dan membantu kebutuhan anabul Anda. Yuk mampir dan kenalan lewat Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@winaandila", url: "https://www.instagram.com/winaandila/" }
      ]
    },
    {
      id: "nurhakiki",
      name: "Nurhakiki",
      nickname: "Nurhakiki",
      initials: "NH",
      photo: "assets/nurhakiki.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "peach",
      quote: "Tenang, tulus, bersahaja.",
      bio: "Selalu senang menyambut para pemilik hewan yang datang berkunjung ke Ardy Petshop. Jangan ragu menyapa melalui Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@___someone18___", url: "https://www.instagram.com/___someone18___/" }
      ]
    },
    {
      id: "aris",
      name: "Aris Sopiyan",
      nickname: "Aris",
      initials: "AR",
      photo: "assets/aris.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "sky",
      quote: "Tetap rendah hati.",
      bio: "Siap membantu memastikan pengalaman belanja kebutuhan hewan peliharaan Anda tetap nyaman dan menyenangkan. Kenalan via Instagram yuk!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@not.baddddd1", url: "https://www.instagram.com/not.baddddd1/" }
      ]
    },
    {
      id: "saputri",
      name: "Saputri Oktaviani Hermansyah",
      nickname: "Saputri",
      initials: "SO",
      photo: "assets/saputri.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "butter",
      quote: "Ceria setiap langkah.",
      bio: "Hadir dengan layanan ramah dan sigap untuk membantu kebutuhan anabul kesayangan Anda. Mari berteman dan saling sapa melalui TikTok!",
      socials: [
        { platform: "tiktok", label: "TikTok", handle: "@Putee", url: "https://www.tiktok.com/@Putee" }
      ]
    },
    {
      id: "budi",
      name: "Budi Darmawan",
      nickname: "Budi",
      initials: "BD",
      photo: "assets/budi.jpeg",
      roleType: "crew",
      roleLabel: "Crew",
      branch: "Sahabat Anabul",
      tone: "sky",
      quote: "Karya berbicara nyata.",
      bio: "Siap membantu memilihkan pakan, camilan, dan aksesori terbaik untuk anabul Anda. Yuk saling kenal dan lihat proyek lainnya lewat GitHub!",
      socials: [
        { platform: "github", label: "GitHub", handle: "@zavrudzx", url: "https://github.com/zavrudzx" }
      ]
    }
  ]
};
