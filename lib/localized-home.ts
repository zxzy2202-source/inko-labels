import type { Locale } from "@/lib/i18n";
import { localizedProductCatalogCopy } from "@/lib/localized-product-catalog";

type BriefInput = { label: string; detail: string };
type PathCopy = { title: string; description: string };
type StepCopy = { title: string; detail: string };
type FaqCopy = { q: string; a: string };

export type LocalizedHomeCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  primaryCta: string;
  secondaryCta: string;
  reviewAriaLabel: string;
  briefInputs: BriefInput[];
  chooserEyebrow: string;
  chooserTitle: string;
  chooserDescription: string;
  chooserLink: string;
  paths: PathCopy[];
  applicationsEyebrow: string;
  applicationsTitle: string;
  applicationsDescription: string;
  applicationsLink: string;
  applicationDescriptions: string[];
  viewApplication: string;
  workflowEyebrow: string;
  workflowTitle: string;
  workflowDescription: string;
  steps: StepCopy[];
  capabilityTitle: string;
  capabilityDescription: string;
  capabilityBullets: string[];
  capabilityLink: string;
  faqEyebrow: string;
  faqTitle: string;
  faqDescription: string;
  faqs: FaqCopy[];
  ctaTitle: string;
  ctaDescription: string;
  ctaLabel: string;
};

const englishCopy: LocalizedHomeCopy = {
  metaTitle: "Custom Printed Labels for Bottles, Jars & Pouches | INKO",
  metaDescription: "Custom printed roll labels reviewed around the package, use conditions, artwork, SKU control and machine-ready roll requirements.",
  eyebrow: "INKO Custom Labels · Pressure-sensitive label printing",
  heroTitle: "Custom Printed Roll Labels for Bottles, Jars and Pouches",
  heroDescription: "INKO supplies custom printed roll labels and controlled multi-SKU label programs for brands, OEM/ODM factories, contract manufacturers and packaging partners. Material, adhesive, finish, artwork versions and roll format are reviewed against the package, use conditions and application method.",
  primaryCta: "Review your label project",
  secondaryCta: "Browse label applications",
  reviewAriaLabel: "Information used to review a label project",
  briefInputs: [
    { label: "Package", detail: "Material, surface, shape and sample availability" },
    { label: "Use conditions", detail: "Moisture, oil, chemicals, temperature and service life" },
    { label: "Application method", detail: "Manual use or machine specifications, including core, OD and unwind" },
    { label: "Artwork and SKUs", detail: "Versions, languages, variable data and packing identification" },
  ],
  chooserEyebrow: "Find the right starting point",
  chooserTitle: "Choose labels by application, material, performance or roll format",
  chooserDescription: "Start with the part of the project you already know. The final recommendation should connect the package, adhesive, printed surface, protection and delivery format.",
  chooserLink: "View all custom label options",
  paths: [
    { title: "Custom Labels by Industry", description: "Start with the product, package and failure risks your team already understands." },
    { title: "Label Materials", description: "Compare paper, BOPP, PET and specialty facestocks without treating a material name as a performance guarantee." },
    { title: "Performance & Specialty Labels", description: "Define the exposure conditions behind water, oil, freezer, chemical and security requirements." },
    { title: "Roll Labels & Printing Format", description: "Match roll construction and packing to manual use, on-demand printing or an automatic applicator." },
  ],
  applicationsEyebrow: "Packaging applications",
  applicationsTitle: "Labels for common packaging applications",
  applicationsDescription: "Start with the product and package your team already understands, then define the exposure and production details that affect label performance.",
  applicationsLink: "Browse every industry",
  applicationDescriptions: [
    "Labels for bottles, jars, tubes and premium personal-care packaging.",
    "Application-specific labels for jars, bottles, pouches and cartons.",
    "Durable identification reviewed around chemicals, abrasion and service conditions.",
    "Small-format labels for dropper bottles, vials and aromatherapy products.",
    "Labels for chilled bottles and cans exposed to condensation.",
    "Bottle and jar labels for detailed copy and controlled artwork versions.",
    "Labels for pet food, supplements, grooming and care packaging.",
  ],
  viewApplication: "View application",
  workflowEyebrow: "Project workflow",
  workflowTitle: "From approved specification to finished rolls",
  workflowDescription: "A repeatable label job starts before printing. Package conditions, artwork versions, acceptance checks and roll details should be confirmed before production.",
  steps: [
    { title: "Define the application", detail: "Share the package, contents, environment, application method and main failure risk." },
    { title: "Review the construction", detail: "Facestock, adhesive, ink, protection, die-cut and roll format are considered together." },
    { title: "Confirm sample and specification", detail: "Critical performance is checked on the actual container under agreed conditions." },
    { title: "Produce to the approved job", detail: "Artwork versions, roll details, inspection and packing follow the confirmed specification." },
  ],
  capabilityTitle: "One label construction, prepared for the final application",
  capabilityDescription: "Printing is one part of the job. Print method, surface protection, die-cut, liner and roll delivery are reviewed against the approved artwork and application requirements.",
  capabilityBullets: ["Seven-color flexographic printing", "Inline lamination and die cutting", "Construction-dependent adhesive-side printing", "Inspection, slitting and roll specification control"],
  capabilityLink: "Review printing and finishing",
  faqEyebrow: "Before you request a quote",
  faqTitle: "Common custom label questions",
  faqDescription: "Clear inputs lead to a more useful material review, sample plan and quotation.",
  faqs: [
    { q: "What information do you need for a custom label review?", a: "Share the label size, package material and shape, product contents, use environment, quantity, artwork status and application method. For roll labels, include core, maximum roll diameter and unwind when available." },
    { q: "Can you recommend a material and adhesive?", a: "Yes, after the package surface, exposure conditions, application method and expected service life are defined. The recommendation remains project-specific until samples are checked on the actual package." },
    { q: "Can one project include several SKUs or variable codes?", a: "Yes, when the SKU matrix, artwork approval, quantities, data rules and packing identification are defined. Variable-data projects also need an agreed source file and verification method." },
  ],
  ctaTitle: "Send your label requirements for review",
  ctaDescription: "Share the label size, package, use environment, quantity, artwork status and application method. We will identify missing specifications and confirm the next practical step.",
  ctaLabel: "Review your label project",
};

const spanishFoundation = {
  eyebrow: "Aplicaciones de etiquetas personalizadas",
  heroTitle: "Etiquetas personalizadas para cada envase y condición de uso",
  heroDescription: "Compare aplicaciones, materiales y requisitos de rendimiento antes de enviarnos su envase, diseño y especificaciones de producción.",
  briefInputs: [
    { label: "Envase y superficie", detail: "Vidrio, PET, PP, aluminio o bolsa flexible" },
    { label: "Contenido y exposición", detail: "Agua, aceite, químicos, frío o abrasión" },
    { label: "Acabado visual", detail: "Papel, BOPP, transparente o metalizado" },
    { label: "Aplicación y rollo", detail: "Manual o automática, núcleo y sentido de salida" },
  ],
  applicationDescriptions: [
    "Cuidado de la piel, maquillaje, fragancias y envases de belleza.",
    "Tarros, botellas, bolsas y envases para alimentos.",
    "Identificación duradera para superficies y condiciones industriales definidas.",
    "Frascos cuentagotas, viales y productos de aromaterapia.",
    "Botellas y latas refrigeradas expuestas a condensación.",
    "Frascos con textos detallados y múltiples versiones de diseño.",
    "Alimentos, suplementos y productos de cuidado para mascotas.",
  ],
};

type Supplement = Omit<LocalizedHomeCopy, "metaTitle" | "metaDescription" | "eyebrow" | "heroTitle" | "heroDescription" | "briefInputs" | "applicationDescriptions">;

const supplements: Record<Exclude<Locale, "en">, Supplement> = {
  es: {
    primaryCta: "Revisar su proyecto", secondaryCta: "Ver aplicaciones", reviewAriaLabel: "Información para revisar un proyecto de etiquetas",
    chooserEyebrow: "Encuentre el punto de partida", chooserTitle: "Elija por aplicación, material, rendimiento o formato de rollo", chooserDescription: "Empiece por lo que ya conoce. La recomendación final debe conectar el envase, adhesivo, superficie impresa, protección y formato de entrega.", chooserLink: "Ver todas las opciones",
    paths: [
      { title: "Etiquetas por industria", description: "Empiece por el producto, el envase y los riesgos de uso conocidos." },
      { title: "Materiales de etiqueta", description: "Compare papel, BOPP, PET y materiales especiales sin asumir el rendimiento solo por el nombre." },
      { title: "Rendimiento y especialidades", description: "Defina las condiciones detrás de los requisitos de agua, aceite, frío, químicos o seguridad." },
      { title: "Rollos y formato de impresión", description: "Adapte el rollo al uso manual, la impresión bajo demanda o el aplicador automático." },
    ],
    applicationsEyebrow: "Aplicaciones de envase", applicationsTitle: "Etiquetas para aplicaciones de envase habituales", applicationsDescription: "Parta del producto y del envase, y después defina la exposición y los detalles de producción.", applicationsLink: "Ver todas las industrias", viewApplication: "Ver aplicación",
    workflowEyebrow: "Flujo del proyecto", workflowTitle: "De la especificación aprobada a los rollos terminados", workflowDescription: "Un trabajo repetible comienza antes de imprimir: se confirman las condiciones, versiones, controles y datos del rollo.",
    steps: [
      { title: "Definir la aplicación", detail: "Comparta el envase, contenido, entorno, método de aplicación y riesgo principal." },
      { title: "Revisar la construcción", detail: "Material frontal, adhesivo, tinta, protección, troquel y rollo se consideran juntos." },
      { title: "Confirmar muestra y especificación", detail: "El rendimiento crítico se comprueba en el envase real bajo condiciones acordadas." },
      { title: "Producir según lo aprobado", detail: "Versiones, detalles del rollo, inspección y embalaje siguen la especificación confirmada." },
    ],
    capabilityTitle: "Una construcción preparada para la aplicación final", capabilityDescription: "Revisamos impresión, protección, troquel, soporte y entrega del rollo frente al diseño y los requisitos aprobados.", capabilityBullets: ["Impresión flexográfica de siete colores", "Laminación y troquelado en línea", "Impresión en el adhesivo según la construcción", "Inspección, corte y control del rollo"], capabilityLink: "Revisar impresión y acabados",
    faqEyebrow: "Antes de solicitar precio", faqTitle: "Preguntas habituales sobre etiquetas personalizadas", faqDescription: "Datos claros permiten una revisión de material, muestra y cotización más útil.",
    faqs: [
      { q: "¿Qué datos necesitan para revisar un proyecto?", a: "Indique tamaño, material y forma del envase, contenido, entorno de uso, cantidad, estado del diseño y método de aplicación. Para rollos, añada núcleo, diámetro y sentido de salida si los conoce." },
      { q: "¿Pueden recomendar material y adhesivo?", a: "Sí, cuando se definan la superficie, exposición, aplicación y vida útil esperada. La recomendación sigue siendo específica del proyecto hasta probarla en el envase real." },
      { q: "¿Puede un proyecto incluir varios SKU o códigos?", a: "Sí, cuando se definan la matriz de SKU, aprobación de diseños, cantidades, reglas de datos e identificación del embalaje." },
    ],
    ctaTitle: "Envíe sus requisitos para revisión", ctaDescription: "Comparta el tamaño, envase, entorno, cantidad, diseño y método de aplicación. Identificaremos los datos que faltan y el siguiente paso práctico.", ctaLabel: "Revisar su proyecto",
  },
  fr: {
    primaryCta: "Faire examiner votre projet", secondaryCta: "Voir les applications", reviewAriaLabel: "Informations utilisées pour examiner un projet d’étiquettes",
    chooserEyebrow: "Trouver le bon point de départ", chooserTitle: "Choisissez par application, matériau, performance ou format de bobine", chooserDescription: "Commencez par ce que vous connaissez déjà. La recommandation finale relie l’emballage, l’adhésif, l’impression, la protection et le format de livraison.", chooserLink: "Voir toutes les options",
    paths: [
      { title: "Étiquettes par secteur", description: "Partez du produit, de l’emballage et des risques d’usage déjà connus." },
      { title: "Matériaux d’étiquettes", description: "Comparez papier, BOPP, PET et supports spéciaux sans déduire la performance du seul nom du matériau." },
      { title: "Performance et spécialités", description: "Définissez les conditions liées à l’eau, l’huile, le froid, les produits chimiques ou la sécurité." },
      { title: "Bobines et format d’impression", description: "Adaptez la bobine à la pose manuelle, l’impression à la demande ou l’étiqueteuse automatique." },
    ],
    applicationsEyebrow: "Applications d’emballage", applicationsTitle: "Étiquettes pour les emballages courants", applicationsDescription: "Partez du produit et de l’emballage, puis précisez l’exposition et les détails de production.", applicationsLink: "Voir tous les secteurs", viewApplication: "Voir l’application",
    workflowEyebrow: "Déroulement du projet", workflowTitle: "De la spécification approuvée aux bobines finies", workflowDescription: "Un travail reproductible commence avant l’impression : conditions, versions, contrôles et détails de bobine sont confirmés.",
    steps: [
      { title: "Définir l’application", detail: "Précisez l’emballage, le contenu, l’environnement, la pose et le principal risque." },
      { title: "Examiner la construction", detail: "Support, adhésif, encre, protection, découpe et bobine sont étudiés ensemble." },
      { title: "Confirmer l’échantillon", detail: "La performance critique est vérifiée sur l’emballage réel dans les conditions convenues." },
      { title: "Produire selon l’accord", detail: "Versions, bobines, inspection et emballage suivent la spécification confirmée." },
    ],
    capabilityTitle: "Une construction préparée pour l’application finale", capabilityDescription: "L’impression, la protection, la découpe, le support et la livraison en bobine sont vérifiés par rapport au fichier et aux exigences approuvés.", capabilityBullets: ["Impression flexographique sept couleurs", "Pelliculage et découpe en ligne", "Impression côté adhésif selon la construction", "Inspection, refente et contrôle des bobines"], capabilityLink: "Voir l’impression et les finitions",
    faqEyebrow: "Avant votre demande de prix", faqTitle: "Questions fréquentes sur les étiquettes personnalisées", faqDescription: "Des informations claires rendent l’étude du matériau, l’échantillonnage et le devis plus utiles.",
    faqs: [
      { q: "Quelles informations faut-il fournir ?", a: "Indiquez le format, l’emballage, le contenu, l’environnement, la quantité, l’état du fichier et la méthode de pose. Pour les bobines, ajoutez mandrin, diamètre et sens si disponibles." },
      { q: "Pouvez-vous recommander un matériau et un adhésif ?", a: "Oui, après définition de la surface, de l’exposition, de la pose et de la durée d’usage. La recommandation reste propre au projet jusqu’au test sur l’emballage réel." },
      { q: "Un projet peut-il inclure plusieurs SKU ou codes ?", a: "Oui, si la matrice SKU, l’approbation des fichiers, les quantités, les règles de données et l’identification des cartons sont définies." },
    ],
    ctaTitle: "Envoyez vos exigences pour examen", ctaDescription: "Précisez format, emballage, environnement, quantité, fichier et méthode de pose. Nous identifierons les informations manquantes et la prochaine étape utile.", ctaLabel: "Faire examiner votre projet",
  },
  de: {
    primaryCta: "Etikettenprojekt prüfen lassen", secondaryCta: "Anwendungen ansehen", reviewAriaLabel: "Angaben für die Prüfung eines Etikettenprojekts",
    chooserEyebrow: "Den richtigen Einstieg finden", chooserTitle: "Nach Anwendung, Material, Leistung oder Rollenformat wählen", chooserDescription: "Beginnen Sie mit den bekannten Projektdaten. Die Empfehlung verbindet Verpackung, Klebstoff, Druckfläche, Schutz und Lieferformat.", chooserLink: "Alle Etikettenoptionen ansehen",
    paths: [
      { title: "Etiketten nach Branche", description: "Beginnen Sie mit Produkt, Verpackung und den bekannten Anwendungsrisiken." },
      { title: "Etikettenmaterialien", description: "Vergleichen Sie Papier, BOPP, PET und Spezialmaterialien, ohne Leistung nur aus dem Namen abzuleiten." },
      { title: "Leistung und Spezialetiketten", description: "Definieren Sie Bedingungen für Wasser, Öl, Kälte, Chemikalien oder Sicherheit." },
      { title: "Rollen und Druckformat", description: "Stimmen Sie die Rolle auf manuelle Nutzung, Nachdruck oder automatische Spender ab." },
    ],
    applicationsEyebrow: "Verpackungsanwendungen", applicationsTitle: "Etiketten für häufige Verpackungsanwendungen", applicationsDescription: "Starten Sie mit Produkt und Verpackung und definieren Sie anschließend Belastung und Produktionsdetails.", applicationsLink: "Alle Branchen ansehen", viewApplication: "Anwendung ansehen",
    workflowEyebrow: "Projektablauf", workflowTitle: "Von der freigegebenen Spezifikation zur fertigen Rolle", workflowDescription: "Ein wiederholbarer Auftrag beginnt vor dem Druck: Bedingungen, Versionen, Prüfungen und Rollendaten werden bestätigt.",
    steps: [
      { title: "Anwendung definieren", detail: "Teilen Sie Verpackung, Inhalt, Umgebung, Applikation und Hauptrisiko mit." },
      { title: "Aufbau prüfen", detail: "Obermaterial, Klebstoff, Farbe, Schutz, Stanze und Rolle werden gemeinsam betrachtet." },
      { title: "Muster und Spezifikation bestätigen", detail: "Kritische Leistung wird auf der Originalverpackung unter vereinbarten Bedingungen geprüft." },
      { title: "Nach Freigabe produzieren", detail: "Versionen, Rollendaten, Prüfung und Verpackung folgen der bestätigten Spezifikation." },
    ],
    capabilityTitle: "Ein Etikettenaufbau für die endgültige Anwendung", capabilityDescription: "Druck, Oberflächenschutz, Stanze, Träger und Rollenlieferung werden mit freigegebenem Artwork und Anwendung abgeglichen.", capabilityBullets: ["Siebenfarbiger Flexodruck", "Inline-Laminierung und Stanzen", "Aufbauabhängiger Klebstoffseitendruck", "Prüfung, Schneiden und Rollenkontrolle"], capabilityLink: "Druck und Veredelung ansehen",
    faqEyebrow: "Vor der Preisanfrage", faqTitle: "Häufige Fragen zu individuellen Etiketten", faqDescription: "Klare Angaben führen zu einer besseren Materialprüfung, Musterplanung und Kalkulation.",
    faqs: [
      { q: "Welche Angaben benötigen Sie?", a: "Nennen Sie Größe, Verpackungsmaterial und -form, Inhalt, Umgebung, Menge, Artwork-Status und Applikation. Bei Rollen helfen Kern, Außendurchmesser und Wickelrichtung." },
      { q: "Können Sie Material und Klebstoff empfehlen?", a: "Ja, sobald Oberfläche, Belastung, Applikation und erwartete Nutzungsdauer definiert sind. Die Empfehlung bleibt projektspezifisch, bis ein Muster auf der Verpackung geprüft ist." },
      { q: "Sind mehrere SKUs oder Codes in einem Projekt möglich?", a: "Ja, wenn SKU-Matrix, Artwork-Freigabe, Mengen, Datenregeln und Verpackungskennzeichnung festgelegt sind." },
    ],
    ctaTitle: "Etikettenanforderungen zur Prüfung senden", ctaDescription: "Teilen Sie Größe, Verpackung, Umgebung, Menge, Artwork und Applikation mit. Wir benennen fehlende Angaben und den nächsten sinnvollen Schritt.", ctaLabel: "Projekt prüfen lassen",
  },
  pt: {
    primaryCta: "Revisar o seu projeto", secondaryCta: "Ver aplicações", reviewAriaLabel: "Informações para revisar um projeto de rótulos",
    chooserEyebrow: "Encontre o ponto de partida", chooserTitle: "Escolha por aplicação, material, desempenho ou formato de rolo", chooserDescription: "Comece pelo que já conhece. A recomendação final deve ligar embalagem, adesivo, superfície impressa, proteção e formato de entrega.", chooserLink: "Ver todas as opções",
    paths: [
      { title: "Rótulos por setor", description: "Comece pelo produto, embalagem e riscos de uso já conhecidos." },
      { title: "Materiais de rótulo", description: "Compare papel, BOPP, PET e materiais especiais sem presumir desempenho apenas pelo nome." },
      { title: "Desempenho e especialidades", description: "Defina as condições por trás de água, óleo, frio, químicos ou segurança." },
      { title: "Rolos e formato de impressão", description: "Ajuste o rolo ao uso manual, impressão sob demanda ou aplicador automático." },
    ],
    applicationsEyebrow: "Aplicações de embalagem", applicationsTitle: "Rótulos para aplicações comuns", applicationsDescription: "Parta do produto e da embalagem e depois defina exposição e detalhes de produção.", applicationsLink: "Ver todos os setores", viewApplication: "Ver aplicação",
    workflowEyebrow: "Fluxo do projeto", workflowTitle: "Da especificação aprovada aos rolos acabados", workflowDescription: "Um trabalho repetível começa antes da impressão: condições, versões, controles e dados do rolo são confirmados.",
    steps: [
      { title: "Definir a aplicação", detail: "Informe embalagem, conteúdo, ambiente, método de aplicação e principal risco." },
      { title: "Revisar a construção", detail: "Frontal, adesivo, tinta, proteção, corte e rolo são considerados em conjunto." },
      { title: "Confirmar amostra e especificação", detail: "O desempenho crítico é verificado na embalagem real em condições acordadas." },
      { title: "Produzir conforme aprovado", detail: "Versões, dados do rolo, inspeção e embalagem seguem a especificação confirmada." },
    ],
    capabilityTitle: "Uma construção preparada para a aplicação final", capabilityDescription: "Impressão, proteção, corte, liner e entrega em rolo são revisados contra a arte e os requisitos aprovados.", capabilityBullets: ["Impressão flexográfica em sete cores", "Laminação e corte em linha", "Impressão no lado adesivo conforme a construção", "Inspeção, rebobinamento e controle do rolo"], capabilityLink: "Ver impressão e acabamentos",
    faqEyebrow: "Antes de pedir cotação", faqTitle: "Perguntas comuns sobre rótulos personalizados", faqDescription: "Informações claras tornam a revisão de material, amostra e cotação mais útil.",
    faqs: [
      { q: "Quais informações são necessárias?", a: "Informe tamanho, material e formato da embalagem, conteúdo, ambiente, quantidade, estado da arte e aplicação. Para rolos, inclua núcleo, diâmetro e sentido quando disponíveis." },
      { q: "Podem recomendar material e adesivo?", a: "Sim, depois de definir superfície, exposição, aplicação e vida útil esperada. A recomendação permanece específica do projeto até o teste na embalagem real." },
      { q: "Um projeto pode incluir vários SKUs ou códigos?", a: "Sim, quando matriz de SKU, aprovação das artes, quantidades, regras de dados e identificação da embalagem estiverem definidas." },
    ],
    ctaTitle: "Envie os requisitos para revisão", ctaDescription: "Compartilhe tamanho, embalagem, ambiente, quantidade, arte e aplicação. Identificaremos informações ausentes e o próximo passo prático.", ctaLabel: "Revisar o seu projeto",
  },
  ru: {
    primaryCta: "Отправить проект на проверку", secondaryCta: "Посмотреть применения", reviewAriaLabel: "Данные для проверки проекта этикетки",
    chooserEyebrow: "Найдите отправную точку", chooserTitle: "Выбирайте по применению, материалу, свойствам или формату рулона", chooserDescription: "Начните с известных параметров. Итоговая рекомендация связывает упаковку, клей, печатную поверхность, защиту и формат поставки.", chooserLink: "Посмотреть все варианты",
    paths: [
      { title: "Этикетки по отраслям", description: "Начните с продукта, упаковки и известных рисков применения." },
      { title: "Материалы этикеток", description: "Сравните бумагу, BOPP, PET и специальные материалы, не считая название гарантией свойств." },
      { title: "Специальные свойства", description: "Определите условия воздействия воды, масла, холода, химикатов или требования безопасности." },
      { title: "Рулоны и формат печати", description: "Согласуйте рулон с ручным применением, печатью по требованию или автоматическим аппликатором." },
    ],
    applicationsEyebrow: "Применения для упаковки", applicationsTitle: "Этикетки для распространённых видов упаковки", applicationsDescription: "Начните с продукта и упаковки, затем определите воздействия и производственные параметры.", applicationsLink: "Все отрасли", viewApplication: "Смотреть применение",
    workflowEyebrow: "Этапы проекта", workflowTitle: "От утверждённой спецификации до готовых рулонов", workflowDescription: "Повторяемый заказ начинается до печати: подтверждаются условия, версии, проверки и параметры рулона.",
    steps: [
      { title: "Определить применение", detail: "Укажите упаковку, содержимое, среду, способ нанесения и основной риск." },
      { title: "Проверить конструкцию", detail: "Лицевой материал, клей, краска, защита, высечка и рулон рассматриваются вместе." },
      { title: "Подтвердить образец", detail: "Критичные свойства проверяются на реальной упаковке в согласованных условиях." },
      { title: "Произвести по утверждению", detail: "Версии, параметры рулона, контроль и упаковка следуют подтверждённой спецификации." },
    ],
    capabilityTitle: "Конструкция этикетки для конечного применения", capabilityDescription: "Печать, защита, высечка, подложка и поставка в рулонах проверяются по утверждённому макету и требованиям.", capabilityBullets: ["Семицветная флексографская печать", "Ламинация и высечка в линии", "Печать по клеевой стороне в зависимости от конструкции", "Контроль, резка и управление параметрами рулона"], capabilityLink: "Печать и отделка",
    faqEyebrow: "Перед запросом цены", faqTitle: "Частые вопросы об этикетках на заказ", faqDescription: "Точные данные помогают подготовить полезную рекомендацию, образец и расчёт.",
    faqs: [
      { q: "Какие данные нужны для проверки проекта?", a: "Укажите размер, материал и форму упаковки, содержимое, среду, количество, готовность макета и способ нанесения. Для рулонов добавьте втулку, диаметр и направление намотки." },
      { q: "Можете ли вы рекомендовать материал и клей?", a: "Да, после определения поверхности, воздействий, нанесения и срока службы. Рекомендация остаётся проектной до испытания образца на реальной упаковке." },
      { q: "Можно ли объединить несколько SKU или кодов?", a: "Да, если определены матрица SKU, утверждение макетов, количества, правила данных и идентификация упаковки." },
    ],
    ctaTitle: "Отправьте требования на проверку", ctaDescription: "Сообщите размер, упаковку, среду, количество, состояние макета и способ нанесения. Мы укажем недостающие данные и следующий практический шаг.", ctaLabel: "Отправить проект",
  },
  ja: {
    primaryCta: "ラベル案件を相談する", secondaryCta: "用途別に見る", reviewAriaLabel: "ラベル案件の確認に必要な情報",
    chooserEyebrow: "選び方の入口", chooserTitle: "用途・素材・性能・ロール仕様から選ぶ", chooserDescription: "分かっている条件から始め、最終的には容器、粘着剤、印刷面、保護、納品形態を一つの仕様として確認します。", chooserLink: "すべての選択肢を見る",
    paths: [
      { title: "業界・用途別ラベル", description: "製品、容器、想定される不具合リスクから検討を始めます。" },
      { title: "ラベル素材", description: "紙、BOPP、PET、特殊素材を、素材名だけで性能を判断せず比較します。" },
      { title: "性能・特殊ラベル", description: "水、油、低温、薬品、セキュリティ要件の具体的な条件を定義します。" },
      { title: "ロール・印刷形式", description: "手貼り、後印刷、自動貼付機に合わせてロールと梱包を設計します。" },
    ],
    applicationsEyebrow: "包装用途", applicationsTitle: "代表的な包装用途向けラベル", applicationsDescription: "製品と容器から始め、性能に影響する曝露条件と生産条件を確認します。", applicationsLink: "すべての業界を見る", viewApplication: "用途を見る",
    workflowEyebrow: "案件の進め方", workflowTitle: "承認仕様から完成ロールまで", workflowDescription: "安定したリピート生産のため、印刷前に使用条件、版、検査基準、ロール仕様を確認します。",
    steps: [
      { title: "用途を定義", detail: "容器、内容物、環境、貼付方法、主な不具合リスクを共有します。" },
      { title: "構成を検討", detail: "基材、粘着剤、インキ、表面保護、抜き、ロールを一体で検討します。" },
      { title: "サンプルと仕様を確認", detail: "重要性能を実容器と合意した条件で確認します。" },
      { title: "承認内容で生産", detail: "版、ロール、検査、梱包は確定仕様に従います。" },
    ],
    capabilityTitle: "最終用途に合わせた一つのラベル構成", capabilityDescription: "印刷方式、表面保護、抜き、ライナー、ロール納品を、承認データと用途要件に照らして確認します。", capabilityBullets: ["7色フレキソ印刷", "インラインラミネート・抜き加工", "構成に応じた糊面印刷", "検査・スリット・ロール仕様管理"], capabilityLink: "印刷・加工能力を見る",
    faqEyebrow: "見積もり依頼の前に", faqTitle: "カスタムラベルのよくある質問", faqDescription: "条件が明確であるほど、素材提案、サンプル計画、見積もりが具体的になります。",
    faqs: [
      { q: "案件確認には何が必要ですか？", a: "サイズ、容器の材質と形状、内容物、使用環境、数量、データ状況、貼付方法をご共有ください。ロールの場合は紙管、最大外径、巻き方向も有用です。" },
      { q: "素材と粘着剤を提案できますか？", a: "表面、曝露条件、貼付方法、想定使用期間を確認後に提案します。実容器でのサンプル確認までは案件ごとの候補です。" },
      { q: "複数SKUや可変コードに対応できますか？", a: "SKU一覧、データ承認、数量、可変ルール、梱包識別を定義できれば対応可能です。" },
    ],
    ctaTitle: "ラベル要件をお送りください", ctaDescription: "サイズ、容器、使用環境、数量、データ状況、貼付方法を共有してください。不足仕様と次の実務ステップを確認します。", ctaLabel: "ラベル案件を相談する",
  },
  ar: {
    primaryCta: "مراجعة مشروع الملصق", secondaryCta: "تصفح التطبيقات", reviewAriaLabel: "المعلومات المستخدمة لمراجعة مشروع الملصق",
    chooserEyebrow: "ابدأ من المعلومات المتاحة", chooserTitle: "اختر حسب التطبيق أو المادة أو الأداء أو مواصفات اللفة", chooserDescription: "ابدأ بالجزء المعروف من المشروع. يجب أن يربط الاقتراح النهائي العبوة واللاصق وسطح الطباعة والحماية وشكل التسليم.", chooserLink: "عرض جميع الخيارات",
    paths: [
      { title: "ملصقات حسب الصناعة", description: "ابدأ بالمنتج والعبوة ومخاطر الاستخدام المعروفة." },
      { title: "مواد الملصقات", description: "قارن الورق وBOPP وPET والمواد الخاصة دون اعتبار اسم المادة ضماناً للأداء." },
      { title: "الأداء والملصقات المتخصصة", description: "حدد ظروف الماء والزيت والتجميد والمواد الكيميائية أو الأمان." },
      { title: "اللفائف وتنسيق الطباعة", description: "طابق اللفة مع الاستخدام اليدوي أو الطباعة عند الطلب أو آلة التطبيق التلقائي." },
    ],
    applicationsEyebrow: "تطبيقات العبوات", applicationsTitle: "ملصقات لتطبيقات العبوات الشائعة", applicationsDescription: "ابدأ بالمنتج والعبوة، ثم حدد ظروف التعرض وتفاصيل الإنتاج التي تؤثر في الأداء.", applicationsLink: "عرض جميع الصناعات", viewApplication: "عرض التطبيق",
    workflowEyebrow: "سير المشروع", workflowTitle: "من المواصفة المعتمدة إلى اللفائف النهائية", workflowDescription: "يبدأ العمل القابل للتكرار قبل الطباعة بتأكيد الظروف والإصدارات والفحوصات ومواصفات اللفة.",
    steps: [
      { title: "تحديد التطبيق", detail: "شارك نوع العبوة والمحتوى والبيئة وطريقة التطبيق والخطر الرئيسي." },
      { title: "مراجعة البنية", detail: "تتم مراجعة المادة واللاصق والحبر والحماية والقص واللفة معاً." },
      { title: "تأكيد العينة والمواصفة", detail: "يتم فحص الأداء الحرج على العبوة الفعلية ضمن الظروف المتفق عليها." },
      { title: "الإنتاج حسب الاعتماد", detail: "تتبع الإصدارات واللفة والفحص والتعبئة المواصفة المؤكدة." },
    ],
    capabilityTitle: "بنية ملصق واحدة مجهزة للتطبيق النهائي", capabilityDescription: "تتم مراجعة الطباعة والحماية والقص والبطانة وتسليم اللفة مقابل التصميم ومتطلبات التطبيق المعتمدة.", capabilityBullets: ["طباعة فليكسو بسبعة ألوان", "تغليف وقص ضمن خط الإنتاج", "طباعة على جهة اللاصق حسب البنية", "فحص وتقطيع وضبط مواصفات اللفة"], capabilityLink: "مراجعة الطباعة والتشطيب",
    faqEyebrow: "قبل طلب السعر", faqTitle: "أسئلة شائعة حول الملصقات المخصصة", faqDescription: "تؤدي المدخلات الواضحة إلى مراجعة أفضل للمادة وخطة العينة وعرض السعر.",
    faqs: [
      { q: "ما المعلومات المطلوبة لمراجعة المشروع؟", a: "أرسل المقاس ومادة العبوة وشكلها والمحتوى وبيئة الاستخدام والكمية وحالة التصميم وطريقة التطبيق. وللفائف أضف القلب والقطر واتجاه الفك إن أمكن." },
      { q: "هل يمكنكم اقتراح المادة واللاصق؟", a: "نعم بعد تحديد السطح والتعرض وطريقة التطبيق والعمر المتوقع. يبقى الاقتراح خاصاً بالمشروع حتى اختبار العينة على العبوة الفعلية." },
      { q: "هل يمكن أن يشمل المشروع عدة SKU أو رموزاً متغيرة؟", a: "نعم عند تحديد قائمة SKU واعتماد التصاميم والكميات وقواعد البيانات وتعريف العبوات." },
    ],
    ctaTitle: "أرسل متطلبات الملصق للمراجعة", ctaDescription: "شارك المقاس والعبوة والبيئة والكمية والتصميم وطريقة التطبيق. سنحدد المواصفات الناقصة والخطوة العملية التالية.", ctaLabel: "مراجعة مشروع الملصق",
  },
};

function getFoundation(locale: Exclude<Locale, "en">) {
  if (locale === "es") return spanishFoundation;
  const catalog = localizedProductCatalogCopy[locale];
  const applicationIndexes = [0, 2, 7, 1, 3, 4, 5];
  return {
    eyebrow: catalog.eyebrow,
    heroTitle: catalog.heroTitle,
    heroDescription: catalog.heroDescription,
    briefInputs: catalog.briefInputs,
    applicationDescriptions: applicationIndexes.map((index) => catalog.industryDescriptions[index]),
  };
}

export function getLocalizedHomeCopy(locale: Locale): LocalizedHomeCopy {
  if (locale === "en") return englishCopy;
  const foundation = getFoundation(locale);
  return {
    metaTitle: `${foundation.heroTitle} | INKO`,
    metaDescription: foundation.heroDescription,
    ...foundation,
    ...supplements[locale],
  };
}

export const localizedHomeAlternates = {
  en: "https://inkolabels.com",
  es: "https://inkolabels.com/es",
  fr: "https://inkolabels.com/fr",
  de: "https://inkolabels.com/de",
  pt: "https://inkolabels.com/pt",
  ru: "https://inkolabels.com/ru",
  ja: "https://inkolabels.com/ja",
  ar: "https://inkolabels.com/ar",
  "x-default": "https://inkolabels.com",
};
