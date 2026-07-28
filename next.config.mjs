/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "images.unsplash.com" },
      { protocol: "https", hostname: "storage.manus.space" },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
          { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
          { key: "X-DNS-Prefetch-Control", value: "on" },
        ],
      },
    ];
  },
  async redirects() {
    const productRedirects = {
      "/products/peptide-labels": "/products/peptide-vial-labels",
      "/products/food-labels": "/products/food-packaging-labels",
      "/products/beverage-labels": "/products/beverage-bottle-labels",
      "/products/pet-food-labels": "/products/pet-product-labels",
      "/products/household-labels": "/products/household-cleaning-labels",
      "/products/automotive-labels": "/products/automotive-lubricant-labels",
      "/products/industrial-labels": "/products/industrial-chemical-labels",
      "/products/kraft-labels": "/products/kraft-paper-labels",
      "/products/bopp-labels": "/products/white-bopp-labels",
      "/products/clear-labels": "/products/clear-bopp-labels",
      "/products/metallic-labels": "/products/metallic-specialty-labels",
      "/products/pet-film-labels": "/products/pet-durable-film-labels",
      "/products/waterproof-labels": "/products/waterproof-condensation-resistant-labels",
      "/products/resealable-labels": "/products/resealable-wet-wipes-labels",
      "/products/barcode-labels": "/products/variable-data-labels",
      "/products/short-run-labels": "/products/multi-sku-short-run-labels",
    };

    const capabilityRedirects = {
      "/capabilities": "/capabilities/printing-finishing",
      "/capabilities/flexo-printing": "/capabilities/printing-finishing",
      "/capabilities/adhesive-printing": "/capabilities/printing-finishing",
      "/capabilities/white-ink": "/capabilities/printing-finishing",
      "/capabilities/multi-color": "/capabilities/printing-finishing",
      "/capabilities/lamination": "/capabilities/printing-finishing",
      "/capabilities/hot-lamination": "/capabilities/printing-finishing",
      "/capabilities/foil-die-cutting": "/capabilities/printing-finishing",
      "/capabilities/die-cutting": "/capabilities/printing-finishing",
      "/capabilities/spot-uv": "/capabilities/printing-finishing",
      "/capabilities/embossing": "/capabilities/printing-finishing",
      "/capabilities/inspection-slitting": "/capabilities/printing-finishing",
      "/capabilities/variable-data": "/products/variable-data-labels",
    };

    const solutionRedirects = {
      "/solutions/oem-odm": "/solutions/oem-odm-label-supply",
      "/solutions/co-packers": "/solutions/contract-manufacturer-labels",
      "/solutions/brand-owners": "/solutions/private-label-brand-labels",
      "/solutions/startups-dtc": "/solutions/private-label-brand-labels",
      "/solutions/private-label": "/solutions/private-label-brand-labels",
      "/solutions/long-term-supply": "/solutions/private-label-brand-labels",
      "/solutions/packaging-companies": "/trade-label-printing",
      "/solutions/distributors": "/trade-label-printing",
      "/solutions/low-moq": "/products",
      "/solutions/fast-sampling": "/products",
      "/solutions/multi-sku": "/products/variable-data-labels",
      "/solutions/color-matching": "/capabilities/printing-finishing",
    };

    return [...Object.entries(productRedirects), ...Object.entries(capabilityRedirects), ...Object.entries(solutionRedirects)].map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
