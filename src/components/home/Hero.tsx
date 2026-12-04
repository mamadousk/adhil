"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";
import { SITE } from "@/lib/site";
import { useLang } from "@/components/LanguageProvider";

const SLIDES = [
  {
    src: "/images/hero-logistics.jpg",
    altFr: "Atelier Adhilix à Paris préparant sneakers et colis pour le fret aérien vers Kinshasa",
    altEn: "Adhilix Paris studio preparing sneakers and parcel for air freight to Kinshasa",
  },
  {
    src: "/images/hero-sneakers.jpg",
    altFr: "Contrôle d'authenticité de sneakers et streetwear en Europe",
    altEn: "Authenticity inspection of sneakers and streetwear in Europe",
  },
  {
    src: "/images/hero-delivery.jpg",
    altFr: "Réception et remise de colis Adhilix à Kinshasa",
    altEn: "Adhilix parcel handover in Kinshasa",
  },
] as const;

export function Hero() {
  const { t, lang } = useLang();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(id);
  }, [paused]);

  const prev = () => setIndex((i) => (i - 1 + SLIDES.length) % SLIDES.length);
  const next = () => setIndex((i) => (i + 1) % SLIDES.length);

  const stats = [
    { value: "100%", label: t("hero.stat1.label") },
    { value: "6", label: t("hero.stat2.label") },
    { value: "FR · BE", label: t("hero.stat3.label") },
  ];

  return (
    <section className="relative bg-[#141312] text-white pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.08fr] lg:gap-14">
          {/* Left editorial column */}
          <div>
            <h1 className="font-display text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.025em] sm:text-5xl lg:text-[3.75rem]">
              <span className="block text-white">{t("hero.title1")}</span>
              <span className="mt-1 block text-accent">{t("hero.title2")}</span>
            </h1>

            <p className="mt-5 font-display text-lg font-medium italic text-white/90 sm:text-xl">
              {t("hero.badge")}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75 sm:text-[17px]">
              {t("hero.desc")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE.whatsappLink(
                  "Bonjour Adhilix, je souhaite passer une commande."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
              >
                {t("hero.cta1")}
                <ArrowRight className="size-4" />
              </a>
              <Link
                href="/suivi"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                {t("hero.cta2")}
              </Link>
            </div>
          </div>

          {/* Right interactive photo carousel with overlaid stats bar */}
          <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#1c1a18] shadow-[0_24px_70px_rgba(0,0,0,0.45)]">
            <div className="relative aspect-[16/11] w-full overflow-hidden">
              {SLIDES.map((slide, i) => (
                <div
                  key={slide.src}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    i === index ? "opacity-100" : "opacity-0 pointer-events-none"
                  }`}
                >
                  <Image
                    src={slide.src}
                    alt={lang === "en" ? slide.altEn : slide.altFr}
                    fill
                    priority={i === 0}
                    sizes="(min-width: 1024px) 600px, 100vw"
                    className={`object-cover ${
                      i === index && !paused ? "animate-hero-pan" : ""
                    }`}
                  />
                </div>
              ))}

              {/* Top-right floating carousel controls */}
              <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
                <div className="flex items-center gap-2 rounded-full bg-[#141312]/75 px-3 py-1.5 backdrop-blur-md border border-white/10">
                  <button
                    type="button"
                    onClick={prev}
                    aria-label="Image précédente"
                    className="p-0.5 text-white/80 transition-colors hover:text-white"
                  >
                    <ChevronLeft className="size-4" />
                  </button>
                  <div className="flex items-center gap-1.5 px-1">
                    {SLIDES.map((s, i) => (
                      <button
                        key={s.src}
                        type="button"
                        onClick={() => setIndex(i)}
                        aria-label={`Afficher l'image ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                          i === index
                            ? "w-5 bg-white"
                            : "w-1.5 bg-white/40 hover:bg-white/70"
                        }`}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={next}
                    aria-label="Image suivante"
                    className="p-0.5 text-white/80 transition-colors hover:text-white"
                  >
                    <ChevronRight className="size-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setPaused((p) => !p)}
                  aria-label={paused ? "Lire le diaporama" : "Mettre en pause"}
                  className="flex size-8 items-center justify-center rounded-full bg-[#141312]/75 text-white/85 backdrop-blur-md border border-white/10 transition-colors hover:text-white"
                >
                  {paused ? (
                    <Play className="size-3.5" />
                  ) : (
                    <Pause className="size-3.5" />
                  )}
                </button>
              </div>

              {/* Bottom frosted stats overlay */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-[#141312]/95 via-[#141312]/80 to-transparent pt-12 pb-5 px-5 sm:px-7">
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((s) => (
                    <div key={s.label}>
                      <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                        {s.value}
                      </p>
                      <p className="mt-0.5 text-[11px] leading-snug text-white/75 sm:text-xs">
                        {s.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
