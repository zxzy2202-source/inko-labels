import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("ar");
export const metadata: Metadata = { title: { absolute: copy.metaTitle }, description: copy.metaDescription, alternates: { canonical: "https://inkolabels.com/ar", languages: localizedHomeAlternates }, openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: "https://inkolabels.com/ar", locale: "ar_AE" } };
export default function ArHomePage() { return <LocalizedHomePage locale="ar" />; }
