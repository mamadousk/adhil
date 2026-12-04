"use client";

import { ShieldCheck, Radar, PackageCheck, Box } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";

const icons = [ShieldCheck, Radar, PackageCheck, Box];

export function Commitments() {
  const { t } = useLang();
  return (
    <section className="py-20 md:py-28">
      <div className="container-shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <Reveal>
            <div className="lg:sticky lg:top-24">
              <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
                {t("commit.kicker")}
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl">
                {t("commit.title")}
              </h2>
              <p className="mt-4 max-w-md text-base leading-relaxed text-fg-muted">
                {t("commit.desc")}
              </p>
              <div className="mt-8 border-l-2 border-accent pl-5">
                <p className="font-mono text-xs tracking-[0.12em] text-accent-text uppercase">
                  {t("commit.badge")}
                </p>
                <p className="mt-1.5 font-display text-lg font-semibold tracking-tight text-fg">
                  {t("commit.badgeText")}
                </p>
              </div>
            </div>
          </Reveal>

          <div className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
            {[0, 1, 2, 3].map((i) => {
              const Icon = icons[i];
              return (
                <div key={i} className="border-t border-line pt-5">
                  <div className="flex items-center gap-2.5 text-fg">
                    <Icon className="size-4 text-accent-text shrink-0" />
                    <h3 className="font-display text-base font-semibold tracking-tight">
                      {t(`commit.${i}.title`)}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-fg-muted">
                    {t(`commit.${i}.desc`)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
