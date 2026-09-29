import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Privacidad",
  description: "Tratamiento de datos personales y privacidad en MyOfixina.",
};

export default function PrivacidadPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-3xl font-extrabold text-brand-navy mb-4">
        Política de privacidad
      </h1>
      <div className="bg-white rounded-xl border border-border-subtle p-8 space-y-4">
        <p className="text-sm text-text-secondary leading-relaxed">
          MyOfixina respeta la privacidad de sus visitantes. En la fase inicial del MVP no se recopilan datos personales de usuarios a través de formularios ni registros.
        </p>
        <p className="text-xs text-text-secondary italic">
          La política de privacidad completa conforme al RGPD se publicará con los datos oficiales de la entidad responsable.
        </p>
      </div>
    </div>
  );
}
