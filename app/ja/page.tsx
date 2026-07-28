import type { Metadata } from "next";
import LocalizedHomePage from "@/components/LocalizedHomePage";
import { getLocalizedHomeCopy, localizedHomeAlternates } from "@/lib/localized-home";

const copy = getLocalizedHomeCopy("ja");
export const metadata: Metadata = { title: { absolute: copy.metaTitle }, description: copy.metaDescription, alternates: { canonical: "https://inkolabels.com/ja", languages: localizedHomeAlternates }, openGraph: { title: copy.metaTitle, description: copy.metaDescription, url: "https://inkolabels.com/ja", locale: "ja_JP" } };
export default function JaHomePage() { return <LocalizedHomePage locale="ja" />; }
