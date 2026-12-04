"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X, ArrowRight, Globe, ArrowUpRight } from "lucide-react";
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

export function Header() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const [prevPathname, setPrevPathname] = useState(pathname);

  if (prevPathname !== pathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleLang = () => setLang(lang === "fr" ? "en" : "fr");

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? "px-3 pt-3 sm:px-5 sm:pt-4" : "px-4 pt-4 sm:px-8 sm:pt-5"
        }`}
      >
        <div
          className={`mx-auto flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? "h-14 max-w-6xl rounded-full border border-line bg-white/92 px-4 shadow-[0_10px_32px_rgba(20,20,19,0.08)] backdrop-blur-xl sm:h-16 sm:px-5"
              : "h-14 max-w-[1240px] rounded-full border border-transparent bg-transparent px-1 sm:h-16"
          }`}
        >
          {/* Left: Menu trigger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            aria-expanded={open}
            className="inline-flex items-center gap-2.5 rounded-full px-2.5 py-2 text-sm font-medium text-fg transition-colors hover:bg-bg-inverse"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="hidden sm:inline">Menu</span>
          </button>

          {/* Center: Brand logo */}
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

          {/* Right: Language pill + Primary pill CTA */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={toggleLang}
              aria-label="Changer de langue"
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 text-xs font-medium text-fg transition-colors hover:bg-bg-inverse sm:px-3.5 sm:py-2"
            >
              <Globe className="size-3.5 text-fg-muted" />
              <span>{(lang as Lang).toUpperCase()}</span>
            </button>

            <a
              href={SITE.whatsappLink(
                "Bonjour Adhilix, je souhaite passer une commande."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-fg px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-fg/88 sm:px-5 sm:py-2.5 sm:text-sm whitespace-nowrap"
            >
              <span>{t("nav.whatsapp")}</span>
              <ArrowRight className="size-3.5 sm:size-4" />
            </a>
          </div>
        </div>
      </header>

      {/* Full-screen light editorial navigation drawer */}
      <div
        inert={!open}
        className={`fixed inset-0 z-40 bg-white/98 backdrop-blur-xl transition-opacity duration-250 ${
          open
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="container-shell flex h-full flex-col pt-28 pb-10 overflow-y-auto">
          <p className="font-mono text-xs tracking-[0.16em] text-fg-muted uppercase">
            Navigation
          </p>
          <nav
            className="mt-6 flex flex-col divide-y divide-line border-t border-line"
            aria-label="Navigation principale"
          >
            {NAV.map((link, idx) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="group flex items-center justify-between py-4 sm:py-5"
              >
                <div className="flex items-baseline gap-4">
                  <span className="font-mono text-xs text-fg-muted">
                    0{idx + 1}
                  </span>
                  <span className="font-display text-2xl font-bold tracking-tight text-fg transition-colors group-hover:text-accent-text sm:text-3xl">
                    {t(link.key)}
                  </span>
                </div>
                <ArrowUpRight className="size-5 text-fg-muted transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-text" />
              </Link>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3 pt-10 sm:flex-row">
            <a
              href={SITE.whatsappLink(
                "Bonjour Adhilix, je souhaite passer une commande."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accent-strong"
            >
              <WhatsAppIcon className="size-4" />
              {t("nav.whatsappLong")}
            </a>
            <Link
              href="/suivi"
              onClick={() => setOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-fg transition-colors hover:bg-bg-inverse"
            >
              {t("nav.track")}
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
