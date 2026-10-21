import React from "react";

export interface ComparisonMetric {
  label: string;
  before: string;
  after: string;
  highlight?: "positive" | "neutral" | "warning";
}

export interface DiagnosticComparisonProps {
  title?: string;
  subtitle?: string;
  beforeTitle?: string;
  afterTitle?: string;
  metrics: ComparisonMetric[];
  beforeNote?: string;
  afterNote?: string;
  disclaimer?: string;
  className?: string;
}

export default function DiagnosticComparison({
  title = "Comparativa Cualitativa: Qué cambia en el equipo",
  subtitle = "Ejemplo ilustrativo sobre el comportamiento habitual antes y después de aplicar la puesta a punto.",
  beforeTitle = "Punto de partida (Sin ajustar)",
  afterTitle = "Resultado esperado (Ajustado)",
  metrics,
  beforeNote,
  afterNote,
  disclaimer = "Ejemplo ilustrativo conceptual: el impacto real depende del hardware de tu equipo (especialmente de si utilizas disco mecánico HDD o sólido SSD) y del volumen de aplicaciones acumuladas. Comprueba siempre tu caso con el Administrador de tareas.",
  className = "",
}: DiagnosticComparisonProps) {
  return (
    <div className={`my-8 space-y-4 ${className}`.trim()}>
      {(title || subtitle) && (
        <div className="space-y-1">
          {title && (
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-headline text-lg sm:text-xl font-bold text-primary">
                {title}
              </h3>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-semibold uppercase tracking-wider">
                EJEMPLO CONCEPTUAL
              </span>
            </div>
          )}
          {subtitle && (
            <p className="font-body text-xs sm:text-sm text-on-surface-variant">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Tarjeta Antes */}
        <div className="p-5 rounded-xl bg-surface-canvas border border-border-hairline shadow-xs space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border-hairline">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-status-warning" aria-hidden="true"></span>
              <span className="font-headline text-sm font-bold uppercase tracking-wider text-primary">
                {beforeTitle}
              </span>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-medium">
              ESTADO INICIAL
            </span>
          </div>

          <div className="space-y-3 font-body text-xs sm:text-sm">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-surface-container-low/70 space-y-1 border border-border-hairline/50"
              >
                <div className="font-headline text-xs font-bold uppercase tracking-wider text-primary">
                  {m.label}
                </div>
                <div className="text-on-surface-variant leading-relaxed">
                  {m.before}
                </div>
              </div>
            ))}
          </div>

          {beforeNote && (
            <p className="text-xs font-body text-outline leading-relaxed border-t border-border-hairline pt-3">
              {beforeNote}
            </p>
          )}
        </div>

        {/* Tarjeta Después */}
        <div className="p-5 rounded-xl bg-surface-tech-dark text-white border border-border-tech shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-border-tech">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-telemetry-emerald" aria-hidden="true"></span>
              <span className="font-headline text-sm font-bold uppercase tracking-wider text-telemetry-emerald">
                {afterTitle}
              </span>
            </div>
            <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-tech-terminal text-telemetry-emerald border border-border-tech font-bold">
              OBJETIVO
            </span>
          </div>

          <div className="space-y-3 font-body text-xs sm:text-sm">
            {metrics.map((m, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-white/5 border border-white/10 space-y-1"
              >
                <div className="font-headline text-xs font-bold uppercase tracking-wider text-telemetry-emerald">
                  {m.label}
                </div>
                <div className="text-surface-variant leading-relaxed">
                  {m.after}
                </div>
              </div>
            ))}
          </div>

          {afterNote && (
            <p className="text-xs font-body text-surface-variant leading-relaxed border-t border-border-tech pt-3">
              {afterNote}
            </p>
          )}
        </div>
      </div>

      {disclaimer && (
        <div className="flex items-start gap-2.5 p-3.5 rounded-lg bg-surface-container-low border border-border-hairline text-on-surface-variant text-xs font-body leading-relaxed">
          <span className="text-telemetry-emerald font-bold font-mono text-sm leading-none mt-0.5">ℹ</span>
          <span>{disclaimer}</span>
        </div>
      )}
    </div>
  );
}

