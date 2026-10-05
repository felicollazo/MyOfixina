import Link from "next/link";
import Logo from "../ui/Logo";
import MobileNav from "./MobileNav";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-brand-navy hover:text-brand-teal-dark px-3 py-2 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark"
    >
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-30 w-full bg-white/95 backdrop-blur-xs border-b border-border-subtle">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Lado izquierdo: Logotipo */}
        <div className="flex items-center gap-8">
          <Logo />

          {/* Navegación desktop alineada con la arquitectura V1 */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Navegación principal"
          >
            <NavLink href="/almacenamiento">Almacenamiento</NavLink>

            {/* Áreas preparadas para expansión sin protagonismo inicial */}
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-brand-navy select-none"
              title="Área en preparación para futuras fases"
            >
              <span>Windows</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-navy/10 text-brand-navy">
                Próximamente
              </span>
            </span>

            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-brand-navy select-none"
              title="Herramientas web de diagnóstico en preparación"
            >
              <span>Herramientas</span>
              <span className="text-[10px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-navy/10 text-brand-navy">
                Próximamente
              </span>
            </span>

            <NavLink href="/sobre-nosotros">Sobre nosotros</NavLink>
          </nav>
        </div>

        {/* Lado derecho: Acceso a búsqueda y menú móvil */}
        <div className="flex items-center gap-3">
          {/* Enlace/Botón visual a búsqueda desktop */}
          <Link
            href="/buscar"
            className="hidden sm:inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-medium text-brand-navy bg-surface hover:border-brand-teal-dark hover:text-brand-teal-dark rounded-full border border-border-subtle shadow-2xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark"
            aria-label="Buscar soluciones para USB, discos o archivos"
          >
            <svg
              className="w-3.5 h-3.5 text-brand-teal-dark"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2"
              stroke="currentColor"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <span>Buscar problema...</span>
          </Link>

          {/* Menú móvil hamburguesa */}
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
