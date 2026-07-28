"use client";
import { useEffect } from "react";

export default function LocaleLang({ locale, dir }: { locale: string; dir?: "ltr" | "rtl" }) {
  useEffect(() => {
    document.documentElement.lang = locale;
    if (dir) document.documentElement.dir = dir;
    return () => {
      document.documentElement.lang = "en";
      document.documentElement.removeAttribute("dir");
    };
  }, [locale, dir]);
  return null;
}
