// =====================================================================
// SOCOTRA · i18n — Trilingual translations (Arabic · English · Chinese)
// =====================================================================

export type Lang = "ar" | "en" | "cn";

export const LANGS: { id: Lang; label: string; native: string; flag: string; dir: "rtl" | "ltr" }[] = [
  { id: "ar", label: "Arabic", native: "العربية", flag: "🇾🇪", dir: "rtl" },
  { id: "en", label: "English", native: "English", flag: "🇬🇧", dir: "ltr" },
  { id: "cn", label: "Chinese", native: "中文", flag: "🇨🇳", dir: "ltr" },
];

export const DEFAULT_LANG: Lang = "en";

// ---------------------------------------------------------------------
// Translation shape
// ---------------------------------------------------------------------
export type Translation = {
  // Global / navbar
  nav: {
    about: string;
    signature: string;
    menu: string;
    experience: string;
    offers: string;
    stories: string;
    contact: string;
    bookTable: string;
  };
  // Hero
  hero: {
    arabicEyebrow: string;
    cafeLabel: string;
    headline1: string;
    headline2: string;
    subtitle: string;
    viewMenu: string;
    bookTable: string;
    orderNow: string;
    scroll: string;
    tapUnmute: string;
    soundOn: string;
    reelCaptions: string[];
  };
  // About
  about: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    storyHeading1: string;
    storyHeading2: string;
    storyP1: string;
    storyP2: string;
    statNum1: string;
    statLabel1: string;
    statNum2: string;
    statLabel2: string;
    statNum3: string;
    statLabel3: string;
    badgeEst: string;
    pillars: { title: string; titleCn: string; description: string }[];
  };
  // Signature dishes
  signature: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    hoverReveal: string;
    order: string;
    ingredientsLabel: string;
    pairingLabel: string;
    exploreFull: string;
    reserveTable: string;
  };
  // Menu
  menu: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    categories: { id: string; label: string }[];
    popular: string;
    spicy: string;
    veg: string;
    order: string;
    footerNote: string;
    footerAr: string;
  };
  // Dining experience
  dining: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    featuredEyebrow: string;
    featuredTitle: string;
    featuredDesc: string;
    moments: { title: string; titleCn: string; description: string }[];
  };
  // Special offers
  offers: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    claim: string;
    limitedTime: string;
    disclaimer: string;
  };
  // Customer stories
  stories: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    prev: string;
    next: string;
    dragHint: string;
  };
  // Location & contact
  contact: {
    eyebrow: string;
    eyebrowAr: string;
    title1: string;
    titleAccent: string;
    subtitle: string;
    addressLabel: string;
    hoursLabel: string;
    hours: { label: string; note: string }[];
    callUs: string;
    weChat: string;
    directions: string;
    phoneLabel: string;
    pinTitle: string;
  };
  // Footer
  footer: {
    description: string;
    exploreTitle: string;
    visitTitle: string;
    addressTitle: string;
    copyright: string;
    craftedWith: string;
    links: { explore: { about: string; signatures: string; menu: string; experience: string } };
    visitLinks: { offers: string; stories: string; location: string; book: string };
  };
  // Sticky mobile bar
  sticky: {
    call: string;
    weChat: string;
    menu: string;
    location: string;
  };
  // Language switcher
  lang: {
    switch: string;
  };
};

// ---------------------------------------------------------------------
// English (default)
// ---------------------------------------------------------------------
const en: Translation = {
  nav: {
    about: "About",
    signature: "Signatures",
    menu: "Menu",
    experience: "Experience",
    offers: "Offers",
    stories: "Stories",
    contact: "Contact",
    bookTable: "Book a Table",
  },
  hero: {
    arabicEyebrow: "سقطرى",
    cafeLabel: "Arabic Restaurant · Café",
    headline1: "Taste the",
    headline2: "Essence of Arabia",
    subtitle:
      "An Arabian dining experience in Tianjin — where Yemeni authenticity, Middle Eastern generosity, and premium presentation meet warm hospitality. A memorable table for families, students, travelers, and lovers of Arab cuisine.",
    viewMenu: "View Menu",
    bookTable: "Book a Table",
    orderNow: "Order Now",
    scroll: "Scroll · Explore",
    tapUnmute: "Tap to unmute",
    soundOn: "Sound on",
    reelCaptions: [
      "Mandi · slow-smoked Yemeni lamb",
      "Cinematic dining room · candlelit",
      "Arabic tea · poured from height",
      "Premium shisha · evening ritual",
      "Mixed grill · open-flame char",
    ],
  },
  about: {
    eyebrow: "Our Story",
    eyebrowAr: "قصتنا",
    title1: "A Table Set with",
    titleAccent: "Arabian Generosity",
    subtitle:
      "SOCOTRA is not just a restaurant — it is an Arabian dining experience that combines Yemeni authenticity, Middle Eastern generosity, and a warm sense of belonging.",
    storyHeading1: "From the island of Socotra to the heart of Tianjin —",
    storyHeading2: "a journey of flavor and belonging.",
    storyP1:
      "Named after the legendary island of Socotra — a place where ancient trade routes met rare spices, frankincense, and the warmth of Arab hospitality — our restaurant carries that legacy into every dish we serve. Our chefs come from Yemeni and Levantine kitchens, our bread is baked by hand each morning, and our coffee is ground fresh for every cup.",
    storyP2:
      "Whether you are a family gathering for a weekend feast, a student seeking a quiet corner with mint tea and shisha, a business host welcoming guests from the Gulf, or simply a curious lover of Arab cuisine — SOCOTRA opens its doors and offers you a seat at our table.",
    statNum1: "30+",
    statLabel1: "Signature Dishes",
    statNum2: "8",
    statLabel2: "Premium Shisha Flavors",
    statNum3: "100%",
    statLabel3: "Halal & Fresh",
    badgeEst: "Est. Tianjin · China",
    pillars: [
      {
        title: "Yemeni Authenticity",
        titleCn: "也门本味",
        description:
          "Recipes carried from Hadhramaut and Aden — slow-cooked over charcoal, spiced with cardamom, black lime, and a heritage that cannot be imitated.",
      },
      {
        title: "Premium Presentation",
        titleCn: "精致呈现",
        description:
          "Every plate is composed like an editorial cover — glossy highlights, warm shadows, and a respect for the food that turns dinner into a moment.",
      },
      {
        title: "Warm Hospitality",
        titleCn: "温暖款待",
        description:
          "Arab generosity is in our DNA. From the first greeting to the last cup of Qahwa, you are not a customer — you are a guest in our home.",
      },
      {
        title: "Freshly Prepared",
        titleCn: "每日现做",
        description:
          "Bread baked in-house every morning, spices ground daily, vegetables sourced at dawn. Nothing premade, nothing rushed, nothing compromised.",
      },
    ],
  },
  signature: {
    eyebrow: "Signatures",
    eyebrowAr: "أطباقنا المميزة",
    title1: "Dishes That Tell",
    titleAccent: "Our Story",
    subtitle:
      "Each plate is a chapter — slow-cooked, hand-composed, and rooted in the spice routes of Yemen and the Levant. Hover any dish to reveal its ingredients and pairing.",
    hoverReveal: "Hover to reveal",
    order: "Order",
    ingredientsLabel: "Ingredients",
    pairingLabel: "Pairing",
    exploreFull: "Explore Full Menu",
    reserveTable: "Reserve a Table",
  },
  menu: {
    eyebrow: "The Menu",
    eyebrowAr: "القائمة",
    title1: "A Complete",
    titleAccent: "Arabian Table",
    subtitle:
      "From slow-cooked Yemeni mains to mezze, grills, shawarma, fresh juices, and premium shisha — every item is prepared fresh and served with intention. Trilingual menu (عربي · English · 中文).",
    categories: [
      { id: "All", label: "All" },
      { id: "Yemeni Main Dishes", label: "Yemeni Mains" },
      { id: "Grills & Meat", label: "Grills & Meat" },
      { id: "Shawarma & Sandwiches", label: "Shawarma" },
      { id: "Mezze & Salads", label: "Mezze & Salads" },
      { id: "Drinks", label: "Drinks" },
      { id: "Shisha Experience", label: "Shisha" },
    ],
    popular: "Popular",
    spicy: "Spicy",
    veg: "Veg",
    order: "Order",
    footerNote:
      "All dishes are prepared fresh daily and certified halal. Prices in CNY (¥). Seasonal items may vary — please ask our staff for today's specials.",
    footerAr: "بالهناء والشفاء — Bon appétit",
  },
  dining: {
    eyebrow: "Dining Experience",
    eyebrowAr: "أجواء",
    title1: "An Atmosphere That",
    titleAccent: "Welcomes You In",
    subtitle:
      "Soft candlelight, hand-carved Arabian woodwork, brass lanterns, and the gentle rhythm of Arab music. SOCOTRA is built for lingering — over tea, over shisha, over conversation.",
    featuredEyebrow: "The Room",
    featuredTitle: "Where every meal becomes an evening",
    featuredDesc:
      "Warm lighting, deep ochre textiles, and the gentle pull of shisha smoke catching candlelight. A space designed for unhurried, generous dining.",
    moments: [
      {
        title: "Family Seating",
        titleCn: "家庭聚餐",
        description:
          "Spacious corner booths and large majlis-style seating designed for families and groups to gather, share, and celebrate.",
      },
      {
        title: "Arabic Tea Ritual",
        titleCn: "阿拉伯茶艺",
        description:
          "Watch our tea masters pour Moroccan mint tea from height, frothing the surface and unlocking aroma — a daily ceremony.",
      },
      {
        title: "Evening Shisha Lounge",
        titleCn: "夜间水烟酒廊",
        description:
          "As night falls, our lounge transforms into a warm sanctuary of low light, slow shisha, and the quiet hum of conversation.",
      },
      {
        title: "Authentic Interior",
        titleCn: "纯正内饰",
        description:
          "Hand-carved Arabian woodwork, brass lanterns, deep ochre textiles, and the soft glow of candlelight on every table.",
      },
    ],
  },
  offers: {
    eyebrow: "Special Offers",
    eyebrowAr: "عروض خاصة",
    title1: "Reasons to",
    titleAccent: "Gather Tonight",
    subtitle:
      "Whether you are a student between classes, a family sharing a weekend feast, or a group of friends seeking a slow evening of shisha — there is an offer made for you.",
    claim: "Claim offer",
    limitedTime: "Limited time",
    disclaimer:
      "Offers cannot be combined. Student discount requires valid ID. Family feast serves 4–6 guests. Seasonal menu available during festival period only.",
  },
  stories: {
    eyebrow: "Customer Stories",
    eyebrowAr: "قصص ضيوفنا",
    title1: "Voices from",
    titleAccent: "Our Table",
    subtitle:
      "Real dining moments from families, students, expats, and travelers who have made SOCOTRA their corner of Arabia in Tianjin.",
    prev: "Previous story",
    next: "Next story",
    dragHint: "Drag · Swipe · Auto-advance",
  },
  contact: {
    eyebrow: "Visit · Reserve",
    eyebrowAr: "زورونا",
    title1: "Find Us in",
    titleAccent: "Tianjin",
    subtitle:
      "Reserve a table, place an order, or simply walk in — our doors open at 11 AM every day. WeChat us for instant booking.",
    addressLabel: "Address · 地址",
    hoursLabel: "Opening Hours · 营业时间",
    hours: [
      { label: "Lunch", note: "Daily" },
      { label: "Dinner", note: "Daily" },
      { label: "Shisha Lounge", note: "Evening" },
    ],
    callUs: "Call Us",
    weChat: "WeChat",
    directions: "Get Directions",
    phoneLabel: "Phone · 电话",
    pinTitle: "SOCOTRA · Tianjin · China",
  },
  footer: {
    description:
      "An Arabian dining experience in Tianjin — Yemeni authenticity, Middle Eastern generosity, and warm hospitality for families, students, visitors, and Arab food lovers.",
    exploreTitle: "Explore",
    visitTitle: "Visit",
    addressTitle: "Visit Us · 地址",
    copyright: "© 2026 SOCOTRA Arabic Restaurant & Café. All rights reserved.",
    craftedWith: "Crafted with Arabian warmth · Tianjin · China",
    links: {
      explore: {
        about: "About",
        signatures: "Signature Dishes",
        menu: "Full Menu",
        experience: "Dining Experience",
      },
    },
    visitLinks: {
      offers: "Special Offers",
      stories: "Customer Stories",
      location: "Location & Hours",
      book: "Book a Table",
    },
  },
  sticky: {
    call: "Call",
    weChat: "WeChat",
    menu: "Menu",
    location: "Map",
  },
  lang: {
    switch: "Language",
  },
};

// ---------------------------------------------------------------------
// Arabic
// ---------------------------------------------------------------------
const ar: Translation = {
  nav: {
    about: "من نحن",
    signature: "أطباقنا",
    menu: "القائمة",
    experience: "الأجواء",
    offers: "العروض",
    stories: "آراء الضيوف",
    contact: "تواصل",
    bookTable: "احجز طاولة",
  },
  hero: {
    arabicEyebrow: "سقطرى",
    cafeLabel: "مطعم ومقهى عربي",
    headline1: "تذوّق",
    headline2: "جوهر الجزيرة العربية",
    subtitle:
      "تجربة طعام عربية في تيانجين — حيث يلتقي الأصالة اليمنية، والكرم العربي، والتقديم الفاخر، بالضيافة الدافئة. طاولة لا تُنسى للعائلات والطلاب والمسافرين وعشّاق المطبخ العربي.",
    viewMenu: "عرض القائمة",
    bookTable: "احجز طاولة",
    orderNow: "اطلب الآن",
    scroll: "مرّر · استكشف",
    tapUnmute: "اضغط لتفعيل الصوت",
    soundOn: "الصوت يعمل",
    reelCaptions: [
      "المندي · لحم يمني مدخّن على نار هادئة",
      "صالة طعام سينمائية · على ضوء الشموع",
      "شاي عربي · يُصبّ من علوّ",
      "شيشة فاخرة · طقس المساء",
      "مشاوي مشكّلة · على نار مفتوحة",
    ],
  },
  about: {
    eyebrow: "قصتنا",
    eyebrowAr: "قصتنا",
    title1: "مائدة مفروشة بـ",
    titleAccent: "كرم عربي",
    subtitle:
      "سقطرى ليست مجرد مطعم — بل تجربة طعام عربية تجمع بين الأصالة اليمنية، والكرم العربي، والإحساس الدافئ بالانتماء.",
    storyHeading1: "من جزيرة سقطرى إلى قلب تيانجين —",
    storyHeading2: "رحلة من النكهة والانتماء.",
    storyP1:
      "سُمّي المطعم على اسم جزيرة سقطرى الأسطورية — حيث التقت طرق التجارة القديمة بأندر التوابل واللبان ودفء الضيافة العربية. نحمل هذا الإرث في كل طبق نقدّمه. طهاتنا من المطابخ اليمنية والشامية، وخبزنا يُخبز يدويًا كل صباح، وبنّ القهوة يُطحن طازجًا لكل فنجان.",
    storyP2:
      "سواء كنت عائلة تجتمع لوليمة نهاية الأسبوع، أو طالبًا يبحث عن ركن هادئ مع شاي بالنعناع وشيشة، أو رجل أعمال يستقبل ضيوفًا من الخليج، أو محبًا فضوليًا للمطبخ العربي — تفتح سقطرى أبوابها وتدعوك إلى مائدتنا.",
    statNum1: "+30",
    statLabel1: "طبقًا مميزًا",
    statNum2: "8",
    statLabel2: "نكهات شيشة فاخرة",
    statNum3: "100%",
    statLabel3: "حلال وطازج",
    badgeEst: "تأسست في تيانجين · الصين",
    pillars: [
      {
        title: "أصالة يمنية",
        titleCn: "也门本味",
        description:
          "وصفات من حضرموت وعدن — مطبوخة ببطء على الفحم، متبّلة بالهيل والليمون الأسود، وإرث لا يُقلَّد.",
      },
      {
        title: "تقديم فاخر",
        titleCn: "精致呈现",
        description:
          "كل طبق مرتَّب كغلاف مجلة — لمعان دافئ، ظلال ذهبية، واحترام للطعام يحوّل العشاء إلى لحظة.",
      },
      {
        title: "ضيافة دافئة",
        titleCn: "温暖款待",
        description:
          "الكرم العربي في جيناتنا. من أول تحية إلى آخر فنجان قهوة، أنت لست زبونًا — أنت ضيف في بيتنا.",
      },
      {
        title: "تحضير يومي",
        titleCn: "每日现做",
        description:
          "خبز يُخبز كل صباح، توابل تُطحن يوميًا، خضار تُجمع عند الفجر. لا شيء جاهز، لا شيء مستعجل، لا شيء منقوص.",
      },
    ],
  },
  signature: {
    eyebrow: "أطباقنا المميزة",
    eyebrowAr: "أطباقنا المميزة",
    title1: "أطباق تروي",
    titleAccent: "حكايتنا",
    subtitle:
      "كل طبق فصل — مطبوخ ببطء، مرتَّب يدويًا، متجذّر في طرق التوابل بين اليمن والشام. مرّر فوق أي طبق لكشف مكوّناته واقتراناته.",
    hoverReveal: "مرّر للكشف",
    order: "اطلب",
    ingredientsLabel: "المكوّنات",
    pairingLabel: "اقتران",
    exploreFull: "استكشف القائمة كاملة",
    reserveTable: "احجز طاولة",
  },
  menu: {
    eyebrow: "القائمة",
    eyebrowAr: "القائمة",
    title1: "مائدة عربية",
    titleAccent: "متكاملة",
    subtitle:
      "من الأطباق اليمنية المطبوخة ببطء إلى المازة والمشاوي والشاورما والعصائر الطازجة والشيشة الفاخرة — كل صنف يُحضّر طازجًا ويُقدَّم بنية. قائمة ثلاثية اللغة (عربي · English · 中文).",
    categories: [
      { id: "All", label: "الكل" },
      { id: "Yemeni Main Dishes", label: "أطباق يمنية" },
      { id: "Grills & Meat", label: "مشاوي ولحوم" },
      { id: "Shawarma & Sandwiches", label: "شاورما" },
      { id: "Mezze & Salads", label: "مازة وسلطات" },
      { id: "Drinks", label: "مشروبات" },
      { id: "Shisha Experience", label: "شيشة" },
    ],
    popular: "الأشهر",
    spicy: "حار",
    veg: "نباتي",
    order: "اطلب",
    footerNote:
      "جميع الأطباق تُحضّر طازجة يوميًا وحلال. الأسعار باليوان الصيني (¥). أصناف الموسم قد تختلف — اسأل طاقمنا عن أطباق اليوم.",
    footerAr: "بالهناء والشفاء",
  },
  dining: {
    eyebrow: "تجربة الأجواء",
    eyebrowAr: "أجواء",
    title1: "أجواء",
    titleAccent: "ترحّب بك",
    subtitle:
      "ضوء شموع ناعم، نقوش خشبية عربية منحوتة يدويًا، فوانيس نحاسية، وإيقاع هادئ للموسيقى العربية. بُنيت سقطرى للّبث — فوق الشاي، فوق الشيشة، فوق الحديث.",
    featuredEyebrow: "الصالة",
    featuredTitle: "حيث يتحوّل كل وجبة إلى مساء",
    featuredDesc:
      "إضاءة دافئة، أقمشة أوكر عميقة، ودخان الشيشة يلتقط ضوء الشموع. مساحة صُمّمت لطعام غير مستعجل وكريم.",
    moments: [
      {
        title: "جلسات عائلية",
        titleCn: "家庭聚餐",
        description:
          "زوايا واسعة وجلسات مجلس كبيرة مصمّمة للعائلات والمجموعات للاجتماع والمشاركة والاحتفال.",
      },
      {
        title: "طقس الشاي العربي",
        titleCn: "阿拉伯茶艺",
        description:
          "شاهد خبراء الشاي يصبّون الشاي بالنعناع المغربي من علٍ، مُكوّنين رغوة على السطح ومُطلقين العطر — طقس يومي.",
      },
      {
        title: "صالة الشيشة المسائية",
        titleCn: "夜间水烟酒廊",
        description:
          "عندما يحل الليل، تتحوّل صالتنا إلى ملاذ دافئ بإضاءة خافتة، وشيشة بطيئة، وهدير هادئ من الأحاديث.",
      },
      {
        title: "ديكور أصيل",
        titleCn: "纯正内饰",
        description:
          "نقوش خشبية عربية منحوتة يدويًا، فوانيس نحاسية، أقمشة أوكر عميقة، ولمعان ناعم للشموع على كل طاولة.",
      },
    ],
  },
  offers: {
    eyebrow: "عروض خاصة",
    eyebrowAr: "عروض خاصة",
    title1: "أسباب للّقاء",
    titleAccent: "الليلة",
    subtitle:
      "سواء كنت طالبًا بين المحاضرات، أو عائلة تشارك وليمة نهاية الأسبوع، أو مجموعة أصدقاء يبحثون عن مساء هادئ مع الشيشة — هناك عرض مصنوع لك.",
    claim: "احصل على العرض",
    limitedTime: "لفترة محدودة",
    disclaimer:
      "لا يمكن الجمع بين العروض. خصم الطلاب يتطلّب بطاقة هوية صالحة. وليمة العائلة تكفي 4–6 ضيوف. قائمة الموسم متاحة فقط خلال فترة المهرجان.",
  },
  stories: {
    eyebrow: "قصص ضيوفنا",
    eyebrowAr: "قصص ضيوفنا",
    title1: "أصوات من",
    titleAccent: "مائدتنا",
    subtitle:
      "لحظات طعام حقيقية من عائلات وطلاب ومغتربين ومسافرين جعلوا من سقطرى ركنهم العربي في تيانجين.",
    prev: "القصة السابقة",
    next: "القصة التالية",
    dragHint: "اسحب · مرّر · تقدّم تلقائيًا",
  },
  contact: {
    eyebrow: "زورونا · احجزوا",
    eyebrowAr: "زورونا",
    title1: "تجدونا في",
    titleAccent: "تيانجين",
    subtitle:
      "احجز طاولة، أو اطلب، أو مرّ علينا — أبوابنا تُفتح في الـ11 صباحًا كل يوم. راسلنا على وي تشات للحجز الفوري.",
    addressLabel: "العنوان · 地址",
    hoursLabel: "ساعات العمل · 营业时间",
    hours: [
      { label: "الغداء", note: "يوميًا" },
      { label: "العشاء", note: "يوميًا" },
      { label: "صالة الشيشة", note: "مساءً" },
    ],
    callUs: "اتصل بنا",
    weChat: "وي تشات",
    directions: "الاتجاهات",
    phoneLabel: "هاتف · 电话",
    pinTitle: "سقطرى · تيانجين · الصين",
  },
  footer: {
    description:
      "تجربة طعام عربية في تيانجين — أصالة يمنية، وكرم عربي، وضيافة دافئة للعائلات والطلاب والزوار وعشّاق الطعام العربي.",
    exploreTitle: "استكشف",
    visitTitle: "زورونا",
    addressTitle: "زورونا · 地址",
    copyright: "© 2026 مطعم ومقهى سقطرى العربي. جميع الحقوق محفوظة.",
    craftedWith: "صُنع بدفء عربي · تيانجين · الصين",
    links: {
      explore: {
        about: "من نحن",
        signatures: "أطباقنا المميزة",
        menu: "القائمة كاملة",
        experience: "تجربة الأجواء",
      },
    },
    visitLinks: {
      offers: "عروض خاصة",
      stories: "قصص الضيوف",
      location: "الموقع والساعات",
      book: "احجز طاولة",
    },
  },
  sticky: {
    call: "اتصل",
    weChat: "وي تشات",
    menu: "القائمة",
    location: "الموقع",
  },
  lang: {
    switch: "اللغة",
  },
};

// ---------------------------------------------------------------------
// Chinese (Simplified)
// ---------------------------------------------------------------------
const cn: Translation = {
  nav: {
    about: "关于我们",
    signature: "招牌菜",
    menu: "菜单",
    experience: "就餐体验",
    offers: "优惠",
    stories: "食客评价",
    contact: "联系我们",
    bookTable: "预订座位",
  },
  hero: {
    arabicEyebrow: "سقطرى",
    cafeLabel: "阿拉伯餐厅 · 咖啡馆",
    headline1: "品味",
    headline2: "阿拉伯的精髓",
    subtitle:
      "天津的阿拉伯美食体验——也门地道风味、中东待客之道与精致摆盘在此相遇，融合温暖款待。为家庭、学生、旅人和阿拉伯美食爱好者献上一席难忘之桌。",
    viewMenu: "查看菜单",
    bookTable: "预订座位",
    orderNow: "立即下单",
    scroll: "下滑 · 探索",
    tapUnmute: "点击开启声音",
    soundOn: "声音已开",
    reelCaptions: [
      "曼迪 · 慢熏也门羊肉",
      "电影感餐厅 · 烛光摇曳",
      "阿拉伯茶 · 高处冲泡",
      "精品水烟 · 夜晚仪式",
      "混合烤肉 · 明火炭烤",
    ],
  },
  about: {
    eyebrow: "我们的故事",
    eyebrowAr: "قصتنا",
    title1: "一桌铺满",
    titleAccent: "阿拉伯慷慨",
    subtitle:
      "SOCOTRA 不只是餐厅——它是一场融合也门本味、中东慷慨与温暖归属感的阿拉伯美食体验。",
    storyHeading1: "从索科特拉岛到天津之心——",
    storyHeading2: "一段关于风味与归属的旅程。",
    storyP1:
      "餐厅以传说中的索科特拉岛命名——那里是古老商道与稀有香料、乳香和阿拉伯热情款待交汇之地。我们将这份传承注入每一道菜。主厨来自也门与黎凡特厨房，每日清晨手工烤饼，每杯咖啡现磨冲泡。",
    storyP2:
      "无论您是周末团聚的家庭、寻找茶与水烟安静角落的学生、接待海湾客户的商务主人，还是单纯好奇的阿拉伯美食爱好者——SOCOTRA 为您敞开大门，邀您入席。",
    statNum1: "30+",
    statLabel1: "招牌菜品",
    statNum2: "8",
    statLabel2: "精品水烟口味",
    statNum3: "100%",
    statLabel3: "清真 · 现做",
    badgeEst: "成立于天津 · 中国",
    pillars: [
      {
        title: "也门本味",
        titleCn: "也门本味",
        description:
          "源自哈德拉毛与亚丁的食谱——炭火慢炖，以豆蔻、黑青柠和无法仿制的传承调味。",
      },
      {
        title: "精致呈现",
        titleCn: "精致呈现",
        description:
          "每盘菜式皆如杂志封面——温润光泽、温暖阴影，对食材的敬意让晚餐成为一刻记忆。",
      },
      {
        title: "温暖款待",
        titleCn: "温暖款待",
        description:
          "阿拉伯慷慨流淌于我们的血脉。从第一声问候到最后一杯 Qahwa，您不是顾客——您是家中的客人。",
      },
      {
        title: "每日现做",
        titleCn: "每日现做",
        description:
          "清晨手工烤饼，每日现磨香料，黎明采买蔬果。无预制，无仓促，无妥协。",
      },
    ],
  },
  signature: {
    eyebrow: "招牌菜",
    eyebrowAr: "أطباقنا المميزة",
    title1: "讲述",
    titleAccent: "我们故事的菜",
    subtitle:
      "每道菜都是一个篇章——慢炖、手工摆盘，根植于也门与黎凡特的香料之路。鼠标悬停任意菜品查看食材与搭配。",
    hoverReveal: "悬停查看",
    order: "下单",
    ingredientsLabel: "食材",
    pairingLabel: "搭配",
    exploreFull: "查看完整菜单",
    reserveTable: "预订座位",
  },
  menu: {
    eyebrow: "菜单",
    eyebrowAr: "القائمة",
    title1: "完整的",
    titleAccent: "阿拉伯餐桌",
    subtitle:
      "从慢炖也门主菜到前菜、烤肉、沙瓦玛、鲜榨果汁与精品水烟——每道菜现做现上，三语菜单（中文 · English · عربي）。",
    categories: [
      { id: "All", label: "全部" },
      { id: "Yemeni Main Dishes", label: "也门主菜" },
      { id: "Grills & Meat", label: "烤肉" },
      { id: "Shawarma & Sandwiches", label: "沙瓦玛" },
      { id: "Mezze & Salads", label: "前菜沙拉" },
      { id: "Drinks", label: "饮品" },
      { id: "Shisha Experience", label: "水烟" },
    ],
    popular: "热卖",
    spicy: "辣",
    veg: "素",
    order: "下单",
    footerNote:
      "所有菜品每日现做，清真认证。价格以人民币（¥）计。季节菜品可能调整——请向服务员询问今日特餐。",
    footerAr: "بالهناء والشفاء — 用餐愉快",
  },
  dining: {
    eyebrow: "就餐体验",
    eyebrowAr: "أجواء",
    title1: "一种让你感到",
    titleAccent: "宾至如归的氛围",
    subtitle:
      "柔和烛光、手工阿拉伯木雕、黄铜灯笼，与阿拉伯音乐的轻柔节奏。SOCOTRA 为久留而生——为一杯茶、一支水烟、一段交谈。",
    featuredEyebrow: "空间",
    featuredTitle: "每一餐都成为一夜",
    featuredDesc:
      "暖光、深赭织物，水烟轻烟捕捉烛光。一处为从容、慷慨的用餐而设的空间。",
    moments: [
      {
        title: "家庭聚餐",
        titleCn: "家庭聚餐",
        description:
          "宽敞的角落卡座与大型 Majlis 风格坐席，专为家庭与团体聚会、分享、庆祝而设。",
      },
      {
        title: "阿拉伯茶艺",
        titleCn: "阿拉伯茶艺",
        description:
          "欣赏茶艺师高处冲泡摩洛哥薄荷茶，激起泡沫、释放香气——每日仪式。",
      },
      {
        title: "夜间水烟酒廊",
        titleCn: "夜间水烟酒廊",
        description:
          "夜幕降临，酒廊化为柔光、慢水烟与轻语低喃的温暖避风港。",
      },
      {
        title: "纯正内饰",
        titleCn: "纯正内饰",
        description:
          "手工阿拉伯木雕、黄铜灯笼、深赭织物，每桌烛光柔和闪烁。",
      },
    ],
  },
  offers: {
    eyebrow: "特别优惠",
    eyebrowAr: "عروض خاصة",
    title1: "今晚相聚",
    titleAccent: "的理由",
    subtitle:
      "无论您是课间小憩的学生、周末家宴的家庭，还是寻找水烟慢夜的好友团体——总有一款优惠适合您。",
    claim: "领取优惠",
    limitedTime: "限时",
    disclaimer:
      "优惠不可叠加。学生折扣需出示有效证件。家庭套餐供应 4–6 人。季节菜单仅在节日期间供应。",
  },
  stories: {
    eyebrow: "食客故事",
    eyebrowAr: "قصص ضيوفنا",
    title1: "来自",
    titleAccent: "我们餐桌的声音",
    subtitle:
      "来自家庭、学生、外籍人士与旅人的真实用餐瞬间——他们让 SOCOTRA 成为天津的阿拉伯角落。",
    prev: "上一条",
    next: "下一条",
    dragHint: "拖动 · 滑动 · 自动播放",
  },
  contact: {
    eyebrow: "到访 · 预订",
    eyebrowAr: "زورونا",
    title1: "在天津",
    titleAccent: "找到我们",
    subtitle:
      "预订座位、下单、或直接光临——每天上午 11 点开门。微信联系我们即时预订。",
    addressLabel: "地址 · 地址",
    hoursLabel: "营业时间 · 营业时间",
    hours: [
      { label: "午餐", note: "每日" },
      { label: "晚餐", note: "每日" },
      { label: "水烟酒廊", note: "晚间" },
    ],
    callUs: "电话",
    weChat: "微信",
    directions: "获取路线",
    phoneLabel: "电话 · 电话",
    pinTitle: "SOCOTRA · 天津 · 中国",
  },
  footer: {
    description:
      "天津的阿拉伯美食体验——也门本味、中东慷慨与温暖款待，献给家庭、学生、访客与阿拉伯美食爱好者。",
    exploreTitle: "探索",
    visitTitle: "到访",
    addressTitle: "到访我们 · 地址",
    copyright: "© 2026 SOCOTRA 阿拉伯餐厅 & 咖啡馆。版权所有。",
    craftedWith: "以阿拉伯温暖匠心打造 · 天津 · 中国",
    links: {
      explore: {
        about: "关于我们",
        signatures: "招牌菜",
        menu: "完整菜单",
        experience: "就餐体验",
      },
    },
    visitLinks: {
      offers: "特别优惠",
      stories: "食客故事",
      location: "地址与营业时间",
      book: "预订座位",
    },
  },
  sticky: {
    call: "电话",
    weChat: "微信",
    menu: "菜单",
    location: "地图",
  },
  lang: {
    switch: "语言",
  },
};

// ---------------------------------------------------------------------
// Map & helpers
// ---------------------------------------------------------------------
export const translations: Record<Lang, Translation> = { ar, en, cn };

export function getTranslation(lang: Lang): Translation {
  return translations[lang] ?? translations[DEFAULT_LANG];
}

export function isRTL(lang: Lang): boolean {
  return lang === "ar";
}
