"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { IconSearch } from "../ui/Icons";

interface NavItem {
  name: string;
  href: string;
  description: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "PC Setup — Diagnóstico",
    href: "/pc-setup",
    description: "Diagnóstico personalizado y puesta a punto de tu equipo",
  },
  {
    name: "PC lento",
    href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
    description: "Mejora el arranque y rendimiento de tu ordenador",
  },
  {
    name: "¿Qué quieres mejorar?",
    href: "/#areas",
    description: "Explora soluciones según tu problema",
  },
  {
    name: "Guías prácticas",
    href: "/#guias",
    description: "Procedimientos paso a paso explicados con claridad",
  },
  {
    name: "Buscar una solución",
    href: "/buscar",
    description: "Encuentra la guía para lo que te está ocurriendo",
  },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleButtonRef.current?.focus();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] p-2 rounded-lg text-primary hover:text-secondary hover:bg-surface-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-telemetry-emerald transition-colors"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
      >
        <span className="sr-only">{isOpen ? "Cerrar menú" : "Abrir menú"}</span>
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        )}
      </button>

      {isOpen && (
        <div
          className="fixed inset-0 top-16 z-40 bg-black/50 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      <div
        id="mobile-navigation"
        ref={menuRef}
        className={`fixed top-16 left-0 right-0 z-50 bg-surface-canvas border-b border-border-hairline shadow-2xl px-5 py-6 transition-all duration-200 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal de navegación móvil"
      >
        <div className="flex flex-col gap-1">
          <p className="text-[11px] font-mono uppercase tracking-wider text-on-surface-variant font-bold px-3 mb-2">
            Navegación
          </p>
          {NAV_ITEMS.map((item) => {
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="flex flex-col justify-center min-h-[48px] px-3 py-2 rounded-lg text-primary hover:bg-surface-subtle hover:text-secondary transition-colors"
              >
                <span className="text-[15px] font-headline font-bold">{item.name}</span>
                <span className="text-xs font-body text-on-surface-variant">{item.description}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-border-hairline flex flex-col gap-1">
          <Link
            href="/buscar"
            onClick={closeMenu}
            className="flex items-center gap-2 min-h-[44px] px-3 text-sm font-headline font-semibold text-secondary hover:bg-surface-subtle rounded-lg transition-colors"
          >
            <IconSearch className="w-4 h-4" />
            Buscar en MyOfixina...
          </Link>
          <Link
            href="/sobre-nosotros"
            onClick={closeMenu}
            className="flex items-center min-h-[44px] px-3 text-sm font-headline font-medium text-on-surface-variant hover:text-primary transition-colors"
          >
            Sobre MyOfixina
          </Link>
          <Link
            href="/almacenamiento"
            onClick={closeMenu}
            className="flex items-center min-h-[44px] px-3 text-xs font-mono text-outline-variant hover:text-on-surface transition-colors"
          >
            Archivo: Almacenamiento & USB
          </Link>
        </div>
      </div>
    </div>
  );
}
