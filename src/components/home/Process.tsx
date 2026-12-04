"use client";

import { Reveal } from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";

const nums = ["01", "02", "03", "04", "05", "06"];

export function Process() {
  const { t } = useLang();
  return (
    <section
      id="processus"
      className="border-y border-line bg-bg-inverse py-20 text-fg md:py-28 scroll-mt-20"
    >
      <div className="container-shell">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
              {t("process.kicker")}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl">
              {t("process.title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {t("process.desc")}
            </p>
          </div>
        </Reveal>

        <ol className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {nums.map((n, i) => (
            <li key={n} className="border-t border-line pt-5">
              <span className="font-mono text-xs font-medium text-accent-text">
                {n}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold tracking-tight text-fg">
                {t(`process.${i}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-fg-muted">
                {t(`process.${i}.desc`)}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
