"use client";

import { usePathname, useRouter } from "next/navigation";
import type { Locale } from "@/lib/types";

export default function LanguageSwitch({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const router = useRouter();

  function switchTo(next: Locale) {
    if (next === locale) return;
    const nextPath = (pathname || `/${locale}`).replace(/^\/(ar|en)(?=\/|$)/, `/${next}`);
    const search = typeof window !== "undefined" ? window.location.search : "";
    router.push(`${nextPath}${search}`);
  }

  return (
    <div className="lang-switch" role="group" aria-label="Language / اللغة">
      <button
        type="button"
        className={locale === "ar" ? "is-active" : ""}
        onClick={() => switchTo("ar")}
        aria-pressed={locale === "ar"}
        lang="ar"
      >
        عربي
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        className={locale === "en" ? "is-active" : ""}
        onClick={() => switchTo("en")}
        aria-pressed={locale === "en"}
        lang="en"
      >
        EN
      </button>
    </div>
  );
}
