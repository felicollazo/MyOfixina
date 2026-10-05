import React from "react";

export interface StepItemProps {
  /**
   * Número ordinal del paso (1, 2, 3...)
   */
  stepNumber: number | string;
  /**
   * Título conciso de la acción que realiza este paso
   */
  title: string;
  /**
   * Descripción explicativa previa de qué se va a hacer o por qué
   */
  description?: React.ReactNode;
  /**
   * Contenido detallado de instrucciones, listas o capturas
   */
  children?: React.ReactNode;
  /**
   * Atajo de teclado o comando asociado opcional
   */
  shortcut?: React.ReactNode;
  /**
   * Advertencia o consejo específico de este paso puntual
   */
  callout?: React.ReactNode;
  /**
   * Indica si es el último paso para ocultar la línea conectora vertical
   */
  isLast?: boolean;
  className?: string;
}

/**
 * Componente StepItem para guías técnicas paso a paso.
 * Proporciona jerarquía visual clara, numeración destacada y conectividad vertical.
 */
export default function StepItem({
  stepNumber,
  title,
  description,
  children,
  shortcut,
  callout,
  isLast = false,
  className = "",
}: StepItemProps) {
  return (
    <div className={`relative flex gap-4 sm:gap-5 ${className}`.trim()}>
      {/* Columna de numeración e indicador de paso */}
      <div className="flex flex-col items-center shrink-0">
        <span
          className="inline-flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-brand-navy text-white font-heading font-extrabold text-sm sm:text-base select-none shadow-xs"
          aria-hidden="true"
        >
          {stepNumber}
        </span>
        {/* Línea conectora entre pasos consecutivos */}
        {!isLast && (
          <span
            className="w-0.5 grow bg-border-subtle my-2.5"
            aria-hidden="true"
          />
        )}
      </div>

      {/* Contenido principal del paso */}
      <div className="flex-1 pb-8 sm:pb-12 min-w-0">
        <header className="flex flex-wrap items-baseline gap-2 mb-2.5">
          <span className="sr-only">Paso {stepNumber}: </span>
          <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight leading-snug">
            {title}
          </h3>
          {shortcut && (
            <div className="inline-flex items-center ml-auto text-xs sm:text-sm text-brand-navy font-medium">
              {shortcut}
            </div>
          )}
        </header>

        {description && (
          <div className="text-[15px] sm:text-base text-brand-navy leading-[1.65] mb-3.5">
            {description}
          </div>
        )}

        {children && (
          <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-3.5">
            {children}
          </div>
        )}

        {callout && <div className="mt-5">{callout}</div>}
      </div>
    </div>
  );
}
