import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Factory, Layers3, ScanLine, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "About INKO Custom Labels",
  description: "A custom label printing factory in Xi'an serving brands, OEM/ODM factories, contract manufacturers and packaging partners.",
  alternates: { canonical: "https://inkolabels.com/about" },
};

const priorities = [
  { icon: Layers3, title: "Application-fit construction", detail: "Container, surface, environment and application method come before the material recommendation." },
  { icon: ScanLine, title: "Machine-ready roll control", detail: "Core, roll diameter, unwind, gap, liner and sensing requirements are part of the job specification." },
  { icon: ShieldCheck, title: "Evidence-aware communication", detail: "Performance, compliance, delivery and capacity claims stay tied to defined conditions and internal approval." },
];

export default function AboutPage() {
  return (
    <>
      <section className="bg-[#0F2744] pt-32 pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="max-w-5xl font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">Custom Label Printing Built on Application Fit and Production Control</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">INKO Custom Labels is the export-facing brand of Xi&apos;an Haoz Printing Labels Co., Ltd., a custom pressure-sensitive label printer in Xi&apos;an, China.</p>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div className="relative aspect-[4/3] overflow-hidden bg-gray-200">
            <Image src="/factory.jpg" alt="INKO custom label printing production floor" fill priority className="object-cover" sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
          <div>
            <Factory className="h-9 w-9 text-[#E8A020]" />
            <h2 className="mt-6 font-display text-4xl font-black uppercase leading-none text-[#0F2744] sm:text-5xl">Who we are built to serve</h2>
            <p className="mt-6 leading-7 text-gray-600">The factory works with overseas brands, OEM/ODM factories, contract manufacturers, co-packers, packaging companies and label trade partners. The strongest fit is a project where package conditions, multi-SKU artwork or roll requirements need to be clarified before production.</p>
            <ul className="mt-7 space-y-3 text-sm text-[#0F2744]">
              {["Brands solving adhesion, condensation, oil, abrasion or small-format problems", "Manufacturers managing multiple customers, SKUs, languages and approvals", "Packaging partners that need controlled scope, files, roll specifications and handoffs"].map((item) => <li key={item} className="flex items-start gap-3"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" />{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F4F6F8] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="max-w-3xl font-display text-4xl font-black uppercase leading-none text-[#0F2744] sm:text-5xl">The operating priorities behind the website</h2>
          <div className="mt-12 grid border-y border-gray-300 md:grid-cols-3">
            {priorities.map(({ icon: Icon, title, detail }) => (
              <div key={title} className="border-b border-gray-300 py-8 md:border-b-0 md:border-r md:px-7 first:pl-0 last:border-r-0 last:pr-0">
                <Icon className="h-7 w-7 text-[#E8A020]" />
                <h3 className="mt-6 text-lg font-bold text-[#0F2744]">{title}</h3>
                <p className="mt-3 text-sm leading-6 text-gray-600">{detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0F2744] py-20 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:px-8">
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-none sm:text-5xl">Production organized around the finished roll</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/60">The current production route covers seven-color flexographic printing, inline lamination and die cutting, construction-dependent adhesive-side printing, thermal lamination, inspection and slitting. The exact process is selected from the approved construction and delivery specification.</p>
          </div>
          <div className="flex flex-col items-start justify-end gap-4 lg:items-end">
            <Link href="/capabilities/printing-finishing" className="inline-flex items-center gap-2 bg-[#E8A020] px-6 py-3.5 font-bold text-[#0F2744] transition-colors hover:bg-white">Review printing and finishing <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="inline-flex items-center gap-2 border border-white/30 px-6 py-3.5 font-bold text-white transition-colors hover:border-white">Review my project <ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
