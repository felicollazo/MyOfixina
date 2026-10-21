import type { Metadata } from "next";
import SearchBar from "@/components/ui/SearchBar";
import Link from "next/link";

interface BuscarPageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  searchParams,
}: BuscarPageProps): Promise<Metadata> {
  const { q } = await searchParams;
  if (q) {
    return {
      title: `Buscar "${q}"`,
      description: `Resultados y guías para solucionar "${q}" en Windows.`,
    };
  }
  return {
    title: "Búsqueda de Soluciones de Almacenamiento",
    description: "Encuentra soluciones y guías para memorias USB, tarjetas SD, discos y recuperación de archivos en Windows.",
  };
}

export default async function BuscarPage({ searchParams }: BuscarPageProps) {
  const { q } = await searchParams;
  const currentQuery = q?.trim() || "";

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
      <div className="text-center max-w-2xl mx-auto mb-8">
        <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark mb-2 block">
          Buscador MyOfixina
        </span>
        <h1 className="font-heading text-2xl sm:text-3xl font-extrabold text-brand-navy mb-3">
          {currentQuery ? `Buscando soluciones para "${currentQuery}"` : "Buscar soluciones"}
        </h1>
        <p className="text-sm sm:text-base text-brand-navy">
          Escribe el síntoma de tu memoria USB, tarjeta SD o disco para localizar la guía correspondiente.
        </p>
      </div>

      <div className="mb-10">
        <SearchBar initialQuery={currentQuery} autoFocus={!currentQuery} />
      </div>

      {currentQuery ? (
        <div className="bg-surface rounded-xl border border-border-subtle p-8 text-center max-w-2xl mx-auto shadow-xs">
          <div className="w-12 h-12 rounded-full bg-quick-answer-bg text-brand-teal-dark flex items-center justify-center mx-auto mb-4" aria-hidden="true">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
          </div>
          <h2 className="font-heading font-bold text-lg text-brand-navy mb-2">
            Índice de artículos en preparación
          </h2>
          <p className="text-sm sm:text-base text-brand-navy leading-relaxed mb-6">
            Estamos ampliando continuamente nuestro catálogo de guías prácticas y soluciones paso a paso. Mientras tanto, puedes explorar las secciones temáticas de rendimiento o almacenamiento para encontrar las respuestas prioritarias.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/"
              className="text-xs font-semibold text-brand-teal-dark hover:underline"
            >
              ← Volver al inicio
            </Link>
            <span className="text-border-subtle select-none">•</span>
            <Link
              href="/almacenamiento"
              className="text-xs font-semibold text-brand-teal-dark hover:underline"
            >
              Explorar Hub de Almacenamiento
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-4 max-w-2xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-navy">
            Consultas habituales de almacenamiento:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <Link
              href="/buscar?q=Quitar+proteccion+contra+escritura"
              className="p-4 bg-surface rounded-xl border border-border-subtle hover:border-brand-teal-dark transition-all text-left group"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">USB</span>
              <p className="font-bold text-brand-navy group-hover:text-brand-teal-dark text-sm mt-1">Quitar protección contra escritura</p>
              <p className="text-xs text-brand-navy mt-1">La unidad está bloqueada y no permite guardar datos.</p>
            </Link>
            <Link
              href="/buscar?q=USB+pide+formatear"
              className="p-4 bg-surface rounded-xl border border-border-subtle hover:border-brand-teal-dark transition-all text-left group"
            >
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">Unidades</span>
              <p className="font-bold text-brand-navy group-hover:text-brand-teal-dark text-sm mt-1">El USB pide formatear</p>
              <p className="text-xs text-brand-navy mt-1">Cómo recuperar el acceso sin perder los archivos.</p>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
