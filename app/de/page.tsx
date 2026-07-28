import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("de");
export const metadata: Metadata = { title: { absolute: copy.metaTitle }, description: copy.metaDescription, alternates: { canonical: "https://inkolabels.com/de", languages: localizedHomeAlternates }, openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: "https://inkolabels.com/de", locale: "de_DE" } };
export default function DeHomePage() { return <LocalizedHomePage locale="de" />; }
