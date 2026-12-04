"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Plane, ShieldCheck, MapPin } from "lucide-react";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { SITE } from "@/lib/site";
import { useLang } from "@/components/LanguageProvider";

const statKeys = [
  "hero.stat1.label",
  "hero.stat2.label",
  "hero.stat3.label",
  "hero.stat4.label",
];
const statValues = ["100%", "6", "FR · BE", "WhatsApp"];

export function Hero() {
  const { t, lang } = useLang();

  return (
    <section className="bg-bg pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="container-shell">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-accent-text uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {t("hero.badge")}
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-fg text-balance sm:text-5xl lg:text-[3.35rem]">
              {t("hero.title1")}{" "}
              <span className="text-accent-text">{t("hero.title2")}</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-fg-muted sm:text-[17px]">
              {t("hero.desc")}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href={SITE.whatsappLink(
                  "Bonjour Adhilix, je souhaite passer une commande."
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
              >
                <WhatsAppIcon className="size-4" />
                {t("hero.cta1")}
              </a>
              <Link
                href="/suivi"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-medium text-fg transition-colors hover:bg-bg-inverse"
              >
                {t("hero.cta2")}
                <ArrowRight className="size-4 text-fg-muted" />
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-6 text-xs text-fg-muted sm:text-sm">
              {[t("hero.pill1"), t("hero.pill2"), t("hero.pill3")].map(
                (item) => (
                  <div key={item} className="flex items-center gap-2">
                    <Check className="size-3.5 text-accent-text" />
                    <span>{item}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <div className="overflow-hidden rounded-2xl border border-line bg-bg-inverse">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                src="/images/hero-logistics.jpg"
                alt={
                  lang === "en"
                    ? "Adhilix personal shopping studio in Paris preparing sneakers and luxury parcel for air freight to Kinshasa"
                    : "Atelier Adhilix à Paris préparant sneakers et colis de luxe pour le fret aérien vers Kinshasa"
                }
                fill
                priority
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover animate-hero-pan"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/45 to-transparent" />
              <div className="absolute bottom-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/94 px-3.5 py-2.5 backdrop-blur-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex size-7 items-center justify-center rounded-md bg-fg text-white">
                    <Plane className="size-3.5" />
                  </span>
                  <div className="leading-tight">
                    <p className="font-display text-xs font-semibold text-fg">
                      {t("hero.card.title")}
                    </p>
                    <p className="text-[11px] text-fg-muted">
                      {t("hero.card.sub")}
                    </p>
                  </div>
                </div>
                <span className="rounded-md border border-line bg-bg-inverse px-2 py-1 font-mono text-[11px] font-medium text-fg">
                  ADH-48291
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 divide-x divide-line border-t border-line bg-white text-xs text-fg-muted">
              <div className="flex items-center gap-2 px-4 py-3">
                <ShieldCheck className="size-3.5 text-accent-text shrink-0" />
                <span>
                  {lang === "en" ? "Verified authentic" : "Authenticité vérifiée"}
                </span>
              </div>
              <div className="flex items-center gap-2 px-4 py-3">
                <MapPin className="size-3.5 text-accent-text shrink-0" />
                <span>
                  {lang === "en" ? "Kinshasa delivery" : "Livraison Kinshasa"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-y-8 border-t border-line pt-10 md:mt-20 md:grid-cols-4 md:gap-x-8">
          {statKeys.map((k, i) => (
            <div key={k} className="pr-4">
              <p className="font-display text-2xl font-bold tracking-tight text-fg sm:text-3xl">
                {statValues[i]}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-fg-muted sm:text-sm">
                {t(k)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
