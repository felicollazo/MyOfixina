"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavItem {
  name: string;
  href: string;
  description: string;
}

const NAV_ITEMS: NavItem[] = [
  {
    name: "Almacenamiento (Hub)",
    href: "/almacenamiento",
    description: "Centro de ayuda para USB, SD, discos y archivos",
  },
  {
    name: "Memorias USB",
    href: "/almacenamiento#usb",
    description: "Protección de escritura, no detectadas y formato RAW",
  },
  {
    name: "Tarjetas SD / MicroSD",
    href: "/almacenamiento#sd",
    description: "Tarjetas que piden formatear y rescate de fotos",
  },
  {
    name: "Discos HDD / SSD",
    href: "/almacenamiento#discos",
    description: "Discos externos que no aparecen y particiones",
  },
  {
    name: "Recuperación de Archivos",
    href: "/almacenamiento#recuperacion",
    description: "Papelera vaciada y herramientas libres verificadas",
  },
];

export default function MobileNav() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleButtonRef = useRef<HTMLButtonElement>(null);

  const closeMenu = () => {
    setIsOpen(false);
  };

  // Manejar tecla Escape y bloqueo de scroll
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
      {/* Botón hamburguesa accesible con touch target >= 48px */}
      <button
        ref={toggleButtonRef}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center justify-center min-w-[48px] min-h-[48px] p-2.5 rounded-lg text-brand-navy hover:text-brand-teal-dark hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark transition-colors"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        aria-label={isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
      >
        <span className="sr-only">{isOpen ? "Cerrar menú" : "Abrir menú"}</span>
        {isOpen ? (
          /* Icono X (Cerrar) */
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          /* Icono Hamburguesa */
          <svg
            className="w-6 h-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
          </svg>
        )}
      </button>

      {/* Backdrop oscuro con opacidad */}
      {isOpen && (
        <div
          className="fixed inset-0 top-16 z-40 bg-black/40 backdrop-blur-xs transition-opacity"
          onClick={() => setIsOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Panel desplegable móvil */}
      <div
        id="mobile-navigation"
        ref={menuRef}
        className={`fixed top-16 left-0 right-0 z-50 bg-white border-b border-border-subtle shadow-xl px-5 py-6 transition-all duration-200 ease-in-out md:hidden ${
          isOpen ? "opacity-100 translate-y-0 visible" : "opacity-0 -translate-y-2 invisible pointer-events-none"
        }`}
        role="dialog"
        aria-modal="true"
        aria-label="Menú principal de navegación móvil"
      >
        <div className="flex flex-col gap-1">
          <p className="text-xs font-bold uppercase tracking-wider text-brand-navy px-3 mb-2">
            Áreas de Almacenamiento
          </p>
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`flex flex-col justify-center min-h-[48px] px-3 py-2 rounded-lg transition-colors ${
                  isActive
                    ? "bg-slate-100 text-brand-teal-dark font-semibold"
                    : "text-brand-navy hover:bg-slate-50 hover:text-brand-teal-dark"
                }`}
              >
                <span className="text-base font-medium">{item.name}</span>
                <span className="text-xs text-brand-navy font-normal">{item.description}</span>
              </Link>
            );
          })}
        </div>

        <div className="mt-5 pt-4 border-t border-border-subtle flex flex-col gap-1">
          <Link
            href="/buscar"
            onClick={closeMenu}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-brand-teal-dark hover:bg-slate-50 rounded-lg transition-colors"
          >
            Buscar problema o error...
          </Link>
          <Link
            href="/sobre-nosotros"
            onClick={closeMenu}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-brand-navy hover:text-brand-teal-dark transition-colors"
          >
            Sobre MyOfixina
          </Link>
          <Link
            href="/contacto"
            onClick={closeMenu}
            className="flex items-center min-h-[44px] px-3 text-sm font-medium text-brand-navy hover:text-brand-teal-dark transition-colors"
          >
            Contacto y Soporte
          </Link>
        </div>
      </div>
    </div>
  );
}
