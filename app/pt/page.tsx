import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("pt");
export const metadata: Metadata = { title: { absolute: copy.metaTitle }, description: copy.metaDescription, alternates: { canonical: "https://inkolabels.com/pt", languages: localizedHomeAlternates }, openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: "https://inkolabels.com/pt", locale: "pt_BR" } };
export default function PtHomePage() { return <LocalizedHomePage locale="pt" />; }
