import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Review Your Custom Label Project",
  description: "Share your package, environment, quantity, artwork status and roll requirements for a custom label specification review.",
  alternates: { canonical: "https://inkolabels.com/contact" },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return children;
}
