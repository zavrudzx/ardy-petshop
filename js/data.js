/* ==========================================================================
   Ardy Petshop — Central Store Data
   Edit branches, WhatsApp numbers, catalog items, or employees right here.
   ========================================================================== */

window.ARDY_DATA = {
  brand: {
    name: "Ardy Petshop",
    city: "Bandung",
    openHour: 8,   // 08:00
    closeHour: 21, // 21:00
    hoursLabel: "08:00–21:00"
  },

  stats: [
    { value: "3", label: "Branches" },
    { value: "11", label: "Team Members" },
    { value: "08–21", label: "Open Daily" }
  ],

  /* ------------------------------------------------------------------------
     Branches & Store Managers
     NOTE: Replace placeholder WhatsApp numbers & street addresses before
     going live for production orders.
     ------------------------------------------------------------------------ */
  branches: [
    {
      id: "sekeloa",
      shortName: "Sekeloa",
      name: "Ardy Petshop Sekeloa",
      manager: "Faris",
      managerInitials: "FA",
      hours: "08:00–21:00",
      address: "Sekeloa area, Bandung (update address in js/data.js)",
      phoneDisplay: "+62 812-0000-0101",
      whatsapp: "6281200000101",
      isDemoContact: true
    },
    {
      id: "teka",
      shortName: "Teka",
      name: "Teka Petshop",
      manager: "Taufik Al Bukkari",
      managerInitials: "TA",
      hours: "08:00–21:00",
      address: "Bandung branch (update street address in js/data.js)",
      phoneDisplay: "+62 812-0000-0102",
      whatsapp: "6281200000102",
      isDemoContact: true
    },
    {
      id: "cigadung",
      shortName: "Cigadung",
      name: "Ardy Petshop Cigadung",
      manager: "Ikmal",
      managerInitials: "IK",
      hours: "08:00–21:00",
      address: "Cigadung area, Bandung (update address in js/data.js)",
      phoneDisplay: "+62 812-0000-0103",
      whatsapp: "6281200000103",
      isDemoContact: true
    }
  ],

  /* ------------------------------------------------------------------------
     Cross-Branch Rotation Crew (8 Staff Members)
     ------------------------------------------------------------------------ */
  crew: [
    { name: "Aan Marwati", initials: "AM", tone: "av-sage" },
    { name: "Wina Andilla", initials: "WA", tone: "av-peach" },
    { name: "Saputri Oktaviani Hermansyah", initials: "SO", tone: "av-amber" },
    { name: "Ai Sinta Nurlaelasari", initials: "AS", tone: "av-sky" },
    { name: "Nurhakiki", initials: "NU", tone: "av-sage" },
    { name: "Aris Sopiyan", initials: "AR", tone: "av-amber" },
    { name: "Yusuf Abdul Rahman", initials: "YA", tone: "av-sky" },
    { name: "Budi Darmawan", initials: "BD", tone: "av-peach" }
  ],

  /* ------------------------------------------------------------------------
     Product Categories & Catalog Items
     ------------------------------------------------------------------------ */
  categories: [
    { id: "all", label: "All" },
    { id: "dry-food", label: "Dry Food" },
    { id: "wet-food", label: "Wet Food" },
    { id: "rabbit", label: "Rabbit" },
    { id: "hamster", label: "Hamster" },
    { id: "accessories", label: "Accessories" }
  ],

  products: [
    {
      id: "cat-dry",
      category: "dry-food",
      categoryLabel: "Dry Food",
      pet: "Cat",
      title: "Cat Dry Food",
      pack: "1 kg & 500 g",
      tone: "tone-peach",
      icon: "catDry",
      shortDesc: "Crunchy daily kibble tailored for kitten and adult cat nutrition.",
      fullDesc: "Balanced dry food for cats available in practical 1 kg and 500 g packs. Formulated for everyday energy, healthy coat support, and convenient storage across all three Bandung branches."
    },
    {
      id: "dog-dry",
      category: "dry-food",
      categoryLabel: "Dry Food",
      pet: "Dog",
      title: "Dog Dry Food",
      pack: "1 kg & 500 g",
      tone: "tone-amber",
      icon: "dogDry",
      shortDesc: "Nutrient-rich crunchy kibble in convenient 1 kg and 500 g sizes.",
      fullDesc: "Complete everyday dry kibble for dogs, stocked in 1 kg and 500 g bags. Ask our branch team via WhatsApp for current flavor and variant availability."
    },
    {
      id: "cat-wet",
      category: "wet-food",
      categoryLabel: "Wet Food",
      pet: "Cat",
      title: "Cat Wet Food",
      pack: "1 kg & 500 g",
      tone: "tone-sage",
      icon: "catWet",
      shortDesc: "Savory moisture-rich meals to keep cats hydrated and happy.",
      fullDesc: "Flavorful wet food options for cats in 1 kg and 500 g portions — ideal for picky eaters or mixed feeding routines alongside dry kibble."
    },
    {
      id: "dog-wet",
      category: "wet-food",
      categoryLabel: "Wet Food",
      pet: "Dog",
      title: "Dog Wet Food",
      pack: "1 kg & 500 g",
      tone: "tone-sky",
      icon: "dogWet",
      shortDesc: "Tender, aromatic dog meals stocked in 1 kg and 500 g selections.",
      fullDesc: "Hearty wet food selections for dogs to support appetite and hydration. Available directly at Sekeloa, Teka, and Cigadung stores."
    },
    {
      id: "rabbit-pellet",
      category: "rabbit",
      categoryLabel: "Rabbit",
      pet: "Rabbit",
      title: "Rabbit Feed",
      pack: "Daily Pellets",
      tone: "tone-sage",
      icon: "rabbitFood",
      shortDesc: "Fiber-focused daily rabbit food for healthy digestion and energy.",
      fullDesc: "Dedicated rabbit feed carefully selected for daily feeding routines. Visit or message your nearest Ardy Petshop branch to check stock and pack options."
    },
    {
      id: "hamster-seed",
      category: "hamster",
      categoryLabel: "Hamster",
      pet: "Hamster",
      title: "Hamster Food Mix",
      pack: "250 g & 100 g",
      tone: "tone-amber",
      icon: "hamsterFood",
      shortDesc: "Wholesome seed & grain blends packed in 250 g and 100 g pouches.",
      fullDesc: "Specially portioned hamster food blends available in 250 g and 100 g sizes — keeping grains fresh and easy to serve."
    },
    {
      id: "hamster-sand",
      category: "hamster",
      categoryLabel: "Hamster",
      pet: "Hamster",
      title: "Bathing Sand",
      pack: "Hamster Care",
      tone: "tone-sky",
      icon: "hamsterSand",
      shortDesc: "Fine dust-reduced sand to keep hamster fur clean and fresh.",
      fullDesc: "Gentle bathing sand that helps absorb excess oil and maintain clean, odor-free fur for dwarf and Syrian hamsters."
    },
    {
      id: "wood-shavings",
      category: "hamster",
      categoryLabel: "Hamster",
      pet: "Hamster",
      title: "Wood Shavings",
      pack: "Soft Bedding",
      tone: "tone-amber",
      icon: "woodShavings",
      shortDesc: "Soft, absorbent cage bedding for cozy burrowing and easy cleanup.",
      fullDesc: "Clean wood shavings bedding designed to keep small-pet enclosures dry, comfortable, and odor-controlled."
    },
    {
      id: "cat-acc",
      category: "accessories",
      categoryLabel: "Accessories",
      pet: "Cat",
      title: "Cat Accessories & Toys",
      pack: "Assorted",
      tone: "tone-rose",
      icon: "catToy",
      shortDesc: "Collars, feeding bowls, and playful toys for indoor cats.",
      fullDesc: "Everyday cat accessories and interactive toys to enrich playtime and daily comfort at home."
    },
    {
      id: "dog-acc",
      category: "accessories",
      categoryLabel: "Accessories",
      pet: "Dog",
      title: "Dog Accessories & Toys",
      pack: "Assorted",
      tone: "tone-peach",
      icon: "dogToy",
      shortDesc: "Durable collars, leashes, bowls, and chew toys for active dogs.",
      fullDesc: "Practical dog accessories and fun chew/fetch toys ready to pick up daily across all three branches."
    }
  ],

  pillars: [
    {
      icon: "store",
      bg: "#fdebe2",
      color: "#e06b3a",
      title: "3 Local Branches",
      desc: "Consistent stock at Sekeloa, Teka, and Cigadung in Bandung."
    },
    {
      icon: "clock",
      bg: "#e6f4ee",
      color: "#2b7a62",
      title: "Open Every Day",
      desc: "Ready daily from 08:00 to 21:00 for quick pet restocks."
    },
    {
      icon: "refresh",
      bg: "#fdf3dc",
      color: "#b87a14",
      title: "Rotation Crew",
      desc: "3 dedicated managers backed by an 8-member cross-branch crew."
    }
  ]
};
