const defaultProductImage = "/manus-storage/hero-labels-showcase_bfe5db00.webp";

const productCardImages: Record<string, string> = {
  "cosmetic-labels": "/manus-storage/product-hero-cosmetic.webp",
  "essential-oil-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.webp",
  "peptide-labels": "/manus-storage/product-supplement-labels_0b224cc0.webp",
  "peptide-vial-labels": "/manus-storage/product-supplement-labels_0b224cc0.webp",
  "food-labels": "/manus-storage/product-hero-food.webp",
  "food-packaging-labels": "/manus-storage/product-hero-food.webp",
  "beverage-labels": "/manus-storage/product-hero-beverage.webp",
  "beverage-bottle-labels": "/manus-storage/product-hero-beverage.webp",
  "wine-spirits-labels": "/manus-storage/hero-labels-showcase_bfe5db00.webp",
  "supplement-labels": "/manus-storage/product-supplement-labels_0b224cc0.webp",
  "pet-food-labels": "/manus-storage/product-petfood-labels_ecc6466e.webp",
  "pet-product-labels": "/manus-storage/product-petfood-labels_ecc6466e.webp",
  "wet-wipes-personal-care-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "resealable-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "resealable-wet-wipes-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "waterproof-labels": "/manus-storage/product-hero-beverage.webp",
  "waterproof-condensation-resistant-labels": "/manus-storage/product-hero-beverage.webp",
  "freezer-labels": "/manus-storage/product-food-labels_1701c8ab.webp",
  "cold-chain-frozen-food-labels": "/manus-storage/product-food-labels_1701c8ab.webp",
  "paper-labels": "/manus-storage/product-hero-food.webp",
  "kraft-labels": "/manus-storage/product-food-labels_1701c8ab.webp",
  "kraft-paper-labels": "/manus-storage/product-food-labels_1701c8ab.webp",
  "bopp-labels": "/manus-storage/product-hero-cosmetic.webp",
  "white-bopp-labels": "/manus-storage/product-hero-cosmetic.webp",
  "clear-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "clear-bopp-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "metallic-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.webp",
  "metallic-specialty-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.webp",
  "industrial-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "industrial-chemical-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "household-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "household-cleaning-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "automotive-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "automotive-lubricant-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "electronics-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "chemical-resistant-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "high-temp-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "barcode-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "variable-data-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "blank-roll-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "thermal-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "machine-ready-roll-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "custom-printed-roll-labels": "/manus-storage/hero-labels-showcase_bfe5db00.webp",
  "multi-sku-short-run-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "sheet-labels": "/manus-storage/hero-labels-showcase_bfe5db00.webp",
  "tamper-evident-labels": "/manus-storage/product-industrial-labels_6294141b.webp",
  "oil-resistant-labels": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "oem-odm-label-supply": "/manus-storage/factory-production-line_3b0322fe.webp",
  "by-industry": "/manus-storage/hero-labels-showcase_bfe5db00.webp",
  "materials": "/manus-storage/product-cosmetic-labels_3696937e.webp",
  "performance": "/manus-storage/product-industrial-labels_6294141b.webp",
  "roll-labels": "/manus-storage/factory-production-line_3b0322fe.webp",
  "printing-finishing": "/manus-storage/factory-production-line_3b0322fe.webp",
};

const productImageAlts: Record<string, string> = {
  "/manus-storage/hero-labels-showcase_bfe5db00.webp": "Printed label samples across bottles, jars and packaged products",
  "/manus-storage/product-hero-cosmetic.webp": "Printed cosmetic labels on bottles and jars",
  "/manus-storage/product-cosmetic-labels_3696937e.webp": "Printed labels on cosmetic and personal-care packaging",
  "/manus-storage/product-essential-oil-labels_ba7458ab.webp": "Printed labels on small essential-oil bottles",
  "/manus-storage/product-hero-food.webp": "Printed labels on food bottles, jars and packaging",
  "/manus-storage/product-food-labels_1701c8ab.webp": "Printed labels across food packaging formats",
  "/manus-storage/product-hero-beverage.webp": "Printed labels on beverage bottles",
  "/manus-storage/product-supplement-labels_0b224cc0.webp": "Printed labels on supplement bottles",
  "/manus-storage/product-petfood-labels_ecc6466e.webp": "Printed labels on pet-product packaging",
  "/manus-storage/product-industrial-labels_6294141b.webp": "Durable printed labels on industrial containers",
  "/manus-storage/factory-production-line_3b0322fe.webp": "Printed roll labels running through label production equipment",
};

export function getProductCardImage(pathOrSlug: string) {
  const path = pathOrSlug.split("?")[0].replace(/\/$/, "");
  const slug = path.split("/").filter(Boolean).pop() ?? path;
  return productCardImages[slug] ?? defaultProductImage;
}

export function getProductCardImageAlt(pathOrSlug: string) {
  return productImageAlts[getProductCardImage(pathOrSlug)] ?? "Printed custom label samples for packaged products";
}
