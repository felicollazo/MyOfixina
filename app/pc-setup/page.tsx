import type { Metadata } from "next";
import PcRecognitionWizard from "@/components/pc-setup/PcRecognitionWizard";

export const metadata: Metadata = {
  title: "Reconocimiento y Diagnóstico de PC — MyOfixina",
  description:
    "Reconoce tu PC y descubre cómo mejorarlo. Test interactivo de 12 preguntas para obtener un diagnóstico orientativo con recomendaciones seguras y adaptadas a tu equipo.",
  alternates: {
    canonical: "https://myofixina.com/pc-setup",
  },
  openGraph: {
    title: "Reconocimiento y Diagnóstico de PC — MyOfixina",
    description:
      "Responde a 12 preguntas sobre tu equipo y obtén un diagnóstico orientativo con recomendaciones adaptadas a tus necesidades.",
    url: "https://myofixina.com/pc-setup",
    type: "website",
    locale: "es_ES",
    siteName: "MyOfixina",
  },
  twitter: {
    card: "summary_large_image",
    title: "Reconocimiento y Diagnóstico de PC — MyOfixina",
    description:
      "Diagnóstico determinista y seguro de tu ordenador sin instalaciones ni descargas.",
  },
};

export default function PcSetupPage() {
  return (
    <div className="w-full min-h-screen bg-[#070A0F]">
      <PcRecognitionWizard />
    </div>
  );
}
