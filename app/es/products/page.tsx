import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight, Droplets, Layers3, Package, Settings2 } from "lucide-react";
import { getProductCardImage } from "@/lib/product-card-images";

export const metadata: Metadata = {
  title: { absolute: "Catálogo de Etiquetas Personalizadas | INKO" },
  description:
    "Explore etiquetas personalizadas para cosmética, alimentos, bebidas, mascotas, industria y materiales BOPP, papel, PET y especiales.",
  alternates: {
    canonical: "https://inkolabels.com/es/products",
    languages: { en: "https://inkolabels.com/products", es: "https://inkolabels.com/es/products" },
  },
};

const industryProducts = [
  { slug: "cosmetic-labels", label: "Etiquetas Cosméticas", desc: "Cuidado de la piel, maquillaje, perfumes y envases de belleza" },
  { slug: "essential-oil-labels", label: "Etiquetas de Aceites Esenciales", desc: "Frascos cuentagotas, aromaterapia y productos de bienestar" },
  { slug: "food-labels", label: "Etiquetas Alimentarias", desc: "Tarros, botellas, bolsas y alimentos refrigerados" },
  { slug: "beverage-labels", label: "Etiquetas de Bebidas", desc: "Agua, jugos, bebidas energéticas y botellas refrigeradas" },
  { slug: "supplement-labels", label: "Etiquetas de Suplementos", desc: "Vitaminas, proteínas y productos nutracéuticos" },
  { slug: "pet-food-labels", label: "Etiquetas para Mascotas", desc: "Alimentos, suplementos y cuidado de mascotas" },
  { slug: "household-labels", label: "Etiquetas del Hogar", desc: "Limpieza, detergentes y envases de uso doméstico" },
  { slug: "industrial-labels", label: "Etiquetas Industriales", desc: "Manufactura, logística, trazabilidad y superficies exigentes" },
  { slug: "automotive-labels", label: "Etiquetas Automotrices", desc: "Piezas, lubricantes y fluidos con exposición definida" },
];

const materialProducts = [
  { slug: "paper-labels", label: "Etiquetas de Papel", desc: "Papel blanco brillante, mate y opciones táctiles" },
  { slug: "bopp-labels", label: "Etiquetas BOPP", desc: "Película opaca para envases curvos y húmedos" },
  { slug: "clear-labels", label: "Etiquetas Transparentes", desc: "Efecto sin etiqueta con planificación de tinta blanca" },
  { slug: "metallic-labels", label: "Etiquetas Metalizadas", desc: "Efectos dorados, plateados y especiales sujetos a prueba" },
  { slug: "kraft-labels", label: "Etiquetas Kraft", desc: "Papel kraft natural para marcas artesanales y especiales" },
  { slug: "waterproof-labels", label: "Etiquetas Impermeables", desc: "Para agua, condensación y cambios de temperatura definidos" },
  { slug: "freezer-labels", label: "Etiquetas para Congelador", desc: "Construcciones revisadas para aplicación y almacenamiento en frío" },
  { slug: "high-temp-labels", label: "Etiquetas de Alta Temperatura", desc: "Material y adhesivo seleccionados según calor, tiempo y superficie" },
];

const briefInputs = [
  { icon: Package, label: "Envase y superficie", detail: "Vidrio, PET, PP, aluminio o pouch" },
  { icon: Droplets, label: "Contenido y exposición", detail: "Agua, aceite, químicos, frío o abrasión" },
  { icon: Layers3, label: "Acabado visual", detail: "Papel, BOPP, transparente o metalizado" },
  { icon: Settings2, label: "Aplicación y rollo", detail: "Manual, automático, núcleo y sentido" },
];

function ProductCard({
  slug,
  label,
  desc,
  group,
  sizes,
}: {
  slug: string;
  label: string;
  desc: string;
  group: "Por industria" | "Por material";
  sizes: string;
}) {
  return (
    <Link
      href={`/es/products/${slug}`}
      className="group flex h-full flex-col overflow-hidden border border-[#0F2744]/10 bg-white shadow-[0_1px_0_rgba(15,39,68,0.08)] transition-shadow hover:shadow-[0_14px_34px_rgba(15,39,68,0.14)]"
    >
      <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
        <Image
          src={getProductCardImage(slug)}
          alt={`Referencia visual: ${label}`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          sizes={sizes}
        />
        <span className="absolute left-3 top-3 bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F2744]">
          {group}
        </span>
      </div>
      <div className="flex min-h-[156px] flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-bold text-[#0F2744] group-hover:text-[#B8730C]">{label}</h3>
          <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" aria-hidden="true" />
        </div>
        <p className="mt-2 text-sm leading-6 text-gray-600">{desc}</p>
        <span className="mt-auto pt-4 text-xs font-bold uppercase tracking-wide text-[#B8730C]">Ver detalles</span>
      </div>
    </Link>
  );
}

export default function EsProductsPage() {
  return (
    <>
      <section className="bg-[#0F2744] pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="mb-6 flex items-center gap-2 text-sm text-white/50" aria-label="Breadcrumb">
            <Link href="/es" className="hover:text-white">Inicio</Link>
            <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-white">Productos</span>
          </nav>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F1B94F]">Catálogo de aplicaciones</p>
          <h1 className="mt-4 max-w-4xl text-4xl font-black text-white lg:text-5xl" style={{ fontFamily: "var(--font-barlow)" }}>
            Etiquetas personalizadas para cada envase y aplicación
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-white/75">
            Compare aplicaciones, materiales y requisitos de rendimiento antes de enviar su envase, arte y especificaciones de producción.
          </p>
        </div>
      </section>

      <section className="border-b border-[#0F2744]/10 bg-[#F4F6F8] py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 text-sm text-[#0F2744] sm:grid-cols-2 lg:grid-cols-4">
            {briefInputs.map(({ icon: Icon, label, detail }) => (
              <div key={label} className="flex items-start gap-3 border-l-2 border-[#E8A020] pl-3">
                <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[#B8730C]" aria-hidden="true" />
                <div>
                  <p className="font-bold">{label}</p>
                  <p className="mt-0.5 text-xs leading-5 text-gray-600">{detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8730C]">Aplicaciones de empaque</p>
            <h2 className="mt-3 text-3xl font-black text-[#0F2744]" style={{ fontFamily: "var(--font-barlow)" }}>Etiquetas por industria</h2>
            <p className="mt-3 text-gray-600">Elija el tipo de producto y vea una referencia visual del envase, la exposición y el acabado que debe revisar.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {industryProducts.map((product) => <ProductCard key={product.slug} {...product} group="Por industria" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" />)}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#B8730C]">Construcción y acabado</p>
            <h2 className="mt-3 text-3xl font-black text-[#0F2744]" style={{ fontFamily: "var(--font-barlow)" }}>Etiquetas por material y desempeño</h2>
            <p className="mt-3 text-gray-600">La elección final depende del envase real, el contenido, el método de aplicación y las condiciones de uso. Estas imágenes sirven como punto de partida para comparar.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {materialProducts.map((product) => <ProductCard key={product.slug} {...product} group="Por material" sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" />)}
          </div>
        </div>
      </section>

      <section className="bg-[#0F2744] py-16">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-black text-white" style={{ fontFamily: "var(--font-barlow)" }}>¿No encuentra lo que busca?</h2>
          <p className="mt-4 text-white/70">Comparta el envase, el contenido, el tamaño, la cantidad de versiones y las condiciones de uso. Le ayudaremos a definir una construcción adecuada.</p>
          <Link href="/es/contact" className="mt-8 inline-flex items-center gap-2 bg-[#E8A020] px-8 py-4 font-bold uppercase tracking-wide text-[#0F2744] transition-colors hover:bg-[#d4911c]">
            Solicitar una revisión <ChevronRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
