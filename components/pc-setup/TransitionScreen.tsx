"use client";

import { useEffect, useState } from "react";

interface TransitionScreenProps {
  userAlias?: string;
  onComplete: () => void;
}

interface PhaseItem {
  id: number;
  label: string;
  detail: string;
}

const PHASES: PhaseItem[] = [
  {
    id: 1,
    label: "Organizando los datos de tu equipo",
    detail: "Mapeando arquitectura de hardware, sistema operativo y periféricos declarados.",
  },
  {
    id: 2,
    label: "Revisando qué información falta",
    detail: "Identificando datos desconocidos para añadir comprobaciones previas antes de modificar nada.",
  },
  {
    id: 3,
    label: "Relacionando tus respuestas con las comprobaciones pertinentes",
    detail: "Cruzando tu objetivo principal con el catálogo técnico de MyOfixina.",
  },
  {
    id: 4,
    label: "Priorizando opciones seguras y útiles",
    detail: "Filtrando por dificultad, riesgo nulo/bajo y descartando cambios innecesarios.",
  },
  {
    id: 5,
    label: "Preparando tu informe personalizado",
    detail: "Compilando checklist de seguimiento y hoja de impresión.",
  },
];

export default function TransitionScreen({
  userAlias,
  onComplete,
}: TransitionScreenProps) {
  const [activePhase, setActivePhase] = useState<number>(1);
  const [progressPercent, setProgressPercent] = useState<number>(15);

  useEffect(() => {
    // Soporte para prefers-reduced-motion
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mediaQuery.matches) {
      onComplete();
      return;
    }

    const t1 = setTimeout(() => {
      setActivePhase(2);
      setProgressPercent(35);
    }, 350);

    const t2 = setTimeout(() => {
      setActivePhase(3);
      setProgressPercent(60);
    }, 700);

    const t3 = setTimeout(() => {
      setActivePhase(4);
      setProgressPercent(85);
    }, 1100);

    const t4 = setTimeout(() => {
      setActivePhase(5);
      setProgressPercent(100);
    }, 1500);

    const t5 = setTimeout(() => {
      onComplete();
    }, 1900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
    };
  }, [onComplete]);

  const nameGreeting = userAlias && userAlias.trim().length > 0 ? userAlias.trim() : "tu equipo";

  return (
    <div className="w-full min-h-[70vh] flex items-center justify-center py-12 px-4 sm:px-6">
      <div className="w-full max-w-2xl bg-surface-canvas rounded-2xl border border-border-hairline shadow-xl p-6 sm:p-10 relative overflow-hidden">
        {/* Barra superior de acento esmeralda */}
        <div className="absolute top-0 left-0 right-0 h-1.5 bg-surface-subtle overflow-hidden">
          <div
            className="h-full bg-telemetry-emerald transition-all duration-300 ease-out"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        {/* Encabezado */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle border border-border-hairline mb-4">
            <span className="material-symbols-outlined text-sm text-secondary">memory</span>
            <span className="font-mono text-xs uppercase tracking-wider text-secondary font-semibold">
              Compilación de reglas en local
            </span>
          </div>

          <h2 className="font-headline font-bold text-2xl sm:text-3xl text-primary tracking-tight">
            Preparando tu plan personalizado, {nameGreeting}
          </h2>

          <p className="font-body text-sm sm:text-base text-on-surface-variant mt-2 max-w-lg mx-auto leading-relaxed">
            Procesando tus respuestas con el motor de reglas de MyOfixina. Todo se evalúa localmente en tu navegador sin enviar datos a servidores externos.
          </p>
        </div>

        {/* Barra de progreso gráfica */}
        <div className="mb-8">
          <div className="flex justify-between items-center text-xs font-mono mb-2">
            <span className="text-on-surface-variant">Progreso del análisis</span>
            <span className="font-bold text-secondary">{progressPercent}% completado</span>
          </div>
          <div className="w-full h-2.5 bg-surface-subtle rounded-full overflow-hidden border border-border-hairline">
            <div
              className="h-full bg-telemetry-emerald rounded-full transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Lista de las 5 fases visuales */}
        <div className="space-y-3.5 mb-8">
          {PHASES.map((phase) => {
            const isCompleted = activePhase > phase.id;
            const isCurrent = activePhase === phase.id;

            return (
              <div
                key={phase.id}
                className={`p-3.5 rounded-xl border flex items-start gap-3.5 transition-all duration-300 ${
                  isCurrent
                    ? "bg-[#EFF4FF] border-telemetry-emerald shadow-2xs"
                    : isCompleted
                    ? "bg-surface-subtle/60 border-border-hairline/80 opacity-90"
                    : "bg-surface-canvas border-border-hairline/50 opacity-40"
                }`}
              >
                {/* Indicador de estado */}
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 text-xs font-mono font-bold transition-colors ${
                    isCompleted
                      ? "bg-secondary text-white"
                      : isCurrent
                      ? "bg-telemetry-emerald text-white animate-pulse"
                      : "bg-surface-subtle text-on-surface-variant border border-border-hairline"
                  }`}
                >
                  {isCompleted ? "✓" : isCurrent ? "⟳" : phase.id}
                </div>

                <div className="flex-1 min-w-0">
                  <p
                    className={`font-headline text-sm font-bold ${
                      isCurrent || isCompleted ? "text-primary" : "text-on-surface-variant"
                    }`}
                  >
                    {phase.label}
                  </p>
                  <p className="font-body text-xs text-on-surface-variant mt-0.5">
                    {phase.detail}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mensaje de transparencia técnica */}
        <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline text-center">
          <p className="font-body text-xs text-on-surface-variant leading-relaxed">
            <strong className="text-primary font-semibold">Garantía de transparencia:</strong> MyOfixina no finge escaneos de hardware ni accesos a disco que no hayan sucedido. Las recomendaciones se basan estrictamente en tus respuestas y en buenas prácticas de sistemas.
          </p>
        </div>
      </div>
    </div>
  );
}
