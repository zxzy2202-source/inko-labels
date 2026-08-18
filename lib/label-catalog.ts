export type CatalogItem = {
  title: string;
  href: string;
  summary: string;
  review: string;
};

export type CatalogPath = {
  key: "industry" | "materials" | "performance" | "rolls";
  title: string;
  shortTitle: string;
  href: string;
  description: string;
  coreValue: string;
  prompt: string;
  items: CatalogItem[];
};

const industries: CatalogItem[] = [
  { title: "Beverage Bottle Labels", href: "/products/beverage-bottle-labels", summary: "Labels for chilled bottles, cans and condensation-heavy use.", review: "Bottle material, application temperature, refrigeration, ice and laminate." },
  { title: "Food Packaging Labels", href: "/products/food-packaging-labels", summary: "Application-specific labels for jars, bottles, pouches and cartons.", review: "Package surface, fill process, storage, oil or moisture exposure and artwork." },
  { title: "Cosmetic & Skincare Labels", href: "/products/cosmetic-labels", summary: "Custom labels for skincare bottles, jars, tubes, haircare, fragrance and colour cosmetics.", review: "Container resin or glass, product contents, wet or oily exposure, decoration, SKU control and roll application." },
  { title: "Supplement Labels", href: "/products/supplement-labels", summary: "Bottle and jar labels for detailed copy and controlled artwork versions.", review: "HDPE, PET or glass, small text, SKU count, artwork approval and storage." },
  { title: "Wine & Spirits Labels", href: "/products/wine-spirits-labels", summary: "Paper and film constructions for premium bottles and craft beverages.", review: "Bottle finish, wet exposure, paper texture, decoration and application method." },
  { title: "Essential Oil Labels", href: "/products/essential-oil-labels", summary: "Small-format labels for dropper bottles, vials and aromatherapy products.", review: "Bottle material, oil contact, label size, text legibility and finish." },
  { title: "Wet Wipes & Personal Care Labels", href: "/products/wet-wipes-personal-care-labels", summary: "Resealable and pressure-sensitive constructions for flexible packs.", review: "Pack film, repeated opening, moisture, adhesive area and dispensing use." },
  { title: "Peptide & Small Vial Labels", href: "/products/peptide-vial-labels", summary: "Compact labels for small bottles and multi-SKU identification projects.", review: "Vial diameter, storage conditions, small text, barcode and version control." },
  { title: "Cold Chain & Frozen Food Labels", href: "/products/cold-chain-frozen-food-labels", summary: "Constructions selected for chilled, frozen and temperature-change conditions.", review: "Application temperature, service temperature, condensation, dwell time and pack." },
  { title: "Pet Product Labels", href: "/products/pet-product-labels", summary: "Labels for pet food, supplements, grooming and care packaging.", review: "Bag, jar or bottle, grease, moisture, refrigeration, SKU count and artwork." },
  { title: "Industrial & Chemical Labels", href: "/products/industrial-chemical-labels", summary: "Identification labels for demanding industrial packaging and equipment use.", review: "Substrate, chemicals, temperature, service life, print protection and traceability." },
  { title: "Household & Cleaning Labels", href: "/products/household-cleaning-labels", summary: "Durable labels for cleaners, detergents and household containers.", review: "Chemical exposure, bottle resin, squeeze behavior, abrasion and storage." },
  { title: "Automotive & Lubricant Labels", href: "/products/automotive-lubricant-labels", summary: "Labels selected around oils, chemicals and durable product identification.", review: "Container resin, oil contact, abrasion, temperature and required service life." },
  { title: "Electronics Labels", href: "/products/electronics-labels", summary: "Identification labels for devices, components, enclosures and electronic assemblies.", review: "Substrate, available area, heat, abrasion, barcode or serial data and required service life." },
  { title: "Agricultural Labels", href: "/products/agricultural-labels", summary: "Labels for agricultural containers, supplies and outdoor or handling-intensive applications.", review: "Container, chemical or moisture exposure, storage, handling, required copy and traceability." },
];

const materials: CatalogItem[] = [
  { title: "White BOPP Labels", href: "/products/white-bopp-labels", summary: "Opaque polypropylene film for a clean white print base.", review: "Bottle resin, squeeze, moisture, adhesive, opacity and laminate." },
  { title: "Clear BOPP Labels", href: "/products/clear-bopp-labels", summary: "Transparent film for clear containers and a no-label-look direction.", review: "Container clarity, adhesive visibility, white ink, bubbles and application." },
  { title: "Paper Labels", href: "/products/paper-labels", summary: "Coated and uncoated papers for dry packaging and tactile presentation.", review: "Moisture, container curve, surface coating, adhesive and protective finish." },
  { title: "Kraft Paper Labels", href: "/products/kraft-paper-labels", summary: "Natural-looking paper labels for artisan and specialty packaging.", review: "Print contrast, moisture, texture, container surface and decoration." },
  { title: "PET & Durable Film Labels", href: "/products/pet-durable-film-labels", summary: "Film options for durable identification and longer service requirements.", review: "Surface energy, chemicals, heat, abrasion, expected life and print protection." },
  { title: "PE Film Labels", href: "/products/pe-film-labels", summary: "Flexible film labels for squeezable or shape-changing plastic containers.", review: "Container resin, squeeze behavior, moisture or chemical exposure, adhesive and print protection." },
  { title: "Metallic & Specialty Labels", href: "/products/metallic-specialty-labels", summary: "Metallic film and specialty constructions for controlled visual effects.", review: "Artwork, opacity, color interaction, decoration, application and finish." },
];

const performance: CatalogItem[] = [
  { title: "Waterproof & Condensation-Resistant Labels", href: "/products/waterproof-condensation-resistant-labels", summary: "Constructions selected for chilled and wet-use packaging.", review: "Water source, condensation cycle, temperature, duration, container and pass criteria." },
  { title: "Oil-Resistant Labels", href: "/products/oil-resistant-labels", summary: "Labels reviewed for essential oils, food oils and lubricants.", review: "Oil type, concentration, contact method, duration, surface and laminate." },
  { title: "Freezer-Safe Labels", href: "/products/freezer-labels", summary: "Labels selected around cold application and frozen service conditions.", review: "Application temperature, service temperature, frost, dwell time and packaging." },
  { title: "Chemical-Resistant Labels", href: "/products/chemical-resistant-labels", summary: "Constructions evaluated against defined chemical exposure.", review: "Chemical, concentration, splash or immersion, time, temperature and judgment standard." },
  { title: "Tamper-Evident Labels", href: "/products/tamper-evident-labels", summary: "Opening-indication and security constructions for defined packaging tasks.", review: "Package geometry, evidence requirement, substrate, removal method and residue." },
  { title: "Resealable Wet Wipes Labels", href: "/products/resealable-wet-wipes-labels", summary: "Repeated-open labels for wet wipes and flexible packaging.", review: "Pack film, opening cycles, moisture, dispensing force and adhesive area." },
  { title: "Barcode & Variable Data Labels", href: "/products/variable-data-labels", summary: "Controlled serial, barcode, QR and multi-SKU label projects.", review: "Data source, code type, scan distance, uniqueness, reconciliation and replacement rules." },
  { title: "High-Temperature Labels", href: "/products/high-temp-labels", summary: "Label constructions reviewed for defined heat exposure and elevated service temperatures.", review: "Application surface, peak and continuous temperature, duration, cycles, abrasion and pass criteria." },
  { title: "High-Tack Labels", href: "/products/high-tack-labels", summary: "Adhesive constructions for difficult, rough or lower-energy application surfaces.", review: "Surface material, texture, cleanliness, application pressure, dwell, temperature and removal requirement." },
  { title: "Removable Labels", href: "/products/removable-labels", summary: "Labels designed around temporary identification and defined clean-removal needs.", review: "Surface, service time, temperature, residue tolerance, removal method and reuse expectations." },
];

const rolls: CatalogItem[] = [
  { title: "Direct Thermal Labels", href: "/products/thermal-labels", summary: "Heat-sensitive labels for on-demand variable information without a ribbon.", review: "Printer model, heat sensitivity, storage, abrasion, moisture, top coating, core and sensing." },
  { title: "Multi-SKU Short-Run Labels", href: "/products/multi-sku-short-run-labels", summary: "Version-controlled label supply for multiple products and languages.", review: "SKU matrix, artwork status, quantities, change control and packing identity." },
  { title: "Custom Printed Roll Labels", href: "/products/custom-printed-roll-labels", summary: "Printed pressure-sensitive labels supplied in rolls.", review: "Label size, material, quantity, core, roll diameter, unwind and packing." },
  { title: "Blank Roll Labels", href: "/products/blank-roll-labels", summary: "Blank labels for thermal transfer, barcode and on-demand printing.", review: "Printer, ribbon, facestock, liner, sensing, core and roll diameter." },
  { title: "Sheet Labels", href: "/products/sheet-labels", summary: "Sheet-format labels for manual application, trials and project-specific use.", review: "Sheet size, printer or hand application, die shape, material and quantity." },
];

export const catalogPaths: CatalogPath[] = [
 { key: "industry", title: "Custom Labels by Industry", shortTitle: "By Industry", href: "/products/by-industry", description: "Start with the product, package and failure risks your team already understands.", coreValue: "Choose a label route around the package, contents and production environment you already know.", prompt: "Tell us what you package and where the label must perform.", items: industries },
   { key: "materials", title: "Label Materials", shortTitle: "By Material", href: "/products/materials", description: "Compare paper, BOPP, PET and specialty facestocks without treating material names as performance guarantees.", coreValue: "Compare facestocks by container, exposure and finish before a material choice reaches production.", prompt: "Share the container, surface and visual direction before choosing a facestock.", items: materials },
   { key: "performance", title: "Performance & Specialty Labels", shortTitle: "By Performance", href: "/products/performance", description: "Define the exposure conditions behind water, oil, freezer, chemical and security requirements.", coreValue: "Turn a failure risk into a testable label brief with clear exposure conditions and pass criteria.", prompt: "Specify the medium, temperature, contact method, time and pass criteria.", items: performance },
   { key: "rolls", title: "Roll Labels & Printing Format", shortTitle: "By Roll Format", href: "/products/roll-labels", description: "Match roll construction and packing to manual use, on-demand printing or an automatic applicator.", coreValue: "Get roll dimensions, sensing and packing aligned with the printer or applicator before production.", prompt: "Send core, roll diameter, unwind, gap, liner, sensor and line information.", items: rolls },
 ];

/** Product detail entries are derived from the catalog so routes and sitemap share one source. */
export const catalogProductItems = catalogPaths.flatMap((path) => path.items)
  .filter((item) => item.href.startsWith("/products/"));

export const catalogProductSlugs = catalogProductItems.map((item) =>
  item.href.slice("/products/".length),
);

function findCatalogItem(href: string) {
  const item = catalogPaths.flatMap((path) => path.items).find((entry) => entry.href === href);

  if (!item) {
    throw new Error(`Catalog item not found: ${href}`);
  }

  return item;
}


export const priorityApplications = [
  { title: "Multi-Brand Machine-Ready Supply", href: "/solutions/oem-odm-label-supply", summary: "A controlled supply route for OEM, ODM and contract manufacturing programs.", review: "Customer and SKU matrix, approval chain, production dates, roll specifications and packing identity." },
  findCatalogItem("/products/custom-printed-roll-labels"),
  findCatalogItem("/products/beverage-bottle-labels"),
  findCatalogItem("/products/food-packaging-labels"),
  findCatalogItem("/products/cosmetic-labels"),
  findCatalogItem("/products/supplement-labels"),
  findCatalogItem("/products/tamper-evident-labels"),
  findCatalogItem("/products/chemical-resistant-labels"),
];
