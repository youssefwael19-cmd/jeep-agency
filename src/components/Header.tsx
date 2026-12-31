"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import LanguageSwitch from "./LanguageSwitch";
import { CloseIcon, WhatsAppIcon } from "./Icons";

function BrandMark() {
  return (
    <span className="brand">
      <span className="brand-mark" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
        <i />
      </span>
      <span className="brand-word">Jeep Agency</span>
    </span>
  );
}

export default function Header({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const pathname = usePathname();
  const [stuck, setStuck] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 14);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    return () => document.body.classList.remove("menu-open");
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const home = `/${locale}`;
  const links = [
    { href: `${home}#models`, label: t.nav.models },
    { href: `/${locale}/parts`, label: t.nav.parts },
    { href: `${home}#why`, label: t.nav.why },
    { href: `${home}#how`, label: t.nav.how },
    { href: `${home}#contact`, label: t.nav.contact },
  ];

  return (
    <>
    <header className={`site-header ${stuck ? "is-stuck" : ""} ${open ? "is-open" : ""}`}>
      <div className="container header-inner">
        <Link href={home} className="header-brand" aria-label={`${t.nav.home} — Jeep Agency`}>
          <BrandMark />
        </Link>

        <nav className="desktop-nav" aria-label={t.nav.home}>
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <Suspense fallback={<span className="lang-switch">عربي / EN</span>}>
            <LanguageSwitch locale={locale} />
          </Suspense>
          <Link href={`/${locale}/request`} className="btn btn-dark btn-sm header-cta">
            {t.nav.request}
          </Link>
          <button
            type="button"
            className="menu-toggle"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
          >
            {open ? <CloseIcon /> : <span className="menu-lines" aria-hidden="true"><i /><i /></span>}
          </button>
        </div>
      </div>
    </header>

      <div id="mobile-menu" className={`mobile-menu ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="container mobile-menu-inner">
          <nav className="mobile-nav" aria-label={t.nav.home}>
            {links.map((link, index) => (
              <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>
                <span className="mobile-nav-index" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mobile-menu-actions">
            <Link href={`/${locale}/request`} className="btn btn-dark btn-lg" onClick={() => setOpen(false)}>
              {t.nav.request}
            </Link>
            <a
              href={waUrl(waGeneralMessage(locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline btn-lg"
            >
              <WhatsAppIcon />
              {t.common.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
