import type { SupportedLocale } from "./config";

export type BaseLandingCopy = {
  promoShipping: string;
  loading: string;
  soccer: string;
  sizes: string;
  bestSeller: string;
  buyNow: string;
  hero: {
    line1: string;
    line2: string;
    ballSet: string;
    mini: string;
    pro: string;
  };
  promo: {
    title: string[];
    accentIndex: number;
    body: string;
    kicker: string[];
  };
};

export type ExtraCopy = {
  storyLabels: {
    description: string;
    details: string;
  };
  reviews: {
    title: string;
    quality: string;
    poor: string;
    perfect: string;
    summaryTitle: string;
    summaryBody: string;
    summaryBullets: string[];
    verified: string;
    incentivized: string;
    helpful: string;
    report: string;
    items: {
      rating: number;
      author: string;
      title: string;
      date: string;
      body: string;
    }[];
  };
  footer: {
    columns: { title: string; links: string[] }[];
    privacy: string;
    terms: string;
    copyright: string;
  };
};

export type LandingCopy = BaseLandingCopy & ExtraCopy;

const copies: Record<SupportedLocale, BaseLandingCopy> = {
  en: {
    promoShipping: "FREE STANDARD SHIPPING",
    loading: "Official FIFA Store",
    soccer: "Soccer",
    sizes: "Sizes",
    bestSeller: "Best Seller",
    buyNow: "Buy Now",
    hero: {
      line1: "FIFA WORLD CUP",
      line2: "26TM HISTORICAL",
      ballSet: "BALL SET",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Buy before the World Cup", "and win signed balls", "from your favorite players"],
      accentIndex: 1,
      body: "Secure your 26th Historical set now and unlock an exclusive chance to receive balls autographed by some of football's biggest icons.",
      kicker: ["Live the history.", "Collect the greatness."],
    },
  },
  es: {
    promoShipping: "ENVÍO ESTÁNDAR GRATIS",
    loading: "Official FIFA Store",
    soccer: "Fútbol",
    sizes: "Tamaños",
    bestSeller: "Más vendido",
    buyNow: "Comprar ahora",
    hero: {
      line1: "COPA MUNDIAL FIFA",
      line2: "26TM HISTÓRICA",
      ballSet: "SET DE BALONES",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Compra antes del Mundial", "y gana balones firmados", "por tus jugadores favoritos"],
      accentIndex: 1,
      body: "Asegura tu set 26th Historical ahora y consigue una oportunidad exclusiva de recibir balones autografiados por grandes iconos del fútbol.",
      kicker: ["Vive la historia.", "Colecciona la grandeza."],
    },
  },
  fr: {
    promoShipping: "LIVRAISON STANDARD OFFERTE",
    loading: "Official FIFA Store",
    soccer: "Football",
    sizes: "Tailles",
    bestSeller: "Meilleure vente",
    buyNow: "Acheter",
    hero: {
      line1: "COUPE DU MONDE FIFA",
      line2: "26TM HISTORIQUE",
      ballSet: "SET DE BALLONS",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Achetez avant la Coupe", "et gagnez des ballons signés", "par vos joueurs favoris"],
      accentIndex: 1,
      body: "Réservez votre set 26th Historical et tentez de recevoir des ballons autographiés par les plus grandes icônes du football.",
      kicker: ["Vivez l'histoire.", "Collectionnez la grandeur."],
    },
  },
  de: {
    promoShipping: "KOSTENLOSER STANDARDVERSAND",
    loading: "Official FIFA Store",
    soccer: "Fußball",
    sizes: "Größen",
    bestSeller: "Bestseller",
    buyNow: "Jetzt kaufen",
    hero: {
      line1: "FIFA WELTMEISTERSCHAFT",
      line2: "26TM HISTORISCH",
      ballSet: "BALL-SET",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Kaufe vor der WM", "und gewinne signierte Bälle", "von deinen Lieblingsspielern"],
      accentIndex: 1,
      body: "Sichere dir jetzt dein 26th Historical Set und erhalte die exklusive Chance auf Bälle mit Autogrammen großer Fußballikonen.",
      kicker: ["Erlebe die Geschichte.", "Sammle die Größe."],
    },
  },
  it: {
    promoShipping: "SPEDIZIONE STANDARD GRATUITA",
    loading: "Official FIFA Store",
    soccer: "Calcio",
    sizes: "Taglie",
    bestSeller: "Più venduto",
    buyNow: "Acquista ora",
    hero: {
      line1: "COPPA DEL MONDO FIFA",
      line2: "26TM STORICA",
      ballSet: "SET DI PALLONI",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Compra prima della Coppa", "e vinci palloni firmati", "dai tuoi giocatori preferiti"],
      accentIndex: 1,
      body: "Assicurati ora il set 26th Historical e sblocca l'opportunità esclusiva di ricevere palloni autografati dalle icone del calcio.",
      kicker: ["Vivi la storia.", "Colleziona la grandezza."],
    },
  },
  nl: {
    promoShipping: "GRATIS STANDAARDVERZENDING",
    loading: "Official FIFA Store",
    soccer: "Voetbal",
    sizes: "Maten",
    bestSeller: "Bestseller",
    buyNow: "Nu kopen",
    hero: {
      line1: "FIFA WERELDKAMPIOENSCHAP",
      line2: "26TM HISTORISCH",
      ballSet: "BALLENSET",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Koop voor het WK", "en win gesigneerde ballen", "van je favoriete spelers"],
      accentIndex: 1,
      body: "Bestel je 26th Historical set en maak exclusief kans op ballen met handtekeningen van voetbaliconen.",
      kicker: ["Beleef de geschiedenis.", "Verzamel grootsheid."],
    },
  },
  "pt-BR": {
    promoShipping: "FRETE PADRÃO GRÁTIS",
    loading: "Official FIFA Store",
    soccer: "Futebol",
    sizes: "Tamanhos",
    bestSeller: "Mais vendido",
    buyNow: "Comprar agora",
    hero: {
      line1: "COPA DO MUNDO FIFA",
      line2: "26TM HISTÓRICA",
      ballSet: "SET DE BOLAS",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Compre antes da Copa", "e ganhe bolas assinadas", "pelos seus jogadores favoritos"],
      accentIndex: 1,
      body: "Garanta agora seu 26th Historical e receba uma chance exclusiva de levar para casa bolas autografadas por craques do futebol mundial.",
      kicker: ["Viva a história.", "Colecione a grandeza."],
    },
  },
  "pt-PT": {
    promoShipping: "ENVIO STANDARD GRÁTIS",
    loading: "Official FIFA Store",
    soccer: "Futebol",
    sizes: "Tamanhos",
    bestSeller: "Mais vendido",
    buyNow: "Comprar agora",
    hero: {
      line1: "CAMPEONATO DO MUNDO FIFA",
      line2: "26TM HISTÓRICO",
      ballSet: "SET DE BOLAS",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Compre antes do Mundial", "e ganhe bolas assinadas", "pelos seus jogadores favoritos"],
      accentIndex: 1,
      body: "Garanta o seu 26th Historical e desbloqueie uma oportunidade exclusiva de receber bolas autografadas por grandes nomes do futebol.",
      kicker: ["Viva a história.", "Colecione a grandeza."],
    },
  },
  pl: {
    promoShipping: "DARMOWA WYSYŁKA STANDARDOWA",
    loading: "Official FIFA Store",
    soccer: "Piłka nożna",
    sizes: "Rozmiary",
    bestSeller: "Bestseller",
    buyNow: "Kup teraz",
    hero: {
      line1: "MISTRZOSTWA ŚWIATA FIFA",
      line2: "26TM HISTORYCZNY",
      ballSet: "ZESTAW PIŁEK",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Kup przed mundialem", "i wygraj podpisane piłki", "od ulubionych zawodników"],
      accentIndex: 1,
      body: "Zamów zestaw 26th Historical i zdobądź wyjątkową szansę na piłki z autografami ikon futbolu.",
      kicker: ["Poczuj historię.", "Kolekcjonuj wielkość."],
    },
  },
  sv: {
    promoShipping: "FRI STANDARDLEVERANS",
    loading: "Official FIFA Store",
    soccer: "Fotboll",
    sizes: "Storlekar",
    bestSeller: "Bästsäljare",
    buyNow: "Köp nu",
    hero: {
      line1: "FIFA VÄRLDSMÄSTERSKAP",
      line2: "26TM HISTORISK",
      ballSet: "BOLLSET",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Köp före VM", "och vinn signerade bollar", "från dina favoritspelare"],
      accentIndex: 1,
      body: "Säkra ditt 26th Historical-set och få en exklusiv chans att ta emot bollar signerade av fotbollsikoner.",
      kicker: ["Lev historien.", "Samla storheten."],
    },
  },
  tr: {
    promoShipping: "ÜCRETSİZ STANDART KARGO",
    loading: "Official FIFA Store",
    soccer: "Futbol",
    sizes: "Bedenler",
    bestSeller: "Çok satan",
    buyNow: "Şimdi al",
    hero: {
      line1: "FIFA DÜNYA KUPASI",
      line2: "26TM TARİHİ",
      ballSet: "TOP SETİ",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Dünya Kupası'ndan önce al", "imzalı toplar kazan", "favori oyuncularından"],
      accentIndex: 1,
      body: "26th Historical setini şimdi al ve futbol ikonlarından imzalı toplar kazanma şansını yakala.",
      kicker: ["Tarihi yaşa.", "Büyüklüğü topla."],
    },
  },
  ar: {
    promoShipping: "شحن قياسي مجاني",
    loading: "Official FIFA Store",
    soccer: "كرة القدم",
    sizes: "المقاسات",
    bestSeller: "الأكثر مبيعًا",
    buyNow: "اشتر الآن",
    hero: {
      line1: "كأس العالم FIFA",
      line2: "26TM التاريخي",
      ballSet: "مجموعة كرات",
      mini: "ميني",
      pro: "برو",
    },
    promo: {
      title: ["اشتر قبل كأس العالم", "واربح كرات موقعة", "من لاعبيك المفضلين"],
      accentIndex: 1,
      body: "احجز مجموعة 26th Historical الآن واحصل على فرصة حصرية للفوز بكرات موقعة من أكبر نجوم كرة القدم.",
      kicker: ["عش التاريخ.", "اجمع العظمة."],
    },
  },
  he: {
    promoShipping: "משלוח רגיל חינם",
    loading: "Official FIFA Store",
    soccer: "כדורגל",
    sizes: "מידות",
    bestSeller: "הנמכר ביותר",
    buyNow: "קנה עכשיו",
    hero: {
      line1: "גביע העולם FIFA",
      line2: "26TM היסטורי",
      ballSet: "סט כדורים",
      mini: "מיני",
      pro: "פרו",
    },
    promo: {
      title: ["קנה לפני גביע העולם", "וזכה בכדורים חתומים", "מהשחקנים האהובים עליך"],
      accentIndex: 1,
      body: "הבטח את סט 26th Historical וקבל הזדמנות בלעדית לכדורים חתומים מאייקוני כדורגל.",
      kicker: ["חיה את ההיסטוריה.", "אסוף את הגדולה."],
    },
  },
  ru: {
    promoShipping: "БЕСПЛАТНАЯ СТАНДАРТНАЯ ДОСТАВКА",
    loading: "Official FIFA Store",
    soccer: "Футбол",
    sizes: "Размеры",
    bestSeller: "Бестселлер",
    buyNow: "Купить сейчас",
    hero: {
      line1: "ЧЕМПИОНАТ МИРА FIFA",
      line2: "26TM ИСТОРИЧЕСКИЙ",
      ballSet: "НАБОР МЯЧЕЙ",
      mini: "МИНИ",
      pro: "ПРО",
    },
    promo: {
      title: ["Купите до чемпионата", "и выиграйте подписанные мячи", "от любимых игроков"],
      accentIndex: 1,
      body: "Закажите набор 26th Historical и получите эксклюзивный шанс выиграть мячи с автографами футбольных легенд.",
      kicker: ["Живите историей.", "Собирайте величие."],
    },
  },
  ja: {
    promoShipping: "通常配送無料",
    loading: "Official FIFA Store",
    soccer: "サッカー",
    sizes: "サイズ",
    bestSeller: "ベストセラー",
    buyNow: "今すぐ購入",
    hero: {
      line1: "FIFAワールドカップ",
      line2: "26TM ヒストリカル",
      ballSet: "ボールセット",
      mini: "ミニ",
      pro: "プロ",
    },
    promo: {
      title: ["ワールドカップ前に購入", "サイン入りボールを獲得", "お気に入り選手から"],
      accentIndex: 1,
      body: "26th Historicalセットを確保し、サッカー界のスターによるサイン入りボールを手にする特別なチャンスを得ましょう。",
      kicker: ["歴史を体感。", "偉大さをコレクト。"],
    },
  },
  ko: {
    promoShipping: "무료 일반 배송",
    loading: "Official FIFA Store",
    soccer: "축구",
    sizes: "사이즈",
    bestSeller: "베스트셀러",
    buyNow: "지금 구매",
    hero: {
      line1: "FIFA 월드컵",
      line2: "26TM 히스토리컬",
      ballSet: "볼 세트",
      mini: "미니",
      pro: "프로",
    },
    promo: {
      title: ["월드컵 전에 구매하고", "사인 볼을 받을 기회", "좋아하는 선수에게서"],
      accentIndex: 1,
      body: "26th Historical 세트를 지금 확보하고 축구 아이콘들의 사인 볼을 받을 독점 기회를 만나보세요.",
      kicker: ["역사를 경험하세요.", "위대함을 소장하세요."],
    },
  },
  "zh-Hans": {
    promoShipping: "免费标准配送",
    loading: "Official FIFA Store",
    soccer: "足球",
    sizes: "尺码",
    bestSeller: "畅销款",
    buyNow: "立即购买",
    hero: {
      line1: "FIFA 世界杯",
      line2: "26TM 经典历史",
      ballSet: "足球套装",
      mini: "迷你",
      pro: "专业",
    },
    promo: {
      title: ["世界杯前购买", "赢取签名足球", "来自你喜爱的球员"],
      accentIndex: 1,
      body: "立即锁定 26th Historical 套装，获得赢取足球巨星亲笔签名球的专属机会。",
      kicker: ["见证历史。", "收藏伟大。"],
    },
  },
  "zh-Hant": {
    promoShipping: "免費標準配送",
    loading: "Official FIFA Store",
    soccer: "足球",
    sizes: "尺寸",
    bestSeller: "熱賣款",
    buyNow: "立即購買",
    hero: {
      line1: "FIFA 世界盃",
      line2: "26TM 經典歷史",
      ballSet: "足球套裝",
      mini: "迷你",
      pro: "專業",
    },
    promo: {
      title: ["世界盃前購買", "贏取簽名足球", "來自你喜愛的球員"],
      accentIndex: 1,
      body: "立即入手 26th Historical 套裝，獲得贏取足球巨星親筆簽名球的專屬機會。",
      kicker: ["感受歷史。", "收藏偉大。"],
    },
  },
  hi: {
    promoShipping: "मुफ्त स्टैंडर्ड शिपिंग",
    loading: "Official FIFA Store",
    soccer: "फ़ुटबॉल",
    sizes: "साइज़",
    bestSeller: "बेस्ट सेलर",
    buyNow: "अभी खरीदें",
    hero: {
      line1: "FIFA विश्व कप",
      line2: "26TM ऐतिहासिक",
      ballSet: "बॉल सेट",
      mini: "मिनी",
      pro: "प्रो",
    },
    promo: {
      title: ["विश्व कप से पहले खरीदें", "साइन की हुई गेंदें जीतें", "अपने पसंदीदा खिलाड़ियों से"],
      accentIndex: 1,
      body: "अपना 26th Historical सेट अभी सुरक्षित करें और फुटबॉल आइकन द्वारा साइन की गई गेंदें पाने का विशेष मौका पाएं।",
      kicker: ["इतिहास को जिएं।", "महानता को संजोएं।"],
    },
  },
  id: {
    promoShipping: "PENGIRIMAN STANDAR GRATIS",
    loading: "Official FIFA Store",
    soccer: "Sepak bola",
    sizes: "Ukuran",
    bestSeller: "Terlaris",
    buyNow: "Beli sekarang",
    hero: {
      line1: "PIALA DUNIA FIFA",
      line2: "26TM HISTORIS",
      ballSet: "SET BOLA",
      mini: "MINI",
      pro: "PRO",
    },
    promo: {
      title: ["Beli sebelum Piala Dunia", "dan menangkan bola bertanda tangan", "dari pemain favorit Anda"],
      accentIndex: 1,
      body: "Amankan set 26th Historical sekarang dan dapatkan peluang eksklusif menerima bola bertanda tangan ikon sepak bola.",
      kicker: ["Hidupkan sejarah.", "Koleksi kehebatannya."],
    },
  },
};

const localizedReviewItems: Record<SupportedLocale, ExtraCopy["reviews"]["items"]> = {
  en: [
    { rating: 5, author: "josemariacarne", title: "Awesome", date: "May 6, 2026", body: "Awesome product, I can't wait for the next one, recommended." },
    { rating: 5, author: "Yasmin.H.I", title: "Best purchase ever", date: "April 24, 2026", body: "The World Cup ball set is amazing. Each design feels like part of football history and the quality is really impressive." },
    { rating: 5, author: "Marcus R.", title: "Bought as a surprise gift", date: "April 14, 2026", body: "The display box looks clean and premium. The balls are detailed and easy to display on a shelf." },
    { rating: 4, author: "Lina S.", title: "Great collectible set", date: "March 30, 2026", body: "Beautiful set and a strong gift idea. The historical designs are the highlight." },
  ],
  es: [
    { rating: 5, author: "josemariacarne", title: "Increíble", date: "6 de mayo de 2026", body: "Producto increíble, estoy deseando ver el próximo. Muy recomendado." },
    { rating: 5, author: "Yasmin.H.I", title: "La mejor compra", date: "24 de abril de 2026", body: "El set de balones de la Copa del Mundo es fantástico. Cada diseño se siente como parte de la historia del fútbol." },
    { rating: 5, author: "Marcus R.", title: "Comprado como regalo sorpresa", date: "14 de abril de 2026", body: "La caja se ve limpia y premium. Los balones tienen mucho detalle y quedan perfectos en exhibición." },
    { rating: 4, author: "Lina S.", title: "Gran set de colección", date: "30 de marzo de 2026", body: "Un set precioso y una gran idea de regalo. Los diseños históricos son lo mejor." },
  ],
  fr: [
    { rating: 5, author: "josemariacarne", title: "Superbe", date: "6 mai 2026", body: "Produit superbe, j'attends déjà le prochain. Je recommande." },
    { rating: 5, author: "Yasmin.H.I", title: "Meilleur achat", date: "24 avril 2026", body: "Le set de ballons de la Coupe du Monde est magnifique. Chaque design raconte une part de l'histoire du football." },
    { rating: 5, author: "Marcus R.", title: "Acheté comme cadeau surprise", date: "14 avril 2026", body: "La boîte est élégante et premium. Les ballons sont détaillés et faciles à exposer." },
    { rating: 4, author: "Lina S.", title: "Très beau set collector", date: "30 mars 2026", body: "Un superbe set et une excellente idée cadeau. Les designs historiques sont le point fort." },
  ],
  de: [
    { rating: 5, author: "josemariacarne", title: "Großartig", date: "6. Mai 2026", body: "Großartiges Produkt, ich freue mich schon auf das nächste. Klare Empfehlung." },
    { rating: 5, author: "Yasmin.H.I", title: "Bester Kauf", date: "24. April 2026", body: "Das World-Cup-Ballset ist beeindruckend. Jedes Design fühlt sich wie ein Stück Fußballgeschichte an." },
    { rating: 5, author: "Marcus R.", title: "Als Überraschungsgeschenk gekauft", date: "14. April 2026", body: "Die Box wirkt sauber und hochwertig. Die Bälle sind detailliert und lassen sich gut ausstellen." },
    { rating: 4, author: "Lina S.", title: "Tolles Sammlerset", date: "30. März 2026", body: "Ein schönes Set und eine starke Geschenkidee. Die historischen Designs sind das Highlight." },
  ],
  it: [
    { rating: 5, author: "josemariacarne", title: "Fantastico", date: "6 maggio 2026", body: "Prodotto fantastico, non vedo l'ora del prossimo. Consigliato." },
    { rating: 5, author: "Yasmin.H.I", title: "Miglior acquisto di sempre", date: "24 aprile 2026", body: "Il set di palloni della Coppa del Mondo è meraviglioso. Ogni design sembra parte della storia del calcio." },
    { rating: 5, author: "Marcus R.", title: "Preso come regalo sorpresa", date: "14 aprile 2026", body: "La scatola è pulita e premium. I palloni sono dettagliati e facili da esporre." },
    { rating: 4, author: "Lina S.", title: "Ottimo set da collezione", date: "30 marzo 2026", body: "Set bellissimo e ottima idea regalo. I design storici sono il punto forte." },
  ],
  nl: [
    { rating: 5, author: "josemariacarne", title: "Geweldig", date: "6 mei 2026", body: "Geweldig product, ik kan niet wachten op de volgende. Aanrader." },
    { rating: 5, author: "Yasmin.H.I", title: "Beste aankoop ooit", date: "24 april 2026", body: "De World Cup ballenset is prachtig. Elk ontwerp voelt als een stuk voetbalgeschiedenis." },
    { rating: 5, author: "Marcus R.", title: "Gekocht als verrassing", date: "14 april 2026", body: "De doos oogt strak en premium. De ballen zijn gedetailleerd en makkelijk te tonen." },
    { rating: 4, author: "Lina S.", title: "Mooie collectorset", date: "30 maart 2026", body: "Een prachtige set en een sterk cadeau-idee. De historische designs zijn het hoogtepunt." },
  ],
  "pt-BR": [
    { rating: 5, author: "josemariacarne", title: "Incrível", date: "6 de maio de 2026", body: "Produto incrível, já quero ver o próximo. Recomendo muito." },
    { rating: 5, author: "Yasmin.H.I", title: "Melhor compra", date: "24 de abril de 2026", body: "O set de bolas da Copa do Mundo é maravilhoso. Cada design parece uma parte da história do futebol." },
    { rating: 5, author: "Marcus R.", title: "Comprei como presente surpresa", date: "14 de abril de 2026", body: "A caixa é limpa e premium. As bolas têm muitos detalhes e ficam lindas expostas." },
    { rating: 4, author: "Lina S.", title: "Ótimo set de coleção", date: "30 de março de 2026", body: "Set lindo e ótima ideia de presente. Os designs históricos são o destaque." },
  ],
  "pt-PT": [
    { rating: 5, author: "josemariacarne", title: "Incrível", date: "6 de maio de 2026", body: "Produto incrível, já estou à espera do próximo. Recomendo." },
    { rating: 5, author: "Yasmin.H.I", title: "A melhor compra", date: "24 de abril de 2026", body: "O set de bolas do Mundial é fantástico. Cada design parece parte da história do futebol." },
    { rating: 5, author: "Marcus R.", title: "Comprado como surpresa", date: "14 de abril de 2026", body: "A caixa tem um aspeto limpo e premium. As bolas são detalhadas e fáceis de expor." },
    { rating: 4, author: "Lina S.", title: "Excelente set de coleção", date: "30 de março de 2026", body: "Set muito bonito e uma ótima ideia de presente. Os designs históricos são o destaque." },
  ],
  pl: [
    { rating: 5, author: "josemariacarne", title: "Świetny", date: "6 maja 2026", body: "Świetny produkt, czekam na następny. Polecam." },
    { rating: 5, author: "Yasmin.H.I", title: "Najlepszy zakup", date: "24 kwietnia 2026", body: "Zestaw piłek World Cup jest wspaniały. Każdy projekt wygląda jak część historii futbolu." },
    { rating: 5, author: "Marcus R.", title: "Kupione jako prezent", date: "14 kwietnia 2026", body: "Pudełko wygląda elegancko i premium. Piłki są szczegółowe i świetne do ekspozycji." },
    { rating: 4, author: "Lina S.", title: "Świetny zestaw kolekcjonerski", date: "30 marca 2026", body: "Piękny zestaw i dobry pomysł na prezent. Historyczne wzory są największym atutem." },
  ],
  sv: [
    { rating: 5, author: "josemariacarne", title: "Fantastisk", date: "6 maj 2026", body: "Fantastisk produkt, jag längtar efter nästa. Rekommenderas." },
    { rating: 5, author: "Yasmin.H.I", title: "Bästa köpet", date: "24 april 2026", body: "World Cup-bollsetet är fantastiskt. Varje design känns som en del av fotbollshistorien." },
    { rating: 5, author: "Marcus R.", title: "Köpt som överraskning", date: "14 april 2026", body: "Lådan känns stilren och premium. Bollarna är detaljerade och enkla att visa upp." },
    { rating: 4, author: "Lina S.", title: "Fin samlaruppsättning", date: "30 mars 2026", body: "Vackert set och en stark presentidé. De historiska designerna är höjdpunkten." },
  ],
  tr: [
    { rating: 5, author: "josemariacarne", title: "Harika", date: "6 Mayıs 2026", body: "Harika ürün, sıradakini sabırsızlıkla bekliyorum. Tavsiye ederim." },
    { rating: 5, author: "Yasmin.H.I", title: "En iyi alışveriş", date: "24 Nisan 2026", body: "Dünya Kupası top seti muhteşem. Her tasarım futbol tarihinin bir parçası gibi." },
    { rating: 5, author: "Marcus R.", title: "Sürpriz hediye olarak aldım", date: "14 Nisan 2026", body: "Kutu temiz ve premium görünüyor. Toplar detaylı ve sergilemesi kolay." },
    { rating: 4, author: "Lina S.", title: "Harika koleksiyon seti", date: "30 Mart 2026", body: "Güzel bir set ve güçlü bir hediye fikri. Tarihi tasarımlar öne çıkıyor." },
  ],
  ar: [
    { rating: 5, author: "josemariacarne", title: "رائع", date: "6 مايو 2026", body: "منتج رائع، لا أطيق انتظار الإصدار التالي. أنصح به." },
    { rating: 5, author: "Yasmin.H.I", title: "أفضل عملية شراء", date: "24 أبريل 2026", body: "مجموعة كرات كأس العالم مذهلة. كل تصميم يبدو كجزء من تاريخ كرة القدم." },
    { rating: 5, author: "Marcus R.", title: "اشتريته كهدية مفاجئة", date: "14 أبريل 2026", body: "الصندوق أنيق وفاخر. الكرات مليئة بالتفاصيل وسهلة العرض." },
    { rating: 4, author: "Lina S.", title: "مجموعة رائعة لهواة الجمع", date: "30 مارس 2026", body: "مجموعة جميلة وفكرة هدية قوية. التصاميم التاريخية هي الأبرز." },
  ],
  he: [
    { rating: 5, author: "josemariacarne", title: "מדהים", date: "6 במאי 2026", body: "מוצר מדהים, מחכה כבר לבא. מומלץ." },
    { rating: 5, author: "Yasmin.H.I", title: "הקנייה הכי טובה", date: "24 באפריל 2026", body: "סט כדורי גביע העולם מדהים. כל עיצוב מרגיש כמו חלק מהיסטוריית הכדורגל." },
    { rating: 5, author: "Marcus R.", title: "נקנה כמתנת הפתעה", date: "14 באפריל 2026", body: "הקופסה נראית נקייה ויוקרתית. הכדורים מפורטים וקלים לתצוגה." },
    { rating: 4, author: "Lina S.", title: "סט אספנות נהדר", date: "30 במרץ 2026", body: "סט יפה ורעיון מתנה מצוין. העיצובים ההיסטוריים הם גולת הכותרת." },
  ],
  ru: [
    { rating: 5, author: "josemariacarne", title: "Отлично", date: "6 мая 2026", body: "Отличный продукт, уже жду следующий. Рекомендую." },
    { rating: 5, author: "Yasmin.H.I", title: "Лучшая покупка", date: "24 апреля 2026", body: "Набор мячей World Cup потрясающий. Каждый дизайн ощущается частью истории футбола." },
    { rating: 5, author: "Marcus R.", title: "Куплено как сюрприз", date: "14 апреля 2026", body: "Коробка выглядит аккуратно и премиально. Мячи детальные и отлично смотрятся на полке." },
    { rating: 4, author: "Lina S.", title: "Отличный коллекционный набор", date: "30 марта 2026", body: "Красивый набор и хорошая идея для подарка. Исторические дизайны особенно впечатляют." },
  ],
  ja: [
    { rating: 5, author: "josemariacarne", title: "最高", date: "2026年5月6日", body: "素晴らしい商品です。次のセットも楽しみです。おすすめです。" },
    { rating: 5, author: "Yasmin.H.I", title: "最高の買い物", date: "2026年4月24日", body: "ワールドカップのボールセットは見事です。各デザインがサッカー史の一部のように感じられます。" },
    { rating: 5, author: "Marcus R.", title: "サプライズギフトに購入", date: "2026年4月14日", body: "ボックスは上品でプレミアム感があります。ボールは細部まで美しく、飾りやすいです。" },
    { rating: 4, author: "Lina S.", title: "素晴らしいコレクターセット", date: "2026年3月30日", body: "美しいセットでギフトにも最適です。歴史的なデザインが魅力です。" },
  ],
  ko: [
    { rating: 5, author: "josemariacarne", title: "멋집니다", date: "2026년 5월 6일", body: "정말 멋진 제품입니다. 다음 제품도 기대됩니다. 추천합니다." },
    { rating: 5, author: "Yasmin.H.I", title: "최고의 구매", date: "2026년 4월 24일", body: "월드컵 볼 세트가 훌륭합니다. 각 디자인이 축구 역사의 일부처럼 느껴집니다." },
    { rating: 5, author: "Marcus R.", title: "깜짝 선물로 구매", date: "2026년 4월 14일", body: "박스가 깔끔하고 고급스럽습니다. 볼은 디테일이 좋고 전시하기 쉽습니다." },
    { rating: 4, author: "Lina S.", title: "훌륭한 컬렉션 세트", date: "2026년 3월 30일", body: "아름다운 세트이고 선물로도 좋습니다. 역사적인 디자인이 가장 돋보입니다." },
  ],
  "zh-Hans": [
    { rating: 5, author: "josemariacarne", title: "太棒了", date: "2026年5月6日", body: "产品非常棒，我已经期待下一款了。强烈推荐。" },
    { rating: 5, author: "Yasmin.H.I", title: "最满意的一次购买", date: "2026年4月24日", body: "世界杯足球套装非常惊艳。每个设计都像足球历史的一部分。" },
    { rating: 5, author: "Marcus R.", title: "作为惊喜礼物购买", date: "2026年4月14日", body: "展示盒干净且有高级感。足球细节丰富，很适合摆放展示。" },
    { rating: 4, author: "Lina S.", title: "很棒的收藏套装", date: "2026年3月30日", body: "套装很漂亮，也是很好的礼物选择。历史设计是最大亮点。" },
  ],
  "zh-Hant": [
    { rating: 5, author: "josemariacarne", title: "太棒了", date: "2026年5月6日", body: "產品非常棒，我已經期待下一款了。非常推薦。" },
    { rating: 5, author: "Yasmin.H.I", title: "最棒的一次購買", date: "2026年4月24日", body: "世界盃足球套裝非常出色。每個設計都像足球歷史的一部分。" },
    { rating: 5, author: "Marcus R.", title: "作為驚喜禮物購買", date: "2026年4月14日", body: "展示盒乾淨且有高級感。足球細節豐富，很適合展示。" },
    { rating: 4, author: "Lina S.", title: "很棒的收藏套裝", date: "2026年3月30日", body: "套裝很漂亮，也是很好的禮物選擇。歷史設計是最大亮點。" },
  ],
  hi: [
    { rating: 5, author: "josemariacarne", title: "शानदार", date: "6 मई 2026", body: "शानदार उत्पाद, अगले सेट का इंतज़ार है। सिफारिश करता हूँ।" },
    { rating: 5, author: "Yasmin.H.I", title: "सबसे अच्छी खरीद", date: "24 अप्रैल 2026", body: "वर्ल्ड कप बॉल सेट अद्भुत है। हर डिज़ाइन फुटबॉल इतिहास का हिस्सा लगता है।" },
    { rating: 5, author: "Marcus R.", title: "सरप्राइज गिफ्ट के लिए खरीदा", date: "14 अप्रैल 2026", body: "बॉक्स साफ और प्रीमियम दिखता है। गेंदें विस्तृत हैं और प्रदर्शित करना आसान है।" },
    { rating: 4, author: "Lina S.", title: "बेहतरीन कलेक्टर सेट", date: "30 मार्च 2026", body: "सुंदर सेट और अच्छा गिफ्ट आइडिया। ऐतिहासिक डिज़ाइन सबसे खास हैं।" },
  ],
  id: [
    { rating: 5, author: "josemariacarne", title: "Luar biasa", date: "6 Mei 2026", body: "Produk luar biasa, saya tidak sabar menunggu yang berikutnya. Direkomendasikan." },
    { rating: 5, author: "Yasmin.H.I", title: "Pembelian terbaik", date: "24 April 2026", body: "Set bola Piala Dunia ini mengagumkan. Setiap desain terasa seperti bagian dari sejarah sepak bola." },
    { rating: 5, author: "Marcus R.", title: "Dibeli sebagai hadiah kejutan", date: "14 April 2026", body: "Kotaknya terlihat bersih dan premium. Bolanya detail dan mudah dipajang." },
    { rating: 4, author: "Lina S.", title: "Set koleksi yang bagus", date: "30 Maret 2026", body: "Set yang indah dan ide hadiah yang kuat. Desain historisnya menjadi sorotan." },
  ],
};

const enExtra: ExtraCopy = {
  storyLabels: {
    description: "Description",
    details: "Details",
  },
  reviews: {
    title: "Reviews",
    quality: "Quality",
    poor: "Poor",
    perfect: "Perfect",
    summaryTitle: "What the reviews say",
    summaryBody:
      "This summary is generated by artificial intelligence based on customer reviews.",
    summaryBullets: [
      "Customers praise the collection as emotionally resonant, evoking cherished memories of past World Cups and personal fandom.",
      "Most appreciate the detailed, authentic reproduction of historical designs with accurate patterns, textures, and branding.",
      "Reviewers highlight the display-ready presentation and individual bases for shelves, desks, or display cases.",
      "Many value the no-maintenance mini format, making it convenient for collectors.",
    ],
    verified: "Verified Purchaser",
    incentivized: "Incentivized Review",
    helpful: "Helpful?",
    report: "Report review",
    items: localizedReviewItems.en,
  },
  footer: {
    columns: [
      {
        title: "PRODUCTS",
        links: ["Shoes", "Clothing", "Accessories", "Gift Cards", "New Arrivals"],
      },
      {
        title: "SPORTS",
        links: ["Soccer", "Running", "Basketball", "Football", "Golf"],
      },
      {
        title: "SUPPORT",
        links: ["Help", "Returns & Exchanges", "Shipping", "Order Tracker", "Size Charts"],
      },
      {
        title: "COMPANY INFO",
        links: ["About Us", "adidas Stories", "adidas Apps", "Impact", "Careers"],
      },
    ],
    privacy: "Privacy Policy",
    terms: "Terms and Conditions",
    copyright: "© 2026 adidas America, Inc.",
  },
};

const esExtra: ExtraCopy = {
  storyLabels: { description: "Descripción", details: "Detalles" },
  reviews: {
    title: "Reseñas",
    quality: "Calidad",
    poor: "Baja",
    perfect: "Perfecta",
    summaryTitle: "Qué dicen las reseñas",
    summaryBody:
      "Este resumen fue generado por inteligencia artificial a partir de reseñas de clientes.",
    summaryBullets: [
      "Los clientes elogian la colección por su carga emocional y sus recuerdos de Copas del Mundo.",
      "Muchos valoran la reproducción auténtica de diseños históricos, patrones, texturas y marca.",
      "Las reseñas destacan la presentación lista para exhibir en estantes o vitrinas.",
      "El formato mini sin mantenimiento resulta cómodo para coleccionistas.",
    ],
    verified: "Comprador verificado",
    incentivized: "Reseña incentivada",
    helpful: "¿Útil?",
    report: "Reportar reseña",
    items: localizedReviewItems.es,
  },
  footer: {
    columns: [
      { title: "PRODUCTOS", links: ["Calzado", "Ropa", "Accesorios", "Tarjetas de regalo", "Novedades"] },
      { title: "DEPORTES", links: ["Fútbol", "Running", "Baloncesto", "Fútbol americano", "Golf"] },
      { title: "SOPORTE", links: ["Ayuda", "Cambios y devoluciones", "Envíos", "Seguimiento", "Guía de tallas"] },
      { title: "EMPRESA", links: ["Sobre nosotros", "Historias adidas", "Apps adidas", "Impacto", "Carreras"] },
    ],
    privacy: "Política de privacidad",
    terms: "Términos y condiciones",
    copyright: "© 2026 adidas America, Inc.",
  },
};

const ptBrExtra: ExtraCopy = {
  storyLabels: { description: "Descrição", details: "Detalhes" },
  reviews: {
    title: "Avaliações",
    quality: "Qualidade",
    poor: "Ruim",
    perfect: "Perfeita",
    summaryTitle: "O que dizem as avaliações",
    summaryBody:
      "Este resumo foi gerado por inteligência artificial com base nas avaliações de clientes.",
    summaryBullets: [
      "Clientes elogiam a coleção pelo apelo emocional e pelas memórias de Copas do Mundo.",
      "A maioria valoriza a reprodução fiel dos designs históricos, texturas e identidade visual.",
      "As avaliações destacam a apresentação pronta para exibir em prateleiras ou vitrines.",
      "Muitos gostam do formato mini sem manutenção, ideal para colecionadores.",
    ],
    verified: "Comprador verificado",
    incentivized: "Avaliação incentivada",
    helpful: "Foi útil?",
    report: "Denunciar avaliação",
    items: localizedReviewItems["pt-BR"],
  },
  footer: {
    columns: [
      { title: "PRODUTOS", links: ["Calçados", "Roupas", "Acessórios", "Cartões-presente", "Novidades"] },
      { title: "ESPORTES", links: ["Futebol", "Corrida", "Basquete", "Futebol americano", "Golfe"] },
      { title: "SUPORTE", links: ["Ajuda", "Trocas e devoluções", "Entrega", "Rastrear pedido", "Tabela de tamanhos"] },
      { title: "EMPRESA", links: ["Sobre nós", "Histórias adidas", "Apps adidas", "Impacto", "Carreiras"] },
    ],
    privacy: "Política de privacidade",
    terms: "Termos e condições",
    copyright: "© 2026 adidas America, Inc.",
  },
};

const shortExtras: Partial<Record<SupportedLocale, ExtraCopy>> = {
  en: enExtra,
  es: esExtra,
  "pt-BR": ptBrExtra,
  "pt-PT": {
    ...ptBrExtra,
    footer: {
      ...ptBrExtra.footer,
      privacy: "Política de privacidade",
      terms: "Termos e condições",
    },
  },
  fr: {
    ...enExtra,
    storyLabels: { description: "Description", details: "Détails" },
    reviews: { ...enExtra.reviews, title: "Avis", quality: "Qualité", poor: "Faible", perfect: "Parfaite", verified: "Acheteur vérifié", incentivized: "Avis encouragé", helpful: "Utile ?", report: "Signaler l'avis" },
    footer: { ...enExtra.footer, privacy: "Politique de confidentialité", terms: "Conditions générales" },
  },
  de: {
    ...enExtra,
    storyLabels: { description: "Beschreibung", details: "Details" },
    reviews: { ...enExtra.reviews, title: "Bewertungen", quality: "Qualität", poor: "Schlecht", perfect: "Perfekt", verified: "Verifizierter Käufer", incentivized: "Incentivierte Bewertung", helpful: "Hilfreich?", report: "Bewertung melden" },
    footer: { ...enExtra.footer, privacy: "Datenschutzrichtlinie", terms: "Allgemeine Geschäftsbedingungen" },
  },
  it: {
    ...enExtra,
    storyLabels: { description: "Descrizione", details: "Dettagli" },
    reviews: { ...enExtra.reviews, title: "Recensioni", quality: "Qualità", poor: "Scarsa", perfect: "Perfetta", verified: "Acquirente verificato", incentivized: "Recensione incentivata", helpful: "Utile?", report: "Segnala recensione" },
    footer: { ...enExtra.footer, privacy: "Informativa sulla privacy", terms: "Termini e condizioni" },
  },
  nl: { ...enExtra, storyLabels: { description: "Beschrijving", details: "Details" }, reviews: { ...enExtra.reviews, title: "Reviews", quality: "Kwaliteit", poor: "Slecht", perfect: "Perfect", verified: "Geverifieerde koper", incentivized: "Gestimuleerde review", helpful: "Nuttig?", report: "Review melden" } },
  pl: { ...enExtra, storyLabels: { description: "Opis", details: "Szczegóły" }, reviews: { ...enExtra.reviews, title: "Opinie", quality: "Jakość", poor: "Słaba", perfect: "Idealna", verified: "Zweryfikowany kupujący", incentivized: "Opinia zachęcona", helpful: "Pomocne?", report: "Zgłoś opinię" } },
  sv: { ...enExtra, storyLabels: { description: "Beskrivning", details: "Detaljer" }, reviews: { ...enExtra.reviews, title: "Recensioner", quality: "Kvalitet", poor: "Dålig", perfect: "Perfekt", verified: "Verifierad köpare", incentivized: "Incitamentsrecension", helpful: "Hjälpsamt?", report: "Rapportera recension" } },
  tr: { ...enExtra, storyLabels: { description: "Açıklama", details: "Detaylar" }, reviews: { ...enExtra.reviews, title: "Yorumlar", quality: "Kalite", poor: "Zayıf", perfect: "Mükemmel", verified: "Doğrulanmış alıcı", incentivized: "Teşvikli yorum", helpful: "Yararlı mı?", report: "Yorumu bildir" } },
  ru: { ...enExtra, storyLabels: { description: "Описание", details: "Детали" }, reviews: { ...enExtra.reviews, title: "Отзывы", quality: "Качество", poor: "Плохо", perfect: "Идеально", verified: "Проверенный покупатель", incentivized: "Мотивированный отзыв", helpful: "Полезно?", report: "Пожаловаться" } },
  ar: { ...enExtra, storyLabels: { description: "الوصف", details: "التفاصيل" }, reviews: { ...enExtra.reviews, title: "المراجعات", quality: "الجودة", poor: "ضعيف", perfect: "مثالي", verified: "مشتري موثق", incentivized: "مراجعة محفزة", helpful: "هل كان مفيدًا؟", report: "الإبلاغ عن المراجعة" } },
  he: { ...enExtra, storyLabels: { description: "תיאור", details: "פרטים" }, reviews: { ...enExtra.reviews, title: "ביקורות", quality: "איכות", poor: "נמוכה", perfect: "מושלמת", verified: "קונה מאומת", incentivized: "ביקורת מתומרצת", helpful: "שימושי?", report: "דווח על ביקורת" } },
  ja: { ...enExtra, storyLabels: { description: "説明", details: "詳細" }, reviews: { ...enExtra.reviews, title: "レビュー", quality: "品質", poor: "低い", perfect: "完璧", verified: "認証済み購入者", incentivized: "インセンティブ付きレビュー", helpful: "参考になりましたか？", report: "レビューを報告" } },
  ko: { ...enExtra, storyLabels: { description: "설명", details: "상세 정보" }, reviews: { ...enExtra.reviews, title: "리뷰", quality: "품질", poor: "낮음", perfect: "완벽함", verified: "인증된 구매자", incentivized: "인센티브 리뷰", helpful: "도움이 되었나요?", report: "리뷰 신고" } },
  "zh-Hans": { ...enExtra, storyLabels: { description: "描述", details: "详情" }, reviews: { ...enExtra.reviews, title: "评价", quality: "质量", poor: "较差", perfect: "完美", verified: "已验证买家", incentivized: "激励评价", helpful: "有帮助吗？", report: "举报评价" } },
  "zh-Hant": { ...enExtra, storyLabels: { description: "描述", details: "詳情" }, reviews: { ...enExtra.reviews, title: "評價", quality: "品質", poor: "較差", perfect: "完美", verified: "已驗證買家", incentivized: "激勵評價", helpful: "有幫助嗎？", report: "檢舉評價" } },
  hi: { ...enExtra, storyLabels: { description: "विवरण", details: "जानकारी" }, reviews: { ...enExtra.reviews, title: "समीक्षाएँ", quality: "गुणवत्ता", poor: "कमज़ोर", perfect: "उत्तम", verified: "सत्यापित खरीदार", incentivized: "प्रोत्साहित समीक्षा", helpful: "सहायक?", report: "समीक्षा रिपोर्ट करें" } },
  id: { ...enExtra, storyLabels: { description: "Deskripsi", details: "Detail" }, reviews: { ...enExtra.reviews, title: "Ulasan", quality: "Kualitas", poor: "Buruk", perfect: "Sempurna", verified: "Pembeli terverifikasi", incentivized: "Ulasan berinsentif", helpful: "Membantu?", report: "Laporkan ulasan" } },
};

export function getCopy(locale: SupportedLocale): LandingCopy {
  const base = {
    ...(copies[locale] ?? copies.en),
    ...(shortExtras[locale] ?? enExtra),
  };

  return {
    ...base,
    reviews: {
      ...base.reviews,
      items: localizedReviewItems[locale] ?? localizedReviewItems.en,
    },
  };
}
