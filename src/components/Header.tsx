"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { SITE } from "@/lib/site";
import { WhatsAppIcon } from "@/components/BrandIcons";
import { useLang, type Lang } from "@/components/LanguageProvider";

const NAV = [
  { href: "/boutique", key: "nav.boutique" },
  { href: "/#services", key: "nav.services" },
  { href: "/#processus", key: "nav.process" },
  { href: "/suivi", key: "nav.tracking" },
  { href: "/faq", key: "nav.faq" },
  { href: "/contact", key: "nav.contact" },
] as const;

function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="inline-flex items-center rounded-lg border border-line bg-bg-inverse p-0.5">
      {(["fr", "en"] as Lang[]).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          className={`rounded-md px-2 py-1 text-[11px] font-medium tracking-wide transition-colors ${
            lang === l
              ? "bg-white text-fg shadow-xs"
              : "text-fg-muted hover:text-fg"
          }`}
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

export function Header() {
  const { t } = useLang();
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-white/92 backdrop-blur-md">
        <div className="container-shell flex h-16 items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center"
            aria-label="Adhilix, accueil"
            onClick={() => setOpen(false)}
          >
            <Image
              src="/images/logo.png"
              alt="Adhilix"
              width={2080}
              height={550}
              priority
              className="h-7 w-auto sm:h-8"
            />
          </Link>

          <nav
            className="hidden items-center gap-1 lg:flex"
            aria-label="Navigation principale"
          >
            {NAV.map((link) => {
              const active =
                !link.href.startsWith("/#") && pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-lg px-3 py-1.5 text-[13.5px] font-medium transition-colors whitespace-nowrap ${
                    active
                      ? "bg-bg-inverse text-fg"
                      : "text-fg-muted hover:text-fg"
                  }`}
                >
                  {t(link.key)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden items-center gap-2.5 lg:flex">
            <LangToggle />
            <a
              href={SITE.whatsappLink(
                "Bonjour Adhilix, je souhaite passer une commande."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-fg px-3.5 py-2 text-[13px] font-medium text-white transition-colors hover:bg-fg/88 whitespace-nowrap"
            >
              <WhatsAppIcon className="size-3.5" />
              {t("nav.whatsapp")}
            </a>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <LangToggle />
            <button
              type="button"
              className="inline-flex size-9 items-center justify-center rounded-lg border border-line bg-white text-fg transition-colors hover:bg-bg-inverse"
              aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <X className="size-4.5" /> : <Menu className="size-4.5" />}
            </button>
          </div>
        </div>
      </header>

      <div
        inert={!open}
        className={`fixed inset-0 z-40 bg-white transition-opacity duration-200 lg:hidden ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="container-shell flex h-full flex-col pt-24 pb-8 overflow-y-auto">
          <nav
            className="flex flex-col divide-y divide-line border-t border-line"
            aria-label="Navigation mobile"
          >
            {NAV.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-4 font-display text-xl font-semibold text-fg transition-colors hover:text-accent-text"
              >
                {t(link.key)}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-2.5 pt-8">
            <Link
              href="/suivi"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-line px-4 py-3 text-sm font-medium text-fg transition-colors hover:bg-bg-inverse"
            >
              {t("nav.track")}
              <ArrowUpRight className="size-4" />
            </Link>
            <a
              href={SITE.whatsappLink(
                "Bonjour Adhilix, je souhaite passer une commande."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-accent-ink transition-colors hover:bg-accent-strong"
            >
              <WhatsAppIcon className="size-4" />
              {t("nav.whatsappLong")}
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
