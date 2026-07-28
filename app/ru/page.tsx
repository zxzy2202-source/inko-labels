import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("ru");
export const metadata: Metadata = { title: { absolute: copy.metaTitle }, description: copy.metaDescription, alternates: { canonical: "https://inkolabels.com/ru", languages: localizedHomeAlternates }, openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: "https://inkolabels.com/ru", locale: "ru_RU" } };
export default function RuHomePage() { return <LocalizedHomePage locale="ru" />; }
