"use client";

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

  const routeSteps =
    lang === "en"
      ? [
          { label: "Purchase & authenticity check", loc: "Paris / Brussels", done: true },
          { label: "Air cargo departure", loc: "CDG → FIH", done: true },
          { label: "Pickup or home delivery", loc: "Kinshasa, DRC", done: false },
        ]
      : [
          { label: "Achat & contrôle d'authenticité", loc: "Paris / Bruxelles", done: true },
          { label: "Départ fret aérien", loc: "CDG → FIH", done: true },
          { label: "Retrait ou livraison à domicile", loc: "Kinshasa, RDC", done: false },
        ];

  return (
    <section className="bg-bg pt-28 pb-16 md:pt-36 md:pb-20">
      <div className="container-shell">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.08em] text-accent-text uppercase">
              <span className="size-1.5 rounded-full bg-accent" />
              {t("hero.badge")}
            </p>

            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-[-0.03em] text-fg text-balance sm:text-5xl lg:text-[3.5rem]">
              {t("hero.title1")}{" "}
              <span className="text-accent-text">{t("hero.title2")}</span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted sm:text-[17px]">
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

          <div className="rounded-xl border border-line bg-bg-inverse p-6 sm:p-7">
            <div className="flex items-center justify-between border-b border-line pb-4">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-lg bg-fg text-white">
                  <Plane className="size-4" />
                </div>
                <div>
                  <p className="font-display text-sm font-semibold text-fg">
                    {t("hero.card.title")}
                  </p>
                  <p className="text-xs text-fg-muted">{t("hero.card.sub")}</p>
                </div>
              </div>
              <span className="rounded-md bg-white px-2.5 py-1 font-mono text-xs font-medium text-fg border border-line">
                ADH-XXXXX
              </span>
            </div>

            <ol className="mt-5 space-y-4">
              {routeSteps.map((step, idx) => (
                <li key={step.label} className="flex items-start gap-3.5">
                  <span
                    className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full border text-[10px] font-mono ${
                      step.done
                        ? "border-accent bg-accent text-white"
                        : "border-line bg-white text-fg-muted"
                    }`}
                  >
                    {step.done ? <Check className="size-3" /> : idx + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-fg">{step.label}</p>
                    <p className="mt-0.5 font-mono text-xs text-fg-muted">
                      {step.loc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-line pt-4 text-xs text-fg-muted">
              <div className="flex items-center gap-2">
                <ShieldCheck className="size-4 text-accent-text shrink-0" />
                <span>
                  {lang === "en" ? "Verified authentic" : "Authenticité vérifiée"}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="size-4 text-accent-text shrink-0" />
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
