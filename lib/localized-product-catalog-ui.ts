import type { LocalizedCatalogLocale } from "@/lib/localized-product-catalog";

type CatalogUiCopy = {
  onThisPage: string;
  featured: string;
  catalog: string;
  brief: string;
  order: string;
  faqs: string;
  quote: string;
  browseCategories: string;
  pathsEyebrow: string;
  pathsTitle: string;
  pathsDescription: string;
  pathLabels: [string, string, string, string];
  pathDescriptions: [string, string, string, string];
  reviewEyebrow: string;
  orderEyebrow: string;
  orderTitle: string;
  orderDescription: string;
  orderSteps: [string, string, string, string];
  faqEyebrow: string;
  faqTitle: string;
  faqDescription: string;
  inquiryEyebrow: string;
};

export const localizedProductCatalogUi: Record<LocalizedCatalogLocale, CatalogUiCopy> = {
  es: {
    onThisPage: "En esta página", featured: "Destacados", catalog: "Catálogo", brief: "Requisitos", order: "Proceso", faqs: "Preguntas", quote: "Cotizar",
    browseCategories: "Explorar categorías", pathsEyebrow: "Cuatro rutas de selección", pathsTitle: "Empiece por lo que ya conoce del proyecto", pathsDescription: "Compare por aplicación, material, riesgo de uso o configuración del rollo antes de definir la construcción.",
    pathLabels: ["Por industria", "Por material", "Por desempeño", "Por formato de rollo"],
    pathDescriptions: ["Parta del producto y su envase.", "Compare papel, películas y efectos visuales.", "Defina agua, frío, aceite, químicos o manipulación.", "Alinee núcleo, sentido y método de aplicación."],
    reviewEyebrow: "Revisión del proyecto", orderEyebrow: "Flujo de suministro", orderTitle: "Del requisito a la producción", orderDescription: "Mantenga visibles los datos críticos desde la selección inicial hasta la aprobación.",
    orderSteps: ["Elegir la ruta", "Compartir especificaciones", "Revisar la construcción", "Aprobar producción"],
    faqEyebrow: "Preguntas de especificación", faqTitle: "Datos que ayudan a preparar una cotización útil", faqDescription: "Estas cuatro entradas reducen supuestos antes de revisar material, adhesivo, acabado y rollo.", inquiryEyebrow: "Siguiente paso",
  },
  fr: {
    onThisPage: "Sur cette page", featured: "Sélection", catalog: "Catalogue", brief: "Cahier des charges", order: "Processus", faqs: "FAQ", quote: "Devis",
    browseCategories: "Parcourir les catégories", pathsEyebrow: "Quatre voies de sélection", pathsTitle: "Commencez par ce que votre équipe connaît déjà", pathsDescription: "Comparez par application, matériau, risque d'usage ou configuration de bobine avant de définir la construction.",
    pathLabels: ["Par secteur", "Par matériau", "Par performance", "Par format de bobine"],
    pathDescriptions: ["Partez du produit et de son emballage.", "Comparez papiers, films et effets visuels.", "Précisez eau, froid, huile, produits chimiques ou manipulation.", "Alignez mandrin, sens et méthode de pose."],
    reviewEyebrow: "Revue du projet", orderEyebrow: "Flux d'approvisionnement", orderTitle: "Du besoin à la production", orderDescription: "Gardez les données critiques visibles de la sélection initiale à l'approbation.",
    orderSteps: ["Choisir la voie", "Transmettre les spécifications", "Valider la construction", "Approuver la production"],
    faqEyebrow: "Questions de spécification", faqTitle: "Les données utiles pour préparer un devis exploitable", faqDescription: "Ces quatre éléments limitent les hypothèses avant l'étude du matériau, de l'adhésif, de la finition et de la bobine.", inquiryEyebrow: "Étape suivante",
  },
  de: {
    onThisPage: "Auf dieser Seite", featured: "Auswahl", catalog: "Katalog", brief: "Anforderungen", order: "Ablauf", faqs: "FAQ", quote: "Anfrage",
    browseCategories: "Kategorien ansehen", pathsEyebrow: "Vier Auswahlwege", pathsTitle: "Beginnen Sie mit den bereits bekannten Projektdaten", pathsDescription: "Vergleichen Sie Anwendung, Material, Einsatzrisiko oder Rollenaufbau, bevor der Etikettenaufbau festgelegt wird.",
    pathLabels: ["Nach Branche", "Nach Material", "Nach Leistung", "Nach Rollenformat"],
    pathDescriptions: ["Beginnen Sie mit Produkt und Verpackung.", "Vergleichen Sie Papier, Folien und optische Effekte.", "Definieren Sie Wasser, Kälte, Öl, Chemikalien oder Handhabung.", "Stimmen Sie Kern, Wicklung und Spendemethode ab."],
    reviewEyebrow: "Projektprüfung", orderEyebrow: "Beschaffungsablauf", orderTitle: "Von der Anforderung zur Produktion", orderDescription: "Halten Sie kritische Angaben von der Auswahl bis zur Freigabe sichtbar.",
    orderSteps: ["Auswahlweg bestimmen", "Spezifikationen senden", "Aufbau prüfen", "Produktion freigeben"],
    faqEyebrow: "Spezifikationsfragen", faqTitle: "Angaben für ein belastbares Angebot", faqDescription: "Diese vier Punkte reduzieren Annahmen vor der Prüfung von Material, Klebstoff, Veredelung und Rolle.", inquiryEyebrow: "Nächster Schritt",
  },
  pt: {
    onThisPage: "Nesta página", featured: "Destaques", catalog: "Catálogo", brief: "Requisitos", order: "Processo", faqs: "Perguntas", quote: "Cotação",
    browseCategories: "Explorar categorias", pathsEyebrow: "Quatro caminhos de seleção", pathsTitle: "Comece pelo que sua equipe já sabe", pathsDescription: "Compare por aplicação, material, risco de uso ou configuração da bobina antes de definir a construção.",
    pathLabels: ["Por setor", "Por material", "Por desempenho", "Por formato de bobina"],
    pathDescriptions: ["Comece pelo produto e pela embalagem.", "Compare papéis, filmes e efeitos visuais.", "Defina água, frio, óleo, químicos ou manuseio.", "Alinhe tubete, sentido e método de aplicação."],
    reviewEyebrow: "Revisão do projeto", orderEyebrow: "Fluxo de fornecimento", orderTitle: "Do requisito à produção", orderDescription: "Mantenha os dados críticos visíveis da seleção inicial à aprovação.",
    orderSteps: ["Escolher o caminho", "Enviar especificações", "Revisar a construção", "Aprovar a produção"],
    faqEyebrow: "Perguntas de especificação", faqTitle: "Dados que ajudam a preparar uma cotação útil", faqDescription: "Estas quatro entradas reduzem suposições antes da análise de material, adesivo, acabamento e bobina.", inquiryEyebrow: "Próximo passo",
  },
  ru: {
    onThisPage: "На этой странице", featured: "Популярное", catalog: "Каталог", brief: "Требования", order: "Процесс", faqs: "Вопросы", quote: "Запрос",
    browseCategories: "Открыть категории", pathsEyebrow: "Четыре пути выбора", pathsTitle: "Начните с уже известных параметров проекта", pathsDescription: "Сравните варианты по применению, материалу, условиям эксплуатации или намотке до выбора конструкции.",
    pathLabels: ["По отрасли", "По материалу", "По свойствам", "По формату рулона"],
    pathDescriptions: ["Начните с продукта и упаковки.", "Сравните бумагу, пленки и визуальные эффекты.", "Укажите воду, холод, масло, химикаты или обработку.", "Согласуйте втулку, намотку и способ нанесения."],
    reviewEyebrow: "Проверка проекта", orderEyebrow: "Процесс поставки", orderTitle: "От требований к производству", orderDescription: "Сохраняйте критичные данные на всех этапах от выбора до утверждения.",
    orderSteps: ["Выбрать направление", "Передать спецификацию", "Проверить конструкцию", "Утвердить производство"],
    faqEyebrow: "Вопросы по спецификации", faqTitle: "Данные для подготовки содержательного предложения", faqDescription: "Эти четыре пункта сокращают допущения при подборе материала, клея, отделки и рулона.", inquiryEyebrow: "Следующий шаг",
  },
  ja: {
    onThisPage: "ページ内メニュー", featured: "注目製品", catalog: "カタログ", brief: "要件", order: "進行手順", faqs: "よくある質問", quote: "見積依頼",
    browseCategories: "カテゴリーを見る", pathsEyebrow: "4つの選定ルート", pathsTitle: "分かっている条件から選定を始める", pathsDescription: "用途、素材、使用リスク、ロール仕様のいずれかから比較し、ラベル構成を絞り込みます。",
    pathLabels: ["業界別", "素材別", "性能別", "ロール仕様別"],
    pathDescriptions: ["製品と容器から検討します。", "紙、フィルム、意匠効果を比較します。", "水、低温、油、薬品、摩耗条件を整理します。", "紙管、巻方向、貼付方法を合わせます。"],
    reviewEyebrow: "プロジェクト確認", orderEyebrow: "供給プロセス", orderTitle: "要件整理から生産まで", orderDescription: "初期選定から承認まで、重要な仕様を一貫して確認します。",
    orderSteps: ["選定ルートを決める", "仕様を共有する", "構成適合を確認する", "生産条件を承認する"],
    faqEyebrow: "仕様確認", faqTitle: "有効な見積りに必要な情報", faqDescription: "素材、粘着剤、仕上げ、ロール仕様を確認する前に、次の4項目を共有してください。", inquiryEyebrow: "次のステップ",
  },
  ar: {
    onThisPage: "في هذه الصفحة", featured: "مختارات", catalog: "الكتالوج", brief: "المتطلبات", order: "العملية", faqs: "الأسئلة", quote: "طلب سعر",
    browseCategories: "تصفح الفئات", pathsEyebrow: "أربعة مسارات للاختيار", pathsTitle: "ابدأ بالمعلومات المتوفرة عن المشروع", pathsDescription: "قارن حسب الاستخدام أو المادة أو مخاطر التشغيل أو مواصفات اللفة قبل تحديد البنية.",
    pathLabels: ["حسب القطاع", "حسب المادة", "حسب الأداء", "حسب تنسيق اللفة"],
    pathDescriptions: ["ابدأ بالمنتج والعبوة.", "قارن الورق والأفلام والتأثيرات البصرية.", "حدد الماء أو البرودة أو الزيت أو المواد الكيميائية أو التداول.", "طابق القلب واتجاه اللف وطريقة التطبيق."],
    reviewEyebrow: "مراجعة المشروع", orderEyebrow: "مسار التوريد", orderTitle: "من المتطلبات إلى الإنتاج", orderDescription: "حافظ على وضوح البيانات المهمة من الاختيار الأولي حتى الاعتماد.",
    orderSteps: ["اختيار المسار", "إرسال المواصفات", "مراجعة البنية", "اعتماد الإنتاج"],
    faqEyebrow: "أسئلة المواصفات", faqTitle: "بيانات تساعد على إعداد عرض سعر مفيد", faqDescription: "تقلل هذه المدخلات الأربعة من الافتراضات قبل مراجعة المادة واللاصق والتشطيب واللفة.", inquiryEyebrow: "الخطوة التالية",
  },
};
