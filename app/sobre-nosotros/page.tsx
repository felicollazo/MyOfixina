import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre MyOfixina",
  description: "Conoce el propósito y la filosofía de MyOfixina: ayudar primero y explicar con claridad.",
};

export default function SobreNosotrosPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-3xl font-extrabold text-brand-navy mb-4">
        Sobre MyOfixina
      </h1>
      <div className="bg-white rounded-xl border border-border-subtle p-8 space-y-4">
        <p className="text-base text-brand-navy leading-relaxed font-medium">
          MyOfixina nace con una filosofía fundamental: <strong>Ayudar primero. Monetizar después.</strong>
        </p>
        <p className="text-sm text-text-secondary leading-relaxed">
          Queremos ser ese informático de confianza que sabe lo que hace y te explica cómo solucionar el problema de tu ordenador sin hacerte sentir culpable ni perdido.
        </p>
        <p className="text-xs text-text-secondary italic pt-4 border-t border-border-subtle">
          La información institucional y del equipo se completará en la fase de contenidos definitiva.
        </p>
      </div>
    </div>
  );
}
