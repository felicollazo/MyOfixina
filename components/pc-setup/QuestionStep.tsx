"use client";

import { OptionCard, QuestionHelpGuide } from "@/lib/pc-setup/questions";

interface QuestionStepProps<T extends string> {
  stepNumber: number;
  totalSteps: number;
  categoryTag: string;
  title: string;
  subtitle: string;
  options: OptionCard<T>[];
  selectedValue?: T;
  onSelect: (val: T) => void;
  onNext: () => void;
  onPrev: () => void;
  canGoPrev: boolean;
  isNextEnabled: boolean;
  profileSnapshot?: string;
  helpGuide?: QuestionHelpGuide;
  onOpenHelp?: () => void;
  onReset: () => void;
  additionalContent?: React.ReactNode;
}

export default function QuestionStep<T extends string>({
  stepNumber,
  totalSteps,
  categoryTag,
  title,
  subtitle,
  options,
  selectedValue,
  onSelect,
  onNext,
  onPrev,
  canGoPrev,
  isNextEnabled,
  profileSnapshot,
  helpGuide,
  onOpenHelp,
  onReset,
  additionalContent,
}: QuestionStepProps<T>) {
  const progressPercent = Math.round((stepNumber / totalSteps) * 100);

  return (
    <div className="w-full flex-1 flex flex-col">
      {/* 1. BARRA SUPERIOR DE PROGRESO Y CONTROLES */}
      <section className="w-full bg-surface-canvas border-b border-border-hairline shadow-2xs sticky top-16 z-30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
          {/* Stepper numérico */}
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center px-2.5 py-1 rounded bg-primary-container text-white font-mono text-xs font-bold">
              PASO {stepNumber < 10 ? `0${stepNumber}` : stepNumber}
            </span>
            <div className="hidden sm:flex flex-col">
              <span className="font-headline font-bold text-xs uppercase tracking-wider text-secondary">
                {categoryTag}
              </span>
              <span className="font-mono text-xs text-on-surface-variant">
                Paso {stepNumber} de {totalSteps}
              </span>
            </div>
          </div>

          {/* Barra de progreso */}
          <div className="flex-1 max-w-xs sm:max-w-md flex flex-col gap-1">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-on-surface-variant hidden md:inline">Progreso del cuestionario</span>
              <span className="font-bold text-primary ml-auto">{progressPercent}%</span>
            </div>
            <div className="w-full h-1.5 bg-surface-subtle border border-border-hairline rounded-full overflow-hidden">
              <div
                className="h-full bg-telemetry-emerald rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Botón reiniciar cuestionario */}
          <button
            onClick={onReset}
            type="button"
            className="p-1.5 sm:px-2.5 sm:py-1 text-xs font-mono text-on-surface-variant hover:text-telemetry-crimson border border-border-hairline hover:border-telemetry-crimson/50 rounded transition-colors flex items-center gap-1"
            title="Reiniciar cuestionario y borrar respuestas"
          >
            <span className="material-symbols-outlined text-sm">restart_alt</span>
            <span className="hidden sm:inline">Reiniciar</span>
          </button>
        </div>
      </section>

      {/* 2. ÁREA DE PREGUNTA CENTRAL */}
      <main className="max-w-4xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-1 pb-28">
        {/* Navegación hacia atrás */}
        {canGoPrev && (
          <div className="mb-6">
            <button
              onClick={onPrev}
              type="button"
              className="inline-flex items-center gap-1.5 text-xs font-headline font-semibold text-on-surface-variant hover:text-primary transition-colors group"
            >
              <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">
                arrow_back
              </span>
              <span>Volver a la pregunta anterior</span>
            </button>
          </div>
        )}

        {/* Tarjeta de Encabezado de Pregunta */}
        <article className="bg-surface-canvas p-6 sm:p-8 rounded-2xl border border-border-hairline shadow-2xs mb-8 relative">
          <div className="flex items-center justify-between gap-2 mb-2">
            <span className="font-mono text-xs font-semibold text-secondary uppercase tracking-wider">
              {categoryTag}
            </span>
            <span className="font-mono text-xs text-on-surface-variant">
              Pregunta {stepNumber}/{totalSteps}
            </span>
          </div>

          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-primary tracking-tight mb-3">
            {title}
          </h2>

          <p className="font-body text-sm sm:text-base text-on-surface-variant leading-relaxed max-w-2xl">
            {subtitle}
          </p>

          {/* Enlace de ayuda contextual si existe */}
          {helpGuide && onOpenHelp && (
            <div className="mt-4 pt-4 border-t border-border-hairline flex items-center justify-between">
              <button
                type="button"
                onClick={onOpenHelp}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-secondary hover:text-[#009973] transition-colors"
              >
                <span className="material-symbols-outlined text-base">help_outline</span>
                <span className="underline underline-offset-2">
                  ¿Cómo puedo averiguarlo en Windows?
                </span>
              </button>
              <span className="font-mono text-xs text-on-surface-variant hidden sm:inline">
                Guía rápida sin instalar nada
              </span>
            </div>
          )}
        </article>

        {/* Contenido adicional opcional (sub-inputs) */}
        {additionalContent && (
          <div className="mb-6">
            {additionalContent}
          </div>
        )}

        {/* 3. PARRILLA DE TARJETAS DE OPCIÓN (CARDS) */}
        <div
          role="radiogroup"
          aria-label={title}
          className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4"
        >
          {options.map((opt) => {
            const isSelected = selectedValue === opt.value;

            return (
              <div
                key={opt.value}
                role="radio"
                aria-checked={isSelected}
                tabIndex={0}
                onClick={() => onSelect(opt.value)}
                onKeyDown={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    onSelect(opt.value);
                  }
                }}
                className={`group p-4 sm:p-5 rounded-xl border text-left cursor-pointer transition-all duration-200 select-none flex flex-col justify-between relative ${
                  isSelected
                    ? "bg-[#EFF4FF] border-telemetry-emerald shadow-xs ring-1 ring-telemetry-emerald"
                    : "bg-surface-canvas border-border-hairline hover:border-secondary hover:bg-surface-subtle"
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      {opt.icon && (
                        <span
                          className={`material-symbols-outlined text-xl transition-colors ${
                            isSelected ? "text-secondary" : "text-on-surface-variant group-hover:text-primary"
                          }`}
                        >
                          {opt.icon}
                        </span>
                      )}
                      <span className="font-headline font-bold text-sm sm:text-base text-primary">
                        {opt.label}
                      </span>
                    </div>

                    {/* Checkmark indicador de selección */}
                    <div
                      className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 border transition-all ${
                        isSelected
                          ? "bg-telemetry-emerald border-telemetry-emerald text-white"
                          : "border-border-hairline bg-surface-subtle"
                      }`}
                    >
                      {isSelected && (
                        <span className="material-symbols-outlined text-sm font-bold">
                          check
                        </span>
                      )}
                    </div>
                  </div>

                  {opt.description && (
                    <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                      {opt.description}
                    </p>
                  )}
                </div>

                {opt.badge && (
                  <div className="mt-3 pt-2">
                    <span
                      className={`font-mono text-xs px-2 py-0.5 rounded font-semibold inline-block ${
                        opt.badgeColor === "emerald"
                          ? "bg-secondary-container text-on-secondary-container"
                          : opt.badgeColor === "amber"
                          ? "bg-amber-100 text-amber-900"
                          : opt.badgeColor === "navy"
                          ? "bg-primary-container text-white"
                          : "bg-surface-subtle text-on-surface-variant border border-border-hairline"
                      }`}
                    >
                      {opt.badge}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* 4. BARRA DE ACCIÓN INFERIOR PERSISTENTE (STICKY) */}
      <footer className="fixed bottom-0 left-0 right-0 z-40 bg-surface-canvas/95 backdrop-blur-md border-t border-border-hairline py-3 px-4 sm:px-6 shadow-lg">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          {/* Resumen del perfil temporal */}
          <div className="hidden md:flex flex-col">
            <span className="font-mono text-xs text-on-surface-variant uppercase">
              Perfil en curso
            </span>
            <span className="font-body text-xs font-semibold text-primary truncate max-w-sm">
              {profileSnapshot || "Completando cuestionario..."}
            </span>
          </div>

          <div className="flex items-center gap-3 ml-auto w-full md:w-auto justify-end">
            {canGoPrev && (
              <button
                type="button"
                onClick={onPrev}
                className="py-2.5 px-4 rounded-lg border border-border-hairline bg-surface-canvas hover:bg-surface-subtle text-primary font-headline text-xs font-bold transition-colors"
              >
                Atrás
              </button>
            )}

            <button
              type="button"
              onClick={onNext}
              disabled={!isNextEnabled}
              className={`py-2.5 px-6 rounded-lg font-headline text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                isNextEnabled
                  ? "bg-primary-container text-white hover:bg-[#132F4C] shadow-xs active:scale-98"
                  : "bg-surface-subtle text-on-surface-variant/50 border border-border-hairline cursor-not-allowed"
              }`}
            >
              <span>{stepNumber === totalSteps ? "Ver mi informe personalizado" : "Siguiente pregunta"}</span>
              <span className="material-symbols-outlined text-sm">
                arrow_forward
              </span>
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
