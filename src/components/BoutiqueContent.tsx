"use client";

import {
  CreditCard,
  Package,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";
import { Countdown } from "@/components/Countdown";
import {
  MobileMoneyIcon,
  VisaIcon,
  MastercardIcon,
  WhatsAppIcon,
} from "@/components/BrandIcons";
import { SITE } from "@/lib/site";
import { useLang } from "@/components/LanguageProvider";

const TARGET_DATE = "2027-01-01T00:00:00+01:00";
const featIcons = [
  Sparkles,
  Smartphone,
  CreditCard,
  Package,
  ShieldCheck,
  Truck,
];

export function BoutiqueContent() {
  const { t } = useLang();
  return (
    <main className="bg-bg pt-28 pb-20 text-fg md:pt-36 md:pb-28">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.12em] text-accent-text uppercase">
            <span className="size-1.5 rounded-full bg-accent" />
            {t("boutique.badge")}
          </p>
          <h1 className="mt-4 font-display text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-balance sm:text-5xl">
            {t("boutique.title1")}{" "}
            <span className="text-accent-text">{t("boutique.title2")}</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {t("boutique.desc")}{" "}
            <span className="font-semibold text-fg">{t("boutique.date")}</span>.
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <span className="text-xs font-medium text-fg-muted">
              {t("boutique.payments")}
            </span>
            <div className="flex items-center gap-2">
              <div className="rounded-lg border border-line bg-bg-inverse px-2.5 py-1.5">
                <MobileMoneyIcon className="h-6 w-auto" />
              </div>
              <div className="rounded-lg border border-line bg-bg-inverse px-2.5 py-1.5">
                <VisaIcon className="h-6 w-auto" />
              </div>
              <div className="rounded-lg border border-line bg-bg-inverse px-2.5 py-1.5">
                <MastercardIcon className="h-6 w-auto" />
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-3xl">
          <Countdown target={TARGET_DATE} />
        </div>

        <div className="mt-20 border-t border-line pt-16">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
              {t("boutique.featKicker")}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] sm:text-3xl">
              {t("boutique.featTitle")}
            </h2>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {featIcons.map((Icon, i) => (
              <div key={i} className="border-t border-line pt-5">
                <div className="flex items-center gap-2.5">
                  <Icon className="size-4 text-accent-text shrink-0" />
                  <h3 className="font-display text-base font-semibold tracking-tight text-fg">
                    {t(`boutique.f${i + 1}.title`)}
                  </h3>
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                  {t(`boutique.f${i + 1}.desc`)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-center gap-3 border-t border-line pt-12 sm:flex-row">
          <a
            href={SITE.whatsappLink(
              "Bonjour Adhilix, je souhaite être informé de l'ouverture de la boutique."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
          >
            <WhatsAppIcon className="size-4" />
            {t("boutique.notify")}
          </a>
          <a
            href={SITE.whatsappLink(
              "Bonjour Adhilix, je souhaite passer une commande."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-line bg-white px-5 py-3 text-sm font-medium text-fg transition-colors hover:bg-bg-inverse"
          >
            {t("boutique.order")}
          </a>
        </div>
      </div>
    </main>
  );
}
