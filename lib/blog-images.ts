// Blog post featured images — keyed by the English slug so every language
// variant (which carries a slugEn field) resolves to the same asset.

export interface BlogImage {
  src: string;
  alt: string;
}

export const blogImages: Record<string, BlogImage> = {
  "how-to-choose-label-material": {
    src: "/manus-storage/hero-labels-showcase_bfe5db00.webp",
    alt: "Selection of custom label materials including BOPP, PET, paper and metallic film",
  },
  "foil-stamping-vs-metallic-ink": {
    src: "/manus-storage/product-supplement-labels_0b224cc0.webp",
    alt: "Premium labels with metallic foil and printed effects on supplement bottles",
  },
  "cosmetic-label-requirements": {
    src: "/manus-storage/product-cosmetic-labels_3696937e.webp",
    alt: "Printed cosmetic and skincare labels on bottles and jars",
  },
  "low-moq-label-printing-guide": {
    src: "/manus-storage/product-food-labels_1701c8ab.webp",
    alt: "Custom food labels across multiple package formats for small brands",
  },
  "pet-food-label-design-tips": {
    src: "/manus-storage/product-petfood-labels_ecc6466e.webp",
    alt: "Printed labels on pet food bags and packaging",
  },
};

const fallback: BlogImage = {
  src: "/manus-storage/hero-labels-showcase_bfe5db00.webp",
  alt: "Custom printed labels across bottles, jars and packaged products",
};

export function getBlogImage(slugEn: string | undefined): BlogImage {
  if (!slugEn) return fallback;
  return blogImages[slugEn] ?? fallback;
}
