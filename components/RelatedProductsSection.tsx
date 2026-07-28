import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronRight } from "lucide-react";

export type RelatedProductCard = {
  href: string;
  title: string;
  description: string;
  image: string;
  imageAlt?: string;
};

type RelatedProductsSectionProps = {
  eyebrow?: string;
  title: string;
  items: readonly RelatedProductCard[];
  viewAllHref?: string;
  viewAllLabel?: string;
  className?: string;
};

export default function RelatedProductsSection({
  eyebrow,
  title,
  items,
  viewAllHref,
  viewAllLabel,
  className = "border-t border-gray-200 bg-gray-50",
}: RelatedProductsSectionProps) {
  if (items.length === 0) return null;

  return (
    <section className={`${className} py-16 sm:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            {eyebrow ? <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8A5208]">{eyebrow}</p> : null}
            <h2 className="mt-2 font-display text-2xl font-black leading-tight text-[#0F2744] sm:text-3xl">{title}</h2>
          </div>
          {viewAllHref && viewAllLabel ? (
            <Link
              href={viewAllHref}
              className="inline-flex min-h-11 items-center gap-2 self-start text-sm font-bold text-[#0F2744] underline decoration-[#E8A020] decoration-2 underline-offset-4 transition-colors hover:text-[#8A5208] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020] sm:self-auto"
            >
              {viewAllLabel} <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="group overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#E8A020] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8A020]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-100">
                <Image
                  src={item.image}
                  alt={item.imageAlt ?? item.title}
                  fill
                  sizes="(min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.035]"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0F2744]/45 to-transparent" aria-hidden="true" />
              </div>
              <div className="grid min-h-[136px] grid-cols-[1fr_auto] gap-4 p-5">
                <div>
                  <h3 className="text-base font-bold leading-6 text-[#0F2744] sm:text-lg">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-600">{item.description}</p>
                </div>
                <ArrowUpRight className="mt-1 h-5 w-5 text-[#8A5208] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
