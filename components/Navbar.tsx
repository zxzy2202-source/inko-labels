"use client";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { getTranslations, type Locale } from "@/lib/i18n";
import {
  Menu, X, ChevronDown, ChevronRight,
  Sparkles, Droplets, FlaskConical, Apple, Wine, Beer, Pill, PawPrint,
  Home, Car, Factory, FileText, Layers, Square, Eye, Zap,
  Shield, Settings, Package, Building2,
  Palette, Star, Droplet, Snowflake,
  AlertTriangle, BarChart2, Repeat, Flame,
} from "lucide-react";
import { Camera } from "lucide-react";

const languages = [
  { code: "en", label: "English",   flag: "🇬🇧", region: "Global" },
  { code: "es", label: "Español",   flag: "🇪🇸", region: "Latin America" },
  { code: "fr", label: "Français",  flag: "🇫🇷", region: "Europe" },
  { code: "de", label: "Deutsch",   flag: "🇩🇪", region: "Europe" },
  { code: "pt", label: "Português", flag: "🇧🇷", region: "Brazil" },
  { code: "ar", label: "العربية",   flag: "🇦🇪", region: "Middle East" },
  { code: "ru", label: "Русский",   flag: "🇷🇺", region: "CIS" },
  { code: "ja", label: "日本語",     flag: "🇯🇵", region: "Asia" },
];

type NavItem = { label: string; href: string; icon: React.ElementType };
type TNav = ReturnType<typeof getTranslations>["nav"];

function getIndustries(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.cosmeticLabels,    href: "/products/cosmetic-labels",    icon: Sparkles },
    { label: ni.essentialOilLabels, href: "/products/essential-oil-labels", icon: Droplets },
    { label: ni.peptideLabels,     href: "/products/peptide-vial-labels",     icon: FlaskConical },
    { label: ni.foodLabels,        href: "/products/food-packaging-labels",        icon: Apple },
    { label: ni.beverageLabels,    href: "/products/beverage-bottle-labels",    icon: Beer },
    { label: ni.wineLabels,        href: "/products/wine-spirits-labels", icon: Wine },
    { label: ni.supplementLabels,  href: "/products/supplement-labels",  icon: Pill },
    { label: ni.petFoodLabels,     href: "/products/pet-product-labels",    icon: PawPrint },
    { label: ni.householdLabels,   href: "/products/household-cleaning-labels",   icon: Home },
    { label: ni.automotiveLabels,  href: "/products/automotive-lubricant-labels",  icon: Car },
    { label: ni.industrialLabels,  href: "/products/industrial-chemical-labels",  icon: Factory },
  ];
}

function getMaterials(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.paperLabels,   href: "/products/paper-labels",   icon: FileText },
    { label: ni.kraftLabels,   href: "/products/kraft-paper-labels",   icon: Layers },
    { label: ni.boppLabels,    href: "/products/white-bopp-labels",    icon: Square },
    { label: ni.clearLabels,   href: "/products/clear-bopp-labels",   icon: Eye },
    { label: ni.metallicLabels, href: "/products/metallic-specialty-labels", icon: Zap },
    { label: ni.petFilmLabels, href: "/products/pet-durable-film-labels", icon: Shield },
  ];
}

function getPerformance(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.waterprofLabels,    href: "/products/waterproof-condensation-resistant-labels",        icon: Droplet },
    { label: ni.oilResistantLabels, href: "/products/oil-resistant-labels",     icon: Flame },
    { label: ni.freezerLabels,      href: "/products/freezer-labels",           icon: Snowflake },
    { label: ni.chemicalLabels,     href: "/products/chemical-resistant-labels", icon: FlaskConical },
    { label: ni.tamperLabels,       href: "/products/tamper-evident-labels",    icon: AlertTriangle },
    { label: ni.resealableLabels,   href: "/products/resealable-wet-wipes-labels",        icon: Package },
    { label: ni.barcodeLabels,      href: "/products/variable-data-labels",           icon: BarChart2 },
    { label: ni.rollLabels,         href: "/products/roll-labels",              icon: Repeat },
    { label: ni.shortRunLabels,     href: "/products/multi-sku-short-run-labels",         icon: Zap },
  ];
}

function getSolutionsByBuyer(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.forBrandOwners,   href: "/solutions/private-label-brand-labels",        icon: Star },
    { label: ni.forOemOdm,        href: "/solutions/oem-odm-label-supply",             icon: Settings },
    { label: ni.forCoPackers,     href: "/solutions/contract-manufacturer-labels",          icon: Package },
    { label: ni.forPackagingCo,   href: "/trade-label-printing", icon: Building2 },
  ];
}

function getSolutionsBySourcing(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.multiSku,        href: "/products/variable-data-labels",        icon: BarChart2 },
    { label: ni.colorMatching,   href: "/capabilities/printing-finishing",   icon: Palette },
    { label: ni.privateLabel,    href: "/solutions/private-label-brand-labels",    icon: Shield },
    { label: ni.longTermSupply,  href: "/solutions/oem-odm-label-supply", icon: Repeat },
  ];
}

function getPrinting(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.flexoPrinting,    href: "/capabilities/printing-finishing",   icon: Layers },
    { label: ni.variableData,     href: "/products/variable-data-labels",    icon: BarChart2 },
  ];
}

function getFinishing(ni: TNav["navItems"]): NavItem[] {
  return [
    { label: ni.lamination,          href: "/capabilities/printing-finishing",       icon: Layers },
    { label: ni.inspectionSlitting,  href: "/capabilities/machine-ready-roll-labels", icon: Eye },
  ];
}

type DropKey = "products" | "solutions" | "capabilities" | "lang" | null;

function MenuItem({ item, onClose }: { item: { label: string; href: string; icon: React.ElementType }; onClose: () => void }) {
  const Icon = item.icon;
  return (
    <Link href={item.href} onClick={onClose}
      className="group/item flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-gray-600 hover:text-[#0F2744] hover:bg-amber-50 transition-all duration-150">
      <span className="flex-shrink-0 w-6 h-6 rounded-md bg-gray-100 group-hover/item:bg-[#E8A020] flex items-center justify-center transition-colors duration-150">
        <Icon className="w-3.5 h-3.5 text-gray-500 group-hover/item:text-white transition-colors duration-150" />
      </span>
      <span className="text-xs font-medium leading-snug">{item.label}</span>
    </Link>
  );
}

function MenuCol({ title, items, onClose }: { title: string; items: { label: string; href: string; icon: React.ElementType }[]; onClose: () => void }) {
  return (
    <div>
      <div className="text-[#E8A020] text-[10px] font-bold tracking-widest uppercase mb-2 px-2.5 pb-1.5 border-b border-gray-100">{title}</div>
      <div className="space-y-0.5">{items.map(i => <MenuItem key={i.href} item={i} onClose={onClose} />)}</div>
    </div>
  );
}

function Drop({ open, children, width }: { open: boolean; children: React.ReactNode; width: string }) {
  return (
    <div className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white rounded-2xl shadow-2xl shadow-black/10 border border-gray-100 p-5 overflow-hidden transition-all duration-200 ease-out origin-top ${open ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`} style={{ width }}>
      {children}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState<DropKey>(null);
  const pathname = usePathname();
  const isHome = /^\/(?:es|fr|pt|de|ru|ja|ar)?$/.test(pathname);

  // Detect current locale from pathname
  const currentLocale = ["es","fr","pt","de","ru","ja","ar"].find(l => pathname.startsWith(`/${l}`)) || "en";
  const lang = languages.find(l => l.code === currentLocale) || languages[0];
  const t = getTranslations(currentLocale as Locale);
  const globalOnlyPaths = ["/capabilities", "/products", "/solutions", "/trade-label-printing", "/privacy", "/terms"];
  const localePath = (path: string) => {
    const isGlobalOnly = globalOnlyPaths.some((route) => path === route || path.startsWith(`${route}#`));
    return currentLocale === "en" || isGlobalOnly ? path : `/${currentLocale}${path === "/" ? "" : path}`;
  };

  // Build translated menu items
  const ni = t.nav.navItems;
  const industries = getIndustries(ni);
  const materials = getMaterials(ni);
  const performance = getPerformance(ni);
  const solutionsByBuyer = getSolutionsByBuyer(ni);
  const solutionsBySourcing = getSolutionsBySourcing(ni);
  const printing = getPrinting(ni);
  const finishing = getFinishing(ni);

  // Get the path without locale prefix
  const pathWithoutLocale = currentLocale === "en" ? pathname : pathname.replace(`/${currentLocale}`, "") || "/";
  const productCatalogPaths = new Set([
    "/products/by-industry",
    "/products/materials",
    "/products/performance",
    "/products/roll-labels",
  ]);
  const isProductDetailPath = /^\/products\/[^/]+$/.test(pathWithoutLocale) && !productCatalogPaths.has(pathWithoutLocale);
  const getLanguageTarget = (locale: string) => {
    if (locale === "en") return pathWithoutLocale || "/";
    if (isProductDetailPath) {
      return locale === "es" ? `/es${pathWithoutLocale}` : `/${locale}/products`;
    }
    return `/${locale}${pathWithoutLocale === "/" ? "" : pathWithoutLocale}`;
  };
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    const fn = (e: MouseEvent) => { if (ref.current && !ref.current.contains(e.target as Node)) setActive(null); };
    document.addEventListener("mousedown", fn);
    return () => document.removeEventListener("mousedown", fn);
  }, []);

  const toggle = (k: DropKey) => setActive(p => p === k ? null : k);
  const close = () => setActive(null);

  const bg = !isHome || scrolled ? "bg-[#0F2744]/95 backdrop-blur-xl shadow-lg shadow-black/20" : "bg-transparent";

  return (
    <header ref={ref} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 flex-shrink-0">
            <Image src="/logo.png" alt="INKO Custom Labels" width={44} height={44} className="object-contain" />
            <div>
              <div className="text-white font-bold text-xl leading-none tracking-wide" style={{ fontFamily: "var(--font-barlow)" }}>INKO</div>
              <div className="text-[#E8A020] text-[10px] tracking-widest uppercase font-medium">Custom Labels</div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            <Link href={localePath("/")} className={`text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${isHome ? "text-[#E8A020]" : "text-white/80 hover:text-[#E8A020]"}`}>{t.nav.home}</Link>

            {/* Products */}
            <div className="relative">
              <button aria-expanded={active === "products"} aria-haspopup="menu" onClick={() => toggle("products")} className={`flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${active === "products" ? "text-[#E8A020]" : "text-white/80 hover:text-[#E8A020]"}`}>
                {t.nav.products} <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${active === "products" ? "rotate-180" : ""}`} />
              </button>
              <Drop open={active === "products"} width="860px">
                <div className="grid grid-cols-3 gap-5">
                  <MenuCol title={t.nav.byIndustry} items={industries} onClose={close} />
                  <MenuCol title={t.nav.byMaterial} items={materials} onClose={close} />
                  <MenuCol title={t.nav.performanceSpecialty} items={performance} onClose={close} />
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-gray-400 text-xs">Application, material, performance and roll paths</span>
                  <Link href={localePath("/products")} onClick={close} className="flex items-center gap-1.5 text-[#0F2744] font-semibold text-sm hover:text-[#E8A020] transition-colors">{t.nav.viewAllProducts} <ChevronRight className="w-3.5 h-3.5" /></Link>
                </div>
              </Drop>
            </div>

            {/* Solutions */}
            <div className="relative">
              <button aria-expanded={active === "solutions"} aria-haspopup="menu" onClick={() => toggle("solutions")} className={`flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${active === "solutions" ? "text-[#E8A020]" : "text-white/80 hover:text-[#E8A020]"}`}>
                {t.nav.solutions} <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${active === "solutions" ? "rotate-180" : ""}`} />
              </button>
              <Drop open={active === "solutions"} width="580px">
                <div className="grid grid-cols-2 gap-5">
                  <MenuCol title={t.nav.byBuyerType} items={solutionsByBuyer} onClose={close} />
                  <MenuCol title={t.nav.bySourcingNeed} items={solutionsBySourcing} onClose={close} />
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <Link href={localePath("/contact")} onClick={close} className="flex items-center gap-1.5 text-[#0F2744] font-semibold text-sm hover:text-[#E8A020] transition-colors">{t.nav.getQuote} <ChevronRight className="w-3.5 h-3.5" /></Link>
                </div>
              </Drop>
            </div>

            {/* Capabilities */}
            <div className="relative">
              <button aria-expanded={active === "capabilities"} aria-haspopup="menu" onClick={() => toggle("capabilities")} className={`flex items-center gap-1 text-sm font-medium tracking-wide uppercase transition-colors duration-200 ${active === "capabilities" ? "text-[#E8A020]" : "text-white/80 hover:text-[#E8A020]"}`}>
                {t.nav.capabilities} <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${active === "capabilities" ? "rotate-180" : ""}`} />
              </button>
              <Drop open={active === "capabilities"} width="500px">
                <div className="grid grid-cols-2 gap-5">
                  <MenuCol title={t.nav.printing} items={printing} onClose={close} />
                  <MenuCol title={t.nav.finishing} items={finishing} onClose={close} />
                </div>
                <div className="mt-4 pt-3 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <Link href={localePath("/capabilities")} onClick={close} className="flex items-center gap-1.5 text-[#0F2744] font-semibold text-sm hover:text-[#E8A020] transition-colors">
                      <Camera className="w-3.5 h-3.5" /> {t.nav.viewAllEquipment} <ChevronRight className="w-3.5 h-3.5" />
                    </Link>
                    <Link href={localePath("/about")} onClick={close} className="flex items-center gap-1.5 text-gray-400 text-xs hover:text-[#E8A020] transition-colors">{t.nav.aboutFactory}</Link>
                  </div>
                </div>
              </Drop>
            </div>

            <Link href={localePath("/about")} className="text-white/80 hover:text-[#E8A020] text-sm font-medium tracking-wide uppercase transition-colors duration-200">{t.nav.about}</Link>
            <Link href={localePath("/blog")} className="text-white/80 hover:text-[#E8A020] text-sm font-medium tracking-wide uppercase transition-colors duration-200">{t.nav.blog}</Link>
            <Link href={localePath("/contact")} className="text-white/80 hover:text-[#E8A020] text-sm font-medium tracking-wide uppercase transition-colors duration-200">{t.nav.contact}</Link>
          </nav>

          {/* Right: Lang + CTA */}
          <div className="hidden lg:flex items-center gap-3 flex-shrink-0">
            {/* Language switcher */}
            <div className="relative">
              <button aria-expanded={active === "lang"} aria-haspopup="menu" onClick={() => toggle("lang")} className="flex items-center gap-1.5 text-white/70 hover:text-white text-sm transition-colors px-2 py-1.5 rounded hover:bg-white/10">
                <span className="text-base leading-none">{lang.flag}</span>
                <span className="font-medium tracking-wide">{lang.code.toUpperCase()}</span>
                <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${active === "lang" ? "rotate-180" : ""}`} />
              </button>
              <div className={`absolute top-full right-0 mt-2 w-52 bg-white rounded-xl shadow-2xl shadow-black/10 border border-gray-100 py-2 transition-all duration-200 ease-out origin-top-right ${active === "lang" ? "opacity-100 scale-100 translate-y-0 pointer-events-auto" : "opacity-0 scale-95 -translate-y-2 pointer-events-none"}`}>
                <div className="px-3 py-1.5 text-[10px] font-bold text-gray-400 tracking-widest uppercase border-b border-gray-100 mb-1">{t.nav.selectLanguage}</div>
                {languages.map(l => (
                  <button key={l.code} onClick={() => {
                    const targetPath = getLanguageTarget(l.code);
                    window.location.href = targetPath;
                    close();
                  }}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm transition-all duration-150 ${lang.code === l.code ? "bg-amber-50 text-[#0F2744] font-semibold" : "text-gray-600 hover:bg-amber-50 hover:text-[#0F2744]"}`}>
                    <span className="text-lg w-6 text-center">{l.flag}</span>
                    <div className="text-left">
                      <div className="font-medium leading-tight">{l.label}</div>
                      <div className="text-[10px] text-gray-400">{l.region}</div>
                    </div>
                    {lang.code === l.code && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#E8A020]" />}
                  </button>
                ))}
              </div>
            </div>
            <Link href={localePath("/contact")} className="inline-flex items-center gap-2 bg-[#E8A020] hover:bg-[#d4911c] text-[#0F2744] font-bold text-sm px-5 py-2.5 rounded transition-all duration-200 hover:scale-[1.02] active:scale-[0.97] uppercase tracking-wide" style={{ fontFamily: "var(--font-barlow)" }}>
              {t.nav.getQuote} <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden bg-[#0F2744] border-t border-white/10 max-h-[80vh] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <Link href={localePath("/")} className="block text-white/80 hover:text-[#E8A020] py-3 text-base font-medium border-b border-white/10 transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.home}</Link>
            <div className="text-white/50 text-[10px] uppercase tracking-widest py-2 px-1">{t.nav.productsByIndustry}</div>
            {industries.slice(0, 8).map(item => {
              const Icon = item.icon;
              return (
                <Link key={item.href} href={item.href} className="flex items-center gap-3 text-white/80 hover:text-[#E8A020] py-2.5 text-sm border-b border-white/5 transition-colors" onClick={() => setMobileOpen(false)}>
                  <Icon className="w-4 h-4 opacity-60 flex-shrink-0" />{item.label}
                </Link>
              );
            })}
            <Link href={localePath("/products")} className="block text-[#E8A020] font-semibold py-2.5 text-sm border-b border-white/10 transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.viewAllProducts} →</Link>
            <Link href={localePath("/about")} className="block text-white/80 hover:text-[#E8A020] py-3 text-base font-medium border-b border-white/10 transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.about}</Link>
            <Link href={localePath("/contact")} className="block text-white/80 hover:text-[#E8A020] py-3 text-base font-medium border-b border-white/10 transition-colors" onClick={() => setMobileOpen(false)}>{t.nav.contact}</Link>
            <Link href={localePath("/contact")} className="block mt-4 bg-[#E8A020] text-[#0F2744] font-bold text-center py-3 rounded uppercase tracking-wide" onClick={() => setMobileOpen(false)}>{t.nav.getQuote}</Link>
          </div>
        </div>
      )}
    </header>
  );
}
