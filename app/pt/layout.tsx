import type { Metadata } from "next";
import { getTranslations } from "@/lib/i18n";
import LocaleLang from "@/components/LocaleLang";

const translations = getTranslations("pt");

export const metadata: Metadata = {
  title: translations.siteTitle,
  description: translations.siteDescription,
  alternates: {
    languages: {
      "en": "https://inkolabels.com",
      "es": "https://inkolabels.com/es",
      "fr": "https://inkolabels.com/fr",
      "pt": "https://inkolabels.com/pt",
      "de": "https://inkolabels.com/de",
      "ru": "https://inkolabels.com/ru",
      "ja": "https://inkolabels.com/ja",
      "ar": "https://inkolabels.com/ar",
      "x-default": "https://inkolabels.com",
    },
  },
};

export default function PtLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <LocaleLang locale="pt" />
      {children}
    </>
  );
}
