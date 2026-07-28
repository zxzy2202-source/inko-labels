"use client";

import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, Circle, ClipboardCheck, FileCheck2, Mail, MapPin, Phone } from "lucide-react";
import { pushAnalyticsEvent } from "@/lib/analytics";

const businessTypes = ["Brand owner", "OEM / ODM factory", "Contract manufacturer / co-packer", "Packaging company", "Label distributor / trade printer", "Other"];
const applicationTypes = ["Cosmetics & personal care", "Food & beverage", "Frozen food / cold chain", "Pharmaceutical / biotech", "Supplements", "Pet products", "Household & cleaning", "Industrial & chemical", "Automotive & lubricant", "Variable data / barcode", "Other"];
const applicationMethods = ["Manual application", "Automatic applicator", "Thermal transfer / on-demand printing", "Not confirmed"];
const artworkStatuses = ["Production-ready", "In development", "Existing label to match", "Need prepress review"];

const formSections = [
  { id: "contact-company", shortLabel: "Contact", label: "Contact and company", fields: ["name", "company", "email", "country", "businessType"] },
  { id: "application-package", shortLabel: "Application", label: "Application and package", fields: ["productType", "containerMaterial", "applicationMethod", "environment"] },
  { id: "order-production", shortLabel: "Order", label: "Order and production", fields: ["quantity", "artworkStatus"] },
] as const;

type SectionId = (typeof formSections)[number]["id"];
type FormSnapshot = Record<string, string>;

const inputClass = "w-full rounded-[6px] border border-gray-300 bg-white px-4 py-3 text-sm text-[#0F2744] outline-none transition-colors placeholder:text-gray-400 focus:border-[#0F2744] focus:ring-2 focus:ring-[#E8A020]/35";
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
  "artwork-ready": {
    label: "Artwork-ready label project",
    applicationMethod: "Not confirmed",
    message: "Artwork file format and version count:\nFinished label dimensions or dieline:\nPackage or container surface:\nOrder quantity and SKU count:\nTarget finish or reference sample:\nManual or machine application:\nCore, max roll OD and unwind (if known):",
    submitLabel: "Submit artwork-ready brief",
  },
  "material-guidance": {
    label: "Label material guidance",
    applicationMethod: "Not confirmed",
    environment: "Application temperature, storage range, moisture, oil, chemical, abrasion or outdoor exposure should be described with duration and pass criteria where known.",
    message: "Package or container material and surface finish:\nProduct contents and possible label contact:\nLabel dimensions and quantity:\nExpected use and storage environment:\nCurrent label issue or concern:\nTarget appearance or finish:\nManual or machine application:",
    submitLabel: "Submit material review brief",
  },
  "construction-comparison": {
    label: "Label construction comparison",
    applicationMethod: "Not confirmed",
    environment: "Describe the application and service conditions used to compare the proposed constructions.",
    message: "Constructions or samples being compared:\nPackage or container surface:\nProduct contents and exposure route:\nRequired appearance after exposure:\nKnown field failure or concern:\nQuantity, SKU count and target timing:\nSample or test criteria already defined:",
    submitLabel: "Submit comparison brief",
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
  const [formSnapshot, setFormSnapshot] = useState<FormSnapshot>({});
  const [activeSection, setActiveSection] = useState<SectionId>("contact-company");
  const formRef = useRef<HTMLFormElement>(null);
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
    if (formRef.current) {
      const next = Object.fromEntries(Array.from(new FormData(formRef.current).entries()).map(([key, value]) => [key, String(value)]));
      setFormSnapshot(next);
    }
    if (window.location.hash !== "#project-form") return;
    document.getElementById("project-form")?.scrollIntoView({ block: "start" });
  }, [presetKey]);

  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const handleFocusIn = (event: FocusEvent) => {
      const section = (event.target as HTMLElement).closest("fieldset");
      if (section && formSections.some((item) => item.id === section.id)) {
        setActiveSection(section.id as SectionId);
      }
    };
    form.addEventListener("focusin", handleFocusIn);
    return () => form.removeEventListener("focusin", handleFocusIn);
  }, [status]);

  function updateSnapshot(form: HTMLFormElement) {
    const next = Object.fromEntries(Array.from(new FormData(form).entries()).map(([key, value]) => [key, String(value)]));
    setFormSnapshot(next);
  }

  function sectionComplete(section: (typeof formSections)[number]) {
    return section.fields.every((field) => Boolean(formSnapshot[field]?.trim()));
  }

  function sectionStarted(section: (typeof formSections)[number]) {
    return section.fields.some((field) => Boolean(formSnapshot[field]?.trim()));
  }

  function scrollToSection(sectionId: SectionId) {
    setActiveSection(sectionId);
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const completedSections = formSections.filter(sectionComplete).length;
  const presetGuidance = presetKey === "artwork-ready"
    ? "Dimensions, artwork versions and roll requirements are emphasized for review."
    : presetKey === "material-guidance"
      ? "Package surface, use conditions and material considerations are emphasized for review."
      : presetKey === "construction-comparison"
        ? "Reference constructions, exposure conditions and pass criteria are emphasized for review."
        : "The relevant application context and message scaffold have been loaded.";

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
      setFormSnapshot({});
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
      <section className="bg-[#0F2744] pb-14 pt-32 sm:pb-16">
        <div className="mx-auto grid max-w-7xl items-end gap-8 px-4 sm:px-6 lg:grid-cols-[1fr_390px] lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#F1B94F]">Project inquiry</p>
            <h1 className="mt-5 max-w-4xl font-display text-5xl font-black leading-[0.98] text-white sm:text-6xl lg:text-[4.25rem]">Tell us about your label project</h1>
            <p className="mt-6 max-w-[680px] text-lg leading-8 text-white/75">Share what you know today. We will use these details to understand the application, identify missing specifications and define the questions that need review.</p>
          </div>
          <div className="border-s border-white/20 ps-6 text-sm leading-6 text-white/65">
            <p className="font-bold text-white">Provide known details; unknowns can be reviewed.</p>
            <p className="mt-2">Critical performance should be confirmed on the actual container under defined conditions. A material name alone does not guarantee the final result.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8F9] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {preset && (
            <div className="mb-8 grid gap-4 border border-[#E8A020]/45 bg-[#FFF8E8] px-5 py-5 sm:grid-cols-[1fr_auto] sm:items-center">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Request focus</p>
                <h2 className="mt-2 text-lg font-bold text-[#0F2744]">{preset.label}</h2>
                <p className="mt-2 max-w-3xl text-sm leading-6 text-gray-700">{presetGuidance}</p>
              </div>
              <Link href="/contact#project-form" className="inline-flex min-h-11 items-center justify-center border border-[#0F2744]/25 px-4 text-sm font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white">Clear focus</Link>
            </div>
          )}

          <nav className="sticky top-20 z-20 mb-8 overflow-x-auto border-y border-[#0F2744]/15 bg-white lg:static" aria-label="Inquiry form sections">
            <div className="grid min-w-[540px] grid-cols-3">
              {formSections.map((section, index) => {
                const complete = sectionComplete(section);
                const started = sectionStarted(section);
                return (
                  <button key={section.id} type="button" onClick={() => scrollToSection(section.id)} aria-current={activeSection === section.id ? "step" : undefined} className={`flex min-h-16 items-center gap-3 border-e border-[#0F2744]/10 px-4 text-left last:border-e-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E8A020] ${activeSection === section.id ? "bg-[#0F2744] text-white" : "text-[#0F2744] hover:bg-[#0F2744]/5"}`}>
                    <span className={`flex h-8 w-8 shrink-0 items-center justify-center text-sm font-bold ${complete ? "bg-[#E8A020] text-[#0F2744]" : activeSection === section.id ? "border border-white/35" : "border border-[#0F2744]/25"}`}>{complete ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : index + 1}</span>
                    <span className="min-w-0"><span className="block text-sm font-bold">{section.shortLabel}</span><span className={`mt-0.5 block text-xs ${activeSection === section.id ? "text-white/65" : "text-gray-500"}`}>{complete ? "Complete" : started ? "In progress" : "Not started"}</span></span>
                  </button>
                );
              })}
            </div>
          </nav>

          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_340px]">
          <div className="min-w-0">
            {status === "success" ? (
              <div className="border border-green-200 bg-green-50 p-10 text-center" role="status">
                <CheckCircle2 className="mx-auto h-14 w-14 text-green-600" />
                <h2 className="mt-5 font-display text-3xl font-black uppercase text-[#0F2744]">Project details received</h2>
                <p className="mt-3 text-gray-600">Our team will review the application and contact you about missing specifications, sample options or quotation requirements.</p>
                <button type="button" onClick={() => {
                  formStarted.current = false;
                  setActiveSection("contact-company");
                  setStatus("idle");
                }} className="mt-6 font-bold text-[#B8730C] hover:text-[#0F2744]">Submit another project</button>
              </div>
            ) : (
              <form
                key={presetKey || "general"}
                ref={formRef}
                id="project-form"
                onSubmit={handleSubmit}
                onChange={(event) => updateSnapshot(event.currentTarget)}
                onFocus={() => {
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

                <fieldset id="contact-company" className="scroll-mt-28 border border-[#0F2744]/15 bg-white p-5 sm:p-7">
                  <legend className="sr-only">Contact and company</legend>
                  <div className="flex items-start gap-4 border-b border-[#0F2744]/12 pb-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0F2744] font-display text-lg font-black text-white">01</span>
                    <div><h2 className="font-display text-2xl font-black text-[#0F2744]">Contact and company</h2><p className="mt-1 text-sm leading-6 text-gray-600">Who should we contact about this request?</p></div>
                  </div>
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

                <fieldset id="application-package" className="scroll-mt-28 border border-[#0F2744]/15 bg-white p-5 sm:p-7">
                  <legend className="sr-only">Application and package</legend>
                  <div className="flex items-start gap-4 border-b border-[#0F2744]/12 pb-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0F2744] font-display text-lg font-black text-white">02</span>
                    <div><h2 className="font-display text-2xl font-black text-[#0F2744]">Application and package</h2><p className="mt-1 text-sm leading-6 text-gray-600">Describe the package surface and the conditions the label must be reviewed against.</p></div>
                  </div>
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

                <fieldset id="order-production" className="scroll-mt-28 border border-[#0F2744]/15 bg-white p-5 sm:p-7">
                  <legend className="sr-only">Order and production</legend>
                  <div className="flex items-start gap-4 border-b border-[#0F2744]/12 pb-5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#0F2744] font-display text-lg font-black text-white">03</span>
                    <div><h2 className="font-display text-2xl font-black text-[#0F2744]">Order and production</h2><p className="mt-1 text-sm leading-6 text-gray-600">Share quantity, artwork status and machine or roll details where known.</p></div>
                  </div>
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

                <section className="border border-[#0F2744]/15 bg-white p-5 sm:p-7" aria-labelledby="review-details-title">
                  <div className="flex items-start gap-4">
                    <FileCheck2 className="mt-0.5 h-7 w-7 shrink-0 text-[#B8730C]" aria-hidden="true" />
                    <div><h2 id="review-details-title" className="font-display text-2xl font-black text-[#0F2744]">Review your project details</h2><p className="mt-2 text-sm leading-6 text-gray-600">Complete required fields before sending. Optional details can be added now or discussed during review.</p></div>
                  </div>
                  <div className="mt-6 grid gap-px border border-[#0F2744]/15 bg-[#0F2744]/15 sm:grid-cols-3">
                    {formSections.map((section) => {
                      const complete = sectionComplete(section);
                      return <button key={section.id} type="button" onClick={() => scrollToSection(section.id)} className="flex min-h-24 items-start gap-3 bg-[#F7F8F9] p-4 text-left hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E8A020]"><span className="mt-0.5">{complete ? <CheckCircle2 className="h-5 w-5 text-green-700" aria-hidden="true" /> : <Circle className="h-5 w-5 text-gray-400" aria-hidden="true" />}</span><span><span className="block text-sm font-bold text-[#0F2744]">{section.shortLabel}</span><span className="mt-1 block text-xs leading-5 text-gray-600">{complete ? "Required details complete" : "Review required details"}</span></span></button>;
                    })}
                  </div>
                </section>

                {status === "error" && <p className="border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">{errorMessage} Your entries are still here. You can try again or email <a className="font-bold underline" href="mailto:info@inkolabels.com">info@inkolabels.com</a>.</p>}

                <label className="flex items-start gap-3 border-t border-[#0F2744]/15 pt-6 text-sm leading-6 text-gray-600">
                  <input name="privacyConsent" type="checkbox" value="accepted" required className="mt-1 h-4 w-4 shrink-0 accent-[#E8A020]" />
                  <span>I agree that INKO may use these project details to review and respond to this inquiry as described in the <Link href="/privacy" className="font-semibold text-[#0F2744] underline decoration-[#E8A020] underline-offset-2">Privacy Policy</Link>.</span>
                </label>

                <button type="submit" disabled={status === "loading"} className="inline-flex w-full items-center justify-center gap-2 bg-[#E8A020] px-7 py-4 font-bold text-[#0F2744] transition-colors hover:bg-[#0F2744] hover:text-white disabled:cursor-not-allowed disabled:opacity-60">
                  {status === "loading" ? "Sending project details..." : <>{preset?.submitLabel ?? "Submit for specification review"} <ArrowRight className="h-4 w-4" /></>}
                </button>
              </form>
            )}
          </div>

          <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
            <div className="border border-[#0F2744]/15 bg-white p-6 shadow-[0_2px_8px_rgba(15,39,68,0.08)]">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#B8730C]">Project summary</p>
              <h2 className="mt-3 font-display text-2xl font-black text-[#0F2744]">{completedSections} of 3 sections complete</h2>
              <div className="mt-5 h-1.5 bg-gray-200" aria-hidden="true"><div className="h-full bg-[#E8A020] transition-[width] duration-200 motion-reduce:transition-none" style={{ width: `${(completedSections / 3) * 100}%` }} /></div>
              <dl className="mt-6 space-y-4 text-sm">
                <div><dt className="font-bold text-[#0F2744]">Request focus</dt><dd className="mt-1 break-words text-gray-600">{preset?.label ?? "General label project"}</dd></div>
                <div><dt className="font-bold text-[#0F2744]">Company</dt><dd className="mt-1 break-words text-gray-600">{formSnapshot.company || "Not entered"}</dd></div>
                <div><dt className="font-bold text-[#0F2744]">Application</dt><dd className="mt-1 break-words text-gray-600">{formSnapshot.productType || "Not selected"}</dd></div>
                <div><dt className="font-bold text-[#0F2744]">Quantity / SKUs</dt><dd className="mt-1 break-words text-gray-600">{formSnapshot.quantity || "Not entered"}</dd></div>
              </dl>
            </div>
            <div className="bg-[#0F2744] p-6 text-white">
              <h2 className="font-display text-xl font-black">Contact</h2>
              <ul className="mt-5 space-y-4 text-sm">
                <li className="flex items-start gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><a href="mailto:info@inkolabels.com" className="text-white/75 hover:text-white">info@inkolabels.com</a></li>
                <li className="flex items-start gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><a href="tel:+8613572821237" className="text-white/75 hover:text-white">+86 135 7282 1237</a></li>
                <li className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#E8A020]" /><span className="text-white/75">Xi&apos;an, Shaanxi, China</span></li>
              </ul>
            </div>
            <div className="border border-[#0F2744]/15 bg-white p-6">
              <ClipboardCheck className="h-7 w-7 text-[#B8730C]" />
              <h2 className="mt-4 font-bold text-[#0F2744]">What happens next</h2>
              <ol className="mt-4 space-y-4 text-sm leading-6 text-gray-600">
                <li><strong className="text-[#0F2744]">1. Completeness review:</strong> we identify missing package, environment or roll data.</li>
                <li><strong className="text-[#0F2744]">2. Construction review:</strong> candidate material, adhesive, finish and process are discussed.</li>
                <li><strong className="text-[#0F2744]">3. Sample or quote:</strong> the next step is prepared against the confirmed project scope.</li>
              </ol>
            </div>
          </aside>
          </div>
        </div>
      </section>
    </>
  );
}
