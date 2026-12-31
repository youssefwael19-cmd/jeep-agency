"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { copy } from "@/lib/copy";
import { getCategory } from "@/lib/data";
import { fill } from "@/lib/i18n";
import type { Locale } from "@/lib/types";
import { ArrowUpRight } from "./Icons";

const SCENE_IDS = ["engine", "brakes", "lights"] as const;
const SCENE_IMAGES: Record<(typeof SCENE_IDS)[number], string> = {
  engine: "/images/scenes/engine.webp",
  brakes: "/images/scenes/brakes.webp",
  lights: "/images/scenes/electrics.webp",
};

type InertElement = HTMLElement & { inert: boolean };

export default function StickyScenes({ locale }: { locale: Locale }) {
  const t = copy[locale];
  const trackRef = useRef<HTMLElement>(null);
  const sceneRefs = useRef<Array<HTMLElement | null>>([]);
  const dotRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const scenes = sceneRefs.current.filter((item): item is HTMLElement => Boolean(item));
    const dots = dotRefs.current.filter((item): item is HTMLButtonElement => Boolean(item));
    if (scenes.length === 0) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const applyStatic = () => {
      scenes.forEach((scene) => {
        scene.style.opacity = "1";
        scene.style.transform = "none";
        scene.style.pointerEvents = "auto";
        (scene as InertElement).inert = false;
      });
      dots.forEach((dot, index) => {
        dot.classList.toggle("is-active", index === 0);
      });
    };

    const update = () => {
      frame = 0;
      if (reduced.matches) {
        applyStatic();
        return;
      }

      const rect = track.getBoundingClientRect();
      const distance = Math.max(track.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      const position = progress * (scenes.length - 1);
      const nearest = Math.round(position);

      scenes.forEach((scene, index) => {
        const delta = position - index;
        const alpha = Math.max(0, 1 - Math.abs(delta));
        scene.style.opacity = alpha.toFixed(3);
        scene.style.transform = `translate3d(0, ${(delta * -4).toFixed(2)}vh, 0) scale(${(1 - Math.min(Math.abs(delta), 1) * 0.045).toFixed(4)})`;
        scene.style.pointerEvents = index === nearest ? "auto" : "none";
        (scene as InertElement).inert = index !== nearest;
      });

      dots.forEach((dot, index) => {
        const isActive = index === nearest;
        dot.classList.toggle("is-active", isActive);
        if (isActive) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    reduced.addEventListener?.("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      reduced.removeEventListener?.("change", update);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  function goTo(index: number) {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sceneRefs.current[index]?.scrollIntoView({ block: "start" });
      return;
    }
    const distance = track.offsetHeight - window.innerHeight;
    const top = track.getBoundingClientRect().top + window.scrollY + (distance * index) / (SCENE_IDS.length - 1);
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <section className="scenes-track" id="scenes" ref={trackRef} aria-label={t.scenes.rail}>
      <div className="scenes-viewport">
        {SCENE_IDS.map((categoryId, index) => {
          const category = getCategory(categoryId);
          const item = t.scenes.items[index];
          if (!category) return null;
          return (
            <article
              key={categoryId}
              className="scene"
              ref={(el) => {
                sceneRefs.current[index] = el;
              }}
              style={{ opacity: index === 0 ? 1 : 0, zIndex: index + 1 }}
              aria-hidden={index === 0 ? undefined : true}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                className="scene-bg"
                src={SCENE_IMAGES[categoryId]}
                alt=""
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
              />
              <div className="scene-shade" aria-hidden="true" />
              <div className="container scene-inner">
                <div className="scene-top">
                  <span className="scene-count" dir="ltr">
                    {String(index + 1).padStart(2, "0")}
                    <i aria-hidden="true" />
                    {String(SCENE_IDS.length).padStart(2, "0")}
                  </span>
                  <span className="scene-cat">{category.name[locale]}</span>
                </div>

                <div className="scene-copy">
                  <p className="scene-kicker">{item.kicker}</p>
                  <h2>{item.title}</h2>
                  <p className="scene-body">{item.body}</p>
                  <Link href={`/${locale}/parts?category=${categoryId}`} className="btn btn-light btn-lg">
                    {item.cta}
                    <ArrowUpRight />
                  </Link>
                </div>

                <div className="scene-art" aria-hidden="true">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={category.image} alt="" loading="lazy" width={800} height={600} />
                </div>
              </div>
            </article>
          );
        })}

        <div className="scene-rail">
          {SCENE_IDS.map((categoryId, index) => (
            <button
              key={categoryId}
              type="button"
              className={`scene-dot ${index === 0 ? "is-active" : ""}`}
              ref={(el) => {
                dotRefs.current[index] = el;
              }}
              aria-label={fill(t.scenes.goTo, { n: index + 1 })}
              aria-current={index === 0 ? "true" : undefined}
              onClick={() => goTo(index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
