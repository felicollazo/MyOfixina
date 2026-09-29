import Link from "next/link";

interface LogoProps {
  className?: string;
}

/**
 * Componente Logo de MyOfixina
 * Estructurado para alojar el asset SVG oficial cuando sea proporcionado.
 * Renderiza el wordmark oficial MyOfixina como una sola palabra con acento cromático.
 */
export default function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark rounded-md py-1 px-1.5 transition-colors ${className}`}
      aria-label="MyOfixina - Inicio"
    >
      {/* Contenedor preparado para el SVG oficial */}
      <span className="font-heading font-extrabold text-2xl tracking-tight text-brand-navy select-none flex items-center">
        <span>My</span>
        <span className="text-brand-teal-dark">Ofixina</span>
      </span>
    </Link>
  );
}
