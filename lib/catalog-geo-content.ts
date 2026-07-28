import type { CatalogPath } from "@/lib/label-catalog";

export type HubFaq = {
  question: string;
  answer: string;
};

export type HubComparison = {
  title: string;
  intro: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};

export type HubGeoContent = {
  answerTitle: string;
  answer: string;
  reviewScope: string;
  faqs: readonly HubFaq[];
  comparison?: HubComparison;
};

export const catalogReviewDate = "2026-07-28";
export const catalogReviewDateLabel = "July 28, 2026";
export const catalogReviewOwner = "INKO Labels application and production team";

export const productsGeoContent: HubGeoContent = {
  answerTitle: "How should a buyer use this label catalog?",
  answer: "Start with the information your team can define most accurately. Use the industry route when the package and contents are known, the material route when comparing facestocks, the performance route when solving an exposure risk, and the roll route when printer or applicator compatibility drives the specification. The final construction still needs review on the actual package and operating conditions.",
  reviewScope: "Catalog ownership, application inputs, material and adhesive boundaries, performance-test conditions, and roll-format requirements.",
  faqs: [
    {
      question: "Which product path should I use first?",
      answer: "Start by industry if you know the packaged product, by material if you are comparing facestocks, by performance if you are solving a failure risk, or by roll format if a printer or applicator controls the specification.",
    },
    {
      question: "Does choosing a label material complete the specification?",
      answer: "No. A facestock name is only a starting point. The adhesive, ink, protection, container surface, exposure conditions and application method must also be reviewed.",
    },
    {
      question: "What information should I prepare for a label recommendation?",
      answer: "Prepare the package or container, contents, application surface, storage and service environment, label size, artwork status, quantity, and any printer or applicator requirements.",
    },
    {
      question: "How are durability requirements confirmed?",
      answer: "Define the exposure medium, temperature, contact method, duration, cycles and acceptable result. Critical performance should then be checked on representative materials or the actual package before approval.",
    },
    {
      question: "Can one construction be used across every SKU and package?",
      answer: "Only after the relevant differences are reviewed. Container resin, coatings, curvature, contents, storage and labeling equipment can change the suitable construction between SKUs.",
    },
  ],
};

const industryContent: HubGeoContent = {
  answerTitle: "Why start label selection by industry?",
  answer: "An industry route groups the package, contents, storage and production risks that usually need to be reviewed together. It helps identify a candidate construction quickly, but the final label should still be confirmed against the actual container, formula, environment and application method.",
  reviewScope: "Packaging surfaces, contents, storage, handling, artwork control and application-method inputs across the listed industries.",
  comparison: {
    title: "Industry review starting points",
    intro: "Use the packaged product to identify the first questions; do not treat an industry name as a complete label specification.",
    headers: ["Packaging situation", "First inputs to define", "Common risk to check"],
    rows: [
      ["Chilled beverages", "Bottle or can, application temperature, refrigeration and ice", "Condensation, edge lift and print protection"],
      ["Food and oily products", "Pack surface, fill process, storage and contents", "Oil, moisture, migration and handling"],
      ["Cosmetics and personal care", "Container resin, formula, squeeze and decoration", "Oil, water, abrasion and label distortion"],
      ["Supplements and small packs", "Copy density, SKU matrix, barcode and approval status", "Legibility, version control and reconciliation"],
      ["Industrial and chemical use", "Substrate, exposure medium, temperature and service life", "Adhesion, chemical attack, abrasion and traceability"],
    ],
  },
  faqs: [
    {
      question: "Is an industry label construction suitable for every package in that category?",
      answer: "No. Industry pages identify common starting points. Different container resins, coatings, contents, storage conditions and application methods can require different adhesives, facestocks or protection.",
    },
    {
      question: "What package details matter most at the start?",
      answer: "Share the container or pack material, shape, surface treatment, contents, filling process, application temperature, storage and handling route.",
    },
    {
      question: "How should multi-SKU projects be reviewed?",
      answer: "Use an SKU matrix that records package differences, artwork status, variable data, quantity, approval owner, roll requirements and packing identity for each version.",
    },
    {
      question: "Can regulatory copy be approved from the label category alone?",
      answer: "No. Required copy and documentation depend on the product, destination market and project evidence. Artwork and supporting documents should be reviewed through the buyer's own compliance process.",
    },
    {
      question: "When is a real-package test useful?",
      answer: "Use representative or actual packs when surface energy, curvature, squeeze, condensation, oil, chemicals, cold service or automatic application could affect the result.",
    },
  ],
};

const materialsContent: HubGeoContent = {
  answerTitle: "How should label materials be compared?",
  answer: "Compare materials as construction starting points, not as performance guarantees. Paper, BOPP, PE, PET and specialty facestocks differ in appearance, stiffness and response to moisture or movement, while the adhesive, print system and protection determine how the complete label behaves on the actual package.",
  reviewScope: "Facestock appearance and mechanics, container compatibility, adhesive inputs, exposure limits, print protection and finishing decisions.",
  comparison: {
    title: "Material starting-point comparison",
    intro: "This table narrows the first discussion. Final suitability depends on the complete construction and defined use conditions.",
    headers: ["Material family", "Useful starting point", "Confirm before approval"],
    rows: [
      ["Paper", "Tactile or conventional presentation in mainly dry use", "Moisture, edge exposure, coating, curve and protective finish"],
      ["White BOPP", "Opaque film with a clean white print base", "Container resin, squeeze, moisture, opacity, adhesive and laminate"],
      ["Clear BOPP", "Transparent appearance on clear or coloured packs", "White ink, adhesive visibility, bubbles, mould seams and application"],
      ["PE film", "Flexible facestock for squeezable or shape-changing packs", "Container movement, adhesive, print protection and dispensing use"],
      ["PET and durable films", "Stiffer film for defined durable-identification tasks", "Surface energy, heat, chemicals, abrasion and required service life"],
      ["Kraft and specialty stocks", "Controlled texture, metallic or decorative direction", "Print contrast, moisture, colour interaction, decoration and conversion"],
    ],
  },
  faqs: [
    {
      question: "Is BOPP automatically waterproof?",
      answer: "No. BOPP is a moisture-resistant film starting point, but water performance also depends on the adhesive, ink, laminate, label edges, container and exposure method.",
    },
    {
      question: "When should paper labels be considered?",
      answer: "Paper can suit dry packaging and projects that value texture or a conventional appearance. Moisture, oils, abrasion, container curvature and protection still need review.",
    },
    {
      question: "What is the difference between BOPP, PE and PET label films?",
      answer: "BOPP is a common packaging film, PE is more flexible for squeezable packs, and PET is typically stiffer for defined durability tasks. Thickness, adhesive and finish can change the result within each family.",
    },
    {
      question: "How is a clear no-label-look construction reviewed?",
      answer: "Review container clarity, mould seams, surface coatings, adhesive visibility, white ink, trapped air, label geometry and the actual application process.",
    },
    {
      question: "Should the adhesive be selected separately from the facestock?",
      answer: "The adhesive and facestock should be reviewed as one construction. Surface energy, texture, cleanliness, application temperature, dwell time and removal needs all affect adhesive choice.",
    },
  ],
};

const performanceContent: HubGeoContent = {
  answerTitle: "What makes a label performance requirement testable?",
  answer: "A performance word such as waterproof, oil-resistant, freezer-safe or chemical-resistant becomes useful only when the exposure is defined. Record the actual surface, medium, concentration where relevant, contact method, temperature, duration, cycles and pass criteria before comparing constructions or approving production.",
  reviewScope: "Exposure definitions, representative test methods, pass criteria, adhesive and print-protection boundaries, and conditional performance wording.",
  comparison: {
    title: "Define the test before the claim",
    intro: "Use these inputs to turn a broad durability request into a reviewable requirement.",
    headers: ["Performance request", "Conditions to record", "Example pass criteria"],
    rows: [
      ["Water or condensation", "Splash, immersion or cycles; temperature; time; container", "No unacceptable lift, movement, loss of copy or visual damage"],
      ["Oil resistance", "Oil or formula; contact path; duration; temperature", "Adhesion and agreed print appearance remain acceptable"],
      ["Freezer service", "Application and service temperature; frost; dwell; cycles", "No unacceptable edge lift, cracking or loss of readability"],
      ["Chemical resistance", "Chemical; concentration; splash, wipe or immersion; time", "Defined adhesion, legibility and surface appearance remain acceptable"],
      ["High temperature", "Peak and continuous temperature; duration; cycles; surface", "No unacceptable movement, shrinkage, loss of adhesion or readability"],
    ],
  },
  faqs: [
    {
      question: "What information is needed to review a waterproof label?",
      answer: "Define whether exposure is condensation, splash, washing or immersion, plus the temperature, duration, cycles, container and acceptable post-test condition.",
    },
    {
      question: "Does a durable film guarantee chemical resistance?",
      answer: "No. Chemical resistance depends on the specific chemical, concentration, contact method, time, temperature, ink, protection, adhesive and application surface.",
    },
    {
      question: "How are freezer application and freezer service different?",
      answer: "Application temperature is the condition when the label is first applied; service temperature is what it experiences later. A label applied warm and then frozen can require a different adhesive review from one applied to an already cold or frosted pack.",
    },
    {
      question: "What should a performance pass criterion include?",
      answer: "State what level of edge lift, movement, residue, print change, barcode readability or visual change is acceptable after the defined exposure and conditioning period.",
    },
    {
      question: "When should performance be tested on the actual package?",
      answer: "Actual-package testing is useful when the surface, coating, curvature, contents, application process or exposure route may differ from a standard laboratory substrate.",
    },
  ],
};

const rollsContent: HubGeoContent = {
  answerTitle: "Which roll specifications must be confirmed?",
  answer: "A roll label specification connects the label construction to a printer, hand-use process or automatic applicator. Confirm label size and orientation, core, maximum outside diameter, unwind direction, liner, gap or mark, sensing method, roll quantity and line speed before production packing is approved.",
  reviewScope: "Printer and applicator compatibility, web direction, core and outside diameter, liner and sensing, roll packing, SKU identity and line-trial inputs.",
  comparison: {
    title: "Roll specification checklist",
    intro: "Machine compatibility depends on the complete roll build, not only the label dimensions.",
    headers: ["Specification", "Why it matters", "Evidence to provide"],
    rows: [
      ["Core and maximum OD", "Controls whether the roll fits and clears the machine", "Core ID, flange or holder limits, and maximum loaded diameter"],
      ["Unwind and copy orientation", "Positions the label correctly at dispense or print", "Machine diagram, approved sample or numbered unwind reference"],
      ["Liner, gap and sensing", "Affects web tracking and label detection", "Sensor type, gap or mark requirement, liner preference and printer model"],
      ["Label pitch and die tolerance", "Affects registration and dispensing stability", "Finished size, corner radius, repeat, gap and tolerance requirement"],
      ["Roll quantity and splices", "Affects changeovers, packing and reconciliation", "Labels per roll, splice rules, SKU identity and packing labels"],
      ["Line speed and trial condition", "Reveals feed, peel and application limits", "Target speed, container presentation and representative trial setup"],
    ],
  },
  faqs: [
    {
      question: "What is label unwind direction?",
      answer: "Unwind direction describes which edge and copy orientation lead as labels come off the roll. It must match the printer or applicator setup and should be confirmed with a diagram or approved sample.",
    },
    {
      question: "How are core size and roll diameter selected?",
      answer: "Use the machine's mandrel or holder size, available clearance, roll weight, changeover preference and label quantity. Confirm both core inside diameter and maximum outside diameter.",
    },
    {
      question: "Why do liner and sensing method matter?",
      answer: "The printer or applicator may detect a gap, black mark, notch or other feature. Liner opacity, thickness, stiffness and release can affect sensing, feeding and dispensing.",
    },
    {
      question: "Should a trial roll be approved before a full run?",
      answer: "A representative trial is useful when machine fit, sensing, high line speed, small labels, unusual shapes or a new construction creates compatibility risk.",
    },
    {
      question: "How should multiple SKUs be packed and identified?",
      answer: "Define the SKU matrix, labels per roll, roll and carton identity, artwork revision, sequence rules where relevant, and reconciliation or replacement requirements before packing.",
    },
  ],
};

export const catalogGeoContentByKey: Record<CatalogPath["key"], HubGeoContent> = {
  industry: industryContent,
  materials: materialsContent,
  performance: performanceContent,
  rolls: rollsContent,
};
