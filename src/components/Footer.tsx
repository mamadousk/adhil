"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { useLang } from "@/components/LanguageProvider";

export function Footer() {
  const { t } = useLang();
  const footerLinks = [
    {
      title: t("footer.nav"),
      links: [
        { label: t("nav.boutique"), href: "/boutique" },
        { label: t("nav.services"), href: "/#services" },
        { label: t("nav.process"), href: "/#processus" },
        { label: t("nav.tracking"), href: "/suivi" },
        { label: "FAQ", href: "/faq" },
        { label: t("nav.contact"), href: "/contact" },
      ],
    },
    {
      title: t("footer.legal"),
      links: [
        { label: "CGV / CGS", href: "/cgv" },
        { label: t("cta.returns"), href: "/commandes-retours" },
      ],
    },
  ];

  return (
    <footer className="border-t border-line bg-bg-inverse text-fg pt-16 pb-8">
      <div className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr] lg:gap-8">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center">
              <Image
                src="/images/logo.png"
                alt="Adhilix"
                width={2080}
                height={550}
                className="h-9 w-auto"
              />
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-fg-muted">
              {t("footer.desc")}
            </p>
            <a
              href={SITE.whatsappLink(
                "Bonjour Adhilix, je souhaite passer une commande."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-fg px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-fg/88"
            >
              <WhatsAppIcon className="size-4" />
              {t("nav.whatsappLong")}
            </a>
          </div>

          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fg-muted">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-fg/80 transition-colors hover:text-fg"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-fg-muted">
              {t("footer.contact")}
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-fg/80">
              <li>
                <a
                  href={SITE.whatsappLink("Bonjour Adhilix, j'ai une question.")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-fg"
                >
                  WhatsApp <ArrowUpRight className="size-3.5 text-fg-muted" />
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@adhilix.com"
                  className="transition-colors hover:text-fg"
                >
                  hello@adhilix.com
                </a>
              </li>
              <li>{SITE.whatsappNumber}</li>
              <li>{SITE.location}</li>
              <li className="text-fg-muted">
                {t("footer.warehouses")} {SITE.warehouses}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-line pt-6 text-xs text-fg-muted md:flex-row md:items-center md:justify-between">
          <p>© 2026 Adhilix. {t("footer.rights")}</p>
          <p>{t("footer.tagline")}</p>
        </div>
      </div>
    </footer>
  );
}
