// =====================================================================
// SOCOTRA · Arabic Restaurant & Café — Central content data
// All items now trilingual (ar / en / cn)
// =====================================================================

export const RESTAURANT = {
  name: "SOCOTRA",
  nameArabic: "سقطرى",
  // Bilingual tagline (Arabic + Chinese flavor text kept for branding)
  taglines: {
    en: "Taste the Essence of Arabia",
    ar: "تذوّق جوهر الجزيرة العربية",
    cn: "品味阿拉伯的精髓",
  },
  city: { en: "Tianjin · China", ar: "تيانجين · الصين", cn: "天津 · 中国" },
  phone: "+86 22 8888 8888",
  phoneHref: "tel:+862288888888",
  wechat: "SOCOTRA-Tianjin",
  wechatHref: "https://mp.weixin.qq.com/",
  address: {
    en: "Building 8, Italian Style Town, Hebei District, Tianjin",
    ar: "مبنى 8، البلدة الإيطالية، حريق هوابي، تيانجين",
    cn: "天津市河北区意式风情街8号楼",
  },
  hours: {
    lunch: { en: "11:00 AM – 3:00 PM", ar: "11:00 ص – 3:00 م", cn: "11:00 – 15:00" },
    dinner: { en: "5:00 PM – 10:00 PM", ar: "5:00 – 10:00 م", cn: "17:00 – 22:00" },
    shisha: { en: "5:00 PM – 11:30 PM", ar: "5:00 – 11:30 م", cn: "17:00 – 23:30" },
  },
} as const;

export type Lang = "ar" | "en" | "cn";

// ---------------------------------------------------------------------
// Image library (re-hosted OSS — stable & embeddable)
// ---------------------------------------------------------------------
export const IMG = {
  mandi1: "https://sfile.chatglm.cn/images-ppt/fd9c9e2b5453.jpg",
  mandi2: "https://sfile.chatglm.cn/images-ppt/24bc55077fc3.jpg",
  mandi3: "https://sfile.chatglm.cn/images-ppt/a79275a865e4.jpg",
  grill1: "https://sfile.chatglm.cn/images-ppt/356728a05bbf.jpg",
  grill2: "https://sfile.chatglm.cn/images-ppt/852c85d73b81.jpg",
  grill3: "https://sfile.chatglm.cn/images-ppt/96b497527193.jpg",
  mezze1: "https://sfile.chatglm.cn/images-ppt/85b9c84efb5e.jpg",
  mezze2: "https://sfile.chatglm.cn/images-ppt/8b2dd5c16f74.jpg",
  mezze3: "https://sfile.chatglm.cn/images-ppt/f21393688d2f.jpg",
  coffee1: "https://sfile.chatglm.cn/images-ppt/7e34bfaa688a.jpg",
  coffee2: "https://sfile.chatglm.cn/images-ppt/0f2cccabc004.jpg",
  coffee3: "https://sfile.chatglm.cn/images-ppt/c97b06901746.jpg",
  interior1: "https://sfile.chatglm.cn/images-ppt/6fcffa33e2cf.jpg",
  interior2: "https://sfile.chatglm.cn/images-ppt/1465fa2fbead.jpg",
  interior3: "https://sfile.chatglm.cn/images-ppt/dbab0d4b325d.jpeg",
  interior4: "https://sfile.chatglm.cn/images-ppt/24cae1c0592b.jpg",
  shisha1: "https://sfile.chatglm.cn/images-ppt/ffe0b82c1f7e.png",
  shisha2: "https://sfile.chatglm.cn/images-ppt/90de06fbd240.jpg",
  shisha3: "https://sfile.chatglm.cn/images-ppt/b9db1fe59483.jpg",
  family1: "https://sfile.chatglm.cn/images-ppt/7cfac443b63d.jpg",
  family2: "https://sfile.chatglm.cn/images-ppt/0542d21df190.jpg",
  family3: "https://sfile.chatglm.cn/images-ppt/6afc0cc174b5.jpg",
  salad1: "https://sfile.chatglm.cn/images-ppt/aac8e12aab92.jpg",
  salad2: "https://sfile.chatglm.cn/images-ppt/d4390aadd77b.jpg",
  salad3: "https://sfile.chatglm.cn/images-ppt/1e50664294a5.jpg",
  bread1: "https://sfile.chatglm.cn/images-ppt/5a1c0516cfcf.jpg",
  bread2: "https://sfile.chatglm.cn/images-ppt/c8dfc094c0b8.jpg",
  drinks1: "https://sfile.chatglm.cn/images-ppt/f85f85382202.jpg",
  drinks2: "https://sfile.chatglm.cn/images-ppt/d3aefa02aef0.png",
  drinks3: "https://sfile.chatglm.cn/images-ppt/70f457fb7d27.jpg",
} as const;

// ---------------------------------------------------------------------
// Signature Dishes (hero cards — flip on hover) — trilingual
// ---------------------------------------------------------------------
export type LocalizedString = Record<Lang, string>;

export type SignatureDish = {
  id: string;
  name: LocalizedString;
  nameAr: string; // decorative Arabic script (always Arabic for visual flavor)
  category: string;
  image: string;
  description: LocalizedString;
  ingredients: LocalizedString;
  pairing: LocalizedString;
  price: string;
};

export const SIGNATURE_DISHES: SignatureDish[] = [
  {
    id: "mandi-lamb",
    name: {
      en: "Lamb Mandi",
      ar: "مندي اللحم",
      cn: "羊肉曼迪",
    },
    nameAr: "مندي لحم",
    category: "Yemeni Main Dishes",
    image: IMG.mandi1,
    description: {
      en: "Slow-cooked Yemeni lamb over fragrant basmati rice infused with smoked charcoal, cardamom, and a secret blend of desert spices.",
      ar: "لحم يمني مطبوخ ببطء فوق أرز بسمتي عطري، مُمزَّج بدخان الفحم والهيل ومزيج سري من توابل الصحراء.",
      cn: "慢炖也门羊肉铺于香米之上，融入炭火烟熏、豆蔻与秘制沙漠香料。",
    },
    ingredients: {
      en: "Basmati rice · lamb shoulder · black lime · cardamom · cloves · smoked charcoal",
      ar: "أرز بسمتي · كتف لحم · ليمون أسود · هيل · قرنفل · فحم مدخّن",
      cn: "巴斯马蒂米 · 羊肩肉 · 黑青柠 · 豆蔻 · 丁香 · 炭火",
    },
    pairing: {
      en: "Pair with Arabic salad & a glass of fresh mint tea",
      ar: "يُقدَّم مع السلطة العربية وكوب شاي بالنعناع الطازج",
      cn: "搭配阿拉伯沙拉与一杯鲜薄荷茶",
    },
    price: "¥98",
  },
  {
    id: "haneeth",
    name: {
      en: "Haneeth",
      ar: "حنيذ",
      cn: "哈尼丝",
    },
    nameAr: "حنيذ",
    category: "Yemeni Main Dishes",
    image: IMG.mandi2,
    description: {
      en: "Tender lamb marinated overnight in traditional Yemeni spices, then slow-roasted in a sealed clay oven until it falls off the bone.",
      ar: "لحم طريّ مُتَبَّل طوال الليل بتوابل يمنية تقليدية، ثم يُشوى ببطء في فرن طيني مُغلق حتى يفصل عن العظم.",
      cn: "羊腿以传统也门香料腌制过夜，封入陶炉慢烤至脱骨。",
    },
    ingredients: {
      en: "Lamb leg · Yemeni spice rub · garlic · coriander seed · ghee",
      ar: "فخذ لحم · خلطة توابل يمنية · ثوم · بذور كزبرة · سمن",
      cn: "羊腿 · 也门香料 · 蒜 · 芫荽籽 · 酥油",
    },
    pairing: {
      en: "Best enjoyed with warm Arabic flatbread & saltah broth",
      ar: "أفضل تذوّق مع الخبز العربي الدافئ ومرق السلتة",
      cn: "最佳搭配温热阿拉伯烤饼与 Saltah 浓汤",
    },
    price: "¥118",
  },
  {
    id: "zurbian",
    name: {
      en: "Zurbian",
      ar: "زربيان",
      cn: "祖尔比安",
    },
    nameAr: "زربيان",
    category: "Yemeni Main Dishes",
    image: IMG.mandi3,
    description: {
      en: "A festive layered rice dish with spiced lamb, caramelized onions, raisins, and a saffron-infused topping — a true celebration platter.",
      ar: "طبق أرز طبقات احتفالي بلحم مُتَبَّل، بصل مكرمل، زبيب، وطبقة علوية مُعطَّرة بالزعفران — طبق احتفالي حقيقي.",
      cn: "节庆分层米饭，配香料羊肉、焦糖洋葱、葡萄干与藏红花顶饰——真正的庆典拼盘。",
    },
    ingredients: {
      en: "Basmati rice · lamb · saffron · caramelized onion · raisins · yogurt",
      ar: "أرز بسمتي · لحم · زعفران · بصل مكرمل · زبيب · زبادي",
      cn: "巴斯马蒂米 · 羊肉 · 藏红花 · 焦糖洋葱 · 葡萄干 · 酸奶",
    },
    pairing: {
      en: "Serve with raita & a side of fattoush",
      ar: "يُقدَّم مع الرايتا وطبق جانبي من الفتوش",
      cn: "搭配 Raita 酱与 Fattoush 沙拉",
    },
    price: "¥108",
  },
  {
    id: "mixed-grill",
    name: {
      en: "SOCOTRA Mixed Grill",
      ar: "مشاوي سقطرى المشكّلة",
      cn: "索科特拉混合烤肉",
    },
    nameAr: "مشاوي",
    category: "Grills & Meat",
    image: IMG.grill1,
    description: {
      en: "A lavish platter of shish tawook, lamb kofta, grilled chicken, and seekh kebab — charred over open flame and finished with sumac.",
      ar: "طبق فاخر من شيش طاووق وكفتة لحم ودجاج مشوي وكباب سيخ — مُشوى على نار مفتوحة ومُنهي بالسماق.",
      cn: "奢华拼盘：Shish Tawook、羊膝肉丸、烤鸡与 Seekh Kebab——明火炭烤，撒上 Sumac。",
    },
    ingredients: {
      en: "Chicken · lamb kofta · kebab · sumac · garlic toum · grilled tomato",
      ar: "دجاج · كفتة لحم · كباب · سماق · ثوم Toum · طماطم مشوية",
      cn: "鸡肉 · 羊膝肉丸 · Kebab · Sumac · 蒜泥酱 · 烤番茄",
    },
    pairing: {
      en: "Comes with Arabic bread, hummus & grilled vegetables",
      ar: "يُقدَّم مع الخبز العربي والحمص والخضار المشوية",
      cn: "附阿拉伯烤饼、鹰嘴豆泥与烤蔬菜",
    },
    price: "¥158",
  },
  {
    id: "shawarma",
    name: {
      en: "Arabic Shawarma",
      ar: "شاورما عربية",
      cn: "阿拉伯沙瓦玛",
    },
    nameAr: "شاورما",
    category: "Shawarma & Sandwiches",
    image: IMG.grill2,
    description: {
      en: "Vertical-spit roasted marinated chicken or beef, shaved thin and wrapped in warm saj bread with tahini, pickles, and garlic sauce.",
      ar: "دجاج أو لحم بقري مُتَبَّل مُشوى على سيخ عمودي، يُقطَّع رفيعًا ويُلَفّ في خبز الصاج الدافئ مع الطحينة والمخللات وصلصة الثوم.",
      cn: "腌制鸡肉或牛肉垂直烤肉，薄削后以温热 Saj 饼包裹，配芝麻酱、腌菜与蒜泥酱。",
    },
    ingredients: {
      en: "Marinated chicken/beef · saj bread · tahini · pickles · garlic sauce",
      ar: "دجاج/لحم مُتَبَّل · خبز الصاج · طحينة · مخللات · صلصة ثوم",
      cn: "腌制鸡肉/牛肉 · Saj 饼 · 芝麻酱 · 腌菜 · 蒜泥酱",
    },
    pairing: {
      en: "Pair with a side of fries & ayran yogurt drink",
      ar: "يُقدَّم مع بطاطس مقلية ومشروب Ayran الزبادي",
      cn: "搭配薯条与 Ayran 酸奶饮品",
    },
    price: "¥38",
  },
  {
    id: "mezze-platter",
    name: {
      en: "Royal Mezze Platter",
      ar: "طبق المازة الملكي",
      cn: "皇家前菜拼盘",
    },
    nameAr: "مازة",
    category: "Mezze & Salads",
    image: IMG.mezze2,
    description: {
      en: "A generous spread of hummus, mutabbal, falafel, stuffed vine leaves, and warm Arabic bread — the heart of any Arabian table.",
      ar: "تشكيلة كريمة من الحمص والمتبل والفلافل وأوراق العنب المحشوة والخبز العربي الدافئ — قلب كل مائدة عربية.",
      cn: "丰盛拼盘：鹰嘴豆泥、Mutabbal、Falafel、酿葡萄叶与温热阿拉伯烤饼——阿拉伯餐桌的灵魂。",
    },
    ingredients: {
      en: "Hummus · mutabbal · falafel · vine leaves · olives · flatbread",
      ar: "حمص · متبل · فلافل · أوراق عنب · زيتون · خبز",
      cn: "鹰嘴豆泥 · Mutabbal · Falafel · 葡萄叶 · 橄榄 · 烤饼",
    },
    pairing: {
      en: "Drizzle with cold-pressed olive oil & sumac",
      ar: "يُرشّ بزيت الزيتون البكر المُعصر على البارد والسماق",
      cn: "淋上冷榨橄榄油与 Sumac",
    },
    price: "¥88",
  },
  {
    id: "arabic-coffee",
    name: {
      en: "Arabic Coffee",
      ar: "قهوة عربية",
      cn: "阿拉伯咖啡",
    },
    nameAr: "قهوة عربية",
    category: "Drinks",
    image: IMG.coffee1,
    description: {
      en: "Lightly roasted Qahwa infused with cardamom, saffron, and a hint of rose — poured from a traditional dallah into fenjan cups.",
      ar: "قهوة Qahwa محمّصة خفيفًا، مُعطَّرة بالهيل والزعفران ولمسة ورد — تُصبّ من الدلة التقليدية في فناجين صغيرة.",
      cn: "轻烘 Qahwa 咖啡，融入豆蔻、藏红花与玫瑰——从传统 Dallah 壶倒入 Fenjan 小杯。",
    },
    ingredients: {
      en: "Arabica beans · cardamom · saffron · rose water · dates",
      ar: "بن عربيكا · هيل · زعفران · ماء ورد · تمر",
      cn: "阿拉比卡豆 · 豆蔻 · 藏红花 · 玫瑰水 · 椰枣",
    },
    pairing: {
      en: "Served with fresh dates & a piece of halwa",
      ar: "تُقدَّم مع تمر طازج وقطعة حلاوة",
      cn: "搭配鲜椰枣与一块 Halwa 甜点",
    },
    price: "¥28",
  },
  {
    id: "shisha",
    name: {
      en: "Premium Shisha",
      ar: "شيشة فاخرة",
      cn: "精品水烟",
    },
    nameAr: "شيشة",
    category: "Shisha Experience",
    image: IMG.shisha1,
    description: {
      en: "Slow-burning premium molasses in signature flavors — mint, grape, double apple, or our house blend — prepared by master shisha artists.",
      ar: "معسل فاخر بطيء الاحتراق بنكهات مميزة — نعناع، عنب، تفاح مزدوج، أو خلطة البيت — يُحضَّر بأيدي أمهر خبراء الشيشة.",
      cn: "慢燃精品烟膏，招牌口味：薄荷、葡萄、双苹果或本店特调——由水烟大师亲手准备。",
    },
    ingredients: {
      en: "Premium molasses · natural coconut coal · fresh fruit bowl option",
      ar: "معسل فاخر · فحم جوز هند طبيعي · خيار وعاء فاكهة طازجة",
      cn: "精品烟膏 · 天然椰壳炭 · 可选鲜果碗",
    },
    pairing: {
      en: "Best with Arabic tea, fresh juice & an evening of conversation",
      ar: "أفضل مع الشاي العربي والعصير الطازج وأمسية من الأحاديث",
      cn: "最佳搭配阿拉伯茶、鲜榨果汁与一夜闲谈",
    },
    price: "¥88",
  },
];

// ---------------------------------------------------------------------
// Full Menu (filterable cards) — trilingual
// ---------------------------------------------------------------------
export type MenuItem = {
  id: string;
  name: LocalizedString;
  price: string;
  category: MenuCategory;
  image?: string;
  popular?: boolean;
  spicy?: boolean;
  vegetarian?: boolean;
  description: LocalizedString;
};

export type MenuCategory =
  | "Yemeni Main Dishes"
  | "Grills & Meat"
  | "Shawarma & Sandwiches"
  | "Mezze & Salads"
  | "Drinks"
  | "Shisha Experience";

// Categories use translation keys from i18n/translations.ts `menu.categories`
export const MENU_CATEGORY_IDS: (MenuCategory | "All")[] = [
  "All",
  "Yemeni Main Dishes",
  "Grills & Meat",
  "Shawarma & Sandwiches",
  "Mezze & Salads",
  "Drinks",
  "Shisha Experience",
];

export const MENU_ITEMS: MenuItem[] = [
  // Yemeni Main Dishes
  { id: "m1", name: { en: "Lamb Mandi", ar: "مندي اللحم", cn: "羊肉曼迪" }, price: "¥98", category: "Yemeni Main Dishes", image: IMG.mandi1, popular: true, description: { en: "Charcoal-smoked lamb over spiced basmati rice", ar: "لحم مدخّن بالفحم فوق أرز بسمتي مُتَبَّل", cn: "炭火烟熏羊肉配香料巴斯马蒂米" } },
  { id: "m2", name: { en: "Haneeth", ar: "حنيذ", cn: "哈尼丝" }, price: "¥118", category: "Yemeni Main Dishes", image: IMG.mandi2, popular: true, description: { en: "Slow-roasted marinated lamb, fall-off-the-bone", ar: "لحم مُتَبَّل مُشوى ببطء، يفصل عن العظم", cn: "慢烤腌制羊肉，脱骨即化" } },
  { id: "m3", name: { en: "Zurbian", ar: "زربيان", cn: "祖尔比安" }, price: "¥108", category: "Yemeni Main Dishes", image: IMG.mandi3, description: { en: "Layered saffron rice with lamb & caramelized onions", ar: "أرز زعفراني طبقات مع لحم وبصل مكرمل", cn: "藏红花分层米饭配羊肉与焦糖洋葱" } },
  { id: "m4", name: { en: "Fahsa", ar: "فحسة", cn: "法赫萨" }, price: "¥68", category: "Yemeni Main Dishes", spicy: true, description: { en: "Spiced beef stew with whipped fenugreek helba", ar: "مرق لحم بقري مُتَبَّل مع الحلبة المخفوقة", cn: "香料牛肉炖配打成泡沫的葫芦巴" } },
  { id: "m5", name: { en: "Saltah", ar: "سلتة", cn: "萨尔塔" }, price: "¥72", category: "Yemeni Main Dishes", spicy: true, popular: true, description: { en: "Yemeni national stew, served bubbling in a stone bowl", ar: "اليمني الوطني مرق، يُقدَّم يغلي في وعاء حجري", cn: "也门国菜，石碗中沸腾上桌" } },
  // Grills & Meat
  { id: "g1", name: { en: "SOCOTRA Mixed Grill", ar: "مشاوي سقطرى المشكّلة", cn: "混合烤肉拼盘" }, price: "¥158", category: "Grills & Meat", image: IMG.grill1, popular: true, description: { en: "Shish tawook, kofta, kebab & grilled chicken platter", ar: "شيش طاووق وكفتة وكباب ودجاج مشوي", cn: "Shish Tawook、Kofta、Kebab 与烤鸡拼盘" } },
  { id: "g2", name: { en: "Shish Tawook", ar: "شيش طاووق", cn: "蒜香烤鸡串" }, price: "¥78", category: "Grills & Meat", image: IMG.grill2, description: { en: "Marinated chicken skewers with garlic toum", ar: "أسياخ دجاج مُتَبَّلة مع ثوم Toum", cn: "腌制鸡肉串配蒜泥酱" } },
  { id: "g3", name: { en: "Lamb Kofta Kebab", ar: "كباب كفتة لحم", cn: "羊肉考夫塔" }, price: "¥88", category: "Grills & Meat", image: IMG.grill3, spicy: true, description: { en: "Hand-minced lamb kebab with herbs & spices", ar: "كفتة لحم مفروم يدويًا بالأعشاب والتوابل", cn: "手切羊肉丸配香草与香料" } },
  { id: "g4", name: { en: "Grilled Chicken Quarter", ar: "ربع دجاج مشوي", cn: "烤鸡四分之一" }, price: "¥68", category: "Grills & Meat", description: { en: "Char-grilled chicken with sumac & lemon", ar: "دجاج مشوي على الفحم بالسماق والليمون", cn: "炭烤鸡配 Sumac 与柠檬" } },
  // Shawarma & Sandwiches
  { id: "s1", name: { en: "Chicken Shawarma Wrap", ar: "شاورما دجاج (لفائف)", cn: "鸡肉沙瓦玛卷" }, price: "¥38", category: "Shawarma & Sandwiches", image: IMG.grill2, popular: true, description: { en: "Slow-spit chicken in saj bread with garlic sauce", ar: "دجاج مُشوى على سيخ بطيء في خبز الصاج مع صلصة الثوم", cn: "慢烤鸡肉配 Saj 饼与蒜泥酱" } },
  { id: "s2", name: { en: "Beef Shawarma Plate", ar: "شاورما لحم (طبق)", cn: "牛肉沙瓦玛盘" }, price: "¥58", category: "Shawarma & Sandwiches", image: IMG.grill1, description: { en: "Shaved beef with tahini, pickles & bread", ar: "لحم بقري مقطَّع مع الطحينة والمخللات والخبز", cn: "薄切牛肉配芝麻酱、腌菜与饼" } },
  { id: "s3", name: { en: "Falafel Wrap", ar: "فلافل (لفائف)", cn: "法拉费卷" }, price: "¥32", category: "Shawarma & Sandwiches", vegetarian: true, description: { en: "Crispy chickpea falafel with tahini & salad", ar: "فلافل الحمص المقرمشة مع الطحينة والسلطة", cn: "脆鹰嘴豆 Falafel 配芝麻酱与沙拉" } },
  // Mezze & Salads
  { id: "z1", name: { en: "Hummus Beiruti", ar: "حمص بيروتي", cn: "贝鲁特鹰嘴豆泥" }, price: "¥38", category: "Mezze & Salads", image: IMG.mezze1, vegetarian: true, popular: true, description: { en: "Creamy chickpea dip with olive oil & paprika", ar: "غموس حمص كريمي بزيت الزيتون والبابريكا", cn: "顺滑鹰嘴豆泥配橄榄油与红椒粉" } },
  { id: "z2", name: { en: "Royal Mezze Platter", ar: "طبق المازة الملكي", cn: "皇家前菜拼盘" }, price: "¥88", category: "Mezze & Salads", image: IMG.mezze2, vegetarian: true, description: { en: "Hummus, mutabbal, falafel, vine leaves & bread", ar: "حمص، متبل، فلافل، أوراق عنب وخبز", cn: "鹰嘴豆泥、Mutabbal、Falafel、葡萄叶与饼" } },
  { id: "z3", name: { en: "Falafel (6 pcs)", ar: "فلافل (6 قطع)", cn: "法拉费6粒" }, price: "¥42", category: "Mezze & Salads", image: IMG.mezze3, vegetarian: true, description: { en: "Crispy herbed chickpea fritters", ar: "فلافل حمص مقرمشة بالأعشاب", cn: "脆香草鹰嘴豆饼" } },
  { id: "z4", name: { en: "Fattoush Salad", ar: "سلطة فتوش", cn: "法图什沙拉" }, price: "¥48", category: "Mezze & Salads", image: IMG.salad1, vegetarian: true, description: { en: "Crisp greens, sumac & toasted khubz", ar: "خضار مقرمشة، سماق وخبز محمَّص", cn: "脆绿蔬菜、Sumac 与烤饼碎" } },
  { id: "z5", name: { en: "Tabbouleh", ar: "تبولة", cn: "塔布勒沙拉" }, price: "¥48", category: "Mezze & Salads", image: IMG.salad2, vegetarian: true, popular: true, description: { en: "Parsley, bulgur, mint & lemon", ar: "بقدونس، برغل، نعناع وليمون", cn: "欧芹、布格麦、薄荷与柠檬" } },
  { id: "z6", name: { en: "Arabic Salad", ar: "سلطة عربية", cn: "阿拉伯沙拉" }, price: "¥38", category: "Mezze & Salads", image: IMG.salad3, vegetarian: true, description: { en: "Cucumber, tomato, onion & fresh herbs", ar: "خيار، طماطم، بصل وأعشاب طازجة", cn: "黄瓜、番茄、洋葱与鲜香草" } },
  { id: "z7", name: { en: "Fresh Arabic Bread", ar: "خبز عربي طازج", cn: "阿拉伯烤饼" }, price: "¥12", category: "Mezze & Salads", image: IMG.bread1, vegetarian: true, description: { en: "Baked in-house daily, served warm", ar: "يُخبز في المطعم يوميًا، يُقدَّم دافئًا", cn: "每日店内现烤，温热供应" } },
  // Drinks
  { id: "d1", name: { en: "Arabic Coffee (Dallah)", ar: "قهوة عربية (دلة)", cn: "阿拉伯咖啡" }, price: "¥28", category: "Drinks", image: IMG.coffee1, popular: true, description: { en: "Cardamom & saffron Qahwa, served with dates", ar: "قهوة Qahwa بالهيل والزعفران، تُقدَّم مع التمر", cn: "豆蔻藏红花 Qahwa，搭配椰枣" } },
  { id: "d2", name: { en: "Moroccan Mint Tea", ar: "شاي بالنعناع المغربي", cn: "摩洛哥薄荷茶" }, price: "¥32", category: "Drinks", image: IMG.coffee2, popular: true, description: { en: "Gunpowder green tea with fresh mint, poured high", ar: "شاي أخضر Gunpowder مع نعناع طازج، يُصبّ من علوّ", cn: "珠茶配鲜薄荷，高处冲泡" } },
  { id: "d3", name: { en: "Fresh Pomegranate Juice", ar: "عصير رمان طازج", cn: "鲜榨石榴汁" }, price: "¥36", category: "Drinks", image: IMG.drinks1, vegetarian: true, description: { en: "Cold-pressed, no added sugar", ar: "معصور على البارد، بلا سكر مُضاف", cn: "冷压现榨，无添加糖" } },
  { id: "d4", name: { en: "Mojito (Virgin)", ar: "موهيتو (بدون كحول)", cn: "无酒精莫吉托" }, price: "¥42", category: "Drinks", image: IMG.drinks2, vegetarian: true, description: { en: "Lime, mint & soda — refreshing", ar: "ليمون، نعناع وصودا — مُنعش", cn: "青柠、薄荷与苏打——清爽" } },
  { id: "d5", name: { en: "Fresh Lemon Mint", ar: "ليمون بالنعناع الطازج", cn: "柠檬薄荷" }, price: "¥30", category: "Drinks", image: IMG.drinks3, vegetarian: true, description: { en: "Hand-squeezed lemon with crushed mint", ar: "ليمون معصور يدويًا مع نعناع مَهروس", cn: "手挤柠檬配碎薄荷" } },
  // Shisha
  { id: "h1", name: { en: "Premium Shisha (Single)", ar: "شيشة فاخرة (مفردة)", cn: "精品水烟（单份）" }, price: "¥88", category: "Shisha Experience", image: IMG.shisha1, popular: true, description: { en: "Mint, grape, double apple, or house blend", ar: "نعناع، عنب، تفاح مزدوج، أو خلطة البيت", cn: "薄荷、葡萄、双苹果或本店特调" } },
  { id: "h2", name: { en: "Fruit Bowl Shisha", ar: "شيشة وعاء الفاكهة", cn: "水果碗水烟" }, price: "¥128", category: "Shisha Experience", image: IMG.shisha2, description: { en: "Served in a fresh watermelon or pineapple bowl", ar: "تُقدَّم في وعاء بطيخ أو أناناس طازج", cn: "以鲜西瓜或菠萝碗盛载" } },
  { id: "h3", name: { en: "Shisha + Tea Combo", ar: "شيشة + شاي (طلب مشترك)", cn: "水烟茶饮套餐" }, price: "¥108", category: "Shisha Experience", image: IMG.shisha3, popular: true, description: { en: "Premium shisha with Arabic tea or coffee", ar: "شيشة فاخرة مع شاي أو قهوة عربية", cn: "精品水烟配阿拉伯茶或咖啡" } },
];

// ---------------------------------------------------------------------
// Special Offers — trilingual
// ---------------------------------------------------------------------
export type Offer = {
  id: string;
  title: LocalizedString;
  description: LocalizedString;
  badge: LocalizedString;
  price: string;
  image: string;
  tone: "gold" | "red" | "amber";
};

export const OFFERS: Offer[] = [
  {
    id: "student",
    title: {
      en: "Student Privilege",
      ar: "امتياز الطلاب",
      cn: "学生专属优惠",
    },
    description: {
      en: "Show your student ID and enjoy 15% off all main dishes & shisha, every weekday afternoon. A warm corner for study breaks, conversations, and great food.",
      ar: "اعرض بطاقتك الجامعية واحصل على خصم 15% على جميع الأطباق الرئيسية والشيشة، كل ظهيرة أيام الأسبوع. ركن دافئ لاستراحات الدراسة والأحاديث والطعام الرائع.",
      cn: "出示学生证，工作日下午全场主菜与水烟享 85 折。一个温暖角落，为课间小憩、闲谈与美食而生。",
    },
    badge: { en: "STUDENTS", ar: "طلاب", cn: "学生" },
    price: "15% OFF",
    image: IMG.interior2,
    tone: "gold",
  },
  {
    id: "family",
    title: {
      en: "Family Feast Package",
      ar: "باقة الوليمة العائلية",
      cn: "家庭盛宴套餐",
    },
    description: {
      en: "A complete spread for 4–6 guests: Mandi or Haneeth, mezze platter, salads, drinks, and Arabic bread. Perfect for weekend family gatherings and celebrations.",
      ar: "مائدة كاملة لـ 4–6 ضيوف: مندي أو حنيذ، طبق مازة، سلطات، مشروبات، وخبز عربي. مثالي لاجتماعات العائلة الأسبوعية والاحتفالات.",
      cn: "4–6 人完整盛宴：Mandi 或 Haneeth、前菜拼盘、沙拉、饮品与阿拉伯烤饼。周末家庭聚会与庆典首选。",
    },
    badge: { en: "FAMILY", ar: "عائلة", cn: "家庭" },
    price: "¥398",
    image: IMG.family1,
    tone: "red",
  },
  {
    id: "shisha",
    title: {
      en: "Shisha Evening Bundle",
      ar: "باقة أمسية الشيشة",
      cn: "水烟夜场套餐",
    },
    description: {
      en: "Premium shisha + 2 drinks + 1 mezze platter. The ideal evening ritual — slow shisha, warm tea, and the rhythm of Arabian music in the background.",
      ar: "شيشة فاخرة + 2 مشروب + 1 طبق مازة. طقس أمسية مثالي — شيشة بطيئة، شاي دافئ، وإيقاع الموسيقى العربية في الخلفية.",
      cn: "精品水烟 + 2 杯饮品 + 1 份前菜拼盘。理想夜晚仪式——慢水烟、暖茶，与背景的阿拉伯音乐节奏。",
    },
    badge: { en: "EVENING", ar: "مساء", cn: "夜间" },
    price: "¥188",
    image: IMG.shisha1,
    tone: "amber",
  },
  {
    id: "seasonal",
    title: {
      en: "Seasonal Mandi Festival",
      ar: "مهرجان المندي الموسمي",
      cn: "曼迪季节盛宴",
    },
    description: {
      en: "Limited-time-only festive Mandi menu featuring regional recipes from Hadhramaut, Aden, and Sana'a. Available only during festival season — book ahead.",
      ar: "قائمة مندي احتفالية لفترة محدودة فقط، بوصفات إقليمية من حضرموت وعدن وصنعاء. متاحة فقط خلال موسم المهرجان — احجز مسبقًا.",
      cn: "限时节日 Mandi 菜单，呈现哈德拉毛、亚丁与萨那的地域食谱。仅节日期间供应——请提前预订。",
    },
    badge: { en: "LIMITED", ar: "محدود", cn: "限量" },
    price: "SEASONAL",
    image: IMG.mandi1,
    tone: "gold",
  },
];

// ---------------------------------------------------------------------
// Customer Stories — trilingual
// ---------------------------------------------------------------------
export type Testimonial = {
  id: string;
  name: LocalizedString;
  role: LocalizedString;
  quote: LocalizedString;
  rating: number;
  avatar: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t1",
    name: { en: "Ahmed Al-Rashid", ar: "أحمد الراشد", cn: "艾哈迈德" },
    role: {
      en: "Yemeni Expat · Regular Guest",
      ar: "مغترب يمني · ضيف دائم",
      cn: "也门侨民 · 常客",
    },
    quote: {
      en: "As a Yemeni living in Tianjin, finding SOCOTRA felt like coming home. The Mandi tastes exactly like my grandmother's — the smoke, the spice, the warmth. This is more than a restaurant, it is family.",
      ar: "كيميني أعيش في تيانجين، العثور على سقطرى كان كالعودة إلى البيت. المندي طعمه تمامًا كمندي جدتي — الدخان، التوابل، الدفء. هذا أكثر من مطعم، هذا عائلة.",
      cn: "作为生活在天津的也门人，找到 SOCOTRA 像回到家里。Mandi 的味道就像祖母做的——烟、香料、温暖。这不只是餐厅，这是家。",
    },
    rating: 5,
    avatar: "أ",
  },
  {
    id: "t2",
    name: { en: "Li Wei", ar: "لي وي", cn: "李威" },
    role: {
      en: "Food Blogger · Tianjin",
      ar: "مدوّن طعام · تيانجين",
      cn: "天津美食博主",
    },
    quote: {
      en: "I have reviewed over 200 restaurants in Tianjin, and SOCOTRA stands in a league of its own. The cinematic plating, the deep flavors of the Haneeth, the soft glow of the dining room — every detail whispers luxury without ever feeling cold.",
      ar: "نشرتُ تقييمات لأكثر من 200 مطعم في تيانجين، وسقطرى في فئة منفردة. التقديم السينمائي، نكهات الحنيذ العميقة، توهّج الصالة الناعم — كل تفصيل يهمس بالفخامة دون أن يشعر بالبرودة.",
      cn: "我在天津评测过 200+ 家餐厅，SOCOTRA 独树一帜。电影感摆盘、Haneeth 的深沉风味、餐厅的柔光——每个细节都在低语奢华，却从不冷漠。",
    },
    rating: 5,
    avatar: "李",
  },
  {
    id: "t3",
    name: { en: "Sara Mohammed", ar: "سارة محمد", cn: "萨拉" },
    role: {
      en: "University Student · Nankai",
      ar: "طالبة جامعية · نانكاي",
      cn: "南开大学学生",
    },
    quote: {
      en: "My weekly ritual: shisha evening bundle with friends. The student discount makes it affordable, the staff treat us like family, and the mint tea is the best in the city. I bring every visiting friend here.",
      ar: "طقسي الأسبوعي: باقة أمسية الشيشة مع الأصدقاء. خصم الطلاب يجعلها ميسورة، الطاقم يعاملنا كالعائلة، وشاي النعناع أفضل في المدينة. أحضر كل صديق يزورني إلى هنا.",
      cn: "每周仪式：和朋友的水烟夜套餐。学生折扣负担得起，员工视我们如家人，薄荷茶是全城最佳。每位来访的朋友我都会带到这里。",
    },
    rating: 5,
    avatar: "س",
  },
  {
    id: "t4",
    name: { en: "Zhang Yu", ar: "تشانغ يو", cn: "张宇" },
    role: {
      en: "Business Host · Tianjin",
      ar: "مُضيف أعمال · تيانجين",
      cn: "天津商务接待",
    },
    quote: {
      en: "I host Middle Eastern clients here regularly. The private atmosphere, the authentic flavors, and the respectful service make every business dinner effortless. SOCOTRA has become my secret weapon.",
      ar: "أستقبل عملاء من الشرق الأوسط هنا بانتظام. الأجواء الخاصة، النكهات الأصيلة، والخدمة المحترمة تجعل كل عشاء عمل بلا عناء. أصبحت سقطرى سلاحي السرّي.",
      cn: "我常在此接待中东客户。私密氛围、正宗风味与得体服务让每场商务晚宴轻松自如。SOCOTRA 已成为我的秘密武器。",
    },
    rating: 5,
    avatar: "张",
  },
  {
    id: "t5",
    name: { en: "Omar Hassan", ar: "عمر حسن", cn: "奥马尔" },
    role: {
      en: "Arab Community Member",
      ar: "عضو الجالية العربية",
      cn: "阿拉伯社区成员",
    },
    quote: {
      en: "When the Arab community in Tianjin gathers, we gather at SOCOTRA. The Arabic coffee is poured the right way, the bread is baked fresh, and the shisha artists remember your flavor. This is our living room away from home.",
      ar: "عندما تجتمع الجالية العربية في تيانجين، نجتمع في سقطرى. القهوة العربية تُصبّ بالطريقة الصحيحة، الخبز يُخبز طازجًا، وخبراء الشيشة يتذكَّرون نكهتك. هذه غرفة جلوسنا بعيدًا عن البيت.",
      cn: "天津的阿拉伯社区聚会，就在 SOCOTRA。阿拉伯咖啡按传统方式冲泡，面包现烤，水烟师记得你的口味。这是离家之外的客厅。",
    },
    rating: 5,
    avatar: "ع",
  },
];

// ---------------------------------------------------------------------
// Dining Experience moments — trilingual
// ---------------------------------------------------------------------
export const DINING_MOMENTS: {
  title: LocalizedString;
  image: string;
  description: LocalizedString;
}[] = [
  {
    title: { en: "Family Seating", ar: "جلسات عائلية", cn: "家庭聚餐" },
    image: IMG.family1,
    description: {
      en: "Spacious corner booths and large majlis-style seating designed for families and groups to gather, share, and celebrate.",
      ar: "زوايا واسعة وجلسات مجلس كبيرة مصمّمة للعائلات والمجموعات للاجتماع والمشاركة والاحتفال.",
      cn: "宽敞的角落卡座与大型 Majlis 风格坐席，专为家庭与团体聚会、分享、庆祝而设。",
    },
  },
  {
    title: { en: "Arabic Tea Ritual", ar: "طقس الشاي العربي", cn: "阿拉伯茶艺" },
    image: IMG.coffee2,
    description: {
      en: "Watch our tea masters pour Moroccan mint tea from height, frothing the surface and unlocking aroma — a daily ceremony.",
      ar: "شاهد خبراء الشاي يصبّون الشاي بالنعناع المغربي من علٍ، مُكوّنين رغوة على السطح ومُطلقين العطر — طقس يومي.",
      cn: "欣赏茶艺师高处冲泡摩洛哥薄荷茶，激起泡沫、释放香气——每日仪式。",
    },
  },
  {
    title: { en: "Evening Shisha Lounge", ar: "صالة الشيشة المسائية", cn: "夜间水烟酒廊" },
    image: IMG.shisha1,
    description: {
      en: "As night falls, our lounge transforms into a warm sanctuary of low light, slow shisha, and the quiet hum of conversation.",
      ar: "عندما يحل الليل، تتحوّل صالتنا إلى ملاذ دافئ بإضاءة خافتة، وشيشة بطيئة، وهدير هادئ من الأحاديث.",
      cn: "夜幕降临，酒廊化为柔光、慢水烟与轻语低喃的温暖避风港。",
    },
  },
  {
    title: { en: "Authentic Interior", ar: "ديكور أصيل", cn: "纯正内饰" },
    image: IMG.interior4,
    description: {
      en: "Hand-carved Arabian woodwork, brass lanterns, deep ochre textiles, and the soft glow of candlelight on every table.",
      ar: "نقوش خشبية عربية منحوتة يدويًا، فوانيس نحاسية، أقمشة أوكر عميقة، ولمعان ناعم للشموع على كل طاولة.",
      cn: "手工阿拉伯木雕、黄铜灯笼、深赭织物，每桌烛光柔和闪烁。",
    },
  },
];
