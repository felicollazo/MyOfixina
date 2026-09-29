import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Política de Cookies",
  description: "Información sobre el uso de cookies en el sitio web de MyOfixina.",
};

export default function CookiesPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="font-heading text-3xl font-extrabold text-brand-navy mb-4">
        Política de cookies
      </h1>
      <div className="bg-white rounded-xl border border-border-subtle p-8 space-y-4">
        <p className="text-sm text-text-secondary leading-relaxed">
          En esta versión inicial del MVP, MyOfixina no utiliza cookies de seguimiento publicitario de terceros ni almacena identificadores sin consentimiento.
        </p>
        <p className="text-xs text-text-secondary italic">
          El panel de configuración y la política detallada de cookies se actualizarán en el momento en que se incorporen servicios que las requieran.
        </p>
      </div>
    </div>
  );
}
