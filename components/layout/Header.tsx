"use client";

import Link from "next/link";
import Logo from "../ui/Logo";
import MobileNav from "./MobileNav";
import { IconSearch } from "../ui/Icons";

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
}

function NavLink({ href, children }: NavLinkProps) {
  return (
    <Link
      href={href}
      className="relative px-3.5 py-2 font-headline text-[14px] sm:text-[15px] font-semibold text-on-surface hover:text-primary transition-all duration-200 rounded-lg hover:bg-surface-subtle active:scale-95"
    >
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header
      id="main-nav-bar"
      className="sticky top-0 z-50 bg-surface-canvas/90 backdrop-blur-md shadow-[0_1px_8px_rgba(0,0,0,0.04)] border-b border-border-hairline/60 transition-all duration-300"
    >
      <div className="h-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Lado izquierdo: Logotipo oficial e indicador de taller */}
        <div className="flex items-center gap-6 shrink-0">
          <Logo />
          <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded bg-surface-subtle border border-border-hairline cursor-default">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-emerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-emerald"></span>
            </span>
            <span className="font-mono text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
              Guías prácticas para PC
            </span>
          </div>
        </div>

        {/* Buscador central enlazado a la ruta real /buscar */}
        <div className="flex-1 max-w-md hidden lg:block">
          <Link
            href="/buscar"
            className="group relative flex items-center w-full px-3 py-2 rounded bg-surface-subtle hover:bg-surface-canvas border border-border-hairline/60 text-on-surface-variant transition-all shadow-inner"
            aria-label="Buscar guías y soluciones en MyOfixina"
          >
            <IconSearch className="w-4 h-4 mr-2.5 text-on-surface-variant group-hover:text-secondary transition-colors" />
            <span className="font-body text-sm text-on-surface-variant/90 group-hover:text-on-surface flex-1">
              Buscar qué le pasa a tu PC...
            </span>
            <span className="font-mono text-xs text-on-surface-variant px-1.5 py-0.5 rounded bg-surface-variant/60 group-hover:bg-secondary group-hover:text-on-secondary transition-colors select-none font-semibold">
              /
            </span>
          </Link>
        </div>

        {/* Navegación editorial aprobada */}
        <nav
          className="hidden md:flex items-center gap-1 sm:gap-1.5"
          aria-label="Navegación principal"
        >
          <NavLink href="/#areas">¿Qué mejorar?</NavLink>
          <NavLink href="/#guias">Guías</NavLink>
          <NavLink href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero">PC antiguo</NavLink>
          <NavLink href="/pc-setup">PC Setup</NavLink>
          <NavLink href="/sobre-nosotros">Sobre nosotros</NavLink>
        </nav>

        {/* Acceso móvil y buscador móvil */}
        <div className="flex items-center gap-2">
          <Link
            href="/buscar"
            className="lg:hidden p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-subtle transition-colors"
            aria-label="Buscar"
          >
            <IconSearch className="w-5 h-5" />
          </Link>
          <MobileNav />
        </div>
      </div>
    </header>
  );
}
