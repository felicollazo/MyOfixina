import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description: "Información legal y condiciones generales de uso del sitio web MyOfixina.",
};

export default function AvisoLegalPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-3xl font-extrabold text-brand-navy mb-4">
        Aviso legal
      </h1>
      <div className="bg-white rounded-xl border border-border-subtle p-8 space-y-4">
        <p className="text-sm text-text-secondary leading-relaxed">
          Este sitio web es un recurso informativo independiente dedicado a la ayuda técnica e informática para usuarios de Windows.
        </p>
        <p className="text-xs text-text-secondary italic">
          Los textos legales definitivos se incorporarán con los datos registrales y fiscales oficiales del titular en la fase correspondiente.
        </p>
      </div>
    </div>
  );
}
