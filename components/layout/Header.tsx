"use client";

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
      className="relative px-4 py-2 font-headline text-[14px] sm:text-[15px] font-semibold text-emerald-50 hover:text-white hover:bg-emerald-700/70 active:bg-emerald-800/80 transition-all duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
    >
      {children}
    </Link>
  );
}

export default function Header() {
  return (
    <header
      id="main-nav-bar"
      className="sticky top-0 z-50 bg-[#059669] text-white shadow-md shadow-emerald-950/20 border-b border-emerald-500/50 transition-all duration-300"
    >
      <div className="h-16 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 flex items-center justify-between gap-4">
        {/* Lado izquierdo: Logotipo oficial de MyOfixina con alto contraste */}
        <div className="flex items-center gap-6 shrink-0">
          <Logo variant="on-green" />
          <div className="hidden xl:flex items-center gap-2 px-2.5 py-1 rounded bg-emerald-700/70 border border-emerald-400/30 cursor-default">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-200 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-100"></span>
            </span>
            <span className="font-mono text-xs text-emerald-100 uppercase tracking-wider font-semibold">
              Guías prácticas para PC
            </span>
          </div>
        </div>

        {/* Lado derecho: Navegación editorial limpia y alineada a la derecha */}
        <div className="flex items-center gap-3">
          <nav
            className="hidden md:flex items-center gap-1.5"
            aria-label="Navegación principal"
          >
            <NavLink href="/#articulos">Guías</NavLink>
            <NavLink href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero">PC antiguo</NavLink>
            <NavLink href="/sobre-nosotros">Sobre nosotros</NavLink>
          </nav>

          {/* Acceso móvil */}
          <div className="flex md:hidden items-center">
            <MobileNav />
          </div>
        </div>
      </div>
    </header>
  );
}

