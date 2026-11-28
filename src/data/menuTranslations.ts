export type MenuLanguage = "en" | "fr" | "ar" | "es" | "pt" | "de" | "it" | "nl" | "zh" | "ru";

export const menuLanguages: { code: MenuLanguage; label: string; native: string; dir?: "rtl" }[] = [
  { code: "en", label: "English", native: "English" },
  { code: "fr", label: "French", native: "Français" },
  { code: "ar", label: "Arabic", native: "العربية", dir: "rtl" },
  { code: "es", label: "Spanish", native: "Español" },
  { code: "pt", label: "Portuguese", native: "Português" },
  { code: "de", label: "German", native: "Deutsch" },
  { code: "it", label: "Italian", native: "Italiano" },
  { code: "nl", label: "Dutch", native: "Nederlands" },
  { code: "zh", label: "Chinese", native: "中文" },
  { code: "ru", label: "Russian", native: "Русский" },
];

export type LocalizedDish = { name: string; description: string };
export type MenuTranslation = {
  title: string;
  subtitle: string;
  chooseLanguage: string;
  changeLanguage: string;
  categoryAll: string;
  priceLabel: string;
  categories: Record<string, string>;
  dishes: Record<string, LocalizedDish>;
};

const english: MenuTranslation = {
  title: "Darboe's Digital Menu",
  subtitle: "Choose your language to explore our dishes. Prices are in Gambian Dalasi (GMD).",
  chooseLanguage: "Please select your language",
  changeLanguage: "Change language",
  categoryAll: "All dishes",
  priceLabel: "Price",
  categories: { "Gambian Signatures": "Gambian Signatures", "Sizzling Iron Plates": "Sizzling Iron Plates", "Fresh Seafood": "Fresh Seafood", "European Classics": "European Classics", "Drinks & Cocktails": "Drinks & Cocktails" },
  dishes: {
    "chicken-yassa": { name: "Boss Darboe's Chicken Yassa", description: "Char-grilled chicken with slow-cooked onion, lemon and mustard. A house favourite." },
    "beef-benachin": { name: "Traditional Beef Benachin", description: "One-pot Gambian rice with tender beef, garden vegetables and fragrant spices." },
    "groundnut-domoda": { name: "Creamy Groundnut Domoda", description: "A comforting peanut stew simmered with vegetables and served with rice." },
    "king-prawn-yassa": { name: "King Prawn Yassa", description: "Succulent king prawns in our bright, tangy onion and lemon Yassa sauce." },
    "fillet-steak": { name: "Sizzling Fillet Steak on Hot Iron Plate", description: "Prime fillet, seasoned and served sizzling straight from the grill." },
    "mixed-grill": { name: "Sizzling Mixed Grill Platter", description: "A generous selection of grilled favourites, served hot for sharing." },
    butterfish: { name: "Whole Grilled Atlantic Butterfish", description: "Fresh whole butterfish, grilled with herbs and a squeeze of lemon." },
    "jumbo-prawns": { name: "Garlic Butter Jumbo Prawns", description: "Jumbo prawns tossed in garlic butter with a hint of coastal spice." },
    sirloin: { name: "Peppercorn Sirloin Steak", description: "Grilled sirloin finished with a rich, gently peppery sauce." },
    "sunset-cocktail": { name: "Senegambia Sunset Cocktail", description: "A vibrant house cocktail inspired by warm evenings on the Strip." },
    julbrew: { name: "Ice-Cold JulBrew", description: "A chilled local lager, perfect with a sizzling plate." },
  },
};

const translations: Record<Exclude<MenuLanguage, "en">, MenuTranslation> = {
  fr: {
    title: "Menu numérique de Darboe's", subtitle: "Choisissez votre langue pour découvrir nos plats. Prix en dalasis gambiennes (GMD).", chooseLanguage: "Veuillez choisir votre langue", changeLanguage: "Changer de langue", categoryAll: "Tous les plats", priceLabel: "Prix",
    categories: { "Gambian Signatures": "Spécialités gambiennes", "Sizzling Iron Plates": "Grillades sur plaque chaude", "Fresh Seafood": "Fruits de mer frais", "European Classics": "Classiques européens", "Drinks & Cocktails": "Boissons et cocktails" },
    dishes: {
      "chicken-yassa": { name: "Yassa au poulet du Chef Darboe", description: "Poulet grillé au charbon, accompagné d'oignons mijotés, de citron et de moutarde. Une spécialité maison." },
      "beef-benachin": { name: "Benachin traditionnel au bœuf", description: "Riz gambien cuit en un seul plat avec du bœuf tendre, des légumes frais et des épices parfumées." },
      "groundnut-domoda": { name: "Domoda crémeux aux arachides", description: "Ragoût réconfortant aux arachides, mijoté avec des légumes et servi avec du riz." },
      "king-prawn-yassa": { name: "Yassa aux gambas", description: "Gambas juteuses dans notre sauce Yassa acidulée à l'oignon et au citron." },
      "fillet-steak": { name: "Filet de bœuf grésillant sur plaque chaude", description: "Filet de premier choix, assaisonné et servi grésillant dès la sortie du grill." },
      "mixed-grill": { name: "Grillade mixte grésillante", description: "Une généreuse sélection de grillades favorites, servie chaude à partager." },
      butterfish: { name: "Poisson beurre de l'Atlantique entier grillé", description: "Poisson beurre entier et frais, grillé aux herbes avec un filet de citron." },
      "jumbo-prawns": { name: "Grosses gambas au beurre à l'ail", description: "Grosses gambas enrobées de beurre à l'ail et relevées d'une touche d'épices côtières." },
      sirloin: { name: "Faux-filet sauce au poivre", description: "Faux-filet grillé accompagné d'une sauce riche et légèrement poivrée." },
      "sunset-cocktail": { name: "Cocktail coucher de soleil de Senegambia", description: "Un cocktail maison coloré inspiré des douces soirées du Strip." },
      julbrew: { name: "JulBrew bien fraîche", description: "Une bière blonde locale bien fraîche, parfaite avec un plat grésillant." },
    },
  },
  ar: {
    title: "قائمة داربو الرقمية", subtitle: "اختر لغتك لاستكشاف أطباقنا. الأسعار بالدالاسي الغامبي (GMD).", chooseLanguage: "يرجى اختيار لغتك", changeLanguage: "تغيير اللغة", categoryAll: "جميع الأطباق", priceLabel: "السعر",
    categories: { "Gambian Signatures": "أطباق غامبية مميزة", "Sizzling Iron Plates": "أطباق على صفيحة ساخنة", "Fresh Seafood": "مأكولات بحرية طازجة", "European Classics": "أطباق أوروبية كلاسيكية", "Drinks & Cocktails": "مشروبات وكوكتيلات" },
    dishes: {
      "chicken-yassa": { name: "ياسا الدجاج من الشيف داربو", description: "دجاج مشوي على الفحم مع البصل المطهو ببطء والليمون والخردل. من أطباقنا المميزة." },
      "beef-benachin": { name: "بناشين غامبي تقليدي باللحم البقري", description: "أرز غامبي يُطهى في قدر واحد مع لحم بقري طري وخضروات طازجة وتوابل عطرية." },
      "groundnut-domoda": { name: "دومودا كريمية بالفول السوداني", description: "يخنة دافئة بالفول السوداني والخضروات، تُطهى على نار هادئة وتُقدم مع الأرز." },
      "king-prawn-yassa": { name: "ياسا بالروبيان الملكي", description: "روبيان ملكي طري مع صلصة ياسا المنعشة بالبصل والليمون." },
      "fillet-steak": { name: "فيليه بقري على صفيحة حديد ساخنة", description: "فيليه ممتاز متبل ويُقدم ساخنًا ومُصدرًا للصوت مباشرة من المشواة." },
      "mixed-grill": { name: "طبق مشاوي مشكلة ساخن", description: "تشكيلة وفيرة من المشاوي المفضلة، تُقدم ساخنة للمشاركة." },
      butterfish: { name: "سمك زبدة أطلسي كامل مشوي", description: "سمكة زبدة أطلسية كاملة وطازجة، مشوية بالأعشاب مع الليمون." },
      "jumbo-prawns": { name: "روبيان جامبو بزبدة الثوم", description: "روبيان جامبو مغطى بزبدة الثوم ولمسة من توابل الساحل." },
      sirloin: { name: "ستيك سيرليون بصلصة الفلفل", description: "ستيك سيرليون مشوي مع صلصة غنية بنكهة الفلفل الخفيفة." },
      "sunset-cocktail": { name: "كوكتيل غروب الشمس في سينيغامبيا", description: "كوكتيل منزلي زاهي مستوحى من أمسيات شارع سينيغامبيا الدافئة." },
      julbrew: { name: "جول برو باردة مثلجة", description: "بيرة محلية باردة، مثالية مع طبق مشوي ساخن." },
    },
  },
  es: {
    title: "Menú digital de Darboe's", subtitle: "Elige tu idioma para descubrir nuestros platos. Precios en dalasis gambianos (GMD).", chooseLanguage: "Selecciona tu idioma", changeLanguage: "Cambiar idioma", categoryAll: "Todos los platos", priceLabel: "Precio",
    categories: { "Gambian Signatures": "Especialidades gambianas", "Sizzling Iron Plates": "Platos a la plancha caliente", "Fresh Seafood": "Mariscos frescos", "European Classics": "Clásicos europeos", "Drinks & Cocktails": "Bebidas y cócteles" },
    dishes: {
      "chicken-yassa": { name: "Yassa de pollo del chef Darboe", description: "Pollo a la brasa con cebolla cocinada lentamente, limón y mostaza. Un favorito de la casa." },
      "beef-benachin": { name: "Benachin tradicional de ternera", description: "Arroz gambiano de una sola olla con ternera tierna, verduras frescas y especias aromáticas." },
      "groundnut-domoda": { name: "Domoda cremosa de cacahuete", description: "Guiso reconfortante de cacahuete y verduras, cocinado a fuego lento y servido con arroz." },
      "king-prawn-yassa": { name: "Yassa de langostinos", description: "Jugosos langostinos en nuestra salsa Yassa de cebolla y limón, fresca y ligeramente ácida." },
      "fillet-steak": { name: "Solomillo chisporroteante en placa caliente", description: "Solomillo selecto, sazonado y servido chisporroteante directamente de la parrilla." },
      "mixed-grill": { name: "Parrillada mixta chisporroteante", description: "Una generosa selección de carnes a la parrilla, servida caliente para compartir." },
      butterfish: { name: "Pez mantequilla atlántico entero a la parrilla", description: "Pez mantequilla atlántico entero y fresco, asado con hierbas y limón." },
      "jumbo-prawns": { name: "Langostinos gigantes con mantequilla de ajo", description: "Langostinos grandes salteados en mantequilla de ajo con un toque de especias costeras." },
      sirloin: { name: "Entrecot con salsa de pimienta", description: "Entrecot a la parrilla terminado con una salsa rica y suavemente picante." },
      "sunset-cocktail": { name: "Cóctel atardecer de Senegambia", description: "Un colorido cóctel de la casa inspirado en las cálidas noches del Strip." },
      julbrew: { name: "JulBrew bien fría", description: "Cerveza lager local bien fría, ideal con un plato a la parrilla." },
    },
  },
  pt: {
    title: "Menu digital do Darboe's", subtitle: "Escolha o seu idioma para conhecer os nossos pratos. Preços em dalasi gambianos (GMD).", chooseLanguage: "Escolha o seu idioma", changeLanguage: "Mudar idioma", categoryAll: "Todos os pratos", priceLabel: "Preço",
    categories: { "Gambian Signatures": "Especialidades gambianas", "Sizzling Iron Plates": "Grelhados na chapa quente", "Fresh Seafood": "Marisco fresco", "European Classics": "Clássicos europeus", "Drinks & Cocktails": "Bebidas e cocktails" },
    dishes: {
      "chicken-yassa": { name: "Yassa de frango do Chef Darboe", description: "Frango grelhado no carvão com cebola cozinhada lentamente, limão e mostarda. Um favorito da casa." },
      "beef-benachin": { name: "Benachin tradicional de carne", description: "Arroz gambiano preparado numa só panela com carne tenra, legumes frescos e especiarias aromáticas." },
      "groundnut-domoda": { name: "Domoda cremosa de amendoim", description: "Ensopado reconfortante de amendoim e legumes, cozinhado lentamente e servido com arroz." },
      "king-prawn-yassa": { name: "Yassa de camarão tigre", description: "Camarões tigre suculentos no nosso molho Yassa de cebola e limão, fresco e cítrico." },
      "fillet-steak": { name: "Filé grelhado na chapa quente", description: "Filé de primeira qualidade, temperado e servido a chiar diretamente da grelha." },
      "mixed-grill": { name: "Grelhado misto na chapa", description: "Uma generosa seleção de grelhados favoritos, servida quente para partilhar." },
      butterfish: { name: "Peixe-manteiga do Atlântico inteiro grelhado", description: "Peixe-manteiga inteiro e fresco, grelhado com ervas e limão." },
      "jumbo-prawns": { name: "Camarões grandes na manteiga de alho", description: "Camarões grandes envolvidos em manteiga de alho com um toque de especiarias costeiras." },
      sirloin: { name: "Bife do lombo com molho de pimenta", description: "Bife do lombo grelhado, acompanhado de um molho rico e suavemente apimentado." },
      "sunset-cocktail": { name: "Cocktail pôr do sol de Senegâmbia", description: "Um cocktail colorido da casa inspirado nas noites quentes da avenida." },
      julbrew: { name: "JulBrew bem gelada", description: "Cerveja lager local bem fresca, perfeita com um prato grelhado." },
    },
  },
  de: {
    title: "Digitale Speisekarte von Darboe's", subtitle: "Wählen Sie Ihre Sprache und entdecken Sie unsere Gerichte. Preise in Gambischen Dalasi (GMD).", chooseLanguage: "Bitte wählen Sie Ihre Sprache", changeLanguage: "Sprache ändern", categoryAll: "Alle Gerichte", priceLabel: "Preis",
    categories: { "Gambian Signatures": "Gambische Spezialitäten", "Sizzling Iron Plates": "Heiße Grillplatten", "Fresh Seafood": "Frischer Fisch & Meeresfrüchte", "European Classics": "Europäische Klassiker", "Drinks & Cocktails": "Getränke & Cocktails" },
    dishes: {
      "chicken-yassa": { name: "Boss Darboes Hähnchen-Yassa", description: "Holzkohle-gegrilltes Hähnchen mit langsam geschmorten Zwiebeln, Zitrone und Senf. Ein Hausfavorit." },
      "beef-benachin": { name: "Traditionelles Benachin mit Rind", description: "Gambischer Eintopf-Reis mit zartem Rindfleisch, frischem Gemüse und duftenden Gewürzen." },
      "groundnut-domoda": { name: "Cremiges Erdnuss-Domoda", description: "Wärmender Erdnusseintopf mit Gemüse, langsam gekocht und mit Reis serviert." },
      "king-prawn-yassa": { name: "Yassa mit Riesengarnelen", description: "Saftige Riesengarnelen in unserer frischen, zitronigen Zwiebel-Yassa-Sauce." },
      "fillet-steak": { name: "Filetsteak auf heißer Eisenplatte", description: "Erstklassiges Filet, gewürzt und direkt vom Grill brutzelnd serviert." },
      "mixed-grill": { name: "Sizzlende gemischte Grillplatte", description: "Eine großzügige Auswahl beliebter Grillspezialitäten, heiß zum Teilen serviert." },
      butterfish: { name: "Ganzer gegrillter Atlantischer Butterfisch", description: "Frischer ganzer Butterfisch, mit Kräutern gegrillt und mit Zitrone serviert." },
      "jumbo-prawns": { name: "Riesengarnelen in Knoblauchbutter", description: "Riesengarnelen in Knoblauchbutter mit einer Prise Küstengewürz." },
      sirloin: { name: "Rumpsteak mit Pfeffersauce", description: "Gegrilltes Rumpsteak mit einer kräftigen, mild pfeffrigen Sauce." },
      "sunset-cocktail": { name: "Senegambia-Sonnenuntergangs-Cocktail", description: "Ein farbenfroher Hauscocktail, inspiriert von warmen Abenden auf dem Strip." },
      julbrew: { name: "Eiskaltes JulBrew", description: "Ein gut gekühltes lokales Lagerbier, perfekt zu einem heißen Grillgericht." },
    },
  },
  it: {
    title: "Menu digitale di Darboe's", subtitle: "Scegli la lingua per scoprire i nostri piatti. Prezzi in dalasi gambiani (GMD).", chooseLanguage: "Seleziona la lingua", changeLanguage: "Cambia lingua", categoryAll: "Tutti i piatti", priceLabel: "Prezzo",
    categories: { "Gambian Signatures": "Specialità gambiane", "Sizzling Iron Plates": "Piatti sfrigolanti alla piastra", "Fresh Seafood": "Frutti di mare freschi", "European Classics": "Classici europei", "Drinks & Cocktails": "Bevande e cocktail" },
    dishes: {
      "chicken-yassa": { name: "Yassa di pollo dello chef Darboe", description: "Pollo alla griglia a carbone con cipolle stufate lentamente, limone e senape. Un favorito della casa." },
      "beef-benachin": { name: "Benachin tradizionale di manzo", description: "Riso gambiano cotto in un'unica pentola con manzo tenero, verdure fresche e spezie profumate." },
      "groundnut-domoda": { name: "Domoda cremosa alle arachidi", description: "Confortante stufato di arachidi e verdure, cotto lentamente e servito con riso." },
      "king-prawn-yassa": { name: "Yassa di gamberoni", description: "Succulenti gamberoni nella nostra salsa Yassa fresca e agrumata con cipolla e limone." },
      "fillet-steak": { name: "Filetto sfrigolante su piastra calda", description: "Filetto pregiato, condito e servito sfrigolante appena tolto dalla griglia." },
      "mixed-grill": { name: "Grigliata mista sfrigolante", description: "Una generosa selezione di specialità alla griglia, servite calde da condividere." },
      butterfish: { name: "Pesce burro atlantico intero alla griglia", description: "Pesce burro atlantico intero e fresco, grigliato con erbe e limone." },
      "jumbo-prawns": { name: "Gamberoni al burro all'aglio", description: "Gamberoni avvolti nel burro all'aglio con un tocco di spezie costiere." },
      sirloin: { name: "Controfiletto al pepe", description: "Controfiletto alla griglia completato con una salsa ricca e delicatamente pepata." },
      "sunset-cocktail": { name: "Cocktail tramonto del Senegambia", description: "Un vivace cocktail della casa ispirato alle calde serate dello Strip." },
      julbrew: { name: "JulBrew ghiacciata", description: "Una birra lager locale ben fredda, perfetta con un piatto alla griglia." },
    },
  },
  nl: {
    title: "Digitaal menu van Darboe's", subtitle: "Kies je taal en ontdek onze gerechten. Prijzen in Gambiaanse dalasi (GMD).", chooseLanguage: "Selecteer je taal", changeLanguage: "Taal wijzigen", categoryAll: "Alle gerechten", priceLabel: "Prijs",
    categories: { "Gambian Signatures": "Gambiaanse specialiteiten", "Sizzling Iron Plates": "Sissende grillplaten", "Fresh Seafood": "Verse zeevruchten", "European Classics": "Europese klassiekers", "Drinks & Cocktails": "Drankjes & cocktails" },
    dishes: {
      "chicken-yassa": { name: "Boss Darboe's kip-yassa", description: "Op houtskool gegrilde kip met langzaam gestoofde ui, citroen en mosterd. Een favoriet van het huis." },
      "beef-benachin": { name: "Traditionele benachin met rundvlees", description: "Gambiaanse rijst uit één pot met mals rundvlees, verse groenten en geurige kruiden." },
      "groundnut-domoda": { name: "Romige pindadomoda", description: "Een verwarmende pindastoof met groenten, langzaam gekookt en geserveerd met rijst." },
      "king-prawn-yassa": { name: "Yassa met grote garnalen", description: "Sappige grote garnalen in onze frisse, zure yassasaus met ui en citroen." },
      "fillet-steak": { name: "Sissende ossenhaas op hete ijzeren plaat", description: "Malse ossenhaas, gekruid en sissend rechtstreeks van de grill geserveerd." },
      "mixed-grill": { name: "Sissende mixed grill", description: "Een royale selectie gegrilde favorieten, heet geserveerd om te delen." },
      butterfish: { name: "Hele gegrilde Atlantische botervis", description: "Verse hele botervis, gegrild met kruiden en een scheutje citroen." },
      "jumbo-prawns": { name: "Reuzengarnalen in knoflookboter", description: "Reuzengarnalen in knoflookboter met een vleugje kustkruiden." },
      sirloin: { name: "Entrecote met pepersaus", description: "Gegrilde entrecote met een rijke, licht pittige pepersaus." },
      "sunset-cocktail": { name: "Senegambia Sunset-cocktail", description: "Een kleurrijke huiscocktail, geïnspireerd op warme avonden aan de Strip." },
      julbrew: { name: "IJskoude JulBrew", description: "Een ijskoud lokaal lagerbier, heerlijk bij een sissend grillgerecht." },
    },
  },
  zh: {
    title: "Darboe's 数字菜单", subtitle: "请选择语言，浏览我们的菜品。价格以冈比亚达拉西（GMD）计。", chooseLanguage: "请选择您的语言", changeLanguage: "更改语言", categoryAll: "全部菜品", priceLabel: "价格",
    categories: { "Gambian Signatures": "冈比亚特色菜", "Sizzling Iron Plates": "铁板烧", "Fresh Seafood": "新鲜海鲜", "European Classics": "欧洲经典菜", "Drinks & Cocktails": "饮品与鸡尾酒" },
    dishes: {
      "chicken-yassa": { name: "Darboe 招牌洋葱柠檬鸡", description: "炭烤鸡肉配慢炖洋葱、柠檬和芥末，是本店的人气菜品。" },
      "beef-benachin": { name: "传统冈比亚牛肉本纳钦饭", description: "一锅烹制的冈比亚米饭，搭配嫩牛肉、新鲜蔬菜和香料。" },
      "groundnut-domoda": { name: "浓郁花生多莫达炖菜", description: "暖心的花生蔬菜炖菜，慢火炖煮，配米饭享用。" },
      "king-prawn-yassa": { name: "洋葱柠檬酱大虾", description: "鲜嫩大虾配清新酸香的洋葱柠檬亚萨酱。" },
      "fillet-steak": { name: "滚烫铁板菲力牛排", description: "优质菲力牛排调味后从烤架取下，趁热滋滋上桌。" },
      "mixed-grill": { name: "滋滋作响的铁板混合烧烤拼盘", description: "精选多种烧烤美味，热腾腾上桌，适合分享。" },
      butterfish: { name: "整条香草烤大西洋油鱼", description: "新鲜整条大西洋油鱼配香草烤制，并佐以柠檬。" },
      "jumbo-prawns": { name: "蒜香黄油大虾", description: "大虾裹上蒜香黄油，并加入少许海岸风味香料。" },
      sirloin: { name: "黑胡椒西冷牛排", description: "烤西冷牛排搭配浓郁微辣的黑胡椒酱。" },
      "sunset-cocktail": { name: "塞内冈比亚日落鸡尾酒", description: "灵感来自塞内冈比亚大道温暖夜晚的缤纷特调鸡尾酒。" },
      julbrew: { name: "冰镇 JulBrew 啤酒", description: "冰爽的本地拉格啤酒，搭配铁板烧烤菜肴非常合适。" },
    },
  },
  ru: {
    title: "Цифровое меню Darboe's", subtitle: "Выберите язык и познакомьтесь с нашими блюдами. Цены указаны в гамбийских даласи (GMD).", chooseLanguage: "Пожалуйста, выберите язык", changeLanguage: "Изменить язык", categoryAll: "Все блюда", priceLabel: "Цена",
    categories: { "Gambian Signatures": "Гамбийские блюда", "Sizzling Iron Plates": "Блюда на раскалённой плите", "Fresh Seafood": "Свежие морепродукты", "European Classics": "Европейская классика", "Drinks & Cocktails": "Напитки и коктейли" },
    dishes: {
      "chicken-yassa": { name: "Курица Ясса от шефа Дарбо", description: "Курица на углях с томлёным луком, лимоном и горчицей. Фирменное блюдо ресторана." },
      "beef-benachin": { name: "Традиционный беначин с говядиной", description: "Гамбийский рис, приготовленный в одной кастрюле с нежной говядиной, свежими овощами и ароматными специями." },
      "groundnut-domoda": { name: "Кремовая домода с арахисом", description: "Сытное арахисовое рагу с овощами, томлённое на медленном огне и подаваемое с рисом." },
      "king-prawn-yassa": { name: "Ясса с королевскими креветками", description: "Сочные крупные креветки в свежем кисло-сладком соусе ясса с луком и лимоном." },
      "fillet-steak": { name: "Филе-миньон на раскалённой железной плите", description: "Отборное филе со специями, подаётся горячим прямо с гриля." },
      "mixed-grill": { name: "Ассорти гриль на раскалённой плите", description: "Большой выбор любимых блюд на гриле, подаётся горячим для компании." },
      butterfish: { name: "Целая атлантическая рыба на гриле", description: "Свежая целая атлантическая рыба, приготовленная с травами и лимоном." },
      "jumbo-prawns": { name: "Крупные креветки в чесночном масле", description: "Крупные креветки в чесночном масле с лёгкой прибрежной пряностью." },
      sirloin: { name: "Стейк из поясницы с перечным соусом", description: "Стейк на гриле с насыщенным, умеренно перечным соусом." },
      "sunset-cocktail": { name: "Коктейль «Закат в Сенегамбии»", description: "Яркий фирменный коктейль, вдохновлённый тёплыми вечерами на бульваре." },
      julbrew: { name: "Холодное пиво JulBrew", description: "Охлаждённый местный лагер — отличный выбор к блюду с гриля." },
    },
  },
};

export function getMenuTranslation(language: MenuLanguage): MenuTranslation {
  return language === "en" ? english : translations[language];
}
