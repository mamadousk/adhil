"use client";

import { WhatsAppIcon } from "@/components/BrandIcons";
import { SITE } from "@/lib/site";

export function FloatingWhatsApp() {
  return (
    <a
      href={SITE.whatsappLink("Bonjour Adhilix, je souhaite passer une commande.")}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contacter Adhilix sur WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex size-12 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-md transition-colors hover:bg-[#199147] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="size-5.5" />
    </a>
  );
}
