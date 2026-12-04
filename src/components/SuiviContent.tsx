"use client";

import { TrackingForm } from "@/components/TrackingForm";
import { useLang } from "@/components/LanguageProvider";

export function SuiviContent() {
  const { t } = useLang();
  return (
    <main className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="container-shell">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
            {t("tracking.kicker")}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl md:text-5xl">
            {t("tracking.title")}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {t("tracking.desc")}
          </p>
        </div>
        <div className="mt-10">
          <TrackingForm />
        </div>
      </div>
    </main>
  );
}
