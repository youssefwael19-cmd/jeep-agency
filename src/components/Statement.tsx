"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { copy } from "@/lib/copy";
import type { Locale } from "@/lib/types";
import { ArrowUpRight } from "./Icons";
import Reveal from "./Reveal";

export default function Statement({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const progress = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      node.style.setProperty("--drift", ((progress - 0.5) * 2).toFixed(4));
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
    <section className="statement" id="statement" ref={sectionRef} style={{ "--drift": 0 } as CSSProperties}>
      <div className="container">
        <Reveal>
          <p className="eyebrow">
            <span className="eyebrow-dot" aria-hidden="true" />
            {t.statement.kicker}
          </p>
        </Reveal>
        <h2 className="statement-title">
          <span className="statement-line statement-line--a">{t.statement.line1}</span>
          <span className="statement-line statement-line--b">{t.statement.line2}</span>
        </h2>
        <div className="statement-bottom">
          <Reveal delay={80}>
            <p className="statement-body">{t.statement.body}</p>
          </Reveal>
          <Reveal delay={140}>
            <Link href={`/${locale}/parts`} className="btn btn-dark btn-lg">
              {t.statement.cta}
              <ArrowUpRight />
            </Link>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
