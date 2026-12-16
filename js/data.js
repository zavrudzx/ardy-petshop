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
      summary: "Pakan basah lezat dan snack kunyah bergizi untuk variasi menu harian serta camilan latihan anjing.",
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
      summary: "Kaya serat untuk mendukung kesehatan pencernaan dan menjaga nafsu makan kelinci setiap hari.",
      details: "Padukan dengan rumput hay kering serta air bersih yang selalu tersedia agar kelinci tetap aktif dan bugar."
    },
    {
      id: "p6",
      name: "Rumput Hay & Vitamin Kelinci",
      category: "kelinci",
      categoryLabel: "Kelinci",
      tone: "sky",
      icon: "petRabbit",
      badge: "Nutrisi Alami",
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
      name: "Bedding & Pasir Mandi Hamster",
      category: "hamster",
      categoryLabel: "Hamster",
      tone: "butter",
      icon: "petHamster",
      badge: "Perlengkapan",
      summary: "Serbuk kayu alas kandang yang nyaman serta pasir mandi halus untuk kebutuhan harian hamster.",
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
      name: "Perlengkapan Makan & Harian",
      category: "aksesori",
      categoryLabel: "Aksesori",
      tone: "sky",
      icon: "petAccessory",
      badge: "Aksesori",
      summary: "Mangkuk makan, botol minum, kalung, tempat pasir, hingga perlengkapan harian anabul.",
      details: "Tersedia berbagai ukuran yang mudah dibersihkan dan tahan lama untuk kucing, anjing, kelinci, maupun hamster."
    }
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
