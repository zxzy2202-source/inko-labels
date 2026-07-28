import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import FaqItem from "@/components/FaqItem";
import CosmeticLabelsPage from "@/components/CosmeticLabelsPage";
import FreezerLabelsPage from "@/components/FreezerLabelsPage";
import VariableDataLabelsPage from "@/components/VariableDataLabelsPage";
import ThermalLabelsPage from "@/components/ThermalLabelsPage";
import TamperEvidentLabelsPage from "@/components/TamperEvidentLabelsPage";
import ChemicalResistantLabelsPage from "@/components/ChemicalResistantLabelsPage";
import ResealableWipesLabelsPage from "@/components/ResealableWipesLabelsPage";
import WaterproofLabelsPage from "@/components/WaterproofLabelsPage";
import EssentialOilLabelsPage from "@/components/EssentialOilLabelsPage";
import PeptideVialLabelsPage from "@/components/PeptideVialLabelsPage";
import {
  AutomotiveLabelsPage,
  HighTemperatureLabelsPage,
  IndustrialLabelsPage,
  PetProductLabelsPage,
} from "@/components/IndustryProductLabelsPages";
import BeverageBottleLabelsPage from "@/components/BeverageBottleLabelsPage";
import FoodPackagingLabelsPage from "@/components/FoodPackagingLabelsPage";
import SupplementLabelsPage from "@/components/SupplementLabelsPage";
import WineSpiritsLabelsPage from "@/components/WineSpiritsLabelsPage";
import { getRemainingProductConfig, getRemainingProductMetadata, RemainingProductPage } from "@/components/RemainingProductPages";
import RelatedProductsSection from "@/components/RelatedProductsSection";
import { catalogPaths } from "@/lib/label-catalog";
import { getProductCardImageAlt } from "@/lib/product-card-images";
import { ChevronRight, CheckCircle2, Sparkles, Droplets, FlaskConical, Apple, Wine, Beer, Pill, PawPrint, Home, Car, Factory, Cpu, Leaf, FileText, Package, Layers, Shield, Thermometer, Zap, RotateCcw, AlertTriangle, Snowflake, Barcode, Scroll, Printer } from "lucide-react";

// ─── Industry Products ───────────────────────────────────────────────────────
const industryProducts = [
  {
    slug: "cosmetic-labels",
    icon: Sparkles,
    title: "Cosmetic & Skincare Labels",
    subtitle: "Application-fit labels for beauty and personal care brands",
    desc: "Custom labels for skincare, serum, haircare and cosmetic bottles, jars and tubes, selected around the real container and use conditions.",
    longDesc: "Cosmetic label construction should be reviewed around the container, formula exposure, application method and desired appearance. Facestock, adhesive, print protection, decoration and roll format are evaluated together, with critical performance confirmed under defined sample or container-test conditions.",
    tags: ["FOIL STAMPING", "SOFT TOUCH", "EMBOSSED", "SPOT UV"],
    img: "/manus-storage/product-hero-cosmetic.jpg",
    materials: ["White BOPP", "Clear BOPP", "Metallic BOPP", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte", "Hot Foil Stamping", "Embossing", "Spot UV"],
    features: [
      "Container-led material and adhesive review",
      "Color and white-ink planning against an approved reference",
      "Foil, embossing and selective-gloss options subject to artwork review",
      "Oil, moisture and scuff testing under defined conditions",
      "Clear-film and opacity review on the actual pack",
      "SKU, language and machine-ready roll planning",
    ],
    industries: ["Skincare", "Haircare", "Makeup", "Fragrance", "Body Care"],
    specs: {
      moq: "Confirmed after size, construction and SKU review",
      leadTime: "Confirmed after artwork and construction review",
      sampleTime: "Defined by the required sample or application test",
      printColors: "Process and spot colors reviewed against artwork",
      minSize: "Confirmed against container geometry and artwork",
      maxSize: "Confirmed against container geometry and application",
      coreSize: "Specified for the applicator or handling method",
      windDirection: "Confirmed for the applicator and label orientation",
    },
    faqs: [
      { q: "How is the order quantity confirmed for cosmetic labels?", a: "Quantity is reviewed with label size, construction, SKU count, version split and application method before the production scope is confirmed." },
      { q: "How should cosmetic label color be approved?", a: "Define the color reference and white-ink plan, then compare the physical result on the intended container because its color, clarity and surface can change the appearance." },
      { q: "What materials should be considered for serum and moisturizer bottles?", a: "Paper, BOPP and other films can be useful starting points. The final construction depends on the actual container, curvature, formula exposure, moisture, squeeze and finish requirements." },
      { q: "Can foil, embossing and selective gloss be combined?", a: "Decoration options are reviewed against the artwork, facestock, label size, curvature, fine copy and durability requirements before a process route is confirmed." },
      { q: "What should be sent for an artwork and application review?", a: "Send the artwork, dieline, container details, label size, quantity and versions, application method, target finish and any known exposure or failure risk." },
    ],
  },
  {
    slug: "essential-oil-labels",
    icon: Droplets,
    title: "Essential Oil Labels",
    subtitle: "Oil-resistant labels for aromatherapy and wellness brands",
    desc: "Oil-resistant, solvent-resistant labels for essential oils, diffusers, and aromatherapy products.",
    longDesc: "Essential oil labels face unique challenges: they must resist oil contamination, maintain adhesion on glass and aluminum, and retain their appearance over time. INKO's essential oil labels use specially formulated oil-resistant adhesives and durable film substrates to ensure your labels stay pristine throughout the product's life.",
    tags: ["OIL-RESISTANT", "SOLVENT-RESISTANT", "LUXURY", "GLASS-ADHESION"],
    img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=80",
    materials: ["Clear BOPP", "White BOPP", "PET Film"],
    finishes: ["Matte Lamination", "Gloss Lamination", "Back-Print (No-Label Look)"],
    features: [
      "Oil and solvent-resistant adhesive formulation",
      "Strong adhesion to glass, aluminum, and plastic",
      "Back-printing for no-label-look clear bottles",
      "Small format printing for 5ml–30ml vials",
      "Luxury finishes: foil, emboss, soft-touch",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Aromatherapy", "Wellness", "Spa", "Natural Beauty"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "100mm × 150mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Why do my essential oil labels keep falling off?", a: "Standard adhesives fail in oily environments. INKO uses specially formulated oil-resistant adhesives that maintain strong adhesion even when the bottle surface is contaminated with essential oils." },
      { q: "Can you print on very small vials (5ml–10ml)?", a: "Yes. We specialize in small-format label printing with a minimum label size of 10mm × 20mm, suitable for 5ml roller bottles and 10ml dropper vials." },
      { q: "What is the no-label look and how do I achieve it?", a: "The no-label look uses a clear BOPP substrate with printing on the adhesive side (back-print). When applied to a clear glass bottle, the label appears to be printed directly on the glass." },
      { q: "Do you offer luxury finishes for essential oil labels?", a: "Yes. We offer hot foil stamping, embossing, soft-touch matte lamination, and spot UV on essential oil labels to create a premium, spa-quality aesthetic." },
      { q: "What is your lead time for essential oil labels?", a: "Standard production takes 7–10 business days after artwork approval. Rush orders can be accommodated in 5–7 days for an additional fee." },
    ],
  },
  {
    slug: "peptide-vial-labels",
    icon: FlaskConical,
    title: "Peptide & Small Vial Labels",
    subtitle: "Precision labels for pharmaceutical and research packaging",
    desc: "Precision labels for small vials, peptide bottles, and pharmaceutical packaging.",
    longDesc: "Small vial and peptide labels require exceptional precision in printing and die-cutting. INKO's specialized small-format printing capabilities allow us to produce labels as small as 10mm × 30mm with full-color printing, barcodes, and serialized variable data. Our labels comply with pharmaceutical industry standards.",
    tags: ["SMALL FORMAT", "PRECISE", "PHARMA", "VARIABLE DATA"],
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Minimum label size: 10mm × 30mm",
      "High-resolution printing for small text and barcodes",
      "Serialized variable data printing (QR, barcode, lot#)",
      "Cryogenic-grade adhesive for frozen storage",
      "Chemical-resistant for solvent environments",
      "GMP-compatible materials",
    ],
    industries: ["Pharmaceutical", "Biotech", "Research", "Nutraceutical"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 30mm",
      maxSize: "80mm × 120mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the smallest label size you can produce?", a: "Our minimum label size for flexo printing is 10mm × 30mm. For digital printing, we can go as small as 8mm × 20mm." },
      { q: "Can you print lot numbers and expiry dates on each label?", a: "Yes. We offer variable data printing where each label in a roll can carry unique information such as lot numbers, expiry dates, and serial numbers." },
      { q: "Are your materials compatible with frozen storage?", a: "Yes. We offer cryogenic-grade adhesives rated to -40°C for frozen storage and cold chain applications." },
      { q: "Do your labels comply with pharmaceutical GMP standards?", a: "Our materials are GMP-compatible and we can provide material safety data sheets (MSDS) and certificates of compliance upon request." },
      { q: "Can you produce labels for both the vial and the outer box?", a: "Yes. We can produce labels for vials, ampoules, and outer cartons in the same order, ensuring consistent branding across all packaging components." },
    ],
  },
  {
    slug: "food-packaging-labels",
    icon: Apple,
    title: "Food Packaging Labels",
    subtitle: "FDA-compliant labels for food and specialty food brands",
    desc: "FDA-compliant labels for food products, sauces, condiments, and specialty foods.",
    longDesc: "Food labels must meet strict regulatory requirements while standing out on crowded retail shelves. INKO produces FDA-compliant food labels using food-safe inks and adhesives, with options for waterproof, freezer-grade, and high-moisture-resistant constructions.",
    tags: ["FDA COMPLIANT", "WATERPROOF", "FREEZER-SAFE", "FOOD-SAFE"],
    img: "/manus-storage/product-hero-food.jpg",
    materials: ["White BOPP", "Clear BOPP", "Coated Paper", "Kraft Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte"],
    features: [
      "FDA-compliant food-safe inks and adhesives",
      "Waterproof and moisture-resistant constructions",
      "Freezer-grade adhesive for frozen food packaging",
      "High-resolution nutrition facts and ingredient printing",
      "Kraft and natural paper options for artisan brands",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Sauces & Condiments", "Snacks", "Specialty Food", "Organic Products", "Frozen Food"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Are your food labels FDA compliant?", a: "Yes. We use FDA-compliant food-safe inks and adhesives for all food contact labels. We can provide compliance documentation upon request." },
      { q: "Can your labels withstand refrigerator and freezer conditions?", a: "Yes. We offer moisture-resistant and freezer-grade adhesive options. Our freezer labels are rated to -20°C for standard freezer applications and -40°C for deep freeze." },
      { q: "Can you print nutrition facts panels with small text?", a: "Yes. Our 7-color flexo press can print text as small as 4pt with excellent legibility, suitable for detailed nutrition facts panels and ingredient lists." },
      { q: "Do you offer kraft paper labels for artisan food brands?", a: "Yes. We offer brown kraft, white kraft, and textured paper labels that convey a natural, artisan aesthetic popular with organic and specialty food brands." },
      { q: "What is the turnaround time for food labels?", a: "Standard production takes 7–10 business days after artwork approval. We also offer a rush service for time-sensitive orders." },
    ],
  },
  {
    slug: "beverage-bottle-labels",
    icon: Beer,
    title: "Beverage Bottle Labels",
    subtitle: "Moisture-resistant labels for bottles and cans",
    desc: "Waterproof, moisture-resistant labels for water bottles, juice, energy drinks, and beverages.",
    longDesc: "Beverage labels must withstand condensation, ice buckets, and refrigeration while maintaining their appearance. INKO produces high-quality beverage labels with excellent wet-strength adhesives and moisture-resistant film substrates suitable for all bottle types.",
    tags: ["WATERPROOF", "MOISTURE-RESISTANT", "ICE BUCKET PROOF", "WRAP-AROUND"],
    img: "/manus-storage/product-hero-beverage.jpg",
    materials: ["Clear BOPP", "White BOPP", "Metallic BOPP", "PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte", "Foil Stamping"],
    features: [
      "Ice bucket and refrigeration-resistant adhesive",
      "Wrap-around label capability for cylindrical bottles",
      "No-label look with clear BOPP back-print",
      "Moisture and condensation resistance",
      "High-impact graphics for retail shelf appeal",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Water & Juice", "Energy Drinks", "Sports Drinks", "Tea & Coffee", "Craft Beverages"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "30mm × 50mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Will your labels survive in an ice bucket?", a: "Yes. Our beverage labels use wet-strength adhesives that maintain adhesion even when submerged in ice water. We test all beverage labels for ice bucket resistance." },
      { q: "Can you produce wrap-around labels for cylindrical bottles?", a: "Yes. We produce wrap-around labels for all standard bottle diameters. Please provide your bottle dimensions and we will calculate the exact label size." },
      { q: "What is the no-label look and is it suitable for beverages?", a: "The no-label look uses a clear BOPP substrate with back-printing. It is very popular for premium water, spirits, and craft beverage brands for a clean, minimalist aesthetic." },
      { q: "Do you offer metallic labels for premium beverage brands?", a: "Yes. We offer gold, silver, and holographic metallic BOPP labels that create a striking visual impact for premium and luxury beverage brands." },
      { q: "Can you match our existing label colors exactly?", a: "Yes. We use PANTONE color matching on our 7-color flexo press to ensure exact color consistency with your existing labels or brand guidelines." },
    ],
  },
  {
    slug: "wine-spirits-labels",
    icon: Wine,
    title: "Wine & Spirits Labels",
    subtitle: "Luxury labels for wine, spirits, and premium beverages",
    desc: "Premium paper and film labels for wine bottles, spirits, and luxury beverages.",
    longDesc: "Wine and spirits labels are a statement of brand identity and quality. INKO produces luxury labels with premium paper stocks, foil stamping, embossing, and specialty coatings that convey the prestige your brand deserves.",
    tags: ["LUXURY", "FOIL STAMPING", "EMBOSSED", "PREMIUM PAPER"],
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=1200&q=80",
    materials: ["Textured Paper", "Coated Paper", "Metallic Paper", "Clear BOPP"],
    finishes: ["Hot Foil Stamping", "Embossing", "Soft-Touch Matte", "Spot UV", "Gloss Varnish"],
    features: [
      "Premium textured and uncoated paper stocks",
      "Hot foil stamping in gold, silver, copper, holographic",
      "Blind embossing and debossing for tactile luxury",
      "Ice bucket and moisture-resistant options",
      "Neck labels, back labels, and capsule labels",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Wine", "Whisky & Bourbon", "Vodka & Gin", "Craft Beer", "Liqueur"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "30mm × 50mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What paper stocks do you offer for wine labels?", a: "We offer a wide range of premium paper stocks including textured laid paper, uncoated natural paper, metallic paper, and high-gloss coated paper. We can source specific paper grades upon request." },
      { q: "Can you produce front labels, back labels, and neck labels in the same order?", a: "Yes. We can produce all label components for a wine or spirits bottle in a single order, ensuring consistent printing quality and color matching across all labels." },
      { q: "Do you offer wet-strength paper for wine labels?", a: "Yes. We offer wet-strength paper options that maintain their integrity when exposed to moisture and ice bucket conditions, essential for wine and spirits labels." },
      { q: "What foil colors are available for foil stamping?", a: "We offer a wide range of foil colors including gold, silver, rose gold, copper, holographic, and custom colors. We can also produce multi-foil labels with different foil colors in a single pass." },
      { q: "Can you produce labels for craft distilleries with small batch sizes?", a: "Yes. Our minimum order quantity of 500 rolls is well-suited for craft distilleries and small-batch spirits producers. We also offer digital short-run printing for even smaller quantities." },
    ],
  },
  {
    slug: "supplement-labels",
    icon: Pill,
    title: "Supplement Labels",
    subtitle: "GMP-compliant labels for nutraceuticals and supplements",
    desc: "GMP-compliant supplement and nutraceutical labels with precise color matching.",
    longDesc: "Supplement labels must comply with GMP regulations while communicating complex ingredient and dosage information clearly. INKO produces high-quality supplement labels with precise color matching, variable data printing for lot numbers and expiry dates, and durable constructions for bottles and pouches.",
    tags: ["GMP COMPLIANT", "HIGH-TACK", "VARIABLE DATA", "PANTONE MATCH"],
    img: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte"],
    features: [
      "GMP-compatible food-safe inks and adhesives",
      "Variable data printing for lot numbers and expiry dates",
      "High-tack adhesive for HDPE and PP bottles",
      "Precise PANTONE color matching for brand consistency",
      "Tamper-evident label options",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Vitamins", "Protein Supplements", "Herbal Products", "Sports Nutrition", "Probiotics"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Are your supplement labels GMP compliant?", a: "Our materials are GMP-compatible and we use food-safe inks and adhesives. We can provide material safety data sheets and certificates of compliance for GMP audits." },
      { q: "Can you print lot numbers and expiry dates on each label?", a: "Yes. We offer variable data printing where each label carries a unique lot number and expiry date, essential for supplement traceability and compliance." },
      { q: "What adhesive do you recommend for HDPE supplement bottles?", a: "We recommend our high-tack permanent adhesive for HDPE and PP supplement bottles. This adhesive provides strong initial tack and long-term adhesion on low-energy plastic surfaces." },
      { q: "Can you produce tamper-evident labels for supplements?", a: "Yes. We offer tamper-evident label options including void labels and destructible labels that provide visible evidence of tampering." },
      { q: "Do you offer extended content labels (ECL) for supplements?", a: "Yes. We produce booklet labels and extended content labels for supplements with complex ingredient lists and multi-language requirements." },
    ],
  },
  {
    slug: "pet-product-labels",
    icon: PawPrint,
    title: "Pet Food & Pet Care Labels",
    subtitle: "Durable labels for pet food bags, cans, and treats",
    desc: "Durable, moisture-resistant labels for dry food bags, wet food cans, and pet treats.",
    longDesc: "Pet food labels must be durable, moisture-resistant, and eye-catching to stand out in a competitive market. INKO produces high-quality pet food labels with vibrant full-color printing, moisture-resistant constructions, and high-tack adhesives suitable for flexible pouches, cans, and rigid containers.",
    tags: ["MOISTURE-RESISTANT", "HIGH-TACK", "BOPP FILM", "VIBRANT COLORS"],
    img: "https://images.unsplash.com/photo-1601758125946-6ec2ef64daf8?w=1200&q=80",
    materials: ["White BOPP", "Clear BOPP", "Metallic BOPP", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte"],
    features: [
      "Moisture and humidity-resistant constructions",
      "High-tack adhesive for flexible pouches and cans",
      "Vibrant full-color printing for retail appeal",
      "FDA-compliant materials for pet food contact",
      "Nutritional information and barcode printing",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Dry Pet Food", "Wet Pet Food", "Pet Treats", "Pet Care Products"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "30mm × 50mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Can your labels adhere to flexible pet food pouches?", a: "Yes. We use high-tack adhesives specifically formulated for flexible packaging materials including LDPE, LLDPE, and metallized films used in pet food pouches." },
      { q: "Are your materials safe for pet food contact?", a: "Yes. We use FDA-compliant, food-safe materials for all pet food labels. Our inks and adhesives meet safety standards for indirect food contact." },
      { q: "Can you produce labels for both dry food bags and wet food cans?", a: "Yes. We can produce labels for all pet food packaging formats including dry food bags, wet food cans, treat pouches, and rigid containers in a single order." },
      { q: "Do you offer moisture-resistant labels for refrigerated pet food?", a: "Yes. Our moisture-resistant BOPP film labels with wet-strength adhesives are suitable for refrigerated and chilled pet food products." },
      { q: "Can you print detailed nutritional information on pet food labels?", a: "Yes. Our 7-color flexo press can print detailed nutritional tables, ingredient lists, and barcodes with excellent legibility on pet food labels." },
    ],
  },
  {
    slug: "household-cleaning-labels",
    icon: Home,
    title: "Household & Cleaning Labels",
    subtitle: "Chemical-resistant labels for cleaning and household products",
    desc: "Durable, chemical-resistant labels for cleaning products, detergents, and household goods.",
    longDesc: "Household and cleaning product labels must withstand exposure to water, chemicals, and abrasion. INKO produces robust labels with chemical-resistant adhesives and film substrates that maintain their integrity throughout the product's shelf life.",
    tags: ["CHEMICAL-RESISTANT", "WATERPROOF", "HIGH-TACK", "DURABLE"],
    img: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Chemical and solvent-resistant adhesive",
      "Waterproof and moisture-resistant film substrates",
      "High-tack adhesive for HDPE and PP containers",
      "GHS/CLP compliance for hazardous products",
      "Durable printing that resists fading and scratching",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Cleaning Products", "Detergents", "Disinfectants", "Air Fresheners", "Personal Care"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Can your labels withstand exposure to cleaning chemicals?", a: "Yes. Our household labels use chemical-resistant adhesives and film substrates that maintain adhesion and print quality when exposed to common cleaning chemicals and detergents." },
      { q: "Do you produce GHS-compliant hazard communication labels?", a: "Yes. We produce GHS/CLP-compliant labels with the required hazard pictograms, signal words, and hazard statements for hazardous household products." },
      { q: "What adhesive do you recommend for HDPE cleaning product bottles?", a: "We recommend our high-tack permanent adhesive for HDPE and PP cleaning product containers. This adhesive provides strong initial tack and long-term adhesion." },
      { q: "Can you produce labels that resist abrasion and scratching?", a: "Yes. Our laminated film labels with gloss or matte lamination provide excellent abrasion resistance, protecting the print quality throughout the product's life." },
      { q: "Do you offer waterproof labels for bathroom and kitchen products?", a: "Yes. All our BOPP and PET film labels are inherently waterproof, making them ideal for bathroom, kitchen, and other wet environment applications." },
    ],
  },
  {
    slug: "automotive-lubricant-labels",
    icon: Car,
    title: "Automotive & Lubricant Labels",
    subtitle: "High-performance labels for automotive and lubricant products",
    desc: "Chemical-resistant, high-temperature labels for automotive fluids, lubricants, and parts.",
    longDesc: "Automotive labels must withstand extreme conditions including heat, oil, solvents, and mechanical stress. INKO produces high-performance automotive labels with specialized adhesives and substrates designed for the demanding automotive environment.",
    tags: ["CHEMICAL-RESISTANT", "HIGH-TEMP", "OIL-RESISTANT", "DURABLE"],
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    materials: ["PET Film", "White BOPP", "Polyimide"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "High-temperature resistance up to 150°C",
      "Oil and chemical-resistant adhesive formulation",
      "Solvent-resistant printing inks",
      "Strong adhesion to metal, plastic, and rubber",
      "UV-resistant for outdoor applications",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Engine Oils", "Lubricants", "Automotive Parts", "Fluids & Additives"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What temperature range can your automotive labels withstand?", a: "Our standard automotive labels are rated to 100°C. For higher temperature applications, we offer polyimide (Kapton) labels rated to 300°C." },
      { q: "Can your labels adhere to metal engine components?", a: "Yes. We offer specialized adhesives with strong adhesion to metal, painted surfaces, and powder-coated finishes used in automotive applications." },
      { q: "Are your labels resistant to engine oils and lubricants?", a: "Yes. Our automotive labels use oil-resistant adhesives and substrates that maintain adhesion and print quality when exposed to engine oils, lubricants, and hydraulic fluids." },
      { q: "Do you offer UV-resistant labels for outdoor automotive applications?", a: "Yes. Our UV-resistant labels are suitable for outdoor automotive applications including under-hood labels, exterior identification labels, and outdoor equipment." },
      { q: "Can you produce labels for both the product container and the outer carton?", a: "Yes. We can produce labels for bottles, cans, drums, and outer cartons in a single order, ensuring consistent branding across all packaging." },
    ],
  },
  {
    slug: "industrial-chemical-labels",
    icon: Factory,
    title: "Industrial & Chemical Labels",
    subtitle: "Heavy-duty labels for industrial and chemical applications",
    desc: "Chemical-resistant, high-temperature labels for industrial and chemical use.",
    longDesc: "Industrial labels must perform in harsh environments with exposure to chemicals, extreme temperatures, and physical stress. INKO produces heavy-duty industrial labels with specialized materials and adhesives that meet the most demanding industrial requirements.",
    tags: ["CHEMICAL-RESISTANT", "HIGH-TEMP", "DURABLE", "GHS COMPLIANT"],
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80",
    materials: ["PET Film", "Polyimide", "Aluminum Foil", "PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "GHS/CLP compliant hazard communication labels",
      "Chemical and solvent-resistant constructions",
      "High-temperature resistance for industrial processes",
      "Outdoor UV-resistant for long-term durability",
      "Tamper-evident and security label options",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Chemicals", "Manufacturing", "Logistics", "Warehousing", "Oil & Gas"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "300mm × 400mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Do your industrial labels comply with GHS hazard communication standards?", a: "Yes. We produce GHS/CLP-compliant labels with all required hazard pictograms, signal words, and hazard statements for industrial chemical products." },
      { q: "What is the maximum temperature your industrial labels can withstand?", a: "Our standard PET film labels are rated to 150°C. For higher temperature applications, we offer polyimide labels rated to 300°C and aluminum foil labels for extreme heat environments." },
      { q: "Can you produce large-format labels for drums and IBC containers?", a: "Yes. We can produce labels up to 300mm × 400mm for drums, IBC containers, and large industrial packaging." },
      { q: "Do you offer outdoor-rated labels for industrial equipment?", a: "Yes. Our UV-resistant labels with aggressive adhesives are suitable for outdoor industrial equipment, machinery, and infrastructure." },
      { q: "Can you produce tamper-evident labels for industrial products?", a: "Yes. We offer tamper-evident and void labels for industrial products requiring security and anti-tampering features." },
    ],
  },
  {
    slug: "electronics-labels",
    icon: Cpu,
    title: "Electronics & Battery Labels",
    subtitle: "Precision labels for electronics, devices, and batteries",
    desc: "High-precision labels for electronics, batteries, cables, and electronic components.",
    longDesc: "Electronics labels require exceptional precision, anti-static properties, and compliance with RoHS and other electronics industry standards. INKO produces high-precision electronics labels with variable data printing for serialization and traceability.",
    tags: ["PRECISION", "VARIABLE DATA", "SMALL FORMAT", "ANTI-STATIC"],
    img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80",
    materials: ["PET Film", "White BOPP", "Polyimide", "Aluminum Foil"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "High-precision small-format printing",
      "Serialized variable data (QR, barcode, serial number)",
      "Anti-static label options for sensitive components",
      "RoHS-compliant materials",
      "Tamper-evident and void labels",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Consumer Electronics", "Batteries", "Cables & Accessories", "Electronic Components"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "150mm × 200mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Are your electronics labels RoHS compliant?", a: "Yes. Our materials are RoHS-compliant and we can provide compliance documentation for electronics industry audits." },
      { q: "Do you offer anti-static labels for sensitive electronic components?", a: "Yes. We offer anti-static label options with dissipative coatings for sensitive electronic components and assemblies." },
      { q: "Can you print serialized QR codes and barcodes on electronics labels?", a: "Yes. We offer variable data printing with unique QR codes, barcodes, and serial numbers on each label for electronics traceability." },
      { q: "What is the minimum label size for electronics applications?", a: "Our minimum label size is 10mm × 20mm for flexo printing and 8mm × 15mm for digital printing, suitable for small electronic components and batteries." },
      { q: "Do you offer tamper-evident labels for electronics packaging?", a: "Yes. We produce void labels and destructible labels that provide visible evidence of tampering for electronics packaging and warranty seals." },
    ],
  },
  {
    slug: "agricultural-labels",
    icon: Leaf,
    title: "Agricultural Product Labels",
    subtitle: "UV-resistant labels for agricultural and garden products",
    desc: "UV-resistant, weatherproof labels for pesticides, fertilizers, seeds, and garden products.",
    longDesc: "Agricultural labels must withstand outdoor conditions including UV exposure, rain, and temperature fluctuations. INKO produces durable agricultural labels with UV-resistant inks and weatherproof constructions that comply with agricultural product labeling regulations.",
    tags: ["UV-RESISTANT", "WEATHERPROOF", "DURABLE", "REGULATORY COMPLIANT"],
    img: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "UV-resistant inks for outdoor durability",
      "Weatherproof and moisture-resistant constructions",
      "Regulatory-compliant for pesticide and fertilizer labeling",
      "High-tack adhesive for various container types",
      "Durable printing that resists fading in sunlight",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Pesticides", "Fertilizers", "Seeds", "Garden Products", "Farm Supplies"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "30mm × 50mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "How long will your agricultural labels last outdoors?", a: "Our UV-resistant agricultural labels are rated for 3–5 years outdoor exposure under normal conditions. For longer-term applications, we offer enhanced UV-resistant constructions." },
      { q: "Are your labels compliant with pesticide labeling regulations?", a: "We produce labels that meet the physical requirements for pesticide labeling. Please consult your regulatory advisor for specific compliance requirements in your market." },
      { q: "Can your labels withstand rain and moisture in field conditions?", a: "Yes. Our weatherproof film labels with moisture-resistant adhesives maintain adhesion and print quality in rain and high-humidity field conditions." },
      { q: "Do you offer labels for seed packets and small garden product containers?", a: "Yes. We can produce labels for seed packets, small garden product containers, and plant labels in a wide range of sizes and formats." },
      { q: "Can you print regulatory warning text and hazard symbols on agricultural labels?", a: "Yes. We can print all required regulatory text, hazard symbols, and safety information on agricultural product labels with excellent legibility." },
    ],
  },
];

// ─── Material Products ────────────────────────────────────────────────────────
const materialProducts = [
  {
    slug: "paper-labels",
    icon: FileText,
    title: "Paper Labels",
    subtitle: "Classic coated paper labels for versatile applications",
    desc: "High-quality coated paper labels for food, cosmetics, retail, and general product labeling.",
    longDesc: "Coated paper labels are the most versatile and cost-effective label substrate, suitable for a wide range of applications. INKO's paper labels feature excellent print quality with vibrant colors, and are available in gloss, matte, and semi-gloss finishes.",
    tags: ["COATED PAPER", "GLOSS / MATTE", "COST-EFFECTIVE", "VERSATILE"],
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&q=80",
    materials: ["Gloss Coated Paper", "Matte Coated Paper", "Semi-Gloss Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Gloss Varnish"],
    features: [
      "Excellent print quality with vibrant full-color graphics",
      "Available in gloss, matte, and semi-gloss finishes",
      "Suitable for indoor and short-term outdoor use",
      "Cost-effective for high-volume orders",
      "Compatible with all standard adhesive types",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Food & Beverage", "Cosmetics", "Retail", "Logistics", "General Products"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the difference between gloss and matte paper labels?", a: "Gloss paper labels have a shiny, reflective surface that makes colors appear more vibrant. Matte paper labels have a flat, non-reflective surface that gives a more sophisticated and premium look." },
      { q: "Are paper labels waterproof?", a: "Standard paper labels are not waterproof. For wet environments, we recommend BOPP film labels. However, we can add a gloss or matte lamination to paper labels to improve moisture resistance." },
      { q: "What is the most cost-effective label substrate?", a: "Coated paper is generally the most cost-effective label substrate for high-volume orders. Film substrates like BOPP cost slightly more but offer significantly better durability." },
      { q: "Can paper labels be used for food products?", a: "Yes. Our paper labels use food-safe inks and adhesives suitable for food product labeling. For products in wet or refrigerated environments, we recommend film labels." },
      { q: "What is the minimum order quantity for paper labels?", a: "Our standard MOQ is 500 rolls per design. For digital short-run printing, we can accommodate orders as low as 100 labels." },
    ],
  },
  {
    slug: "kraft-paper-labels",
    icon: Package,
    title: "Kraft & Textured Paper Labels",
    subtitle: "Natural and artisan-look labels for organic and craft brands",
    desc: "Natural kraft and textured paper labels for organic, artisan, and eco-friendly brands.",
    longDesc: "Kraft and textured paper labels convey a natural, artisan, and eco-friendly brand identity. INKO's kraft labels are made from recycled and FSC-certified materials, offering an authentic look that resonates with environmentally conscious consumers.",
    tags: ["KRAFT PAPER", "NATURAL LOOK", "ECO-FRIENDLY", "ARTISAN"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80",
    materials: ["Brown Kraft Paper", "White Kraft Paper", "Textured Paper", "Recycled Paper"],
    finishes: ["Matte Varnish", "Soft-Touch Matte", "Uncoated Natural"],
    features: [
      "FSC-certified and recycled paper options",
      "Natural and artisan aesthetic for craft brands",
      "Excellent print quality on textured surfaces",
      "Suitable for food, cosmetics, and artisan products",
      "Eco-friendly and biodegradable options",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Organic Food", "Craft Beverages", "Natural Cosmetics", "Artisan Products", "Eco Brands"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Are your kraft labels FSC certified?", a: "Yes. We offer FSC-certified kraft paper options for brands that require sustainable sourcing certification for their packaging materials." },
      { q: "Can you print full-color graphics on kraft paper?", a: "Yes. We can print full-color graphics on kraft paper, although the natural brown color of the paper will affect the appearance of light colors. We recommend using a white ink underprint for accurate color reproduction." },
      { q: "Are kraft labels suitable for food products?", a: "Yes. Our kraft labels use food-safe inks and adhesives suitable for food product labeling. However, kraft labels are not waterproof and are best suited for dry food products." },
      { q: "Do you offer biodegradable and compostable label options?", a: "Yes. We offer biodegradable kraft paper labels with water-based inks and natural adhesives for brands seeking fully compostable packaging solutions." },
      { q: "What finishes are available for kraft labels?", a: "We offer matte varnish, soft-touch matte lamination, and uncoated natural finishes for kraft labels. We do not recommend gloss lamination as it detracts from the natural aesthetic." },
    ],
  },
  {
    slug: "white-bopp-labels",
    icon: Layers,
    title: "White BOPP Labels",
    subtitle: "Durable white film labels for waterproof applications",
    desc: "Durable white BOPP film labels with excellent moisture and chemical resistance.",
    longDesc: "White BOPP (Biaxially Oriented Polypropylene) labels are the most popular film substrate for product labels. They offer excellent moisture resistance, durability, and print quality, making them ideal for food, beverage, cosmetic, and household product labels.",
    tags: ["WATERPROOF", "DURABLE", "MOISTURE-RESISTANT", "VERSATILE"],
    img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80",
    materials: ["White BOPP Film"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Soft-Touch Matte", "Foil Stamping"],
    features: [
      "Excellent moisture and water resistance",
      "Superior print quality with vibrant colors",
      "Compatible with all standard adhesive types",
      "Suitable for food, beverage, and cosmetic labels",
      "Available with gloss, matte, and soft-touch lamination",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Food & Beverage", "Cosmetics", "Household Products", "Pet Food", "Supplements"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is BOPP and why is it the most popular label substrate?", a: "BOPP (Biaxially Oriented Polypropylene) is a plastic film that offers excellent moisture resistance, durability, and print quality. It is the most popular label substrate because it combines performance and cost-effectiveness." },
      { q: "Is white BOPP suitable for food and beverage labels?", a: "Yes. White BOPP is FDA-compliant and widely used for food and beverage labels. It offers excellent moisture resistance for refrigerated and wet environments." },
      { q: "What finishes are available for white BOPP labels?", a: "We offer gloss lamination, matte lamination, soft-touch matte, and hot foil stamping on white BOPP labels. Soft-touch matte is particularly popular for premium cosmetic and supplement labels." },
      { q: "Can white BOPP labels be used in freezer environments?", a: "Yes. With our freezer-grade adhesive option, white BOPP labels maintain adhesion at temperatures as low as -20°C for standard freezer applications." },
      { q: "What is the difference between white BOPP and clear BOPP?", a: "White BOPP has a white opaque surface that provides a clean background for printing. Clear BOPP is transparent and creates the popular 'no-label look' effect on clear containers." },
    ],
  },
  {
    slug: "clear-bopp-labels",
    icon: Layers,
    title: "Clear BOPP Labels",
    subtitle: "Transparent no-label-look labels for premium packaging",
    desc: "Crystal-clear BOPP labels for a no-label-look effect on glass and plastic bottles.",
    longDesc: "Clear BOPP labels create the popular 'no-label look' effect, where the label appears to be printed directly on the container. This premium aesthetic is especially popular for cosmetics, beverages, and premium food products.",
    tags: ["TRANSPARENT", "NO-LABEL LOOK", "PREMIUM", "BACK-PRINT"],
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&q=80",
    materials: ["Clear BOPP Film"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Back-Print (Adhesive Side)"],
    features: [
      "Crystal-clear transparency for no-label-look effect",
      "Back-printing option for premium no-label look",
      "Excellent adhesion to glass, plastic, and metal",
      "Moisture and waterproof resistance",
      "Available with white ink underprint for opacity",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Premium Cosmetics", "Beverages", "Essential Oils", "Spirits", "Specialty Food"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the no-label look and how does it work?", a: "The no-label look uses a clear BOPP substrate. When applied to a clear glass or plastic container, the label appears to be printed directly on the container, creating a premium, minimalist aesthetic." },
      { q: "What is back-printing and when should I use it?", a: "Back-printing (adhesive-side printing) places the ink between the label and the container surface, protecting the print from scratching and creating a perfect no-label look on clear containers." },
      { q: "Can clear BOPP labels be used on colored glass bottles?", a: "Yes. Clear BOPP labels work on any transparent or translucent container. On colored glass, the label will take on the color of the glass, which can create a beautiful effect." },
      { q: "Do clear labels need a white ink underprint?", a: "It depends on your design. If your design includes light colors or white elements, a white ink underprint is needed for accurate color reproduction. For designs with only dark colors, white underprint is optional." },
      { q: "Are clear BOPP labels waterproof?", a: "Yes. Clear BOPP labels are inherently waterproof and moisture-resistant, making them suitable for beverages, cosmetics, and other wet environment applications." },
    ],
  },
  {
    slug: "metallic-specialty-labels",
    icon: Sparkles,
    title: "Metallic BOPP Labels",
    subtitle: "Eye-catching metallic film labels for premium products",
    desc: "Gold, silver, and holographic metallic BOPP labels for luxury and premium product packaging.",
    longDesc: "Metallic BOPP labels create a striking visual impact with their reflective, mirror-like surface. Available in gold, silver, and holographic finishes, these labels are perfect for luxury cosmetics, spirits, and premium food products.",
    tags: ["METALLIC", "GOLD / SILVER", "HOLOGRAPHIC", "LUXURY"],
    img: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=1200&q=80",
    materials: ["Gold Metallic BOPP", "Silver Metallic BOPP", "Holographic BOPP"],
    finishes: ["Gloss Lamination", "Matte Lamination", "Foil Stamping"],
    features: [
      "Mirror-like metallic surface for luxury appeal",
      "Available in gold, silver, and holographic finishes",
      "Excellent print quality on metallic substrates",
      "Moisture and waterproof resistance",
      "Compatible with foil stamping for extra luxury",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Luxury Cosmetics", "Spirits & Wine", "Premium Food", "Gift Products"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What metallic finishes are available?", a: "We offer gold, silver, and holographic metallic BOPP substrates. We can also apply hot foil stamping on top of metallic substrates for additional luxury effects." },
      { q: "Can you print full-color graphics on metallic labels?", a: "Yes. We can print full-color graphics on metallic substrates, although the metallic background will show through transparent areas of the design, creating a unique effect." },
      { q: "Are metallic labels suitable for food and beverage products?", a: "Yes. Our metallic BOPP labels are FDA-compliant and moisture-resistant, making them suitable for food, beverage, and cosmetic applications." },
      { q: "What is the difference between metallic BOPP and foil stamping?", a: "Metallic BOPP is a metallic film substrate that covers the entire label. Foil stamping applies a thin metallic foil to specific areas of the label, allowing for more precise and detailed metallic effects." },
      { q: "Do holographic labels require special printing techniques?", a: "Holographic BOPP can be printed with standard flexo printing. The holographic effect comes from the substrate itself, not the printing. We recommend using transparent or translucent inks to allow the holographic effect to show through." },
    ],
  },
  {
    slug: "pe-film-labels",
    icon: Shield,
    title: "PE Film Labels",
    subtitle: "Flexible and squeezable labels for soft containers",
    desc: "Flexible PE film labels for squeezable bottles, tubes, and flexible packaging.",
    longDesc: "PE (Polyethylene) film labels are designed for flexible and squeezable containers. They flex and stretch with the container without cracking or peeling, making them ideal for shampoo bottles, conditioner tubes, and other soft packaging.",
    tags: ["FLEXIBLE", "SQUEEZABLE", "CONFORMABLE", "SOFT CONTAINERS"],
    img: "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&q=80",
    materials: ["White PE Film", "Clear PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Flexible and conformable to squeezable containers",
      "Excellent adhesion to LDPE and HDPE surfaces",
      "Resists cracking and peeling under flexing",
      "Moisture and waterproof resistance",
      "Suitable for shampoo, conditioner, and lotion bottles",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Personal Care", "Cosmetics", "Household Products", "Food Condiments"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Why do I need PE film labels for squeezable bottles?", a: "Standard BOPP and PET labels are rigid and will crack or wrinkle when applied to squeezable containers. PE film labels are flexible and stretch with the container, maintaining a smooth appearance." },
      { q: "What types of containers are PE film labels suitable for?", a: "PE film labels are suitable for squeezable LDPE bottles, flexible tubes, soft pouches, and any container that flexes or deforms during use." },
      { q: "Can PE film labels be used for food products?", a: "Yes. Our PE film labels use FDA-compliant food-safe materials suitable for food contact applications including condiment bottles and food squeeze tubes." },
      { q: "Are PE film labels waterproof?", a: "Yes. PE film is inherently waterproof and moisture-resistant, making PE film labels suitable for bathroom and kitchen applications." },
      { q: "What adhesive do you recommend for PE film labels?", a: "We recommend our flexible adhesive formulation that maintains strong adhesion on LDPE and HDPE surfaces while accommodating the flexing of the container." },
    ],
  },
  {
    slug: "pet-durable-film-labels",
    icon: Shield,
    title: "PET & Durable Film Labels",
    subtitle: "High-performance polyester labels for demanding applications",
    desc: "High-performance PET polyester film labels for chemical, industrial, and electronics applications.",
    longDesc: "PET (Polyethylene Terephthalate) film labels offer superior durability, chemical resistance, and dimensional stability. They are the preferred choice for industrial, chemical, and electronics applications where extreme performance is required.",
    tags: ["HIGH-PERFORMANCE", "CHEMICAL-RESISTANT", "DIMENSIONAL STABLE", "INDUSTRIAL"],
    img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1200&q=80",
    materials: ["Clear PET Film", "White PET Film", "Silver PET Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Superior chemical and solvent resistance",
      "Excellent dimensional stability under heat",
      "High-performance adhesive options",
      "Suitable for industrial and electronics applications",
      "UV-resistant for outdoor durability",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Industrial", "Electronics", "Automotive", "Chemical", "Pharmaceutical"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the difference between BOPP and PET film labels?", a: "PET film offers superior chemical resistance, dimensional stability, and temperature resistance compared to BOPP. PET is preferred for industrial, chemical, and electronics applications, while BOPP is more cost-effective for consumer product labels." },
      { q: "Can PET labels withstand chemical exposure?", a: "Yes. PET film has excellent resistance to most chemicals, solvents, and acids, making it the preferred substrate for chemical and industrial product labels." },
      { q: "Are PET labels suitable for outdoor applications?", a: "Yes. PET film with UV-resistant inks and lamination is suitable for outdoor applications with excellent resistance to UV degradation and weathering." },
      { q: "What temperature range can PET labels withstand?", a: "Standard PET film labels are rated to 150°C. For higher temperature applications, we offer polyimide (Kapton) labels rated to 300°C." },
      { q: "Can PET labels be used for pharmaceutical applications?", a: "Yes. PET film labels are widely used in pharmaceutical applications due to their chemical resistance, dimensional stability, and compatibility with sterilization processes." },
    ],
  },
  {
    slug: "thermal-labels",
    icon: Printer,
    title: "Direct Thermal & Transfer Labels",
    subtitle: "Blank and pre-printed thermal labels for variable data printing",
    desc: "Direct thermal and thermal transfer labels for barcodes, shipping, logistics, and variable data.",
    longDesc: "Thermal labels are used for on-demand variable data printing including barcodes, shipping labels, and product identification. INKO produces both direct thermal and thermal transfer labels in standard and custom formats.",
    tags: ["BARCODE", "VARIABLE DATA", "LOGISTICS", "ON-DEMAND"],
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&q=80",
    materials: ["Direct Thermal Paper", "Thermal Transfer Paper", "Thermal Transfer Film"],
    finishes: ["Uncoated", "Top-Coated"],
    features: [
      "Compatible with all major thermal printer brands",
      "Available in direct thermal and thermal transfer",
      "Custom sizes and core specifications",
      "Pre-printed with logos or static information",
      "Suitable for barcodes, QR codes, and shipping labels",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Logistics", "Retail", "Warehousing", "Manufacturing", "Healthcare"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "150mm × 200mm",
      coreSize: "25mm / 40mm / 76mm",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the difference between direct thermal and thermal transfer labels?", a: "Direct thermal labels use heat-sensitive paper that darkens when heated by the print head. Thermal transfer labels use a ribbon to transfer ink onto the label surface. Thermal transfer labels are more durable and suitable for longer-term applications." },
      { q: "Can you pre-print logos and static information on thermal labels?", a: "Yes. We can pre-print logos, company names, and static information on thermal labels using flexo printing, leaving the variable data area blank for on-demand thermal printing." },
      { q: "What core sizes are available for thermal labels?", a: "We offer 25mm (1\"), 40mm (1.5\"), and 76mm (3\") core sizes to match your thermal printer specifications. Custom core sizes are also available." },
      { q: "Are your thermal labels compatible with Zebra and Honeywell printers?", a: "Yes. Our thermal labels are compatible with all major thermal printer brands including Zebra, Honeywell, SATO, Datamax, and others." },
      { q: "Do you offer top-coated thermal labels for better durability?", a: "Yes. Our top-coated thermal labels offer improved resistance to moisture, abrasion, and UV exposure compared to standard thermal labels." },
    ],
  },
  {
    slug: "waterproof-condensation-resistant-labels",
    icon: Droplets,
    title: "Waterproof Labels",
    subtitle: "100% waterproof labels for wet and outdoor environments",
    desc: "Fully waterproof labels for bottles, outdoor products, and wet environments.",
    longDesc: "Waterproof labels are essential for products that will be exposed to water, moisture, or outdoor conditions. INKO's waterproof labels use film substrates and waterproof adhesives to ensure your labels remain intact and legible in the most challenging wet environments.",
    tags: ["100% WATERPROOF", "OUTDOOR", "MOISTURE-PROOF", "DURABLE"],
    img: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=1200&q=80",
    materials: ["White BOPP", "Clear BOPP", "PET Film", "PE Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "100% waterproof film substrates",
      "Water-resistant adhesive formulations",
      "Suitable for ice bucket and refrigeration environments",
      "UV-resistant for outdoor applications",
      "Excellent adhesion to wet surfaces",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Beverages", "Outdoor Products", "Marine", "Garden", "Industrial"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What makes a label truly waterproof?", a: "A truly waterproof label requires both a waterproof film substrate (BOPP, PET, or PE) and a water-resistant adhesive. Paper labels with lamination are water-resistant but not fully waterproof." },
      { q: "Can your waterproof labels be used in ice buckets?", a: "Yes. Our waterproof labels with wet-strength adhesives maintain adhesion when submerged in ice water, suitable for beverage bottles and ice bucket applications." },
      { q: "Are your waterproof labels suitable for outdoor use?", a: "Yes. Our waterproof labels with UV-resistant inks and lamination are suitable for outdoor applications with excellent resistance to rain, UV, and temperature fluctuations." },
      { q: "Can waterproof labels be used in dishwashers?", a: "Our waterproof labels are suitable for hand washing and brief water exposure. For dishwasher-safe applications, please contact us for our specialized high-temperature waterproof label options." },
      { q: "What is the difference between waterproof and water-resistant labels?", a: "Waterproof labels use film substrates that completely repel water. Water-resistant labels (such as laminated paper labels) resist moisture but may eventually absorb water in prolonged wet conditions." },
    ],
  },
  {
    slug: "oil-resistant-labels",
    icon: Droplets,
    title: "Oil-Resistant Labels",
    subtitle: "Labels that resist oil, grease, and chemical contamination",
    desc: "Specially formulated oil-resistant labels for essential oils, lubricants, and greasy environments.",
    longDesc: "Oil-resistant labels are designed for products that will be exposed to oils, greases, and solvents. INKO uses specially formulated oil-resistant adhesives and substrates to ensure your labels maintain adhesion and appearance even in oily environments.",
    tags: ["OIL-RESISTANT", "GREASE-PROOF", "SOLVENT-RESISTANT", "INDUSTRIAL"],
    img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=1200&q=80",
    materials: ["PET Film", "White BOPP", "Clear BOPP"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Oil and grease-resistant adhesive formulation",
      "Maintains adhesion in oily environments",
      "Solvent-resistant printing inks",
      "Suitable for essential oils, lubricants, and industrial use",
      "Available in film and paper substrates",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Essential Oils", "Lubricants", "Automotive", "Industrial", "Food Processing"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Why do standard labels fail in oily environments?", a: "Standard adhesives lose their adhesion when contaminated with oil or grease. Our oil-resistant adhesives use specialized formulations that maintain strong adhesion even when the surface is contaminated with oils." },
      { q: "What types of oils can your labels resist?", a: "Our oil-resistant labels are formulated to resist essential oils, mineral oils, lubricating oils, cooking oils, and most organic solvents." },
      { q: "Are oil-resistant labels suitable for essential oil bottles?", a: "Yes. Our oil-resistant labels are specifically designed for essential oil bottles, where oil contamination on the bottle surface is common." },
      { q: "Can oil-resistant labels be used in food processing environments?", a: "Yes. Our food-safe oil-resistant labels are suitable for food processing environments where labels may be exposed to cooking oils and food-grade lubricants." },
      { q: "Do oil-resistant labels look different from standard labels?", a: "No. Oil-resistant labels look identical to standard labels. The oil resistance comes from the adhesive formulation, not the label face material." },
    ],
  },
  {
    slug: "freezer-labels",
    icon: Snowflake,
    title: "Freezer & Low-Temp Labels",
    subtitle: "Cryogenic-grade labels for frozen food and cold storage",
    desc: "Cryogenic-grade labels that maintain adhesion in freezer and cold storage environments.",
    longDesc: "Freezer labels are specially formulated to maintain adhesion and print quality at temperatures as low as -40°C. INKO's freezer labels use cryogenic-grade adhesives and cold-resistant substrates for frozen food, pharmaceutical, and cold chain logistics applications.",
    tags: ["CRYOGENIC", "FREEZER-GRADE", "-40°C RATED", "COLD CHAIN"],
    img: "https://images.unsplash.com/photo-1606914501449-5a96b6ce24ca?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Cryogenic-grade adhesive rated to -40°C",
      "Maintains adhesion on frozen surfaces",
      "Moisture and condensation resistant",
      "Suitable for frozen food, pharmaceutical, and biotech",
      "Cold chain logistics label options",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Frozen Food", "Ice Cream", "Pharmaceutical", "Biotech", "Cold Chain"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What temperature can your freezer labels withstand?", a: "Our standard freezer labels are rated to -20°C for standard freezer applications. Our cryogenic-grade labels are rated to -40°C for deep freeze and cold chain applications." },
      { q: "Can freezer labels be applied to already-frozen surfaces?", a: "Our standard freezer labels should be applied at room temperature before freezing. For application to already-frozen surfaces, please contact us for our specialized freeze-on adhesive options." },
      { q: "Will freezer labels fall off when the product is removed from the freezer?", a: "No. Our freezer labels maintain adhesion through freeze-thaw cycles. The condensation that forms when a frozen product warms up will not cause the label to fall off." },
      { q: "Are freezer labels suitable for pharmaceutical cold chain applications?", a: "Yes. Our cryogenic-grade labels are suitable for pharmaceutical cold chain applications including frozen biologics, vaccines, and laboratory samples." },
      { q: "Can you print lot numbers and expiry dates on freezer labels?", a: "Yes. We offer variable data printing for lot numbers, expiry dates, and other variable information on freezer labels." },
    ],
  },
  {
    slug: "chemical-resistant-labels",
    icon: FlaskConical,
    title: "Chemical-Resistant Labels",
    subtitle: "Labels reviewed against the actual chemical, concentration, contact type and container surface",
    desc: "Chemical-resistant label constructions selected around the defined chemical agent, exposure type and GHS identification requirements.",
    longDesc: "Chemical-resistant label construction must be reviewed against the actual chemical agent, concentration, temperature, contact type and container surface. PET, polyimide and durable polyolefin films are starting points for discussion. GHS/CLP hazard communication requirements set the framework for pictograms, signal words, hazard and precautionary statements. No construction should be assumed suitable until tested on the actual container.",
    tags: ["CHEMICAL-RESISTANT", "GHS IDENTIFICATION", "PET FILM", "POLYIMIDE"],
    img: "/manus-storage/product-industrial-labels_6294141b.jpg",
    materials: ["PET Film", "Polyimide", "PE Film"],
    finishes: ["Gloss or Matte Protection", "UV Lamination where required"],
    features: [
      "Facestock and adhesive reviewed against the defined chemical agent",
      "GHS/CLP elements sized and placed per the applicable regulation",
      "Four exposure modes: splash, vapour, wipe, continuous contact and immersion",
      "Test on the actual container under defined chemical and temperature conditions",
      "Combined chemical and outdoor exposure review where required",
      "MOQ confirmed after chemical, size and artwork review",
    ],
    industries: ["Industrial Chemicals", "Cleaning Products", "Pharmaceutical", "Laboratory", "Oil & Gas"],
    specs: {
      moq: "Confirmed after chemical exposure and size review",
      leadTime: "Confirmed after construction and test scope review",
      sampleTime: "Defined by the required chemical exposure test",
      printColors: "Process and spot colours reviewed against artwork and chemical exposure",
      minSize: "Confirmed against container geometry and GHS requirements",
      maxSize: "Confirmed against container and converting method",
      coreSize: "Specified for the applicator or handling method",
      windDirection: "Inside or outside wind, confirmed against equipment",
    },
    faqs: [
      { q: "Does chemical resistance mean every chemical is covered?", a: "No. Resistance is specific to the chemical agent, concentration, temperature and contact duration. Define the actual exposure before selecting a construction." },
      { q: "How should GHS/CLP labels be specified?", a: "Provide the required pictograms, signal words, hazard and precautionary statements, plus the regulated format, size and languages per market. The label must remain attached and legible for the full product lifecycle." },
      { q: "What substrates are available?", a: "PET film, polyimide and select polyolefin films can be evaluated. None should be assumed suitable until tested with the actual chemical under defined conditions." },
      { q: "Do labels survive immersion?", a: "Immersion is a distinct exposure type. Adhesive, facestock, ink and edge sealing must be tested under the exact immersion conditions." },
      { q: "Can chemical-resistant labels also handle outdoor exposure?", a: "Some constructions can be reviewed for combined chemical and UV exposure. Both must be tested together on the actual container." },
    ],
  },
  {
    slug: "high-temp-labels",
    icon: Thermometer,
    title: "High-Temperature Labels",
    subtitle: "Labels that withstand extreme heat and industrial processes",
    desc: "High-temperature labels rated for industrial ovens, autoclaves, and hot environments.",
    longDesc: "High-temperature labels are designed for applications where conventional labels would fail. INKO produces labels rated for temperatures up to 300°C using specialized polyimide and high-temp adhesive systems.",
    tags: ["HIGH-TEMP", "UP TO 300°C", "INDUSTRIAL", "AUTOCLAVE-SAFE"],
    img: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=1200&q=80",
    materials: ["Polyimide (Kapton)", "High-Temp PET", "Aluminum Foil"],
    finishes: ["Matte Lamination", "Uncoated"],
    features: [
      "Temperature resistance up to 300°C",
      "Autoclave and sterilization-safe options",
      "Maintains adhesion under thermal cycling",
      "Chemical-resistant in high-temperature environments",
      "Suitable for electronics, automotive, and industrial use",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Electronics Manufacturing", "Automotive", "Aerospace", "Industrial", "Medical Devices"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the maximum temperature your high-temp labels can withstand?", a: "Our polyimide (Kapton) labels are rated to 300°C for continuous use and up to 400°C for short-term exposure. Our high-temp PET labels are rated to 150°C." },
      { q: "Are your high-temp labels autoclave-safe?", a: "Yes. Our polyimide labels with silicone adhesives are autoclave-safe and can withstand steam sterilization at 121°C and 134°C." },
      { q: "Can high-temp labels withstand thermal cycling?", a: "Yes. Our high-temp labels are designed to maintain adhesion and print quality through repeated thermal cycling from ambient to maximum rated temperature." },
      { q: "What printing methods are available for high-temp labels?", a: "We use specialized high-temperature inks for polyimide labels that maintain their color and legibility at elevated temperatures. Standard inks are not suitable for high-temp applications." },
      { q: "Can you produce small-format high-temp labels for electronics components?", a: "Yes. We can produce high-temp labels as small as 10mm × 20mm for electronics components, PCBs, and other small-format applications." },
    ],
  },
  {
    slug: "high-tack-labels",
    icon: Zap,
    title: "High-Tack Labels",
    subtitle: "Aggressive adhesive labels for difficult surfaces",
    desc: "High-tack aggressive adhesive labels for rough, textured, and low-energy surfaces.",
    longDesc: "High-tack labels use aggressive adhesive formulations to bond to difficult surfaces including rough textures, low-energy plastics (LDPE, PP), and recycled materials. They are ideal for applications where standard adhesives fail.",
    tags: ["HIGH-TACK", "AGGRESSIVE ADHESIVE", "DIFFICULT SURFACES", "PERMANENT"],
    img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80",
    materials: ["White BOPP", "PET Film", "Coated Paper"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Aggressive adhesive for difficult surfaces",
      "Excellent adhesion to LDPE, PP, and recycled plastics",
      "Strong bond to rough and textured surfaces",
      "Permanent adhesion for long-term applications",
      "Available in film and paper substrates",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Supplements", "Pet Food", "Industrial", "Automotive", "Household Products"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "When do I need high-tack labels instead of standard labels?", a: "High-tack labels are needed when standard adhesives fail to bond properly. Common applications include LDPE and PP plastic containers, recycled materials, rough or textured surfaces, and cold or damp application environments." },
      { q: "Can high-tack labels be removed without leaving residue?", a: "High-tack labels are designed for permanent applications and are difficult to remove cleanly. If you need a removable option, please consider our removable label products." },
      { q: "What surfaces are high-tack labels suitable for?", a: "High-tack labels are suitable for LDPE, LLDPE, PP, HDPE, recycled plastics, rough cardboard, textured surfaces, and other difficult-to-bond substrates." },
      { q: "Are high-tack labels suitable for outdoor applications?", a: "Yes. Combined with UV-resistant inks and lamination, high-tack labels provide excellent long-term adhesion for outdoor applications." },
      { q: "Do high-tack labels work in cold environments?", a: "Our high-tack adhesives maintain strong adhesion at temperatures down to -10°C. For colder environments, please consider our freezer-grade label options." },
    ],
  },
  {
    slug: "removable-labels",
    icon: RotateCcw,
    title: "Removable Labels",
    subtitle: "Clean-removal labels that leave no residue",
    desc: "Removable labels with clean-removal adhesive for temporary labeling and promotions.",
    longDesc: "Removable labels are designed for temporary applications where clean removal without residue is required. INKO's removable labels use specially formulated low-tack adhesives that bond securely but remove cleanly from most surfaces.",
    tags: ["REMOVABLE", "NO RESIDUE", "CLEAN REMOVAL", "TEMPORARY"],
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&q=80",
    materials: ["White BOPP", "Coated Paper", "Clear BOPP"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Clean removal without adhesive residue",
      "Suitable for promotional and temporary labeling",
      "Repositionable options available",
      "Compatible with glass, plastic, and metal surfaces",
      "Available in film and paper substrates",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["Retail Promotions", "Food Service", "Logistics", "Events", "Cosmetics"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "20mm × 30mm",
      maxSize: "200mm × 300mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "Will removable labels leave adhesive residue when removed?", a: "Our removable labels use specially formulated low-tack adhesives that remove cleanly from most surfaces without leaving adhesive residue, even after extended application." },
      { q: "How long can removable labels stay applied before becoming difficult to remove?", a: "Our removable labels can typically be removed cleanly after up to 6 months of application at room temperature. Extended application in hot environments may reduce removability." },
      { q: "Are removable labels suitable for glass bottles?", a: "Yes. Our removable labels are suitable for glass, plastic, and metal surfaces. They are popular for promotional labels on glass bottles and jars." },
      { q: "Can removable labels be repositioned after application?", a: "Our standard removable labels can be removed and reapplied once. For fully repositionable labels, please contact us for our repositionable adhesive options." },
      { q: "Are removable labels as durable as permanent labels?", a: "Removable labels have the same print quality and durability as permanent labels. The only difference is the adhesive formulation, which allows clean removal." },
    ],
  },
  {
    slug: "tamper-evident-labels",
    icon: AlertTriangle,
    title: "Tamper-Evident Labels",
    subtitle: "Visible evidence designed around the pack, closure, surface and inspection method",
    desc: "VOID, non-transfer and destructible constructions reviewed against the actual surface and required evidence.",
    longDesc: "Tamper-evident labels are designed to show visible evidence when removal or opening is attempted. The mechanism, material and adhesive should be selected around the real pack, closure, surface, application conditions, dwell time and agreed removal test. Tamper evidence does not by itself authenticate a product or establish regulatory compliance.",
    tags: ["TAMPER-EVIDENT", "VOID", "DESTRUCTIBLE", "SECURITY SEAL"],
    img: "/manus-storage/product-industrial-labels_6294141b.jpg",
    materials: ["VOID PET Film", "Destructible Film", "Frangible Paper"],
    finishes: ["Gloss or Matte Protection", "Controlled Print Elements"],
    features: [
      "Total-transfer, partial-transfer and non-transfer VOID options",
      "Destructible constructions subject to surface and dwell testing",
      "Evidence location and inspection method defined before selection",
      "Custom print and serialization subject to data-control review",
      "Actual pack, closure or device surface validation",
      "Roll format confirmed against the intended application method",
    ],
    industries: ["Pharmaceutical", "Food & Beverage", "Electronics", "Cosmetics", "Automotive"],
    specs: {
      moq: "Confirmed after mechanism, size and artwork review",
      leadTime: "Confirmed after construction and test scope review",
      sampleTime: "Defined by the required application and removal test",
      printColors: "Process and spot colors reviewed against artwork",
      minSize: "Confirmed against seal geometry and evidence mechanism",
      maxSize: "Confirmed against the application and converting method",
      coreSize: "Specified for the applicator or handling method",
      windDirection: "Inside or outside wind, confirmed against equipment",
    },
    faqs: [
      { q: "How do tamper-evident labels work?", a: "They use a selected transfer, separation or fracture mechanism to create visible evidence when removal is attempted. The result must be tested on the actual surface under defined conditions." },
      { q: "What is the difference between VOID and destructible labels?", a: "VOID film creates a designed transfer or separation pattern. Destructible material is intended to fracture. Neither behavior should be assumed until the construction is tested on the actual surface." },
      { q: "Does tamper evidence authenticate a product?", a: "No. Tamper evidence indicates disturbance. Authentication requires separate identity, data, inspection and supply-chain controls." },
      { q: "Can controlled holographic or serialized elements be added?", a: "They can be reviewed as additional layers, subject to design, data and inspection controls. They do not replace application testing." },
      { q: "Do tamper-evident labels work on all surfaces?", a: "No universal construction works on every surface. Material, coating, texture, curvature, contamination, temperature and dwell time all affect the result." },
    ],
  },
  {
    slug: "resealable-wet-wipes-labels",
    icon: Package,
    title: "Resealable Wet Wipes Labels",
    subtitle: "Flap-label construction reviewed against the pack film, adhesive cycle, registration and filling line",
    desc: "Resealable flap labels for wet wipes and moisture-sensitive packs, selected around the actual pack film and dispensing behaviour.",
    longDesc: "Resealable labels feature a peel-and-reseal flap. Construction depends on the pack film, flap geometry, adhesive, print registration and converting method. A construction that reseals on one pack film may fail on another. Performance should be validated on the actual filled pack under representative usage conditions.",
    tags: ["RESEALABLE", "PEEL & RESEAL", "MOISTURE MANAGEMENT", "WET WIPES"],
    img: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
    materials: ["White BOPP", "Clear BOPP", "PE Film"],
    finishes: ["Gloss or Matte Protection", "Flap-specific Adhesive-Free Zones"],
    features: [
      "Custom flap size, shape, position and opening direction",
      "Adhesive reviewed for peel-open and reseal on the actual pack film",
      "Moisture management between uses, not hermetic sealing",
      "Base and flap print registration across converting and filling",
      "Pack film compatibility and filling-line review",
      "MOQ confirmed after pack and size review",
    ],
    industries: ["Wet Wipes", "Baby Care", "Personal Care", "Cleaning Products", "Medical"],
    specs: {
      moq: "Confirmed after pack film and size review",
      leadTime: "Confirmed after construction and test scope review",
      sampleTime: "Defined by the required pack and cycle test",
      printColors: "Process and spot colors reviewed against artwork and registration",
      minSize: "Confirmed against flap geometry and pack dimensions",
      maxSize: "Confirmed against pack and converting method",
      coreSize: "Specified for the applicator or handling method",
      windDirection: "Inside or outside wind, confirmed against equipment",
    },
    faqs: [
      { q: "How many times can a resealable label be opened and resealed?", a: "Cycle count depends on the adhesive, pack film, product contents and usage. A construction should be tested under representative conditions before a cycle specification is confirmed." },
      { q: "Does a resealable label provide a moisture-proof seal?", a: "It reduces moisture loss between uses. It is not a hermetic seal. Define the complete packaging system for highly moisture-sensitive products." },
      { q: "What materials are used?", a: "White BOPP, clear BOPP and PE film constructions can be reviewed. Selection depends on the pack film, product contents and reseal requirements." },
      { q: "Are resealable labels suitable for baby care products?", a: "They can be evaluated. Safety and regulatory suitability depend on the market, product and closure system. The responsible brand or regulatory team should approve the final construction." },
      { q: "Can you print on both the base and the flap?", a: "Yes. Full-colour graphics on base, flap or both, subject to registration and adhesive-free-zone review." },
    ],
  },
  {
    slug: "variable-data-labels",
    icon: Barcode,
    title: "Barcode & Variable Data Labels",
    subtitle: "Controlled serial, barcode and QR code label projects",
    desc: "Variable data labels planned around the source file, uniqueness rule, target scanner, verification method and roll format.",
    longDesc: "A controlled variable-data project defines the source file, field rules, code type, quantity, uniqueness owner, target scanner, verification method, waste and replacement controls, and roll or carton reconciliation before production approval.",
    tags: ["BARCODE", "QR CODE", "SERIAL NUMBER", "TRACEABILITY"],
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&q=80",
    materials: ["White BOPP", "Coated Paper", "PET Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Source-data and field-rule review",
      "Representative code and scan proof",
      "Controlled waste and replacement rules",
      "Serial-range and quantity reconciliation",
      "Roll and carton range identification planning",
      "Test-batch approval before production scale-up",
    ],
    industries: ["Logistics", "Retail", "Pharmaceutical", "Food & Beverage", "Electronics"],
    specs: {
      moq: "Confirmed after data, construction and test scope review",
      leadTime: "Confirmed after data and artwork approval",
      sampleTime: "Defined by the proof and test-batch requirement",
      printColors: "Reviewed against fixed artwork and variable fields",
      minSize: "Confirmed against code, scanner and label construction",
      maxSize: "Confirmed against package and application requirements",
      coreSize: "Specified for the applicator or downstream process",
      windDirection: "Confirmed with roll orientation and applicator needs",
    },
    faqs: [
      { q: "How is a code format confirmed?", a: "Share the code type, encoded fields, data standard, target scanner and customer acceptance method. Compatibility is confirmed against the approved project scope rather than a universal format list." },
      { q: "Can each label carry a unique identifier?", a: "A serialised project can be reviewed when the source, uniqueness owner, range, quantity, waste and replacement rules are defined and approved for a test batch." },
      { q: "What is the minimum reliable code size?", a: "There is no single size for every code and scanner. Dimensions depend on the symbology, data length, print method, material, scanner, distance and environment, so a representative proof should be tested." },
      { q: "Who is responsible for GS1 or regulatory content?", a: "The customer owns the identifier allocation, regulatory content and approvals. Production should follow the approved data and artwork; any verification scope must be defined for the project." },
      { q: "Can fixed graphics and variable fields share one label?", a: "The artwork and variable fields can be reviewed together when their print process, material, code contrast, finishing and verification requirements are compatible." },
    ],
  },
  {
    slug: "custom-printed-roll-labels",
    icon: Scroll,
    title: "Custom Printed Roll Labels",
    subtitle: "Full-color custom labels on rolls for all industries",
    desc: "Custom full-color printed labels on rolls for automated labeling machines and manual application.",
    longDesc: "Custom roll labels are the standard format for automated labeling machines and high-volume manual application. INKO produces custom roll labels in any size, shape, and material, with precise roll specifications to match your labeling equipment.",
    tags: ["ROLL FORMAT", "CUSTOM SIZE", "AUTOMATED LABELING", "HIGH VOLUME"],
    img: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=1200&q=80",
    materials: ["All substrates available"],
    finishes: ["All finishes available"],
    features: [
      "Custom roll dimensions to match your equipment",
      "Available in all label materials and finishes",
      "Precise core size and wind direction specifications",
      "Suitable for automated labeling machines",
      "High-volume production for cost efficiency",
      "Low MOQ from 500 rolls per design",
    ],
    industries: ["All Industries"],
    specs: {
      moq: "500 rolls / design",
      leadTime: "7–10 business days",
      sampleTime: "3–5 business days",
      printColors: "Up to 7 colors (CMYK + spot)",
      minSize: "10mm × 20mm",
      maxSize: "300mm × 400mm",
      coreSize: "25mm / 40mm / 76mm",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What roll specifications do I need to provide?", a: "Please provide: label size (width × height), core size (25mm, 40mm, or 76mm), wind direction (inside or outside), labels per roll, and maximum roll outer diameter to match your labeling machine." },
      { q: "What is the difference between inside wind and outside wind?", a: "Inside wind means the label face is on the inside of the roll (facing the core). Outside wind means the label face is on the outside. The correct wind direction depends on your labeling machine." },
      { q: "Can you match the roll specifications of my current label supplier?", a: "Yes. If you provide us with a sample roll from your current supplier, we can match all specifications including label size, core size, wind direction, and labels per roll." },
      { q: "What is the maximum roll outer diameter you can produce?", a: "Our standard maximum roll outer diameter is 300mm. Custom roll sizes up to 400mm are available for high-volume production." },
      { q: "Can you produce labels in sheets instead of rolls?", a: "Yes. We can produce labels in sheet format for manual application or sheet-fed labeling machines. Please specify your sheet size and label layout requirements." },
    ],
  },
  {
    slug: "multi-sku-short-run-labels",
    icon: Printer,
    title: "Digital Short-Run Labels",
    subtitle: "Low-MOQ digital printing for small batches and samples",
    desc: "Digital short-run label printing for small batches, samples, and new product launches.",
    longDesc: "Digital short-run label printing allows brands to order small quantities of labels without the setup costs of traditional flexo printing. INKO's digital printing service is ideal for product samples, new product launches, and seasonal variations.",
    tags: ["SHORT RUN", "LOW MOQ", "DIGITAL PRINT", "FAST TURNAROUND"],
    img: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=1200&q=80",
    materials: ["White BOPP", "Coated Paper", "Clear BOPP"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [
      "Low MOQ from 100 labels for digital printing",
      "No plate setup costs for short runs",
      "Fast turnaround: 3–5 days for samples",
      "Suitable for product testing and market research",
      "Full-color digital printing with excellent quality",
      "Easy reorder with no minimum quantity increase",
    ],
    industries: ["Startups", "New Product Launches", "Seasonal Products", "Test Markets"],
    specs: {
      moq: "100 labels (digital) / 500 rolls (flexo)",
      leadTime: "3–5 business days (digital)",
      sampleTime: "2–3 business days",
      printColors: "Full color (CMYK)",
      minSize: "20mm × 30mm",
      maxSize: "150mm × 200mm",
      coreSize: "76mm (3\") standard",
      windDirection: "Inside or outside wind",
    },
    faqs: [
      { q: "What is the minimum order quantity for digital short-run labels?", a: "Our minimum order quantity for digital short-run labels is 100 labels per design. There are no plate setup costs, making digital printing cost-effective for small quantities." },
      { q: "How does digital printing quality compare to flexo printing?", a: "Digital printing offers excellent color accuracy and fine detail reproduction, comparable to flexo printing for most applications. For very high-volume orders, flexo printing is more cost-effective." },
      { q: "Can I order samples before committing to a full production run?", a: "Yes. We offer a sample service where you can order a small quantity of labels (as few as 100) to test the design, material, and adhesive before placing a full production order." },
      { q: "Is there a setup cost for digital short-run labels?", a: "No. Digital printing has no plate setup costs, making it ideal for small quantities, multiple designs, and frequent design changes." },
      { q: "Can I switch from digital to flexo printing as my volume grows?", a: "Yes. We can transition your label production from digital to flexo printing as your order volume increases, providing a seamless scaling path from startup to high-volume production." },
    ],
  },
];

const applicationProducts = [
  {
    slug: "wet-wipes-personal-care-labels",
    icon: Package,
    title: "Wet Wipes & Personal Care Labels",
    subtitle: "Labels reviewed for flexible packs and repeated opening",
    desc: "Pressure-sensitive and resealable label constructions for wet wipes and personal-care packaging.",
    longDesc: "Wet wipes and personal-care labels should be selected around the pack film, opening cycle, moisture, dispensing force and available adhesive area.",
    tags: ["RESEALABLE", "FLEXIBLE PACK", "APPLICATION REVIEW"],
    img: "/manus-storage/product-cosmetic-labels_3696937e.jpg",
    materials: ["White BOPP", "Clear BOPP", "PET Film"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [],
    industries: ["Wet Wipes", "Personal Care", "Pet Wipes"],
    specs: { moq: "Project review", leadTime: "Project review", sampleTime: "Project review", printColors: "Project review", minSize: "Project review", maxSize: "Project review", coreSize: "Project review", windDirection: "Project review" },
    faqs: [],
  },
  {
    slug: "cold-chain-frozen-food-labels",
    icon: Snowflake,
    title: "Cold Chain & Frozen Food Labels",
    subtitle: "Labels reviewed for chilled and frozen packaging",
    desc: "Label constructions selected around cold application, frozen service and condensation cycles.",
    longDesc: "Cold-chain and frozen-food labels require the application temperature, service temperature, condensation, frost, dwell time and package surface to be defined before selection.",
    tags: ["COLD CHAIN", "FROZEN PACKAGING", "DEFINED CONDITIONS"],
    img: "/manus-storage/product-food-labels_1701c8ab.jpg",
    materials: ["White BOPP", "PET Film", "Paper Options"],
    finishes: ["Gloss Lamination", "Matte Lamination"],
    features: [],
    industries: ["Frozen Food", "Cold Storage", "Chilled Products"],
    specs: { moq: "Project review", leadTime: "Project review", sampleTime: "Project review", printColors: "Project review", minSize: "Project review", maxSize: "Project review", coreSize: "Project review", windDirection: "Project review" },
    faqs: [],
  },
  {
    slug: "blank-roll-labels",
    icon: Scroll,
    title: "Blank Roll Labels",
    subtitle: "Blank labels for on-demand printing",
    desc: "Blank roll labels reviewed against the printer, ribbon, sensing and roll requirements.",
    longDesc: "Blank roll labels should match the printer, ribbon, facestock, liner, sensing method, core, roll diameter and downstream use.",
    tags: ["BLANK ROLLS", "THERMAL TRANSFER", "PRINTER FIT"],
    img: "/manus-storage/factory-production-line_3b0322fe.jpg",
    materials: ["Paper", "White BOPP", "PET Film", "Thermal Materials"],
    finishes: ["Uncoated", "Top-Coated", "Printable Surface"],
    features: [],
    industries: ["Warehousing", "Manufacturing", "Retail", "Logistics"],
    specs: { moq: "Project review", leadTime: "Project review", sampleTime: "Project review", printColors: "Project review", minSize: "Project review", maxSize: "Project review", coreSize: "Project review", windDirection: "Project review" },
    faqs: [],
  },
  {
    slug: "sheet-labels",
    icon: FileText,
    title: "Sheet Labels",
    subtitle: "Sheet-format labels for manual application",
    desc: "Sheet labels for trials, samples, manual application and project-specific use.",
    longDesc: "Sheet labels should be defined around the sheet size, printing or hand-application method, die shape, material, environment and quantity.",
    tags: ["SHEET FORMAT", "MANUAL APPLICATION", "PROJECT REVIEW"],
    img: "/manus-storage/hero-labels-showcase_bfe5db00.jpg",
    materials: ["Paper", "White BOPP", "Clear BOPP", "PET Film"],
    finishes: ["Gloss", "Matte", "Unlaminated"],
    features: [],
    industries: ["Product Sampling", "Manual Packing", "Short Projects"],
    specs: { moq: "Project review", leadTime: "Project review", sampleTime: "Project review", printColors: "Project review", minSize: "Project review", maxSize: "Project review", coreSize: "Not applicable", windDirection: "Not applicable" },
    faqs: [],
  },
];

// ─── All products combined ────────────────────────────────────────────────────
const rawProducts = [...industryProducts, ...materialProducts, ...applicationProducts];
const safeProductTags = ["APPLICATION REVIEW", "CONSTRUCTION REVIEW", "PHYSICAL TESTING"];
const safeProductFeatures = [
  "Container, package and surface reviewed before construction selection",
  "Exposure, temperature and service conditions defined before performance is confirmed",
  "Artwork, SKU count and variable-data requirements reviewed together",
  "Candidate facestocks, adhesives and finishes narrowed around the actual application",
  "Critical adhesion, resistance and compatibility requirements confirmed by representative testing",
  "Quantity, dimensions, schedule and roll format confirmed after project review",
];
const safeProductSpecs = {
  moq: "Confirmed after size, construction, quantity and SKU review",
  leadTime: "Confirmed after artwork, construction and test-scope approval",
  sampleTime: "Defined by the required sample or application test",
  printColors: "Process and spot colors reviewed against artwork and reference requirements",
  minSize: "Confirmed against package geometry, artwork and converting requirements",
  maxSize: "Confirmed against package geometry, application and converting requirements",
  coreSize: "Specified for the applicator or handling method",
  windDirection: "Confirmed for the applicator and label orientation",
};

function getSafeDescription(title: string) {
  return `${title} should be selected around the actual container, contents, application method and service environment. Facestock, adhesive, print, finish and roll format are reviewed as one construction, then critical performance is confirmed under defined conditions.`;
}

function getProjectFaqs(title: string) {
  return [
    { q: `How do you select a construction for ${title}?`, a: "We review the container or package, surface, contents, application temperature, service environment, label size, artwork and application method before narrowing the facestock, adhesive and finish." },
    { q: "Can a material name guarantee the final performance?", a: "No. Final performance depends on the facestock, adhesive, container, surface condition, temperature, exposure and application process. Critical requirements should be tested on the actual package." },
    { q: "What should I send for an application review?", a: "Send the package or container material, label size, use environment, quantity, SKU count, artwork status and any roll or applicator requirements. Physical samples are useful when adhesion or exposure is critical." },
    { q: "How are roll specifications confirmed?", a: "For roll labels, we review core size, maximum roll diameter, unwind direction, label gap, liner, sensing method, line speed and packing requirements before production." },
  ];
}

const allProducts = rawProducts.map((product) => ({
  ...product,
  subtitle: "Application-fit construction reviewed around the actual package and service conditions",
  desc: getSafeDescription(product.title),
  longDesc: getSafeDescription(product.title),
  tags: safeProductTags,
  features: safeProductFeatures,
  specs: safeProductSpecs,
  faqs: getProjectFaqs(product.title),
}));
const fallbackRelatedProductSlugs: Record<string, string[]> = {
  "oil-resistant-labels": ["essential-oil-labels", "industrial-chemical-labels", "white-bopp-labels"],
  "multi-sku-short-run-labels": ["variable-data-labels", "custom-printed-roll-labels", "blank-roll-labels"],
};
const dedicatedProductSlugs = new Set([
  "multi-sku-short-run-labels",
  "oil-resistant-labels",
  "waterproof-condensation-resistant-labels",
]);
const safeRelatedSummaries = new Map(
  catalogPaths.flatMap((path) => path.items).map((item) => [item.href, item.summary]),
);

const projectReviewChecklist = [
  "Container or packaging material, surface and shape",
  "Application temperature, service temperature and storage",
  "Moisture, oil, chemical, abrasion or outdoor exposure",
  "Artwork status, SKU count and variable-data requirements",
  "Manual application, applicator or on-demand printer requirements",
  "Label size, quantity, core, roll diameter, unwind and packing",
];

const projectInputs = [
  "Product and package",
  "Container material",
  "Use environment",
  "Label size",
  "Quantity and SKUs",
  "Artwork status",
  "Application method",
  "Roll requirements",
];

const industryPageMetadata: Record<string, {
  title: string;
  description: string;
  keywords: string[];
  image: string;
  imageAlt: string;
}> = {
  "pet-product-labels": {
    title: "Custom Pet Food and Pet Care Labels",
    description: "Custom labels for pet food bags, cans, treats and care products. Review package flex, moisture, grease, refrigeration, required copy and roll format before production.",
    keywords: ["custom pet food labels", "pet product labels", "pet treat labels", "pet care labels", "pet food pouch labels", "pet food can labels", "pet supplement labels"],
    image: "https://inkolabels.com/manus-storage/product-petfood-labels_ecc6466e.jpg",
    imageAlt: "Custom printed labels on pet food and pet care packaging",
  },
  "automotive-lubricant-labels": {
    title: "Custom Automotive and Lubricant Labels",
    description: "Custom labels for oils, lubricants, additives, parts and service products. Define the surface, fluid contact, abrasion, temperature, UV and service duration before production.",
    keywords: ["custom automotive labels", "lubricant labels", "engine oil labels", "automotive parts labels", "oil bottle labels", "durable equipment labels", "automotive barcode labels"],
    image: "https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg",
    imageAlt: "Industrial labels for automotive fluids, parts and equipment",
  },
  "industrial-chemical-labels": {
    title: "Custom Industrial and Chemical Labels",
    description: "Custom labels for chemical containers, drums, IBCs, machinery and industrial equipment. Define the chemical, surface, exposure mode, service conditions and traceability requirements before production.",
    keywords: ["custom industrial labels", "chemical container labels", "drum labels", "IBC labels", "industrial equipment labels", "hazard communication labels", "industrial barcode labels"],
    image: "https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg",
    imageAlt: "Custom industrial and chemical identification labels",
  },
  "high-temp-labels": {
    title: "Custom High-Temperature Labels",
    description: "Custom labels for defined elevated-temperature applications. Separate application, continuous and peak temperatures, duration, cycling, surface and print-protection requirements before production.",
    keywords: ["custom high temperature labels", "heat resistant labels", "polyimide labels", "industrial oven labels", "autoclave label testing", "electronics component labels", "thermal cycle labels"],
    image: "https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg",
    imageAlt: "Industrial labels reviewed for defined elevated-temperature applications",
  },
};

// ─── SEO: generateStaticParams & generateMetadata ────────────────────────────
export async function generateStaticParams() {
  return allProducts.filter((product) => !dedicatedProductSlugs.has(product.slug)).map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const product = allProducts.find((p) => p.slug === params.slug);
  if (!product) return {};
  const remainingProductMetadata = getRemainingProductMetadata(product.slug);
  if (remainingProductMetadata) return remainingProductMetadata;
  if (product.slug === "cosmetic-labels") {
    const title = "Custom Cosmetic & Skincare Labels";
    const description = "Custom cosmetic labels for bottles, jars and tubes. Compare BOPP, paper, adhesives and finishes, then define sample or container testing before production.";
    return {
      title,
      description,
      keywords: [
        "custom cosmetic labels",
        "cosmetic labels",
        "cosmetic bottle labels",
        "skincare labels",
        "skincare product labels",
        "serum bottle labels",
        "cosmetic jar labels",
        "cosmetic label manufacturer",
        "lip gloss labels",
        "custom skincare labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/cosmetic-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/cosmetic-labels",
        images: [{
          url: "https://inkolabels.com/manus-storage/product-hero-cosmetic.jpg",
          width: 2560,
          height: 1440,
          alt: "Custom cosmetic and skincare labels on bottles and jars",
        }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://inkolabels.com/manus-storage/product-hero-cosmetic.jpg"],
      },
    };
  }
  if (product.slug === "waterproof-condensation-resistant-labels") {
    const title = "Waterproof & Condensation-Resistant Labels";
    const description = "Waterproof labels with wet-strength adhesives for ice-bucket, refrigerated, outdoor and condensation-exposure applications. Surface conditions, exposure type and adhesion confirmed before production.";
    return {
      title,
      description,
      keywords: [
        "waterproof labels",
        "condensation resistant labels",
        "wet strength labels",
        "ice bucket labels",
        "outdoor waterproof labels",
        "waterproof label manufacturer China",
        "BOPP waterproof labels",
        "beverage bottle labels waterproof",
        "marine labels",
        "UV resistant labels outdoor",
      ],
      alternates: { canonical: "https://inkolabels.com/products/waterproof-condensation-resistant-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/waterproof-condensation-resistant-labels",
        images: [{ url: "https://inkolabels.com/manus-storage/product-hero-beverage.jpg", width: 1200, height: 630, alt: "Waterproof labels on beverage bottles in ice" }],
      },
      twitter: { card: "summary_large_image", title, description, images: ["https://inkolabels.com/manus-storage/product-hero-beverage.jpg"] },
    };
  }
  if (product.slug === "freezer-labels") {
    const title = "Freezer Labels & Cryogenic Low-Temp Labels";
    const description = "Freezer and low-temperature labels for frozen food and cold-chain applications. Review the package, application temperature and freeze-thaw conditions before production.";
    return {
      title,
      description,
      keywords: [
        "freezer labels",
        "cryogenic labels",
        "low temperature labels",
        "cold chain labels",
        "frozen food labels",
        "freezer grade adhesive",
        "pharmaceutical cold storage labels",
        "biotech cryogenic labels",
        "minus 40 degree labels",
        "freeze thaw labels",
        "cold storage label manufacturer",
        "BOPP freezer labels",
      ],
      alternates: {
        canonical: "https://inkolabels.com/products/freezer-labels",
        languages: {
          en: "https://inkolabels.com/products/freezer-labels",
          es: "https://inkolabels.com/es/products/freezer-labels",
          "x-default": "https://inkolabels.com/products/freezer-labels",
        },
      },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/freezer-labels",
        images: [{
          url: "https://inkolabels.com/manus-storage/product-food-labels_1701c8ab.jpg",
          width: 1200,
          height: 630,
          alt: "Cryogenic freezer labels applied to frozen food packaging",
        }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://inkolabels.com/manus-storage/product-food-labels_1701c8ab.jpg"],
      },
    };
  }

  if (product.slug === "variable-data-labels") {
    const title = "Serial Number Labels & Variable Data";
    const description = "Custom variable data labels for serial numbers, barcodes and QR codes. Define source data, scan verification, replacements and roll specifications first.";
    return {
      title,
      description,
      keywords: [
        "serial number labels",
        "variable data labels",
        "barcode labels",
        "QR code labels",
        "sequential barcode labels",
        "custom serialised labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/variable-data-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/variable-data-labels",
        images: [{
          url: "https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg",
          width: 2560,
          height: 1440,
          alt: "Industrial product labels with printed barcodes and identification data",
        }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg"],
      },
    };
  }

  if (product.slug === "tamper-evident-labels") {
    const title = "Custom Tamper-Evident Labels & Security Seals";
    const description = "VOID, destructible and non-transfer tamper-evident constructions reviewed on the actual surface under defined dwell and removal conditions.";
    return {
      title,
      description,
      keywords: [
        "tamper evident labels",
        "void labels",
        "destructible labels",
        "security seals",
        "custom tamper seals",
        "tamper proof labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/tamper-evident-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/tamper-evident-labels",
        images: [{
          url: "https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg",
          width: 2560,
          height: 1440,
          alt: "Tamper-evident label and security seal applications on industrial containers",
        }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: ["https://inkolabels.com/manus-storage/product-industrial-labels_6294141b.jpg"],
      },
    };
  }

  if (product.slug === "essential-oil-labels") {
    const title = "Custom Essential Oil Labels for Small Bottles";
    const description = "Essential oil labels for dropper bottles, roller vials and diffusers. Review bottle geometry, formula contact, clear-film appearance and roll format before production.";
    const image = "https://inkolabels.com/manus-storage/product-essential-oil-labels_ba7458ab.jpg";
    return {
      title,
      description,
      keywords: [
        "custom essential oil labels",
        "essential oil bottle labels",
        "dropper bottle labels",
        "roller bottle labels",
        "small bottle labels",
        "clear labels for amber bottles",
        "aromatherapy labels",
        "diffuser bottle labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/essential-oil-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/essential-oil-labels",
        images: [{ url: image, width: 1536, height: 1024, alt: "Botanical labels on small amber essential oil bottles" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  if (product.slug === "peptide-vial-labels") {
    const title = "Peptide and Small Vial Labels";
    const description = "Small vial labels for research, biotechnology and controlled identification projects. Review vial geometry, final-size legibility, variable data, storage conditions and roll format before production.";
    const image = "https://inkolabels.com/manus-storage/product-supplement-labels_0b224cc0.jpg";
    return {
      title,
      description,
      keywords: [
        "peptide vial labels",
        "small vial labels",
        "pharmaceutical vial labels",
        "research sample labels",
        "biotech vial labels",
        "small format barcode labels",
        "variable data vial labels",
        "cold chain vial labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/peptide-vial-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/peptide-vial-labels",
        images: [{ url: image, width: 1200, height: 630, alt: "Small-format labels on compact bottles and vials" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  const industryMetadata = industryPageMetadata[product.slug];
  if (industryMetadata) {
    const { title, description, keywords, image, imageAlt } = industryMetadata;
    const url = `https://inkolabels.com/products/${product.slug}`;
    return {
      title,
      description,
      keywords,
      alternates: { canonical: url },
      openGraph: {
        title,
        description,
        type: "website",
        url,
        images: [{ url: image, width: 1200, height: 630, alt: imageAlt }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  if (product.slug === "beverage-bottle-labels") {
    const title = "Custom Beverage Bottle Labels";
    const description = "Custom beverage bottle labels for water, juice, energy drinks and craft beverages. Review bottle surface, condensation, ice-bucket exposure and roll format before production.";
    const image = "https://inkolabels.com/manus-storage/product-hero-beverage.jpg";
    return {
      title,
      description,
      keywords: [
        "custom beverage labels",
        "beverage bottle labels",
        "water bottle labels",
        "juice bottle labels",
        "energy drink labels",
        "clear beverage labels",
        "waterproof bottle labels",
        "custom drink labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/beverage-bottle-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/beverage-bottle-labels",
        images: [{ url: image, width: 1200, height: 630, alt: "Custom labels on chilled beverage bottles" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  if (product.slug === "food-packaging-labels") {
    const title = "Custom Food Packaging Labels";
    const description = "Custom food packaging labels for jars, pouches, tubs, frozen foods and specialty products. Review package surface, contact boundary, storage journey and required copy before production.";
    const image = "https://inkolabels.com/manus-storage/product-hero-food.jpg";
    return {
      title,
      description,
      keywords: [
        "custom food packaging labels",
        "food packaging labels",
        "food product labels",
        "frozen food labels",
        "jar labels for food",
        "pouch labels",
        "nutrition labels",
        "private label food packaging",
      ],
      alternates: { canonical: "https://inkolabels.com/products/food-packaging-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/food-packaging-labels",
        images: [{ url: image, width: 1200, height: 630, alt: "Custom labels on food jars and packaging" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  if (product.slug === "supplement-labels") {
    const title = "Custom Supplement Labels";
    const description = "Custom supplement labels for vitamin bottles, sports nutrition, herbal products and private-label programs. Review container fit, required copy, SKU versions and traceability data before production.";
    const image = "https://inkolabels.com/manus-storage/product-supplement-labels_0b224cc0.jpg";
    return {
      title,
      description,
      keywords: [
        "custom supplement labels",
        "supplement bottle labels",
        "vitamin bottle labels",
        "nutraceutical labels",
        "sports nutrition labels",
        "private label supplement packaging",
        "supplement facts labels",
        "variable data supplement labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/supplement-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/supplement-labels",
        images: [{ url: image, width: 1200, height: 630, alt: "Custom printed labels on supplement bottles" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  if (product.slug === "wine-spirits-labels") {
    const title = "Custom Wine & Spirits Labels";
    const description = "Custom wine and spirits labels for bottles, coordinated label sets and premium decoration. Review bottle fit, paper or film, wet exposure and application requirements before production.";
    const image = "https://inkolabels.com/manus-storage/hero-labels-showcase_bfe5db00.jpg";
    return {
      title,
      description,
      keywords: [
        "custom wine labels",
        "custom spirits labels",
        "wine bottle labels",
        "liquor bottle labels",
        "premium bottle labels",
        "textured wine labels",
        "foil wine labels",
        "wet strength wine labels",
      ],
      alternates: { canonical: "https://inkolabels.com/products/wine-spirits-labels" },
      openGraph: {
        title,
        description,
        type: "website",
        url: "https://inkolabels.com/products/wine-spirits-labels",
        images: [{ url: image, width: 1536, height: 1024, alt: "Premium wine and spirits labels with foil and textured finishes" }],
      },
      twitter: { card: "summary_large_image", title, description, images: [image] },
    };
  }

  const title = `${product.title} - Application-Fit Custom Label Printing`;
  const description = getSafeDescription(product.title);
  return {
    title,
    description,
    keywords: [
      product.title.toLowerCase(),
      "custom labels China",
      "B2B label manufacturer",
      ...product.tags.map(t => t.toLowerCase()),
    ],
    alternates: { canonical: `https://inkolabels.com/products/${product.slug}` },
    openGraph: {
      title,
      description,
      url: `https://inkolabels.com/products/${product.slug}`,
      images: [{ url: product.img.startsWith("/") ? `https://inkolabels.com${product.img}` : product.img, width: 1200, height: 630, alt: product.title }],
    },
  };
}

export default function ProductDetailPage({ params }: { params: { slug: string } }) {
  const product = allProducts.find((p) => p.slug === params.slug);
  if (!product) notFound();

  const remainingProductConfig = getRemainingProductConfig(product.slug);
  if (remainingProductConfig) {
    return <RemainingProductPage slug={product.slug} />;
  }

  if (product.slug === "cosmetic-labels") {
    return <CosmeticLabelsPage />;
  }

  if (product.slug === "waterproof-condensation-resistant-labels") {
    return <WaterproofLabelsPage />;
  }

  if (product.slug === "freezer-labels") {
    return <FreezerLabelsPage />;
  }

  if (product.slug === "variable-data-labels") {
    return <VariableDataLabelsPage />;
  }

  if (product.slug === "thermal-labels") {
    return <ThermalLabelsPage />;
  }

  if (product.slug === "tamper-evident-labels") {
    return <TamperEvidentLabelsPage />;
  }

  if (product.slug === "chemical-resistant-labels") {
    return <ChemicalResistantLabelsPage />;
  }

  if (product.slug === "resealable-wet-wipes-labels") {
    return <ResealableWipesLabelsPage />;
  }

  if (product.slug === "essential-oil-labels") {
    return <EssentialOilLabelsPage />;
  }

  if (product.slug === "peptide-vial-labels") {
    return <PeptideVialLabelsPage />;
  }

  if (product.slug === "pet-product-labels") {
    return <PetProductLabelsPage />;
  }

  if (product.slug === "automotive-lubricant-labels") {
    return <AutomotiveLabelsPage />;
  }

  if (product.slug === "industrial-chemical-labels") {
    return <IndustrialLabelsPage />;
  }

  if (product.slug === "high-temp-labels") {
    return <HighTemperatureLabelsPage />;
  }

  if (product.slug === "beverage-bottle-labels") {
    return <BeverageBottleLabelsPage />;
  }

  if (product.slug === "food-packaging-labels") {
    return <FoodPackagingLabelsPage />;
  }

  if (product.slug === "supplement-labels") {
    return <SupplementLabelsPage />;
  }

  if (product.slug === "wine-spirits-labels") {
    return <WineSpiritsLabelsPage />;
  }

  const Icon = product.icon;
  const relatedProducts = (fallbackRelatedProductSlugs[product.slug] ?? [])
    .map((slug) => allProducts.find((item) => item.slug === slug))
    .filter((item): item is (typeof allProducts)[number] => Boolean(item));
  const safeDescription = getSafeDescription(product.title);
  const projectFaqs = getProjectFaqs(product.title);
  const productHref = `/products/${product.slug}`;
  const ownerPath = catalogPaths.find((path) => path.items.some((item) => item.href === productHref));

  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section className="bg-[#0F2744] pt-32 pb-0 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <div className="flex items-center gap-2 text-white/50 text-sm mb-6">
            <Link href="/products" className="hover:text-[#E8A020] transition-colors">Products</Link>
            <ChevronRight className="w-3.5 h-3.5" />
            {ownerPath ? (
              <>
                <Link href={ownerPath.href} className="hover:text-[#E8A020] transition-colors">{ownerPath.shortTitle}</Link>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            ) : null}
            <span className="text-white/80">{product.title}</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            {/* Left: Text */}
            <div className="pb-16">
              <Icon className="mb-5 h-9 w-9 text-[#E8A020]" aria-hidden="true" />
              <h1 className="font-display text-5xl lg:text-6xl font-black text-white uppercase leading-tight mb-5" style={{ fontFamily: "var(--font-barlow)" }}>
                {product.title}
              </h1>
              <p className="text-white/70 text-lg mb-8 leading-relaxed">{safeDescription}</p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact" className="inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200 hover:scale-[1.02]" style={{ fontFamily: "var(--font-barlow)" }}>
                  REVIEW MY APPLICATION <ChevronRight className="w-4 h-4" />
                </Link>
                <Link href="/products" className="inline-flex items-center gap-2 border border-white/30 hover:border-white text-white font-bold px-8 py-4 rounded text-sm uppercase tracking-wide transition-all duration-200">
                  EXPLORE PRODUCT PATHS
                </Link>
              </div>
            </div>

            {/* Right: Hero Image */}
            <div className="relative h-[420px] lg:h-[480px] rounded-t-2xl overflow-hidden">
              <Image
                src={product.img}
                alt={product.title}
                fill
                className="object-cover object-center"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2744]/40 to-transparent" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Trust Bar ────────────────────────────────────────────────────── */}
      <section className="bg-[#E8A020] py-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            {[
              { icon: Package, label: "Container Review" },
              { icon: Shield, label: "Defined Test Conditions" },
              { icon: Scroll, label: "Roll Specification Control" },
              { icon: Barcode, label: "Artwork Version Checks" },
            ].map(({ icon: TrustIcon, label }) => (
              <div key={label} className="flex items-center justify-center gap-2">
                <TrustIcon className="w-4 h-4 text-[#0F2744]" />
                <span className="text-[#0F2744] text-xs font-bold uppercase tracking-wide">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Main Content ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Left: Description + Features */}
            <div className="lg:col-span-2 space-y-12">
              {/* Why Choose INKO */}
              <div>
                <h2 className="font-display text-3xl font-black text-[#0F2744] uppercase mb-4" style={{ fontFamily: "var(--font-barlow)" }}>
                  Plan {product.title} Around the Actual Application
                </h2>
                <p className="text-gray-600 leading-relaxed text-base">{safeDescription}</p>
              </div>

              {/* Key Features */}
              <div>
                <h3 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">What We Review</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {projectReviewChecklist.map((f) => (
                    <div key={f} className="flex items-start gap-3 bg-gray-50 rounded-lg p-3">
                      <CheckCircle2 className="w-4 h-4 text-[#E8A020] flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700 text-sm">{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Materials & Finishes */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <h3 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-3">Candidate Materials to Review</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.materials.map((m) => (
                      <span key={m} className="bg-[#0F2744]/5 border border-[#0F2744]/10 text-[#0F2744] text-xs font-medium px-3 py-1.5 rounded-full">{m}</span>
                    ))}
                  </div>
                </div>
                <div>
                  <h3 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-3">Candidate Finishes to Review</h3>
                  <div className="flex flex-wrap gap-2">
                    {product.finishes.map((f) => (
                      <span key={f} className="bg-[#E8A020]/10 border border-[#E8A020]/20 text-[#0F2744] text-xs font-medium px-3 py-1.5 rounded-full">{f}</span>
                    ))}
                  </div>
                </div>
              </div>

              {/* FAQ */}
              <div>
                <h2 className="font-display text-2xl font-black text-[#0F2744] uppercase mb-6" style={{ fontFamily: "var(--font-barlow)" }}>
                  Frequently Asked Questions
                </h2>
                <div className="bg-gray-50 rounded-xl p-6">
                  {projectFaqs.map((faq) => (
                    <FaqItem key={faq.q} q={faq.q} a={faq.a} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Specs Card + CTA */}
            <div className="space-y-6">
              {/* Specs Card */}
              <div className="bg-[#0F2744] rounded-2xl p-6 text-white sticky top-24">
                <h3 className="font-display text-lg font-black uppercase mb-5 text-[#E8A020]" style={{ fontFamily: "var(--font-barlow)" }}>
                  Project Inputs to Confirm
                </h3>
                <div className="space-y-3">
                  {projectInputs.map((label) => (
                    <div key={label} className="flex items-center gap-2 py-2 border-b border-white/10 last:border-0">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E8A020]" />
                      <span className="text-white/75 text-xs">{label}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-6 space-y-3">
                  <Link href="/contact" className="block w-full text-center bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold px-6 py-3 rounded text-sm uppercase tracking-wide transition-all duration-200" style={{ fontFamily: "var(--font-barlow)" }}>
                    Review My Application
                  </Link>
                  <Link href="/contact" className="block w-full text-center border border-white/30 hover:border-white text-white font-bold px-6 py-3 rounded text-sm uppercase tracking-wide transition-all duration-200">
                    Send Project Details
                  </Link>
                </div>
              </div>

              {/* Industries */}
              <div className="bg-gray-50 rounded-2xl p-6">
                <h3 className="font-bold text-[#0F2744] text-sm uppercase tracking-widest mb-4">Industries We Serve</h3>
                <div className="flex flex-wrap gap-2">
                  {product.industries.map((ind) => (
                    <span key={ind} className="bg-white border border-gray-200 text-[#0F2744] text-xs font-medium px-3 py-1.5 rounded-full shadow-sm">{ind}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RelatedProductsSection
        eyebrow="Continue comparing"
        title="Explore Other Label Products"
        items={relatedProducts.map((p) => ({
          href: `/products/${p.slug}`,
          title: p.title,
          description: safeRelatedSummaries.get(`/products/${p.slug}`) ?? getSafeDescription(p.title),
          image: p.img,
          imageAlt: getProductCardImageAlt(`/products/${p.slug}`),
        }))}
        viewAllHref="/products"
        viewAllLabel="View all product paths"
      />
    </>
  );
}
