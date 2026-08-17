import { MessageCircle } from "lucide-react";

const whatsappNumber = "8618092766361";

export function getWhatsAppHref(productName?: string) {
  const message = productName
    ? `Hello Wendy, I'm interested in ${productName}. Please help me review the label requirements and send a quote.`
    : "Hello Wendy, I'm interested in INKO Custom Labels. Please help me review my label requirements and send a quote.";
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export default function WhatsAppInquiryButton({ productName, label = "WhatsApp Wendy" }: { productName?: string; label?: string }) {
  return (
    <a
      href={getWhatsAppHref(productName)}
      target="_blank"
      rel="noopener noreferrer"
      title={`Contact Wendy on WhatsApp${productName ? ` about ${productName}` : ""}`}
      aria-label={`${label}. Contact Wendy on WhatsApp${productName ? ` about ${productName}` : ""}`}
      className="inline-flex min-h-10 items-center justify-center gap-2 rounded-md border border-[#0B6B35] px-3 py-2 text-xs font-bold text-[#0B6B35] transition-colors hover:bg-[#0B6B35] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0B6B35]"
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      {label}
    </a>
  );
}
