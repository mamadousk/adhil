"use client";

import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";

export function CtaBanner() {
  const { t } = useLang();
  return (
    <section className="pb-20 md:pb-28">
      <div className="container-shell">
        <Reveal>
          <div className="rounded-2xl bg-[#141413] px-7 py-10 text-white sm:px-10 sm:py-12 md:px-12">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.14em] text-[#f29b66] uppercase">
                  {t("cta.kicker")}
                </p>
                <h2 className="mt-3 max-w-xl font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl">
                  {t("cta.title")}
                </h2>
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/70 sm:text-base">
                  {t("cta.desc")}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={SITE.whatsappLink(
                      "Bonjour Adhilix, voici l'article que je souhaite commander."
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-5 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
                  >
                    <WhatsAppIcon className="size-4" />
                    {t("cta.btn1")}
                  </a>
                  <Link
                    href="/suivi"
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-white/8"
                  >
                    {t("cta.btn2")}
                    <ArrowUpRight className="size-4 text-white/60" />
                  </Link>
                </div>
              </div>

              <div className="border-t border-white/12 pt-8 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                <div className="flex items-center gap-2 text-[#f29b66]">
                  <FileText className="size-4" />
                  <p className="font-mono text-xs tracking-[0.12em] uppercase">
                    {t("cta.legalKicker")}
                  </p>
                </div>
                <p className="mt-3 font-display text-base font-semibold text-white">
                  {t("cta.legalTitle")}
                </p>
                <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-white/65">
                  <p>{t("cta.legal1")}</p>
                  <p>{t("cta.legal2")}</p>
                  <p>{t("cta.legal3")}</p>
                </div>
                <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
                  <Link
                    href="/cgv"
                    className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {t("cta.cgv")}
                  </Link>
                  <Link
                    href="/commandes-retours"
                    className="text-white underline decoration-white/30 underline-offset-4 transition-colors hover:decoration-white"
                  >
                    {t("cta.returns")}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
