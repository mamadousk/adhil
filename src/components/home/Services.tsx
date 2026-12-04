"use client";

import Link from "next/link";
import { ArrowUpRight, ShoppingBag, Gem, Plane } from "lucide-react";
import { SITE } from "@/lib/site";
import { Reveal } from "@/components/Reveal";
import { useLang } from "@/components/LanguageProvider";

const icons = [ShoppingBag, Gem, Plane];
const hrefs = [
  SITE.whatsappLink("Bonjour, je recherche une paire de sneakers."),
  SITE.whatsappLink("Bonjour, je souhaite commander un article de luxe."),
  "/suivi",
];

export function Services() {
  const { t } = useLang();
  return (
    <section id="services" className="py-20 md:py-28 scroll-mt-20">
      <div className="container-shell">
        <Reveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
              {t("services.kicker")}
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl">
              {t("services.title")}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-fg-muted">
              {t("services.desc")}
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid divide-y divide-line border-t border-b border-line lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {[0, 1, 2].map((i) => {
            const Icon = icons[i];
            const href = hrefs[i];
            return (
              <Reveal key={i}>
                <article className="group flex h-full flex-col py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0">
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-accent-text">
                      0{i + 1} · {t(`services.${i}.eyebrow`)}
                    </span>
                    <Icon className="size-4 text-fg-muted" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-fg">
                    {t(`services.${i}.title`)}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-fg-muted">
                    {t(`services.${i}.desc`)}
                  </p>
                  <Link
                    href={href}
                    target={href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      href.startsWith("http") ? "noopener noreferrer" : undefined
                    }
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-fg transition-colors hover:text-accent-text"
                  >
                    {t(`services.${i}.cta`)}
                    <ArrowUpRight className="size-4 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
                  </Link>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
