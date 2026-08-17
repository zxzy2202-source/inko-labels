import { CheckCircle2, ClipboardCheck, HelpCircle } from "lucide-react";
import {
  catalogReviewDateLabel,
  catalogReviewOwner,
  type HubGeoContent,
} from "@/lib/catalog-geo-content";

export default function CatalogGeoSections({ content }: { content: HubGeoContent }) {
  return (
    <>
      <section id="category-answer" className="scroll-mt-24 bg-[#F4F6F8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8A5508]">Selection answer</p>
              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-[#0F2744] sm:text-4xl">
                {content.answerTitle}
              </h2>
              <p className="mt-5 text-base leading-8 text-gray-700">{content.answer}</p>
            </div>
            <aside className="border-l-4 border-[#E8A020] bg-white p-6" aria-label="Content review information">
              <div className="flex items-center gap-3">
                <ClipboardCheck className="h-5 w-5 text-[#8A5508]" aria-hidden="true" />
                <h3 className="font-bold text-[#0F2744]">Content review scope</h3>
              </div>
              <p className="mt-4 text-sm leading-6 text-gray-600">{content.reviewScope}</p>
              <dl className="mt-5 space-y-2 border-t border-gray-200 pt-4 text-xs leading-5 text-gray-500">
                <div className="flex gap-2">
                  <dt className="font-semibold text-gray-700">Maintained by:</dt>
                  <dd>{catalogReviewOwner}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="font-semibold text-gray-700">Updated:</dt>
                  <dd>{catalogReviewDateLabel}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {content.comparison && (
        <section className="bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8A5508]">Decision guide</p>
              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-[#0F2744] sm:text-4xl">
                {content.comparison.title}
              </h2>
              <p className="mt-4 leading-7 text-gray-600">{content.comparison.intro}</p>
            </div>

            <div className="mt-8 divide-y divide-gray-200 border-y border-gray-200 sm:hidden">
              {content.comparison.rows.map((row) => (
                <article key={row[0]} className="py-5">
                  <h3 className="font-bold text-[#0F2744]">{row[0]}</h3>
                  {row.slice(1).map((cell, index) => (
                    <p key={content.comparison!.headers[index + 1]} className="mt-3 text-sm leading-6 text-gray-600">
                      <span className="font-semibold text-gray-800">{content.comparison!.headers[index + 1]}:</span> {cell}
                    </p>
                  ))}
                </article>
              ))}
            </div>

            <div className="mt-8 hidden overflow-x-auto border-y border-gray-200 sm:block">
              <table className="w-full min-w-[760px] text-left text-sm">
                <thead className="bg-[#0F2744] text-white">
                  <tr>
                    {content.comparison.headers.map((header) => (
                      <th key={header} scope="col" className="px-5 py-4 font-semibold">{header}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {content.comparison.rows.map((row) => (
                    <tr key={row[0]} className="align-top hover:bg-gray-50">
                      {row.map((cell, index) => (
                        <td key={content.comparison!.headers[index]} className={`px-5 py-5 leading-6 ${index === 0 ? "font-semibold text-[#0F2744]" : "text-gray-600"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section id="category-faqs" className="scroll-mt-24 bg-[#F4F6F8] py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex items-start gap-4">
            <HelpCircle className="mt-1 h-7 w-7 shrink-0 text-[#8A5508]" aria-hidden="true" />
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#8A5508]">Buyer questions</p>
              <h2 className="mt-3 font-display text-3xl font-black uppercase leading-tight text-[#0F2744] sm:text-4xl">Frequently asked questions</h2>
            </div>
          </div>
          <div className="divide-y divide-gray-200 border-y border-gray-200">
            {content.faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-5 font-bold text-[#0F2744] marker:content-none">
                  <span>{faq.question}</span>
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#E8A020] transition-transform group-open:rotate-90" aria-hidden="true" />
                </summary>
                <p className="mt-3 max-w-4xl pr-10 text-sm leading-7 text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
