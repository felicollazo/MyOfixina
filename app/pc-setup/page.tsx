import type { Metadata } from "next";
import PcSetupWizard from "@/components/pc-setup/PcSetupWizard";

export const metadata: Metadata = {
  title: "PC Setup — Conoce tu PC. Mejora con criterio",
  description:
    "Herramienta interactiva de diagnóstico personalizado para tu ordenador: analiza tus componentes, revisa ajustes de Windows y genera un plan de mantenimiento a medida sin programas milagro.",
  alternates: {
    canonical: "https://myofixina.com/pc-setup",
  },
  openGraph: {
    title: "MyOfixina PC Setup — Conoce tu PC. Mejora con criterio",
    description:
      "Diagnóstico guiado y personalizado para poner a punto tu equipo con reglas técnicas transparentes y recomendaciones seguras paso a paso.",
    url: "https://myofixina.com/pc-setup",
    type: "website",
    locale: "es_ES",
    siteName: "MyOfixina",
  },
  twitter: {
    card: "summary_large_image",
    title: "MyOfixina PC Setup — Conoce tu PC. Mejora con criterio",
    description:
      "Herramienta interactiva de diagnóstico técnico sin descargas ni falsos escaneos.",
  },
};

export default function PcSetupPage() {
  return (
    <div className="w-full min-h-screen bg-background">
      <PcSetupWizard />
    </div>
  );
}
