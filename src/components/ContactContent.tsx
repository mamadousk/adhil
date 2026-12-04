"use client";

import { Mail, MapPin, Clock } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { SITE } from "@/lib/site";
import { useLang } from "@/components/LanguageProvider";

export function ContactContent() {
  const { t } = useLang();
  const items = [
    {
      icon: Mail,
      title: t("contact.email"),
      value: "hello@adhilix.com",
      href: "mailto:hello@adhilix.com",
      note: t("contact.emailNote"),
    },
    {
      icon: MapPin,
      title: t("contact.location"),
      value: "Kinshasa, RDC",
      note: t("contact.locationNote"),
    },
    {
      icon: Clock,
      title: t("contact.fast"),
      value: t("contact.fastValue"),
      href: SITE.whatsappLink("Bonjour Adhilix, j'ai une question."),
      note: t("contact.fastNote"),
    },
  ];

  return (
    <main className="pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="container-shell">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.14em] text-fg-muted uppercase">
            {t("contact.kicker")}
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-[-0.025em] text-balance sm:text-4xl md:text-5xl">
            {t("contact.title")}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-fg-muted">
            {t("contact.desc")}
          </p>
        </div>

        <div className="mt-10 grid divide-y divide-line border-y border-line sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map(({ icon: Icon, title, value, href, note }) => (
            <div
              key={title}
              className="py-6 sm:px-6 sm:first:pl-0 sm:last:pr-0"
            >
              <div className="flex items-center gap-2 text-fg-muted">
                <Icon className="size-4 text-accent-text" />
                <p className="text-xs font-medium uppercase tracking-[0.1em]">
                  {title}
                </p>
              </div>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={
                    href.startsWith("http") ? "noopener noreferrer" : undefined
                  }
                  className="mt-2 block font-display text-base font-semibold text-fg transition-colors hover:text-accent-text"
                >
                  {value}
                </a>
              ) : (
                <p className="mt-2 font-display text-base font-semibold text-fg">
                  {value}
                </p>
              )}
              <p className="mt-1 text-sm text-fg-muted">{note}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <ContactForm />
          <div className="rounded-xl border border-line bg-bg-inverse p-7 sm:p-8">
            <p className="font-mono text-xs tracking-[0.12em] text-accent-text uppercase">
              {t("contact.side.kicker")}
            </p>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-fg">
              {t("contact.side.title")}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-fg-muted">
              {t("contact.side.desc")}
            </p>
            <a
              href={SITE.whatsappLink("Bonjour Adhilix, j'ai une question.")}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-fg px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-fg/88"
            >
              <WhatsAppIcon className="size-4" />
              {t("contact.side.cta")}
            </a>
            <div className="mt-8 border-t border-line pt-6 space-y-3 text-sm text-fg-muted">
              <p>
                <span className="font-medium text-fg">
                  {t("contact.side.emailLabel")}
                </span>{" "}
                hello@adhilix.com
              </p>
              <p>
                <span className="font-medium text-fg">
                  {t("contact.side.waLabel")}
                </span>{" "}
                {SITE.whatsappNumber}
              </p>
              <p>
                <span className="font-medium text-fg">
                  {t("contact.side.zoneLabel")}
                </span>{" "}
                {t("contact.side.zoneValue")}
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
