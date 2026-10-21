import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contacto",
  description: "Formas de contacto y soporte con el equipo de MyOfixina.",
};

export default function ContactoPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-3xl font-extrabold text-white mb-4">
        Contacto y soporte
      </h1>
      <div className="bg-[#111827] rounded-xl border border-slate-800 p-8 space-y-4">
        <p className="text-sm text-slate-300 leading-relaxed">
          ¿Tienes alguna duda sobre alguna de nuestras guías o sugerencia para MyOfixina?
        </p>
        <p className="text-sm text-slate-400">
          Los canales oficiales de contacto y el formulario se habilitarán una vez completada la fase de contenidos y datos institucionales reales.
        </p>
      </div>
    </div>
  );
}
