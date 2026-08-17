"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2 } from "lucide-react";

type FormState = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
};

export default function CatalogHubQuickQuote({
  categoryTitle,
  sourcePage,
}: {
  categoryTitle: string;
  sourcePage: string;
}) {
  const [form, setForm] = useState<FormState>(initialState);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name,
          company: "Catalog quick quote",
          email: form.email,
          phone: form.phone,
          country: "To be confirmed",
          businessType: "Other",
          productType: categoryTitle,
          containerMaterial: "To be confirmed",
          labelSize: "",
          applicationMethod: "Not confirmed",
          environment: "",
          quantity: "To be confirmed",
          artworkStatus: "In development",
          rollRequirements: "",
          message: form.message,
          projectContext: `${categoryTitle} catalog quick quote`,
          sourcePage,
          privacyConsent: "accepted",
          website: "",
        }),
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(result.error || "The quick quote could not be sent.");
      }

      setStatus("success");
      setForm(initialState);
    } catch (error) {
      setStatus("error");
      setErrorMessage(error instanceof Error ? error.message : "The quick quote could not be sent.");
    }
  }

  return (
    <div
      data-project-inquiry="true"
      data-source-page={sourcePage}
      className="rounded-lg bg-white p-6 text-[#0F2744] shadow-[0_24px_60px_rgba(8,34,63,0.18)] sm:p-8"
    >
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#245BC5]">Quick quote</p>
      <h3 className="mt-3 font-display text-3xl font-black leading-none sm:text-4xl">Send your requirements</h3>
      <p className="mt-3 text-sm leading-6 text-[#5A697A]">
        A short brief is enough to begin the category review.
      </p>

      {status === "success" ? (
        <div className="mt-7 border border-[#DCE3EA] bg-[#F4F7FA] px-5 py-7 text-center" role="status">
          <CheckCircle2 className="mx-auto h-9 w-9 text-[#167447]" aria-hidden="true" />
          <p className="mt-3 font-bold">Inquiry received</p>
          <p className="mt-2 text-sm leading-6 text-[#5A697A]">We will review the next practical specification step.</p>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label htmlFor={`catalog-name-${sourcePage}`} className="sr-only">Your name</label>
          <input
            id={`catalog-name-${sourcePage}`}
            name="catalog-name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your Name*"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
            className="h-12 w-full border-0 border-b border-[#AFC0D3] bg-transparent px-0 text-sm outline-none placeholder:text-[#708196] focus:border-[#245BC5] focus:ring-0"
          />
          <label htmlFor={`catalog-email-${sourcePage}`} className="sr-only">Your email</label>
          <input
            id={`catalog-email-${sourcePage}`}
            name="catalog-email"
            type="email"
            required
            autoComplete="email"
            placeholder="Your Email*"
            value={form.email}
            onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
            className="h-12 w-full border-0 border-b border-[#AFC0D3] bg-transparent px-0 text-sm outline-none placeholder:text-[#708196] focus:border-[#245BC5] focus:ring-0"
          />
          <label htmlFor={`catalog-phone-${sourcePage}`} className="sr-only">Phone or WhatsApp</label>
          <input
            id={`catalog-phone-${sourcePage}`}
            name="catalog-phone"
            type="tel"
            autoComplete="tel"
            placeholder="Phone / WhatsApp"
            value={form.phone}
            onChange={(event) => setForm((current) => ({ ...current, phone: event.target.value }))}
            className="h-12 w-full border-0 border-b border-[#AFC0D3] bg-transparent px-0 text-sm outline-none placeholder:text-[#708196] focus:border-[#245BC5] focus:ring-0"
          />
          <label htmlFor={`catalog-message-${sourcePage}`} className="sr-only">Project requirements</label>
          <textarea
            id={`catalog-message-${sourcePage}`}
            name="catalog-message"
            required
            rows={5}
            placeholder="Package, quantity, artwork and roll requirements*"
            value={form.message}
            onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
            className="w-full resize-none rounded-md border border-[#AFC0D3] bg-transparent px-4 py-3 text-sm outline-none placeholder:text-[#708196] focus:border-[#245BC5] focus:ring-2 focus:ring-[#245BC5]/20"
          />

          {status === "error" ? (
            <p className="border border-[#E8B4B4] bg-[#FFF2F2] px-4 py-3 text-sm text-[#8F2222]" role="alert">
              {errorMessage}
            </p>
          ) : null}

          <div className="flex justify-end pt-1">
            <button
              type="submit"
              disabled={status === "loading"}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#2F6FED] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0F2744] disabled:cursor-not-allowed disabled:opacity-65"
            >
              {status === "loading" ? "Submitting..." : "Submit now"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
