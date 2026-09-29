import React from "react";

export interface QuickAnswerProps {
  /**
   * Resumen conciso del diagnóstico: qué está sucediendo técnicamente.
   */
  whatHappens: React.ReactNode;
  /**
   * Acción directa e inmediata para solucionarlo sin rodeos.
   */
  whatToDo: React.ReactNode;
  /**
   * Título alternativo si se requiere variar la etiqueta por defecto.
   */
  title?: string;
  /**
   * Contenido opcional adicional que complemente la respuesta inmediata.
   */
  children?: React.ReactNode;
  className?: string;
}

/**
 * Componente nuclear de MyOfixina: Respuesta Rápida.
 * Diseñado para entregar la solución inmediata al inicio del artículo ("Qué ocurre + Qué hacer").
 * Fondo: #E0F2F1 | Borde lateral: #209477
 */
export default function QuickAnswer({
  whatHappens,
  whatToDo,
  title = "Respuesta rápida",
  children,
  className = "",
}: QuickAnswerProps) {
  return (
    <aside
      aria-label={title}
      className={`bg-quick-answer-bg border-l-4 border-quick-answer-border rounded-r-xl p-5 my-6 sm:p-6 text-brand-navy shadow-xs ${className}`.trim()}
    >
      {/* Cabecera del bloque */}
      <div className="flex items-center gap-2 mb-3">
        <span
          className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-brand-teal-dark text-white text-xs"
          aria-hidden="true"
        >
          {/* Icono de rayo / solución directa */}
          <svg
            className="w-3.5 h-3.5"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2.5"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z"
            />
          </svg>
        </span>
        <h2 className="font-heading font-bold text-base sm:text-lg text-brand-navy tracking-tight">
          {title}
        </h2>
      </div>

      {/* Contenido estructurado: Qué ocurre + Qué hacer */}
      <div className="space-y-3 text-sm leading-relaxed">
        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2">
          <strong className="text-brand-navy font-bold shrink-0 min-w-[90px]">
            Qué ocurre:
          </strong>
          <div className="text-brand-navy/90">{whatHappens}</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-2 pt-2 border-t border-brand-teal-dark/15">
          <strong className="text-brand-teal-dark font-bold shrink-0 min-w-[90px]">
            Qué hacer:
          </strong>
          <div className="text-brand-navy font-medium">{whatToDo}</div>
        </div>

        {children && (
          <div className="pt-2 border-t border-brand-teal-dark/15 text-xs text-text-secondary">
            {children}
          </div>
        )}
      </div>
    </aside>
  );
}
