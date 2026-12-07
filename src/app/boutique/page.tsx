import type { Metadata } from "next";
import { BoutiqueContent } from "@/components/BoutiqueContent";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "La boutique Adhilix arrive bientôt : paiement Mobile Money, Visa et Mastercard, sélection premium et livraison en RDC.",
  alternates: { canonical: absoluteSiteUrl("/boutique") },
};

export default function BoutiquePage() {
  return <BoutiqueContent />;
}
