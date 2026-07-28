"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, ClipboardCheck, Mail, MapPin, Phone } from "lucide-react";
import { pushAnalyticsEvent } from "@/lib/analytics";

const businessTypes = ["Brand owner", "OEM / ODM factory", "Contract manufacturer / co-packer", "Packaging company", "Label distributor / trade printer", "Other"];
const applicationTypes = ["Cosmetics & personal care", "Food & beverage", "Frozen food / cold chain", "Pharmaceutical / biotech", "Supplements", "Pet products", "Household & cleaning", "Industrial & chemical", "Automotive & lubricant", "Variable data / barcode", "Other"];
const applicationMethods = ["Manual application", "Automatic applicator", "Thermal transfer / on-demand printing", "Not confirmed"];
const artworkStatuses = ["Production-ready", "In development", "Existing label to match", "Need prepress review"];

const inputClass = "w-full border border-gray-300 bg-white px-4 py-3 text-sm text-[#0F2744] outline-none transition-colors placeholder:text-gray-400 focus:border-[#E8A020] focus:ring-2 focus:ring-[#E8A020]/25";
type ContactPreset = {
  label: string;
  businessType?: string;
  productType?: string;
  applicationMethod?: string;
  environment?: string;
  message?: string;
  submitLabel?: string;
};

const contactPresets: Record<string, ContactPreset> = {
  "multi-brand-supply-review": {
    label: "Multi-brand machine-ready supply review",
    applicationMethod: "Automatic applicator",
    message: "Customer, brand or product family count:\nSKU, language and artwork-version matrix:\nApproval owners and release process:\nApplicator make/model, core, max OD and unwind:\nTrial, launch or production date:\nRoll/carton separation and packing identity:\nCurrent supplier, changeover or delivery risk:",
    submitLabel: "Submit multi-brand supply brief",
  },
  "contract-manufacturer-supply-review": {
    label: "Contract manufacturer and co-packer supply review",
    businessType: "Contract manufacturer / co-packer",
    applicationMethod: "Automatic applicator",
    message: "Brand customers and active SKU count:\nProduction sites and planned line dates:\nArtwork approval owners:\nApplicator make/model, core, max OD and unwind:\nChangeover sequence and roll/carton identity:\nTrial quantity and scale-up plan:\nCurrent line-fit, version or delivery risk:",
    submitLabel: "Submit co-packer supply brief",
  },
  "custom-label-project": {
    label: "Custom label project review",
    applicationMethod: "Not confirmed",
    message: "Primary package or container:\nProduct contents and exposure conditions:\nLabel size, quantity and SKU count:\nArtwork status and target finish:\nManual or machine application:\nCore, max roll OD and unwind (if known):",
    submitLabel: "Submit label project brief",
  },
  "freezer-labels": {
    label: "Freezer and low-temperature label review",
    productType: "Frozen food / cold chain",
    applicationMethod: "Not confirmed",
    environment: "Application temperature:\nMinimum service temperature:\nCondensation or frost exposure:\nFreeze-thaw range and expected cycle count:",
    message: "Package or container material and surface finish:\nProduct and cold-chain route:\nLabel size, quantity and SKU count:\nBarcode, lot, expiry or variable-data requirements:\nTarget construction or current failure:\nCore, max roll OD and unwind (if known):\nRequired supplier or compliance documents:",
    submitLabel: "Submit freezer label brief",
  },
  "cosmetic-labels": {
    label: "Cosmetic label sample and container test",
    productType: "Cosmetics & personal care",
    applicationMethod: "Not confirmed",
    environment: "Bathroom or vanity handling, possible lotion or oil contact, moisture or condensation, shipping and retail storage conditions.",
    message: "Container material and shape:\nProduct contents and exposure risk:\nLabel size, quantity and version count:\nTarget finish or visual direction:\nManual or machine application:\nCore, max roll OD and unwind (if roll supplied):",
    submitLabel: "Submit cosmetic label brief",
  },
  "variable-data-labels": {
    label: "Variable-data test batch",
    productType: "Variable data / barcode",
    applicationMethod: "Not confirmed",
    environment: "Target scanner or device, scan distance, lighting, handling and service environment:",
    message: "Source file format and data owner:\nCode type and encoded fields:\nSerial range, quantity and uniqueness rule:\nTarget scanner and verification method:\nWaste and replacement-code rule:\nCore, max roll OD, unwind and labels per roll:\nData transfer, retention and deletion requirements:",
    submitLabel: "Submit variable-data test brief",
  },
  "oil-resistant-labels": {
    label: "Oil-resistance review",
    applicationMethod: "Not confirmed",
    environment: "Possible direct or indirect contact with oils, balms or greasy residues during filling, handling, storage or consumer use.",
    message: "Oil or formula type:\nHow the label contacts the product:\nContact duration or repeat cycle:\nContainer material and finish:\nRequired appearance after exposure:\nKnown field failure or concern:",
  },
  "waterproof-condensation-resistant-labels": {
    label: "Wet-use and condensation review",
    applicationMethod: "Not confirmed",
    environment: "Water exposure, bathroom moisture, condensation, refrigeration or repeated wet handling should be described with temperature, duration and pass criteria.",
    message: "Water source (humidity, condensation, splash, ice water or immersion):\nApplication state (dry room-temperature, chilled or damp package):\nApplication and service temperature:\nExpected duration or cycle count:\nContainer material, coating and panel shape:\nPass criteria (edge lift, slip, ink loss, whitening or appearance):",
    submitLabel: "Submit wet-use test brief",
  },
  "multi-sku-short-run-labels": {
    label: "Multi-SKU short-run brief",
    applicationMethod: "Not confirmed",
    message: "Product family or launch scope:\nSKU or language/version count:\nQuantity per version:\nArtwork status and approval owner:\nBarcode or variable-data needs:\nPacking or roll-separation rules:",
  },
  "machine-ready-roll-labels": {
    label: "Machine-ready roll review",
    message: "Applicator make and model:\nCore size and max outside diameter:\nUnwind direction:\nGap, liner and sensing method:\nContainer presentation and line speed:\nKnown issue from the current roll:",
  },
};

export default function ContactPage() {
  return (
    <Suspense fallback={null}>
      <ContactPageContent />
    </Suspense>
  );
}

function ContactPageContent() {
  const searchParams = useSearchParams();
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const formStarted = useRef(false);
  const presetKey = searchParams.get("preset");
  const preset = presetKey ? contactPresets[presetKey] : null;
  const projectContext = searchParams.get("context") || "";
  const sourcePage = searchParams.get("sourcePage") || "";
  const analyticsContext = {
    form_type: "label_project_inquiry",
    source_page: sourcePage || "/contact",
    preset: presetKey || "general",
  };

  useEffect(() => {
    if (window.location.hash !== "#project-form") return;
    document.getElementById("project-form")?.scrollIntoView({ block: "start" });
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    pushAnalyticsEvent("form_submission_attempted", analyticsContext);

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || "Your inquiry could not be sent. Please email us directly.");
      form.reset();
      setStatus("success");
      pushAnalyticsEvent("form_submitted", analyticsContext);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "Your inquiry could not be sent. Please email us directly.");
      pushAnalyticsEvent("form_submission_failed", { ...analyticsContext, failure_type: "api_or_network" });
    }
  }

  return (
    <>
      <section className="bg-[#0F2744] pt-32 pb-16">
        <div className="mx-auto grid max-w-7xl items-end gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:px-8">
          <div>
            <h1 className="font-display text-5xl font-black uppercase leading-[0.95] text-white sm:text-7xl">Review Your Label Project</h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">Share the facts that change the construction: package, environment, quantity, artwork and roll requirements. We will identify missing specifications before recommending a material or preparing a quote.</p>
          </div>
          <div className="border-l border-white/20 pl-6 text-sm leading-6 text-white/60">
            <p>Critical performance should be confirmed on the actual container under defined conditions. A material name alone does not guarantee the final result.</p>
          </div>
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_330px] lg:px-8">
          <div>
            {status === "success" ? (
              <div className="border border-green-200 bg-green-50 p-10 text-center" role="status">
                <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
                <h2 className="mt-5 font-display text-3xl font-black uppercase text-[#0F2744]">Project details received</h2>
                <p className="mt-3 text-gray-600">Our team will review the application and contact you about missing specifications, sample options or quotation requirements.</p>
                <button type="button" onClick={() => setStatus("idle")} className="mt-6 font-bold text-[#B8730C] hover:text-[#0F2744]">Submit another project</button>
              </div>
            ) : (
              <form
                id="project-form"
                onSubmit={handleSubmit}
                onFocusCapture={() => {
                  if (formStarted.current) return;
                  formStarted.current = true;
                  pushAnalyticsEvent("form_started", analyticsContext);
                }}
                onInvalidCapture={(event) => {
                  const field = event.target as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
                  pushAnalyticsEvent("form_validation_failed", { ...analyticsContext, field_name: field.name || "unknown" });
                }}
                className="space-y-8"
              >
                <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
                <input name="projectContext" value={projectContext} readOnly className="hidden" aria-hidden="true" />
                <input name="sourcePage" value={sourcePage} readOnly className="hidden" aria-hidden="true" />

                {preset && (
                  <div className="border border-[#E8A020]/35 bg-amber-50 px-5 py-4">
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#B8730C]">Project context loaded</p>
                    <h2 className="mt-2 text-lg font-bold text-[#0F2744]">{preset.label}</h2>
                    <p className="mt-2 text-sm leading-6 text-gray-700">
                      This brief came from the <strong>{projectContext || "current product page"}</strong>. We prefilled the relevant application context and a short message scaffold so you can send a usable inquiry faster.
                    </p>
                  </div>
                )}

                <fieldset>
                  <legend className="font-display text-2xl font-black uppercase text-[#0F2744]">Contact and company</legend>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-[#0F2744]">Full name *<input name="name" required autoComplete="name" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Company *<input name="company" required autoComplete="organization" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Work email *<input name="email" type="email" required autoComplete="email" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Phone / WhatsApp<input name="phone" autoComplete="tel" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Country / market *<input name="country" required autoComplete="country-name" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Business type *
                      <select name="businessType" required defaultValue={preset?.businessType ?? ""} className={`${inputClass} mt-2`}><option value="" disabled>Select your role</option>{businessTypes.map((item) => <option key={item}>{item}</option>)}</select>
                    </label>
                  </div>
                </fieldset>

                <fieldset>
                  <legend className="font-display text-2xl font-black uppercase text-[#0F2744]">Application and package</legend>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-[#0F2744]">Product application *
                      <select name="productType" required defaultValue={preset?.productType ?? ""} className={`${inputClass} mt-2`}><option value="" disabled>Select application</option>{applicationTypes.map((item) => <option key={item}>{item}</option>)}</select>
                    </label>
                    <label className="text-sm font-semibold text-[#0F2744]">Container / packaging material *<input name="containerMaterial" required placeholder="HDPE bottle, glass jar, pouch film..." className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Label size<input name="labelSize" placeholder="Width x height, with units" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Application method *
                      <select name="applicationMethod" required defaultValue={preset?.applicationMethod ?? ""} className={`${inputClass} mt-2`}><option value="" disabled>Select method</option>{applicationMethods.map((item) => <option key={item}>{item}</option>)}</select>
                    </label>
                  </div>
                  <label className="mt-5 block text-sm font-semibold text-[#0F2744]">Use environment and exposure *
                    <textarea name="environment" required rows={3} defaultValue={preset?.environment ?? ""} placeholder="Application and service temperature, moisture, oil, chemicals, abrasion, indoor/outdoor use..." className={`${inputClass} mt-2 resize-y`} />
                  </label>
                </fieldset>

                <fieldset>
                  <legend className="font-display text-2xl font-black uppercase text-[#0F2744]">Order and production</legend>
                  <div className="mt-5 grid gap-5 sm:grid-cols-2">
                    <label className="text-sm font-semibold text-[#0F2744]">Quantity and SKU count *<input name="quantity" required placeholder="Labels per SKU and number of SKUs" className={`${inputClass} mt-2`} /></label>
                    <label className="text-sm font-semibold text-[#0F2744]">Artwork status *
                      <select name="artworkStatus" required defaultValue="" className={`${inputClass} mt-2`}><option value="" disabled>Select status</option>{artworkStatuses.map((item) => <option key={item}>{item}</option>)}</select>
                    </label>
                  </div>
                  <label className="mt-5 block text-sm font-semibold text-[#0F2744]">Roll or printer requirements
                    <textarea name="rollRequirements" rows={3} placeholder="Applicator or printer, core, max roll diameter, unwind, gap, liner, sensor and line speed..." className={`${inputClass} mt-2 resize-y`} />
                  </label>
                  <label className="mt-5 block text-sm font-semibold text-[#0F2744]">Additional project details
                    <textarea name="message" rows={7} defaultValue={preset?.message ?? ""} placeholder="Finish, color, variable data, target date, existing failure, sample request or other constraints..." className={`${inputClass} mt-2 resize-y`} />
                  </label>
                </fieldset>

                {status === "error" && <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{errorMessage} You can also email <a className="font-bold underline" href="mailto:info@inkolabels.com">info@inkolabels.com</a>.</p>}

                <label className="flex items-start gap-3 text-sm leading-6 text-gray-600">
                  <input name="privacyConsent" type="checkbox" value="accepted" required className="mt-1 h-4 w-4 shrink-0 accent-[#E8A020]" />
                  <span>I agree that INKO may use these project details to review and respond to this inquiry as described in the <Link href="/privacy" className="font-semibold text-[#0F2744] underline decoration-[#E8A020] underline-offset-2">Privacy Policy</Link>.</span>
                </label>

                <button type="submit" disabled={status === "loading"} className="inline-flex w-full items-center justify-center gap-2 bg-[#E8A020] px-7 py-4 font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white disabled:cursor-not-allowed disabled:opacity-60">
                  {status === "loading" ? "Sending project details..." : <>{preset?.submitLabel ?? "Submit for specification review"} <ArrowRight className="h-4 w-4" /></>}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6">
            <div className="bg-[#0F2744] p-6 text-white">
              <h2 className="font-display text-xl font-black uppercase">Contact</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><a href="mailto:info@inkolabels.com" className="text-white/75 hover:text-white">info@inkolabels.com</a></li>
                <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><a href="tel:+8613572821237" className="text-white/75 hover:text-white">+86 135 7282 1237</a></li>
                <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><span className="text-white/75">Xi&apos;an, Shaanxi, China</span></li>
              </ul>
            </div>
            <div className="border border-gray-200 p-6">
              <ClipboardCheck className="h-7 w-7 text-[#E8A020]" />
              <h2 className="mt-4 font-bold text-[#0F2744]">What happens next</h2>
              <ol className="mt-4 space-y-4 text-sm leading-6 text-gray-600">
                <li><strong className="text-[#0F2744]">1. Completeness review:</strong> we identify missing package, environment or roll data.</li>
                <li><strong className="text-[#0F2744]">2. Construction review:</strong> candidate material, adhesive, finish and process are discussed.</li>
                <li><strong className="text-[#0F2744]">3. Sample or quote:</strong> the next step is prepared against the confirmed project scope.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
