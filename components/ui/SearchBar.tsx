"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

export interface SearchBarProps {
  placeholder?: string;
  initialQuery?: string;
  className?: string;
  autoFocus?: boolean;
}

/**
 * Componente SearchBar protagonista para la Home y páginas de búsqueda.
 * Funciona como formulario accesible que redirige a /buscar?q=... sin dependencias externas.
 * Preparado arquitectónicamente para conectarse con un índice estático en fases posteriores.
 */
export default function SearchBar({
  placeholder = "Describe tu problema (ej. mi USB no aparece, Windows lento, pantalla azul...)",
  initialQuery = "",
  className = "",
  autoFocus = false,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery);
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (trimmed) {
      router.push(`/buscar?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/buscar");
    }
  };

  const handleClear = () => {
    setQuery("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      action="/buscar"
      method="GET"
      role="search"
      aria-label="Buscador de soluciones para Windows"
      className={`relative w-full max-w-2xl mx-auto ${className}`.trim()}
    >
      <div className="relative flex items-center bg-surface border-2 border-border-subtle rounded-2xl shadow-sm hover:border-brand-teal-dark/60 focus-within:border-brand-teal-dark focus-within:ring-4 focus-within:ring-brand-teal-dark/15 transition-all duration-150">
        {/* Icono de búsqueda visual */}
        <div className="pl-4 sm:pl-5 text-text-secondary pointer-events-none" aria-hidden="true">
          <svg
            className="w-5 h-5 sm:w-6 sm:h-6 text-brand-teal-dark"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.2"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
            />
          </svg>
        </div>

        {/* Input accesible */}
        <input
          type="search"
          name="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="off"
          spellCheck={false}
          className="w-full py-4 pl-3 pr-24 sm:pr-28 text-base text-brand-navy placeholder:text-text-secondary/70 bg-transparent rounded-2xl focus:outline-none"
          aria-label="Buscar soluciones o problemas técnicos"
        />

        {/* Botón de limpiar input (si hay texto escrito) */}
        {query && (
          <button
            type="button"
            onClick={handleClear}
            className="absolute right-20 sm:right-24 p-1.5 text-text-secondary hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark rounded-full transition-colors"
            aria-label="Borrar texto de búsqueda"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="2.5"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}

        {/* Botón de acción Buscar */}
        <div className="pr-2 sm:pr-2.5">
          <button
            type="submit"
            className="inline-flex items-center justify-center px-4 sm:px-5 py-2.5 rounded-xl font-bold text-sm bg-action-lime text-brand-navy hover:bg-action-lime-hover active:translate-y-[1px] transition-all shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark select-none min-h-[44px]"
          >
            <span>Buscar</span>
          </button>
        </div>
      </div>
    </form>
  );
}
