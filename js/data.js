/* ============================================================================
   ARDY PETSHOP — Data Store (js/data.js)
   Edit nama cabang, kontak, jadwal, produk, dan sosial media tim di file ini.
   Semua objek disimpan pada namespace global window.ArdyData agar tetap aman
   dijalankan di file:// lokal maupun GitHub Pages tanpa error CORS.
   ============================================================================ */

window.ArdyData = {
  brand: {
    name: "Ardy Petshop",
    footerQuote: "happy terus bersama anabul-mu | Ardy Petshop"
  },

  categories: [
    { id: "semua", label: "Semua" },
    { id: "kucing", label: "Kucing" },
    { id: "anjing", label: "Anjing" },
    { id: "kelinci", label: "Kelinci" },
    { id: "hamster", label: "Hamster" },
    { id: "aksesoris", label: "Aksesoris & Mainan" }
  ],

  products: [
    {
      id: "cat-dry-1kg",
      name: "Cat Dry Food Ayam & Salmon",
      category: "kucing",
      categoryLabel: "Kucing",
      typeLabel: "Dry Food",
      sizeLabel: "1 kg",
      icon: "bag-cat",
      shortDesc: "Kibble renyah harian untuk bulu halus & aktif.",
      fullDesc: "Pakan kering harian khusus kucing dengan perpaduan rasa ayam dan salmon yang digemari. Tekstur renyah membantu menjaga kebersihan gigi sekaligus mendukung energi sepanjang hari.",
      highlights: ["Kemasan 1 kg praktis & hemat", "Aroma ayam & salmon menggugah selera", "Cocok untuk kucing rumahan dewasa"]
    },
    {
      id: "cat-dry-500gr",
      name: "Cat Dry Food Tuna Vitalitas",
      category: "kucing",
      categoryLabel: "Kucing",
      typeLabel: "Dry Food",
      sizeLabel: "500 gr",
      icon: "bag-cat-sm",
      shortDesc: "Porsi pas 500 gr untuk coba rasa atau stok mingguan.",
      fullDesc: "Dry food rasa tuna dengan ukuran kibble nyaman dikunyah. Ideal untuk pemilik yang ingin porsi ringkas atau sedang mengenalkan varian rasa baru pada anabul.",
      highlights: ["Kemasan 500 gr mudah disimpan", "Kibble kecil ramah pencernaan", "Diformulasikan untuk aktivitas harian"]
    },
    {
      id: "cat-wet-pouch",
      name: "Cat Wet Food Gravy Pouch",
      category: "kucing",
      categoryLabel: "Kucing",
      typeLabel: "Wet Food",
      sizeLabel: "Pouch",
      icon: "pouch",
      shortDesc: "Daging lembut berkuah gurih sekali sajian.",
      fullDesc: "Makanan basah dalam kemasan pouch praktis yang menjaga kesegaran tekstur. Kuah gurihnya membantu asupan cairan harian dan pas dijadikan pendamping dry food.",
      highlights: ["Kemasan pouch sekali makan higienis", "Membantu menjaga hidrasi kucing", "Bisa disajikan langsung atau sebagai topping"]
    },
    {
      id: "cat-wet-can",
      name: "Cat Wet Food Gourmet Kaleng",
      category: "kucing",
      categoryLabel: "Kucing",
      typeLabel: "Wet Food",
      sizeLabel: "Kaleng",
      icon: "can",
      shortDesc: "Porsi lebih lega dengan tekstur lembut favorit.",
      fullDesc: "Wet food kaleng bertekstur lembut dengan porsi melimpah untuk kucing kesayangan maupun rumah dengan lebih dari satu anabul.",
      highlights: ["Kemasan kaleng kokoh & tahan simpan", "Porsi lega cocok untuk multi-cat", "Aroma alami yang disukai kucing pemilih"]
    },
    {
      id: "dog-dry-1kg",
      name: "Dog Dry Food Beef & Oats",
      category: "anjing",
      categoryLabel: "Anjing",
      typeLabel: "Dry Food",
      sizeLabel: "1 kg",
      icon: "bag-dog",
      shortDesc: "Energi harian seimbang dengan rasa daging sapi.",
      fullDesc: "Pakan kering rasa daging sapi yang gurih dipadukan serat lembut agar pencernaan nyaman dan stamina anjing tetap prima saat diajak bermain.",
      highlights: ["Kemasan 1 kg pas untuk stok harian", "Ukuran kibble renyah & memuaskan", "Mendukung daya tahan & vitalitas bermain"]
    },
    {
      id: "dog-dry-500gr",
      name: "Dog Dry Food Puppy Care",
      category: "anjing",
      categoryLabel: "Anjing",
      typeLabel: "Dry Food",
      sizeLabel: "500 gr",
      icon: "bag-dog-sm",
      shortDesc: "Butiran lembut khusus anjing kecil & aktif.",
      fullDesc: "Dry food 500 gr dengan kibble ramah mulut kecil untuk anak anjing maupun ras kecil. Mudah dikunyah dan cepat disukai sejak suapan pertama.",
      highlights: ["Kemasan 500 gr tetap segar setiap buka", "Butiran kecil mudah dicerna", "Cocok untuk puppy & anjing ras kecil"]
    },
    {
      id: "dog-wet-pouch",
      name: "Dog Wet Food Tender Pouch",
      category: "anjing",
      categoryLabel: "Anjing",
      typeLabel: "Wet Food",
      sizeLabel: "Pouch",
      icon: "pouch",
      shortDesc: "Potongan lembut berkuah untuk selera makan lahap.",
      fullDesc: "Makanan basah anjing kemasan pouch siap saji yang praktis dibawa bepergian atau dijadikan campuran dry food agar nafsu makan makin lahap.",
      highlights: ["Kemasan pouch praktis anti tumpah", "Tekstur lembut mudah dinikmati", "Pas sebagai lauk pendamping harian"]
    },
    {
      id: "dog-wet-can",
      name: "Dog Wet Food Prime Kaleng",
      category: "anjing",
      categoryLabel: "Anjing",
      typeLabel: "Wet Food",
      sizeLabel: "Kaleng",
      icon: "can",
      shortDesc: "Sajian daging basah mantap untuk porsi besar.",
      fullDesc: "Wet food kaleng dengan aroma daging kuat dan tekstur padat lembut. Pilihan pas untuk anjing ukuran sedang hingga besar maupun porsi makan bersama.",
      highlights: ["Isi melimpah dalam kaleng rapat", "Aroma menggoda untuk anjing aktif", "Praktis disimpan kembali dengan tutup kaleng"]
    },
    {
      id: "rabbit-daily",
      name: "Pakan Kelinci Harian Serat",
      category: "kelinci",
      categoryLabel: "Kelinci",
      typeLabel: "Pakan Kelinci",
      sizeLabel: "Harian",
      icon: "rabbit-food",
      shortDesc: "Nutrisi serat lembut untuk pencernaan sehat.",
      fullDesc: "Pakan kelinci harian pilihan dengan kandungan serat seimbang untuk mendukung kesehatan perut dan menjaga kelinci tetap aktif setiap hari.",
      highlights: ["Aroma hijau segar yang disukai kelinci", "Mendukung pencernaan & gigi sehat", "Cocok diberikan rutin pagi & sore"]
    },
    {
      id: "rabbit-pellet",
      name: "Pellet Kelinci Hijau Nutrisi",
      category: "kelinci",
      categoryLabel: "Kelinci",
      typeLabel: "Pakan Kelinci",
      sizeLabel: "Pellet",
      icon: "rabbit-food",
      shortDesc: "Pelet padat rapi agar makan lebih lahap & bersih.",
      fullDesc: "Pelet kelinci bertekstur seragam sehingga tidak mudah tercecer di kandang. Praktis untuk menjaga pola makan harian kelinci kesayangan.",
      highlights: ["Bentuk pelet padat tidak mudah hancur", "Lebih bersih di wadah pakan", "Menjaga nafsu makan kelinci stabil"]
    },
    {
      id: "hamster-mix-250",
      name: "Pakan Hamster Mix Biji",
      category: "hamster",
      categoryLabel: "Hamster",
      typeLabel: "Pakan Hamster",
      sizeLabel: "250 gr",
      icon: "hamster-food",
      shortDesc: "Racikan biji & pelet warna-warni porsi 250 gr.",
      fullDesc: "Campuran biji-bijian renyah dan butiran seimbang untuk memenuhi kebiasaan mengemil sekaligus kebutuhan energi harian hamster.",
      highlights: ["Kemasan 250 gr cukup untuk stok lama", "Tekstur bervariasi tidak membosankan", "Cocok untuk Syrian maupun Dwarf hamster"]
    },
    {
      id: "hamster-mini-100",
      name: "Pakan Hamster Harian Mini",
      category: "hamster",
      categoryLabel: "Hamster",
      typeLabel: "Pakan Hamster",
      sizeLabel: "100 gr",
      icon: "hamster-food",
      shortDesc: "Porsi ringkas 100 gr agar tetap renyah & segar.",
      fullDesc: "Ukuran praktis 100 gr untuk pemilik satu atau dua hamster agar pakan selalu habis dalam kondisi garing, wangi, dan higienis.",
      highlights: ["Kemasan mini 100 gr praktis dibawa", "Pakan terjaga renyah lebih lama", "Pas untuk hamster pemula"]
    },
    {
      id: "hamster-sand",
      name: "Pasir Mandi Hamster Lembut",
      category: "hamster",
      categoryLabel: "Hamster",
      typeLabel: "Perawatan",
      sizeLabel: "Mandi",
      icon: "sand",
      shortDesc: "Bantu serap minyak bulu & kurangi bau kandang.",
      fullDesc: "Pasir mandi berbutir halus yang nyaman dipakai berguling oleh hamster untuk membersihkan bulu secara alami tanpa mengiritasi kulit.",
      highlights: ["Butiran halus ramah kulit & telinga", "Membantu bulu tampak kering & lembut", "Menekan bau tidak sedap di area kandang"]
    },
    {
      id: "hamster-shavings",
      name: "Serbuk Kayu Alas Kandang",
      category: "hamster",
      categoryLabel: "Hamster",
      typeLabel: "Perawatan",
      sizeLabel: "Alas",
      icon: "wood",
      shortDesc: "Alas kandang empuk, menyerap lembap & hangat.",
      fullDesc: "Serbuk kayu bersih yang empuk untuk alas tidur dan menggali bagi hamster, sekaligus membantu menyerap kelembapan harian.",
      highlights: ["Nyaman untuk tidur & menggali terowongan", "Daya serap baik agar kandang tetap kering", "Praktis diganti secara berkala"]
    },
    {
      id: "acc-collar",
      name: "Kalung & Harness Nyaman",
      category: "aksesoris",
      categoryLabel: "Aksesoris",
      typeLabel: "Aksesoris",
      sizeLabel: "Kucing & Anjing",
      icon: "collar",
      shortDesc: "Strap lembut adjustable untuk jalan santai aman.",
      fullDesc: "Aksesoris harian kucing dan anjing berbahan lembut dengan pengatur ukuran yang pas di badan agar tetap nyaman saat dipakai bergerak.",
      highlights: ["Tersedia untuk kucing & anjing", "Bahan ringan tidak melukai bulu", "Pengait kuat & mudah dipasang"]
    },
    {
      id: "acc-toy",
      name: "Mainan Interaktif & Chew Toy",
      category: "aksesoris",
      categoryLabel: "Mainan",
      typeLabel: "Mainan",
      sizeLabel: "Kucing & Anjing",
      icon: "toy",
      shortDesc: "Bikin anabul aktif bergerak & bebas bosan.",
      fullDesc: "Pilihan mainan kejar dan gigit yang seru untuk melatih insting bermain kucing dan anjing sekaligus mengurangi stres saat di rumah.",
      highlights: ["Cocok untuk kucing & anjing aktif", "Mendukung bonding saat main bersama", "Pilihan bentuk ringan & tahan gigitan"]
    }
  ],

  branches: [
    {
      id: "sekeloa",
      name: "Ardy Petshop Sekeloa",
      manager: "Faris",
      hours: "Setiap Hari · 08.00–21.00",
      address: "Jl. Sekeloa (Lengkapi alamat detail di js/data.js)",
      whatsapp: "+62 812-0000-0101"
    },
    {
      id: "teka",
      name: "Teka Petshop",
      manager: "Taufik Al Bukkari",
      hours: "Setiap Hari · 08.00–21.00",
      address: "Area Teka Petshop (Lengkapi alamat detail di js/data.js)",
      whatsapp: "+62 812-0000-0102"
    },
    {
      id: "cigadung",
      name: "Ardy Petshop Cigadung",
      manager: "Ikmal",
      hours: "Setiap Hari · 08.00–21.00",
      address: "Jl. Cigadung (Lengkapi alamat detail di js/data.js)",
      whatsapp: "+62 812-0000-0103"
    }
  ],

  managers: [
    {
      id: "mgr-faris",
      name: "Faris",
      role: "Store Manager",
      branch: "Ardy Petshop Sekeloa",
      color: "#E06B3A",
      instagram: "@faris.ardypetshop",
      tiktok: "@faris.sekeloa",
      whatsapp: "+62 812-0000-0101"
    },
    {
      id: "mgr-taufik",
      name: "Taufik Al Bukkari",
      role: "Store Manager",
      branch: "Teka Petshop",
      color: "#D08820",
      instagram: "@taufik.tekapetshop",
      tiktok: "@taufik.petshop",
      whatsapp: "+62 812-0000-0102"
    },
    {
      id: "mgr-ikmal",
      name: "Ikmal",
      role: "Store Manager",
      branch: "Ardy Petshop Cigadung",
      color: "#3D7B59",
      instagram: "@ikmal.ardypetshop",
      tiktok: "@ikmal.cigadung",
      whatsapp: "+62 812-0000-0103"
    }
  ],

  crew: [
    {
      id: "crew-aan",
      name: "Aan Marwati",
      role: "Crew",
      color: "#2E6E7E",
      instagram: "@aan.ardypetshop",
      tiktok: "@aan.anabul",
      whatsapp: "+62 812-0000-0201"
    },
    {
      id: "crew-wina",
      name: "Wina Andilla",
      role: "Crew",
      color: "#C96A5B",
      instagram: "@wina.ardypetshop",
      tiktok: "@wina.anabul",
      whatsapp: "+62 812-0000-0202"
    },
    {
      id: "crew-saputri",
      name: "Saputri Oktaviani Hermansyah",
      role: "Crew",
      color: "#7C5DA6",
      instagram: "@saputri.ardypetshop",
      tiktok: "@saputri.anabul",
      whatsapp: "+62 812-0000-0203"
    },
    {
      id: "crew-aisinta",
      name: "Ai Sinta Nurlaelasari",
      role: "Crew",
      color: "#3D7B59",
      instagram: "@aisinta.ardypetshop",
      tiktok: "@aisinta.anabul",
      whatsapp: "+62 812-0000-0204"
    },
    {
      id: "crew-nurhakiki",
      name: "Nurhakiki",
      role: "Crew",
      color: "#C47D27",
      instagram: "@nurhakiki.ardypetshop",
      tiktok: "@nurhakiki.anabul",
      whatsapp: "+62 812-0000-0205"
    },
    {
      id: "crew-aris",
      name: "Aris Sopiyan",
      role: "Crew",
      color: "#3B6B9B",
      instagram: "@aris.ardypetshop",
      tiktok: "@aris.anabul",
      whatsapp: "+62 812-0000-0206"
    },
    {
      id: "crew-yusuf",
      name: "Yusuf Abdul Rahman",
      role: "Crew",
      color: "#52796F",
      instagram: "@yusuf.ardypetshop",
      tiktok: "@yusuf.anabul",
      whatsapp: "+62 812-0000-0207"
    },
    {
      id: "crew-budi",
      name: "Budi Darmawan",
      role: "Crew",
      color: "#B56343",
      instagram: "@budi.ardypetshop",
      tiktok: "@budi.anabul",
      whatsapp: "+62 812-0000-0208"
    }
  ],

  pillars: [
    {
      title: "Dry Food & Wet Food",
      desc: "Pilihan lengkap kucing & anjing dalam kemasan 1 kg, 500 gr, pouch, maupun kaleng yang selalu siap dibawa pulang.",
      icon: "bowl",
      bg: "#FDECE3",
      color: "#E06B3A"
    },
    {
      title: "Pakan Kelinci Pilihan",
      desc: "Pakan harian kaya serat dan pelet rapi agar nafsu makan kelinci stabil serta pencernaan tetap nyaman.",
      icon: "leaf",
      bg: "#E6F3EC",
      color: "#3D7B59"
    },
    {
      title: "Pakan & Alas Hamster",
      desc: "Racikan pakan 250 gr & 100 gr dilengkapi pasir mandi halus serta serbuk kayu empuk untuk kenyamanan kandang.",
      icon: "sparkle",
      bg: "#E5F1F5",
      color: "#2E6E7E"
    },
    {
      title: "Aksesoris & Mainan",
      desc: "Kalung, harness lembut, dan mainan interaktif agar kucing dan anjing selalu aktif bergerak dan bebas bosan.",
      icon: "toy",
      bg: "#F2E8FB",
      color: "#6C3FA0"
    }
  ]
};
