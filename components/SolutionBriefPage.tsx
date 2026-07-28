import { ArrowRight, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export type SolutionBrief = {
  title: string;
  intro: string;
  image: string;
  imageAlt: string;
  buyers: string[];
  priorities: { title: string; detail: string }[];
  inputs: string[];
  contactPreset?: string;
  ctaLabel?: string;
  sourcePath?: string;
};

export default function SolutionBriefPage({ brief }: { brief: SolutionBrief }) {
  const contactHref = brief.contactPreset
    ? `/contact?preset=${encodeURIComponent(brief.contactPreset)}&context=${encodeURIComponent(brief.title)}&sourcePage=${encodeURIComponent(brief.sourcePath ?? "")}#project-form`
    : "/contact";

  return (
    <>
      <section className="relative flex min-h-[70svh] items-end overflow-hidden pt-28">
        <Image src={brief.image} alt={brief.imageAlt} fill priority className="object-cover" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0F2744] via-[#0F2744]/90 to-[#0F2744]/25" />
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8 text-sm text-white/55"><Link href="/products" className="hover:text-[#E8A020]">Products</Link> <span className="px-2">/</span> <span className="text-white">Solutions</span></nav>
          <h1 className="max-w-5xl font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">{brief.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">{brief.intro}</p>
          <Link href={contactHref} className="mt-8 inline-flex items-center gap-2 bg-[#E8A020] px-6 py-3.5 font-bold text-[#0F2744] transition-colors hover:bg-white">{brief.ctaLabel ?? "Review my supply program"} <ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      <section className="border-b border-gray-200 bg-white py-8">
        <div className="mx-auto flex max-w-7xl flex-wrap gap-x-10 gap-y-3 px-4 sm:px-6 lg:px-8">
          {brief.buyers.map((buyer) => <span key={buyer} className="flex items-center gap-2 text-sm font-medium text-[#0F2744]"><CheckCircle2 className="h-4 w-4 text-[#E8A020]" />{buyer}</span>)}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <div>
              <h2 className="font-display text-4xl font-black uppercase leading-none text-[#0F2744]">What the program must control</h2>
              <p className="mt-5 leading-7 text-gray-600">The solution page focuses on the buying model, approval chain and repeatability. Product construction is still confirmed through the relevant industry, material and performance routes.</p>
            </div>
            <div className="divide-y divide-gray-200 border-y border-gray-200">
              {brief.priorities.map((item, index) => (
                <div key={item.title} className="grid gap-3 py-6 sm:grid-cols-[44px_190px_1fr] sm:px-4">
                  <span className="font-display text-xl font-black text-[#E8A020]">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="font-bold text-[#0F2744]">{item.title}</h3>
                  <p className="text-sm leading-6 text-gray-600">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#0F2744] py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
          <div>
            <h2 className="font-display text-4xl font-black uppercase leading-none">Inputs for a useful first review</h2>
            <p className="mt-4 text-white/60">Send the minimum information that changes the project structure and quotation.</p>
          </div>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {brief.inputs.map((input) => <div key={input} className="flex items-start gap-3 border-t border-white/20 pt-4 text-sm text-white/75"><CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" />{input}</div>)}
          </div>
        </div>
      </section>
    </>
  );
}
