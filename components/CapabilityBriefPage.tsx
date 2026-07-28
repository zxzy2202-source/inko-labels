import type { LucideIcon } from "lucide-react";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ComponentProps } from "react";

type CapabilityBrief = {
  title: string;
  intro: string;
  answer: string;
  image: string;
  imageAlt: string;
  reviewTitle: string;
  reviewItems: string[];
  processTitle: string;
  processItems: { title: string; detail: string }[];
  contactHref?: ComponentProps<typeof Link>["href"];
  ctaLabel?: string;
  ctaNote?: string;
};

export default function CapabilityBriefPage({ brief, icon: Icon }: { brief: CapabilityBrief; icon: LucideIcon }) {
  const contactHref = brief.contactHref ?? "/contact";
  const ctaLabel = brief.ctaLabel ?? "Review my specifications";

  return (
    <>
      <section className="bg-[#0F2744] pt-32 pb-0">
        <div className="mx-auto grid max-w-7xl items-end gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="pb-16">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55"><Link href="/capabilities" className="hover:text-[#E8A020]">Capabilities</Link> <span className="px-2">/</span> <span className="text-white">{brief.title}</span></nav>
            <Icon className="mb-5 h-9 w-9 text-[#E8A020]" />
            <h1 className="font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-6xl">{brief.title}</h1>
            <p className="mt-6 text-lg leading-8 text-white/70">{brief.intro}</p>
            <Link href={contactHref} className="mt-8 inline-flex items-center gap-2 bg-[#E8A020] px-6 py-3.5 font-bold text-[#0F2744] transition-colors hover:bg-white">{ctaLabel} <ArrowRight className="h-4 w-4" /></Link>
            {brief.ctaNote ? <p className="mt-4 max-w-xl text-sm leading-6 text-white/55">{brief.ctaNote}</p> : null}
          </div>
          <div className="relative h-[420px] overflow-hidden bg-gray-200 lg:h-[500px]">
            <Image src={brief.image} alt={brief.imageAlt} fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="bg-[#E8A020] py-8">
        <div className="mx-auto max-w-5xl px-4 text-center text-lg font-medium leading-8 text-[#0F2744] sm:px-6 lg:px-8">{brief.answer}</div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-none text-[#0F2744]">{brief.reviewTitle}</h2>
            <p className="mt-5 leading-7 text-gray-600">The final recommendation depends on the complete project specification. Missing inputs are identified before sampling or production.</p>
          </div>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {brief.reviewItems.map((item) => <div key={item} className="flex items-start gap-3 py-5 sm:px-4"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E8A020]" /><span className="text-sm leading-6 text-[#0F2744]">{item}</span></div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-4xl font-black uppercase text-[#0F2744]">{brief.processTitle}</h2>
          <div className="mt-10 grid border-y border-gray-300 md:grid-cols-2 lg:grid-cols-4">
            {brief.processItems.map((item, index) => (
              <div key={item.title} className="border-b border-gray-300 py-7 md:border-r md:px-6 lg:border-b-0 first:pl-0 last:border-r-0 last:pr-0">
                <span className="font-display text-xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                <h3 className="mt-5 font-bold text-[#0F2744]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
