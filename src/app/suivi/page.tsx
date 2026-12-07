import type { Metadata } from "next";
import { SuiviContent } from "@/components/SuiviContent";
import { absoluteSiteUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Suivi de colis",
  description:
    "Suivez votre commande Adhilix avec votre code ADH-XXXXX, de l'entrepôt européen jusqu'à la remise à Kinshasa.",
  alternates: { canonical: absoluteSiteUrl("/suivi") },
};

export default function SuiviPage() {
  return <SuiviContent />;
}
