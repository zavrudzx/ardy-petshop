/* =========================================================
   Data Utama Website Ardy Petshop (Bahasa Indonesia)
   ---------------------------------------------------------
   PETUNJUK KUSTOMISASI:
   1. Ganti tautan media sosial karyawan pada bagian `employees`:
      - Ubah `handle` (contoh: "@ai.sinta")
      - Ubah `url` ke alamat profil asli (contoh: "https://www.tiktok.com/@ai.sinta")
      - Selama `url` masih kosong (""), tombol akan menampilkan
        pemberitahuan ramah agar tidak mengarah ke akun orang lain.
   2. Ganti alamat, nomor WhatsApp, dan tautan Maps cabang
      pada bagian `branches`.
   ========================================================= */
window.ARDY_DATA = {
  store: {
    name: "Ardy Petshop",
    openHour: 8,   // 08.00 WIB
    closeHour: 21, // 21.00 WIB
    hoursText: "Setiap hari, 08.00–21.00 WIB",
    officialSocials: [
      { platform: "instagram", label: "Instagram Resmi", handle: "@ardy.petshop", url: "" },
      { platform: "tiktok", label: "TikTok Resmi", handle: "@ardypetshop", url: "" }
    ]
  },

  branches: [
    {
      id: "sekeloa",
      name: "Ardy Petshop Sekeloa",
      manager: "Faris",
      tone: "peach",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Alamat lengkap cabang Sekeloa dapat diisi di js/data.js.",
      whatsappDisplay: "Isi nomor WhatsApp cabang",
      whatsappUrl: "",
      mapsUrl: ""
    },
    {
      id: "teka",
      name: "Teka Petshop",
      manager: "Taufik Al Bukkari",
      tone: "mint",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Alamat lengkap Teka Petshop dapat diisi di js/data.js.",
      whatsappDisplay: "Isi nomor WhatsApp cabang",
      whatsappUrl: "",
      mapsUrl: ""
    },
    {
      id: "cigadung",
      name: "Ardy Petshop Cigadung",
      manager: "Ikmal",
      tone: "sky",
      hours: "Setiap hari, 08.00–21.00 WIB",
      address: "Alamat lengkap cabang Cigadung dapat diisi di js/data.js.",
      whatsappDisplay: "Isi nomor WhatsApp cabang",
      whatsappUrl: "",
      mapsUrl: ""
    }
  ],

  productCategories: [
    { id: "all", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "aksesori", label: "Aksesori" }
  ],

  products: [
    {
      id: "p1",
      name: "Dry Food Kucing Dewasa",
      category: "kucing",
      categoryLabel: "Kucing",
      tone: "peach",
      icon: "petCat",
      badge: "Pakan Harian",
      summary: "Nutrisi seimbang untuk menjaga bulu halus, pencernaan sehat, dan energi kucing dewasa.",
      details: "Tersedia dalam beberapa varian rasa (ayam, tuna, dan salmon) serta pilihan kemasan eceran maupun karung. Tanyakan stok merek favorit Anda di cabang terdekat."
    },
    {
      id: "p2",
      name: "Wet Food Kucing Sachet & Kaleng",
      category: "kucing",
      categoryLabel: "Kucing",
      tone: "peach",
      icon: "petCat",
      badge: "Favorit Anabul",
      summary: "Tekstur lembut kaya cairan untuk membantu hidrasi dan nafsu makan kucing kesayangan.",
      details: "Cocok sebagai makanan selingan maupun campuran dry food untuk kitten dan kucing dewasa. Tersedia pilihan gravy, jelly, dan mousse."
    },
    {
      id: "p3",
      name: "Dry Food Anjing Nutrisi Lengkap",
      category: "anjing",
      categoryLabel: "Anjing",
      tone: "mint",
      icon: "petDog",
      badge: "Pakan Harian",
      summary: "Formula protein dan vitamin untuk mendukung tulang kuat serta daya tahan tubuh anjing.",
      details: "Tersedia ukuran kibble untuk anjing ras kecil, sedang, maupun besar. Silakan konsultasikan kebutuhan harian anjing Anda bersama tim kami di toko."
    },
    {
      id: "p4",
      name: "Wet Food & Camilan Anjing",
      category: "anjing",
      categoryLabel: "Anjing",
      tone: "mint",
      icon: "petDog",
      badge: "Camilan Latihan",
      summary: "Pakan basah lezat dan snack kunyah untuk menemani waktu latihan maupun perawatan gigi.",
      details: "Membantu variasi menu harian sekaligus menjadi hadiah saat melatih anjing kesayangan Anda di rumah."
    },
    {
      id: "p5",
      name: "Pelet & Pakan Kelinci Bernutrisi",
      category: "kelinci",
      categoryLabel: "Kelinci",
      tone: "sky",
      icon: "petRabbit",
      badge: "Tinggi Serat",
      summary: "Mendukung kesehatan pencernaan dan membantu perawatan gigi alami kelinci setiap hari.",
      details: "Padukan dengan rumput hay kering serta air bersih yang selalu tersedia agar kelinci tetap aktif dan bugar."
    },
    {
      id: "p6",
      name: "Rumput Hay & Vitamin Kelinci",
      category: "kelinci",
      categoryLabel: "Kelinci",
      tone: "sky",
      icon: "petRabbit",
      badge: "Perawatan",
      summary: "Serat alami beraroma segar serta suplemen pendukung nafsu makan dan vitalitas kelinci.",
      details: "Pilihan hay bersih rendah debu yang aman dikonsumsi setiap hari oleh kelinci muda maupun dewasa."
    },
    {
      id: "p7",
      name: "Campuran Biji-bijian Hamster",
      category: "hamster",
      categoryLabel: "Hamster",
      tone: "butter",
      icon: "petHamster",
      badge: "Pakan Harian",
      summary: "Racikan biji pilihan, pelet mini, dan bahan alami untuk kebutuhan nutrisi hamster.",
      details: "Cocok untuk hamster Syrian, Campbell, Winter White, maupun Roborovski. Disarankan disimpan dalam wadah kedap udara."
    },
    {
      id: "p8",
      name: "Perawatan & Bedding Hamster",
      category: "hamster",
      categoryLabel: "Hamster",
      tone: "butter",
      icon: "petHamster",
      badge: "Kebersihan",
      summary: "Alas kandang nyaman, pasir mandi halus, serta kebutuhan kebersihan harian hamster.",
      details: "Membantu menjaga kandang tetap kering, minim bau, dan hangat untuk tempat beristirahat hamster kesayangan."
    },
    {
      id: "p9",
      name: "Mainan Interaktif Anabul",
      category: "aksesori",
      categoryLabel: "Aksesori",
      tone: "peach",
      icon: "petAccessory",
      badge: "Mainan",
      summary: "Bola krincing, tali gigit, tongkat bulu, dan roda putar agar anabul tetap aktif dan ceria.",
      details: "Melatih gerak serta membantu mengurangi rasa bosan saat hewan peliharaan beraktivitas di dalam rumah."
    },
    {
      id: "p10",
      name: "Perlengkapan Makan & Grooming",
      category: "aksesori",
      categoryLabel: "Aksesori",
      tone: "sky",
      icon: "petAccessory",
      badge: "Aksesori",
      summary: "Mangkuk makan, botol minum, sisir bulu, kalung, hingga kebutuhan kandang harian.",
      details: "Tersedia berbagai ukuran yang mudah dibersihkan dan tahan lama untuk kucing, anjing, kelinci, maupun hamster."
    }
  ],

  /* Daftar lengkap 11 karyawan Ardy Petshop
     Platform media sosial Crew Rotasi:
     - Ai Sinta Nurlaelasari : TikTok
     - Aan Marwati           : Instagram (IG)
     - Aris Sopiyan          : Instagram (IG)
     - Yusuf Abdul Rahman    : Instagram (IG)
     - Nurhakiki             : Instagram (IG)
     - Wina Andilla          : TikTok
     - Saputri Oktaviani H.  : TikTok
     - Budi Darmawan         : Twitter
  */
  employees: [
    // --- KEPALA TOKO (3) ---
    {
      id: "faris",
      name: "Faris",
      nickname: "Faris",
      initials: "FA",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Sekeloa",
      tone: "peach",
      bio: "Memimpin operasional harian di Ardy Petshop Sekeloa serta siap membantu rekomendasi pakan dan perawatan untuk anabul Anda.",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@faris.sekeloa", url: "" },
        { platform: "tiktok", label: "TikTok", handle: "@faris.sekeloa", url: "" }
      ]
    },
    {
      id: "taufik",
      name: "Taufik Al Bukkari",
      nickname: "Taufik",
      initials: "TA",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Teka Petshop",
      tone: "mint",
      bio: "Kepala toko Teka Petshop yang fokus memastikan stok selalu terjaga dan pelayanan berjalan hangat serta informatif.",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@taufik.teka", url: "" },
        { platform: "tiktok", label: "TikTok", handle: "@taufik.teka", url: "" }
      ]
    },
    {
      id: "ikmal",
      name: "Ikmal",
      nickname: "Ikmal",
      initials: "IK",
      roleType: "manager",
      roleLabel: "Kepala Toko",
      branch: "Ardy Petshop Cigadung",
      tone: "sky",
      bio: "Mengelola cabang Ardy Petshop Cigadung dengan senang hati menyambut setiap pengunjung dan hewan kesayangannya.",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@ikmal.cigadung", url: "" },
        { platform: "tiktok", label: "TikTok", handle: "@ikmal.cigadung", url: "" }
      ]
    },

    // --- CREW ROTASI LINTAS CABANG (8) ---
    {
      id: "ai",
      name: "Ai Sinta Nurlaelasari",
      nickname: "Ai",
      initials: "AS",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "peach",
      bio: "Bagian dari tim crew rotasi lintas tiga cabang Ardy Petshop. Yuk saling sapa dan berkenalan lewat TikTok!",
      socials: [
        { platform: "tiktok", label: "TikTok", handle: "@isi_tiktok_ai", url: "" }
      ]
    },
    {
      id: "aan",
      name: "Aan Marwati",
      nickname: "Aan",
      initials: "AM",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "mint",
      bio: "Siap membantu memilihkan pakan dan perlengkapan harian anabul di cabang mana pun saat jadwal rotasi. Sapa via Instagram ya!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@isi_ig_aan", url: "" }
      ]
    },
    {
      id: "aris",
      name: "Aris Sopiyan",
      nickname: "Aris",
      initials: "AR",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "sky",
      bio: "Bertugas secara rotasi di ketiga cabang untuk memastikan pengalaman belanja kebutuhan hewan Anda tetap nyaman.",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@isi_ig_aris", url: "" }
      ]
    },
    {
      id: "yusuf",
      name: "Yusuf Abdul Rahman",
      nickname: "Yusuf",
      initials: "YA",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "butter",
      bio: "Anggota crew rotasi yang siap melayani pertanyaan seputar produk dan stok di Sekeloa, Teka, maupun Cigadung.",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@isi_ig_yusuf", url: "" }
      ]
    },
    {
      id: "nurhakiki",
      name: "Nurhakiki",
      nickname: "Nurhakiki",
      initials: "NH",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "peach",
      bio: "Selalu senang menyambut para pemilik hewan di tiga cabang Ardy Petshop. Jangan ragu menyapa melalui Instagram!",
      socials: [
        { platform: "instagram", label: "Instagram", handle: "@isi_ig_nurhakiki", url: "" }
      ]
    },
    {
      id: "wina",
      name: "Wina Andilla",
      nickname: "Wina",
      initials: "WA",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "mint",
      bio: "Crew rotasi Ardy Petshop yang siap membantu kebutuhan anabul Anda. Yuk mampir dan kenalan lewat TikTok!",
      socials: [
        { platform: "tiktok", label: "TikTok", handle: "@isi_tiktok_wina", url: "" }
      ]
    },
    {
      id: "saputri",
      name: "Saputri Oktaviani Hermansyah",
      nickname: "Saputri",
      initials: "SO",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "butter",
      bio: "Bertugas lintas cabang dengan layanan ramah dan sigap. Mari berteman dan saling sapa melalui TikTok!",
      socials: [
        { platform: "tiktok", label: "TikTok", handle: "@isi_tiktok_saputri", url: "" }
      ]
    },
    {
      id: "budi",
      name: "Budi Darmawan",
      nickname: "Budi",
      initials: "BD",
      roleType: "crew",
      roleLabel: "Crew Rotasi",
      branch: "Sekeloa • Teka • Cigadung",
      tone: "sky",
      bio: "Siap membantu kebutuhan pakan, perawatan, dan aksesori anabul di tiga cabang. Yuk saling kenal lewat Twitter!",
      socials: [
        { platform: "twitter", label: "Twitter", handle: "@isi_twitter_budi", url: "" }
      ]
    }
  ]
};
