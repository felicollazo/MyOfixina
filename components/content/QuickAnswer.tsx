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
      className={`bg-quick-answer-bg border-l-4 border-quick-answer-border rounded-r-xl p-5 sm:p-7 my-8 text-brand-navy shadow-xs ${className}`.trim()}
    >
      {/* Cabecera del bloque */}
      <div className="flex items-center gap-2.5 mb-4">
        <span
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-brand-teal-dark text-white text-xs shrink-0 shadow-2xs"
          aria-hidden="true"
        >
          {/* Icono de rayo / solución directa */}
          <svg
            className="w-4 h-4"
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
        <h2 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
          {title}
        </h2>
      </div>

      {/* Contenido estructurado: Qué está pasando + Qué hacer ahora */}
      <div className="space-y-4 text-[15px] sm:text-[17px] leading-[1.7]">
        <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3">
          <span className="font-heading font-bold text-xs uppercase tracking-wider text-brand-navy bg-brand-navy/10 px-2 py-0.5 rounded shrink-0 self-start sm:mt-1">
            Qué está pasando
          </span>
          <div className="text-brand-navy font-normal flex-1">{whatHappens}</div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-start gap-1.5 sm:gap-3 pt-3 border-t border-brand-teal-dark/20">
          <span className="font-heading font-bold text-xs uppercase tracking-wider text-white bg-brand-teal-dark px-2 py-0.5 rounded shrink-0 self-start sm:mt-1 shadow-2xs">
            Qué hacer ahora
          </span>
          <div className="text-brand-navy font-medium flex-1">{whatToDo}</div>
        </div>

        {children && (
          <div className="pt-3 border-t border-brand-teal-dark/20 text-xs sm:text-sm text-brand-navy font-medium leading-relaxed">
            {children}
          </div>
        )}
      </div>
    </aside>
  );
}
