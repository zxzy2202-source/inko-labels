const defaultProductImage = "/manus-storage/hero-labels-showcase_bfe5db00.jpg";

const productCardImages: Record<string, string> = {
  "cosmetic-labels": "/manus-storage/product-hero-cosmetic.jpg",
  "essential-oil-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
  "peptide-labels": "/manus-storage/product-supplement-labels_0b224cc0.jpg",
  "peptide-vial-labels": "/manus-storage/product-supplement-labels_0b224cc0.jpg",
  "food-labels": "/manus-storage/product-hero-food.jpg",
  "food-packaging-labels": "/manus-storage/product-hero-food.jpg",
  "beverage-labels": "/manus-storage/product-hero-beverage.jpg",
  "beverage-bottle-labels": "/manus-storage/product-hero-beverage.jpg",
  "wine-spirits-labels": "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  "supplement-labels": "/manus-storage/product-supplement-labels_0b224cc0.jpg",
  "pet-food-labels": "/manus-storage/product-petfood-labels_ecc6466e.jpg",
  "pet-product-labels": "/manus-storage/product-petfood-labels_ecc6466e.jpg",
  "wet-wipes-personal-care-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "resealable-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "resealable-wet-wipes-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "waterproof-labels": "/manus-storage/product-hero-beverage.jpg",
  "waterproof-condensation-resistant-labels": "/manus-storage/product-hero-beverage.jpg",
  "freezer-labels": "/manus-storage/product-food-labels_1701c8ab.jpg",
  "cold-chain-frozen-food-labels": "/manus-storage/product-food-labels_1701c8ab.jpg",
  "paper-labels": "/manus-storage/product-hero-food.jpg",
  "kraft-labels": "/manus-storage/product-food-labels_1701c8ab.jpg",
  "kraft-paper-labels": "/manus-storage/product-food-labels_1701c8ab.jpg",
  "bopp-labels": "/manus-storage/product-hero-cosmetic.jpg",
  "white-bopp-labels": "/manus-storage/product-hero-cosmetic.jpg",
  "clear-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "clear-bopp-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "metallic-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
  "metallic-specialty-labels": "/manus-storage/product-essential-oil-labels_ba7458ab.jpg",
  "industrial-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "industrial-chemical-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "household-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "household-cleaning-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "automotive-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "automotive-lubricant-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "electronics-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "chemical-resistant-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "high-temp-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "barcode-labels": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "variable-data-labels": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "blank-roll-labels": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "machine-ready-roll-labels": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "custom-printed-roll-labels": "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  "multi-sku-short-run-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "sheet-labels": "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  "tamper-evident-labels": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "oil-resistant-labels": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "oem-odm-label-supply": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "by-industry": "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
  "materials": "/manus-storage/product-cosmetic-labels_3696937e.jpg",
  "performance": "/manus-storage/product-industrial-labels_6294141b.jpg",
  "roll-labels": "/manus-storage/factory-production-line_3b0322fe.jpg",
  "printing-finishing": "/manus-storage/factory-production-line_3b0322fe.jpg",
};

const productImageAlts: Record<string, string> = {
  "/manus-storage/hero-labels-showcase_bfe5db00.jpg": "Printed label samples across bottles, jars and packaged products",
  "/manus-storage/product-hero-cosmetic.jpg": "Printed cosmetic labels on bottles and jars",
  "/manus-storage/product-cosmetic-labels_3696937e.jpg": "Printed labels on cosmetic and personal-care packaging",
  "/manus-storage/product-essential-oil-labels_ba7458ab.jpg": "Printed labels on small essential-oil bottles",
  "/manus-storage/product-hero-food.jpg": "Printed labels on food bottles, jars and packaging",
  "/manus-storage/product-food-labels_1701c8ab.jpg": "Printed labels across food packaging formats",
  "/manus-storage/product-hero-beverage.jpg": "Printed labels on beverage bottles",
  "/manus-storage/product-supplement-labels_0b224cc0.jpg": "Printed labels on supplement bottles",
  "/manus-storage/product-petfood-labels_ecc6466e.jpg": "Printed labels on pet-product packaging",
  "/manus-storage/product-industrial-labels_6294141b.jpg": "Durable printed labels on industrial containers",
  "/manus-storage/factory-production-line_3b0322fe.jpg": "Printed roll labels running through label production equipment",
};

export function getProductCardImage(pathOrSlug: string) {
  const path = pathOrSlug.split("?")[0].replace(/\/$/, "");
  const slug = path.split("/").filter(Boolean).pop() ?? path;
  return productCardImages[slug] ?? defaultProductImage;
}

export function getProductCardImageAlt(pathOrSlug: string) {
  return productImageAlts[getProductCardImage(pathOrSlug)] ?? "Printed custom label samples for packaged products";
}
