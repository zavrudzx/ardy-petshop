/* ============================================================================
   ARDY PETSHOP — SVG Icons & Custom Illustrations (js/icons.js)
   Seluruh ilustrasi & ikon dirender lokal lewat SVG inline sehingga tajam
   di semua layar Retina dan bebas risiko broken image.
   ============================================================================ */

window.ArdyIcons = (function () {
  var brandLogo = [
    '<svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">',
    '<rect width="64" height="64" rx="18" fill="#E06B3A"/>',
    '<circle cx="20" cy="24" r="5.8" fill="#FFF8F0"/>',
    '<circle cx="32" cy="18" r="6" fill="#FFF8F0"/>',
    '<circle cx="44" cy="24" r="5.8" fill="#FFF8F0"/>',
    '<path d="M18 40c0-7.5 6.3-13 14-13s14 5.5 14 13c0 5.5-4 9-9 9-2.2 0-3.6-.8-5-.8s-2.8.8-5 .8c-5 0-9-3.5-9-9Z" fill="#FFF8F0"/>',
    '<path d="M32 34c-2-2.2-5.5-1.5-5.5 1.5 0 2.5 5.5 5.5 5.5 5.5s5.5-3 5.5-5.5c0-3-3.5-3.7-5.5-1.5Z" fill="#E06B3A"/>',
    '</svg>'
  ].join("");

  var heroScene = [
    '<svg viewBox="0 0 460 360" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ilustrasi anabul kucing, anjing, kelinci, dan hamster ceria">',
    '<!-- Background organic shapes -->',
    '<circle cx="230" cy="185" r="145" fill="#FFFDF9" fill-opacity="0.72"/>',
    '<circle cx="115" cy="95" r="22" fill="#F8C8A9" fill-opacity="0.6"/>',
    '<circle cx="362" cy="88" r="15" fill="#C4E1D0" fill-opacity="0.75"/>',
    '<circle cx="378" cy="242" r="26" fill="#F9DEB0" fill-opacity="0.58"/>',
    '<ellipse cx="230" cy="306" rx="172" ry="18" fill="#E8CFC0" fill-opacity="0.55"/>',

    '<!-- Cat (left) -->',
    '<g transform="translate(86, 130)">',
    '<path d="M22 46L14 14L44 30Z" fill="#E06B3A"/>',
    '<path d="M78 46L86 14L56 30Z" fill="#E06B3A"/>',
    '<path d="M24 41L19 22L38 33Z" fill="#FCD9C6"/>',
    '<path d="M76 41L81 22L62 33Z" fill="#FCD9C6"/>',
    '<rect x="16" y="72" width="68" height="92" rx="34" fill="#E87A4B"/>',
    '<path d="M84 146C106 146 112 120 98 112" stroke="#E06B3A" stroke-width="11" stroke-linecap="round"/>',
    '<ellipse cx="50" cy="126" rx="20" ry="28" fill="#FFF5EB"/>',
    '<circle cx="50" cy="58" r="34" fill="#F18D61"/>',
    '<circle cx="38" cy="54" r="4.5" fill="#2B211D"/>',
    '<circle cx="62" cy="54" r="4.5" fill="#2B211D"/>',
    '<circle cx="39.5" cy="52.5" r="1.4" fill="#FFF"/>',
    '<circle cx="63.5" cy="52.5" r="1.4" fill="#FFF"/>',
    '<path d="M46 63L54 63L50 68Z" fill="#2B211D"/>',
    '<path d="M42 71Q50 77 58 71" stroke="#2B211D" stroke-width="2.5" stroke-linecap="round"/>',
    '<path d="M18 62L32 64M18 70L32 69M82 62L68 64M82 70L68 69" stroke="#2B211D" stroke-width="2" stroke-linecap="round" opacity="0.5"/>',
    '<circle cx="34" cy="158" r="9" fill="#FFF5EB"/>',
    '<circle cx="66" cy="158" r="9" fill="#FFF5EB"/>',
    '</g>',

    '<!-- Dog (center-right) -->',
    '<g transform="translate(202, 108)">',
    '<ellipse cx="26" cy="68" rx="14" ry="30" transform="rotate(14 26 68)" fill="#9E622B"/>',
    '<ellipse cx="102" cy="68" rx="14" ry="30" transform="rotate(-14 102 68)" fill="#9E622B"/>',
    '<rect x="26" y="88" width="76" height="102" rx="38" fill="#D99B4E"/>',
    '<ellipse cx="64" cy="144" rx="24" ry="34" fill="#FFF6E8"/>',
    '<circle cx="64" cy="62" r="38" fill="#E3AB63"/>',
    '<ellipse cx="64" cy="72" rx="20" ry="14" fill="#FFF6E8"/>',
    '<circle cx="48" cy="54" r="4.8" fill="#2B211D"/>',
    '<circle cx="80" cy="54" r="4.8" fill="#2B211D"/>',
    '<circle cx="49.5" cy="52.5" r="1.5" fill="#FFF"/>',
    '<circle cx="81.5" cy="52.5" r="1.5" fill="#FFF"/>',
    '<ellipse cx="64" cy="68" rx="7.5" ry="5.5" fill="#2B211D"/>',
    '<path d="M54 78Q64 85 74 78" stroke="#2B211D" stroke-width="2.6" stroke-linecap="round"/>',
    '<path d="M60 81C60 89 68 89 68 81" fill="#E87A7A"/>',
    '<rect x="44" y="102" width="40" height="8" rx="4" fill="#2E6E7E"/>',
    '<circle cx="64" cy="112" r="5" fill="#F4C152"/>',
    '<circle cx="46" cy="184" r="10.5" fill="#FFF6E8"/>',
    '<circle cx="82" cy="184" r="10.5" fill="#FFF6E8"/>',
    '</g>',

    '<!-- Rabbit (far right) -->',
    '<g transform="translate(322, 184)">',
    '<ellipse cx="26" cy="16" rx="9" ry="28" transform="rotate(-10 26 16)" fill="#F3EFEA" stroke="#D8CFC5" stroke-width="2"/>',
    '<ellipse cx="48" cy="15" rx="9" ry="27" transform="rotate(10 48 15)" fill="#F3EFEA" stroke="#D8CFC5" stroke-width="2"/>',
    '<ellipse cx="26" cy="18" rx="4.5" ry="18" transform="rotate(-10 26 18)" fill="#F3C5C5"/>',
    '<ellipse cx="48" cy="17" rx="4.5" ry="17" transform="rotate(10 48 17)" fill="#F3C5C5"/>',
    '<rect x="12" y="58" width="52" height="58" rx="26" fill="#F8F5F1" stroke="#D8CFC5" stroke-width="2"/>',
    '<circle cx="38" cy="50" r="24" fill="#FFFDF9" stroke="#D8CFC5" stroke-width="2"/>',
    '<circle cx="29" cy="48" r="3.4" fill="#2B211D"/>',
    '<circle cx="47" cy="48" r="3.4" fill="#2B211D"/>',
    '<circle cx="38" cy="55" r="2.8" fill="#E99A9A"/>',
    '<circle cx="21" cy="56" r="4" fill="#F8D2D2" opacity="0.7"/>',
    '<circle cx="55" cy="56" r="4" fill="#F8D2D2" opacity="0.7"/>',
    '<!-- Carrot snack -->',
    '<path d="M58 86L78 78L72 95Z" fill="#E87A35"/>',
    '<path d="M74 79L80 71M75 82L84 78" stroke="#3D7B59" stroke-width="2.5" stroke-linecap="round"/>',
    '</g>',

    '<!-- Hamster (front left) -->',
    '<g transform="translate(56, 224)">',
    '<circle cx="19" cy="24" r="8" fill="#DDA974"/>',
    '<circle cx="51" cy="24" r="8" fill="#DDA974"/>',
    '<rect x="10" y="24" width="50" height="54" rx="25" fill="#E6B987"/>',
    '<ellipse cx="35" cy="56" rx="18" ry="18" fill="#FFF8EE"/>',
    '<circle cx="25" cy="40" r="3.5" fill="#2B211D"/>',
    '<circle cx="45" cy="40" r="3.5" fill="#2B211D"/>',
    '<circle cx="35" cy="46" r="2.5" fill="#D98888"/>',
    '<circle cx="19" cy="47" r="4.5" fill="#F4C7B5"/>',
    '<circle cx="51" cy="47" r="4.5" fill="#F4C7B5"/>',
    '<path d="M31 53Q35 56 39 53" stroke="#2B211D" stroke-width="2" stroke-linecap="round"/>',
    '</g>',

    '<!-- Food Bowl -->',
    '<g transform="translate(158, 266)">',
    '<ellipse cx="36" cy="14" rx="26" ry="8" fill="#9E622B"/>',
    '<circle cx="26" cy="12" r="4" fill="#C98A4B"/>',
    '<circle cx="36" cy="10" r="4.5" fill="#B57536"/>',
    '<circle cx="46" cy="12" r="4" fill="#C98A4B"/>',
    '<path d="M6 16H66L60 36C59 39 56 41 52 41H20C16 41 13 39 12 36L6 16Z" fill="#E06B3A"/>',
    '<rect x="18" y="24" width="36" height="5" rx="2.5" fill="#FFF8F0" fill-opacity="0.7"/>',
    '</g>',
    '</svg>'
  ].join("");

  var productSvgs = {
    "bag-cat": '<svg viewBox="0 0 120 120" fill="none"><rect x="26" y="18" width="68" height="86" rx="12" fill="#E06B3A"/><path d="M26 30H94V38H26Z" fill="#C9582A"/><rect x="34" y="48" width="52" height="44" rx="8" fill="#FFF8F0"/><circle cx="60" cy="68" r="12" fill="#E06B3A"/><path d="M51 60L49 51L57 56Z M69 60L71 51L63 56Z" fill="#E06B3A"/><circle cx="56" cy="67" r="1.8" fill="#FFF"/><circle cx="64" cy="67" r="1.8" fill="#FFF"/><rect x="44" y="84" width="32" height="4" rx="2" fill="#EBDCD0"/></svg>',
    "bag-cat-sm": '<svg viewBox="0 0 120 120" fill="none"><rect x="32" y="26" width="56" height="72" rx="11" fill="#F08754"/><path d="M32 36H88V43H32Z" fill="#D96B3A"/><rect x="40" y="52" width="40" height="36" rx="7" fill="#FFF8F0"/><circle cx="60" cy="68" r="9.5" fill="#F08754"/><path d="M53 62L51 54L58 58Z M67 62L69 54L62 58Z" fill="#F08754"/><rect x="47" y="80" width="26" height="4" rx="2" fill="#F2D7C7"/></svg>',
    "bag-dog": '<svg viewBox="0 0 120 120" fill="none"><rect x="25" y="18" width="70" height="86" rx="12" fill="#D08820"/><path d="M25 30H95V38H25Z" fill="#B57214"/><rect x="34" y="48" width="52" height="44" rx="8" fill="#FFF8F0"/><path d="M46 69C42 69 42 63 46 63C47 63 49 64 50 65H70C71 64 73 63 74 63C78 63 78 69 74 69C78 69 78 75 74 75C73 75 71 74 70 73H50C49 74 47 75 46 75C42 75 42 69 46 69Z" fill="#D08820"/></svg>',
    "bag-dog-sm": '<svg viewBox="0 0 120 120" fill="none"><rect x="32" y="26" width="56" height="72" rx="11" fill="#E3A545"/><path d="M32 36H88V43H32Z" fill="#C48829"/><rect x="40" y="52" width="40" height="36" rx="7" fill="#FFF8F0"/><circle cx="60" cy="68" r="10" fill="#E3A545"/><ellipse cx="49" cy="69" rx="4" ry="8" fill="#B57B20"/><ellipse cx="71" cy="69" rx="4" ry="8" fill="#B57B20"/></svg>',
    "pouch": '<svg viewBox="0 0 120 120" fill="none"><path d="M32 22H88L93 96C93 100 90 103 86 103H34C30 103 27 100 27 96L32 22Z" fill="#2E6E7E"/><rect x="31" y="29" width="58" height="6" rx="3" fill="#1F515D"/><rect x="38" y="48" width="44" height="40" rx="8" fill="#FFF8F0"/><path d="M60 56C54 63 50 68 50 73C50 78.5 54.5 83 60 83C65.5 83 70 78.5 70 73C70 68 66 63 60 56Z" fill="#2E6E7E"/></svg>',
    "can": '<svg viewBox="0 0 120 120" fill="none"><rect x="26" y="34" width="68" height="62" rx="8" fill="#C85D3B"/><ellipse cx="60" cy="34" rx="34" ry="10" fill="#DDD2C8"/><ellipse cx="60" cy="34" rx="26" ry="6" fill="#EFE8E1"/><ellipse cx="60" cy="96" rx="34" ry="9" fill="#B04B2C"/><rect x="30" y="50" width="60" height="30" rx="4" fill="#FFF8F0"/><circle cx="60" cy="65" r="8" fill="#C85D3B"/><rect x="40" y="61" width="40" height="8" rx="4" fill="#C85D3B" fill-opacity="0.2"/></svg>',
    "rabbit-food": '<svg viewBox="0 0 120 120" fill="none"><rect x="26" y="22" width="68" height="80" rx="16" fill="#3D7B59"/><rect x="35" y="44" width="50" height="46" rx="10" fill="#FFF8F0"/><path d="M52 79L69 57L76 66L52 79Z" fill="#E06B3A"/><path d="M70 57L76 49M73 61L82 58" stroke="#3D7B59" stroke-width="3" stroke-linecap="round"/><ellipse cx="48" cy="60" rx="5" ry="11" transform="rotate(-18 48 60)" fill="#E6F3EC" stroke="#3D7B59" stroke-width="2"/></svg>',
    "hamster-food": '<svg viewBox="0 0 120 120" fill="none"><rect x="28" y="28" width="64" height="72" rx="18" fill="#2E6E7E"/><rect x="36" y="48" width="48" height="40" rx="10" fill="#FFF8F0"/><circle cx="51" cy="64" r="5" fill="#D08820"/><circle cx="65" cy="61" r="4.5" fill="#3D7B59"/><circle cx="60" cy="74" r="5" fill="#E06B3A"/><circle cx="71" cy="72" r="4" fill="#D08820"/><circle cx="48" cy="75" r="4" fill="#C89E74"/></svg>',
    "sand": '<svg viewBox="0 0 120 120" fill="none"><path d="M26 36H94L88 94C87 99 83 102 78 102H42C37 102 33 99 32 94L26 36Z" fill="#EBD8BA"/><ellipse cx="60" cy="36" rx="34" ry="9" fill="#D3BA94"/><path d="M35 66Q60 52 85 66L82 90Q60 98 38 90Z" fill="#FFF8EE"/><circle cx="50" cy="73" r="2.6" fill="#BFA47C"/><circle cx="62" cy="78" r="2.6" fill="#BFA47C"/><circle cx="71" cy="70" r="2.6" fill="#BFA47C"/><circle cx="58" cy="66" r="2" fill="#BFA47C"/></svg>',
    "wood": '<svg viewBox="0 0 120 120" fill="none"><rect x="22" y="24" width="76" height="76" rx="16" fill="#C89256"/><rect x="32" y="38" width="56" height="48" rx="10" fill="#FFF5E8"/><path d="M40 58C45 48 55 48 60 58C65 48 75 48 80 58" stroke="#B57536" stroke-width="5" stroke-linecap="round"/><path d="M44 74C50 65 62 65 68 74" stroke="#D9A368" stroke-width="5" stroke-linecap="round"/></svg>',
    "collar": '<svg viewBox="0 0 120 120" fill="none"><circle cx="60" cy="58" r="32" stroke="#6C3FA0" stroke-width="13"/><circle cx="60" cy="58" r="32" stroke="#8C5EC2" stroke-width="6" stroke-dasharray="10 6"/><circle cx="60" cy="92" r="11" fill="#F2B83C" stroke="#B88212" stroke-width="2.5"/><path d="M55 92H65" stroke="#8A5E08" stroke-width="2.2" stroke-linecap="round"/></svg>',
    "toy": '<svg viewBox="0 0 120 120" fill="none"><circle cx="48" cy="64" r="24" fill="#E06B3A"/><path d="M31 54Q48 66 65 54M31 74Q48 62 65 74" stroke="#FFF8F0" stroke-width="3.5" stroke-linecap="round"/><path d="M74 42L96 30M82 54L102 48M78 72L98 84" stroke="#6C3FA0" stroke-width="5" stroke-linecap="round"/><circle cx="96" cy="30" r="6" fill="#F2B83C"/><circle cx="102" cy="48" r="5" fill="#3D7B59"/><circle cx="98" cy="84" r="6" fill="#2E6E7E"/></svg>'
  };

  var ui = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v11.2a3.8 3.8 0 1 1-2.8-3.7"/><path d="M14 3c.5 2.8 2.6 4.7 5.5 5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.5 7.5L3 21l1.9-5.3A8.5 8.5 0 1 1 21 11.5Z"/></svg>',
    bowl: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16l-1.6 7a2 2 0 0 1-2 1.5H7.6a2 2 0 0 1-2-1.5L4 11Z"/><path d="M8 7a4 4 0 0 1 8 0"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 19c0-8 5-14 14-14 0 9-6 14-14 14Z"/><path d="M5 19l7-7"/></svg>',
    sparkle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.6L19.5 10.5l-5.6 1.9L12 18l-1.9-5.6L4.5 10.5l5.6-1.9L12 3Z"/></svg>',
    toy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="8"/><path d="M7.5 8.5a9 9 0 0 0 9 0M7.5 15.5a9 9 0 0 1 9 0"/></svg>'
  };

  function getInitials(name) {
    var parts = String(name || "").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "AP";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function getProductSvg(key) {
    return productSvgs[key] || productSvgs["bag-cat"];
  }

  return {
    brandLogo: brandLogo,
    heroScene: heroScene,
    ui: ui,
    getInitials: getInitials,
    getProductSvg: getProductSvg
  };
})();
