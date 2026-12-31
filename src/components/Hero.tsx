"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { waGeneralMessage, waUrl } from "@/lib/whatsapp";
import { ArrowDown, ArrowUpRight, WhatsAppIcon } from "./Icons";

export default function Hero({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const height = Math.max(node.offsetHeight, 1);
      const progress = Math.min(1, Math.max(0, -node.getBoundingClientRect().top / height));
      node.style.setProperty("--hero-p", progress.toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="hero" ref={sectionRef} aria-labelledby="hero-title" style={{ "--hero-p": 0 } as CSSProperties}>
      <div className="hero-aura" aria-hidden="true" />
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="hero-kicker">
            <span className="hero-kicker-dot" aria-hidden="true" />
            {t.hero.kicker}
          </p>
          <h1 id="hero-title" className="hero-title">
            <span>{t.hero.lines[0]}</span>
            <span>{t.hero.lines[1]}</span>
          </h1>
          <p className="hero-years">
            <span className="hero-years-line" aria-hidden="true" />
            {t.hero.years}
          </p>
          <p className="hero-lede">{t.hero.lede}</p>
          <div className="hero-actions">
            <Link href={`/${locale}/parts`} className="btn btn-dark btn-lg">
              {t.hero.primary}
              <ArrowUpRight />
            </Link>
            <a
              href={waUrl(waGeneralMessage(locale))}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-link"
            >
              <WhatsAppIcon />
              {t.hero.secondary}
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <span className="hero-ring" aria-hidden="true" />
          <span className="hero-dot" aria-hidden="true" />
          <span className="hero-shadow" aria-hidden="true" />
          <Image
            src="/images/hero-jeep.webp"
            alt={t.hero.imageAlt}
            width={960}
            height={505}
            unoptimized
            priority
            fetchPriority="high"
            sizes="(max-width: 900px) 100vw, 58vw"
            className="hero-car"
          />
          <span className="hero-tag hero-tag--top">
            <i aria-hidden="true" />
            {t.hero.badgeTop}
          </span>
          <span className="hero-tag hero-tag--bottom">
            <WhatsAppIcon />
            {t.hero.badgeBottom}
          </span>
        </div>
      </div>

      <div className="container hero-foot">
        <a href="#statement" className="scroll-cue">
          <span className="scroll-cue-icon" aria-hidden="true">
            <ArrowDown />
          </span>
          {t.hero.scroll}
        </a>
        <span className="hero-foot-mark" aria-hidden="true">
          JEEP AGENCY — EGYPT
        </span>
      </div>
    </section>
  );
}
