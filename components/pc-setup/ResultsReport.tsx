"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DiagnosticEvaluationResult,
  ActionTrackingRecord,
  ActionTrackingStatus,
  Recommendation,
} from "@/types/pc-setup";

interface ResultsReportProps {
  userAlias?: string;
  result: DiagnosticEvaluationResult;
  tracking: Record<string, ActionTrackingRecord>;
  onUpdateTracking: (id: string, status: ActionTrackingStatus, userNote?: string) => void;
  onModifyAnswers: () => void;
  onReset: () => void;
}

export default function ResultsReport({
  userAlias,
  result,
  tracking,
  onUpdateTracking,
  onModifyAnswers,
  onReset,
}: ResultsReportProps) {
  const [activeTab, setActiveTab] = useState<"all" | "high" | "recommended" | "advanced">("all");
  const [feedbackNotes, setFeedbackNotes] = useState<Record<string, string>>({});

  const handlePrint = () => {
    window.print();
  };

  const nameTitle = userAlias && userAlias.trim().length > 0 ? userAlias.trim() : "tu equipo";

  // Filtro de recomendaciones según pestaña activa
  const visibleRecommendations =
    activeTab === "all"
      ? result.recommendations
      : activeTab === "high"
      ? result.highPriorityRecommendations
      : activeTab === "recommended"
      ? result.recommendedImprovements
      : result.advancedOptions;

  // Conteo de seguimiento
  const totalCount = result.recommendations.length;
  const completedCount = Object.values(tracking).filter(
    (t) => t.status === "completed"
  ).length;

  return (
    <div className="w-full pb-20">
      {/* 1. CABECERA DEL INFORME (Oculta al imprimir lo prescindible) */}
      <section className="bg-surface-canvas border-b border-border-hairline py-8 print:py-4 print:border-b-2 print:border-primary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              {/* Badge de plan personalizado */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-surface-subtle border border-border-hairline mb-3">
                <span className="w-2 h-2 rounded-full bg-telemetry-emerald" />
                <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
                  Tu Plan Personalizado // Lab MyOfixina
                </span>
              </div>

              <h1 className="font-headline font-bold text-3xl sm:text-4xl text-primary tracking-tight">
                Plan de Puesta a Punto para {nameTitle}
              </h1>

              <p className="font-body text-sm sm:text-base text-on-surface-variant mt-1.5 max-w-2xl">
                Objetivo prioritario: <strong className="text-primary font-semibold">{result.profile.primaryGoalLabel}</strong>. Basado exclusivamente en tus respuestas declaradas.
              </p>
            </div>

            {/* Botones de acción rápida (Ocultos en impresión) */}
            <div className="flex flex-wrap items-center gap-2.5 print:hidden">
              <button
                type="button"
                onClick={handlePrint}
                className="py-2.5 px-4 rounded-lg bg-primary-container hover:bg-[#132F4C] text-white font-headline text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors"
                title="Imprimir o guardar como PDF"
              >
                <span className="material-symbols-outlined text-base">print</span>
                <span>Imprimir / Guardar en PDF</span>
              </button>

              <button
                type="button"
                onClick={onModifyAnswers}
                className="py-2.5 px-3.5 rounded-lg border border-border-hairline bg-surface-canvas hover:bg-surface-subtle text-primary font-headline text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <span className="material-symbols-outlined text-base">edit_note</span>
                <span>Revisar respuestas</span>
              </button>

              <button
                type="button"
                onClick={onReset}
                className="p-2.5 rounded-lg border border-border-hairline hover:border-telemetry-crimson/40 text-on-surface-variant hover:text-telemetry-crimson transition-colors"
                title="Borrar respuestas y reiniciar"
              >
                <span className="material-symbols-outlined text-base">delete_outline</span>
              </button>
            </div>
          </div>

          {/* Barra de progreso de acciones completadas */}
          {totalCount > 0 && (
            <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-3 print:hidden">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-lg bg-secondary-container text-on-secondary-container font-mono text-sm font-bold flex items-center justify-center">
                  {completedCount}/{totalCount}
                </span>
                <div>
                  <span className="font-headline font-bold text-xs uppercase tracking-wider text-primary block">
                    Seguimiento de tu puesta a punto
                  </span>
                  <span className="font-body text-xs text-on-surface-variant">
                    {completedCount === 0
                      ? "Marca las casillas conforme vayas aplicando cada comprobación."
                      : completedCount === totalCount
                      ? "¡Has completado todas las acciones propuestas en tu plan!"
                      : `Llevas ${completedCount} de ${totalCount} acciones verificadas.`}
                  </span>
                </div>
              </div>

              <div className="w-full sm:w-48 h-2 bg-surface-canvas rounded-full border border-border-hairline overflow-hidden">
                <div
                  className="h-full bg-telemetry-emerald transition-all duration-300"
                  style={{ width: `${Math.round((completedCount / totalCount) * 100)}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. CUERPO PRINCIPAL DEL INFORME */}
      <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        {/* TARJETA DE PERFIL DECLARADO */}
        <section aria-labelledby="perfil-heading">
          <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center justify-between border-b border-border-hairline pb-4 mb-6">
              <div className="flex items-center gap-2.5">
                <span className="w-7 h-7 rounded bg-surface-container-low flex items-center justify-center text-secondary">
                  <span className="material-symbols-outlined text-base">terminal</span>
                </span>
                <h2 id="perfil-heading" className="font-headline font-bold text-lg sm:text-xl text-primary">
                  Ficha técnica del equipo declarado
                </h2>
              </div>
              <span className="font-mono text-xs text-on-surface-variant">
                Evaluado en este navegador
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Sistema Operativo</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block">
                  {result.profile.osLabel}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Factor de forma</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block">
                  {result.profile.formFactorLabel}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Procesador (CPU)</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block truncate" title={result.profile.cpuSummary}>
                  {result.profile.cpuSummary}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Tarjeta Gráfica (GPU)</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block truncate" title={result.profile.gpuSummary}>
                  {result.profile.gpuSummary}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Memoria RAM</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block">
                  {result.profile.ramSummary}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Almacenamiento (C:)</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block truncate" title={result.profile.storageSummary}>
                  {result.profile.storageSummary}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Uso principal</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block">
                  {result.profile.usageLabel}
                </span>
              </div>

              <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline">
                <span className="font-mono text-[11px] text-on-surface-variant block uppercase">Nivel técnico</span>
                <span className="font-headline font-bold text-sm text-primary mt-1 block">
                  {result.profile.experienceLabel}
                </span>
              </div>
            </div>

            {/* Aviso de datos desconocidos si existen */}
            {result.unknownDataPoints.length > 0 && (
              <div className="mt-6 p-4 rounded-xl bg-amber-50/70 border border-amber-300/60 flex items-start gap-3">
                <span className="material-symbols-outlined text-amber-700 text-lg shrink-0 mt-0.5">
                  info
                </span>
                <div className="text-xs text-amber-950 leading-relaxed">
                  <strong className="font-semibold block mb-0.5">
                    Datos sin confirmar en tu cuestionario:
                  </strong>
                  <span>{result.unknownDataPoints.join(" • ")}</span>. Hemos incluido pasos sencillos para que puedas comprobarlos sin riesgo antes de modificar nada.
                </div>
              </div>
            )}
          </div>
        </section>

        {/* DOS COLUMNAS DE DIAGNÓSTICO: A FAVOR VS A REVISAR */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6" aria-label="Diagnóstico comparativo">
          {/* Lo que juega a tu favor */}
          <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center font-bold text-sm">
                ✓
              </span>
              <h3 className="font-headline font-bold text-lg text-primary">
                Lo que juega a tu favor
              </h3>
            </div>
            <p className="font-body text-xs text-on-surface-variant mb-6">
              Aspectos positivos confirmados por tus respuestas:
            </p>

            {result.favorableAspects.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant italic">
                No hemos podido certificar componentes clave todavía con las respuestas aportadas.
              </p>
            ) : (
              <div className="space-y-4">
                {result.favorableAspects.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
                    <h4 className="font-headline font-bold text-sm text-primary mb-1">
                      {item.title}
                    </h4>
                    <p className="font-body text-xs text-on-surface-variant mb-2">
                      {item.description}
                    </p>
                    <p className="font-body text-xs text-secondary font-medium border-t border-border-hairline pt-2">
                      <strong>Criterio:</strong> {item.justification}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Lo que conviene revisar */}
          <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-2xs">
            <div className="flex items-center gap-2.5 mb-4">
              <span className="w-7 h-7 rounded-full bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-sm">
                !
              </span>
              <h3 className="font-headline font-bold text-lg text-primary">
                Lo que conviene revisar
              </h3>
            </div>
            <p className="font-body text-xs text-on-surface-variant mb-6">
              Comprobaciones pendientes fundamentadas para decidir el siguiente paso:
            </p>

            {result.pendingVerifications.length === 0 ? (
              <p className="font-body text-sm text-on-surface-variant italic">
                No hay comprobaciones pendientes críticas.
              </p>
            ) : (
              <div className="space-y-4">
                {result.pendingVerifications.map((item, idx) => (
                  <div key={idx} className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <h4 className="font-headline font-bold text-sm text-primary">
                        {item.title}
                      </h4>
                      {item.shortcut && (
                        <span className="font-mono text-[10px] font-bold text-primary bg-surface-canvas px-1.5 py-0.5 rounded border border-border-hairline shrink-0">
                          {item.shortcut}
                        </span>
                      )}
                    </div>
                    <p className="font-body text-xs text-on-surface-variant mb-1.5">
                      <strong className="text-primary font-medium">Por qué:</strong> {item.whyItAppears}
                    </p>
                    <p className="font-body text-xs text-on-surface-variant mb-2">
                      <strong className="text-primary font-medium">Qué hacer:</strong> {item.whatToVerify}
                    </p>
                    <p className="font-body text-xs text-amber-900 bg-amber-50/70 p-2 rounded border border-amber-200/60 font-medium">
                      <strong>Decisión:</strong> {item.decisionOutcome}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. PLAN DE ACCIÓN POR PRIORIDAD */}
        <section aria-labelledby="plan-heading">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 id="plan-heading" className="font-headline font-bold text-2xl sm:text-3xl text-primary">
                Plan de acción personalizado
              </h2>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1">
                Recomendaciones ordenadas por impacto real y seguridad. Marca cada casilla al completarla.
              </p>
            </div>

            {/* Pestañas de filtrado (Ocultas en impresión) */}
            <div className="flex items-center gap-1.5 p-1 bg-surface-subtle border border-border-hairline rounded-lg self-start sm:self-auto print:hidden">
              <button
                type="button"
                onClick={() => setActiveTab("all")}
                className={`px-3 py-1.5 text-xs font-headline font-bold rounded transition-colors ${
                  activeTab === "all"
                    ? "bg-primary-container text-white shadow-2xs"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Todas ({result.recommendations.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("high")}
                className={`px-3 py-1.5 text-xs font-headline font-bold rounded transition-colors ${
                  activeTab === "high"
                    ? "bg-primary-container text-white shadow-2xs"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Alta prioridad ({result.highPriorityRecommendations.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("recommended")}
                className={`px-3 py-1.5 text-xs font-headline font-bold rounded transition-colors ${
                  activeTab === "recommended"
                    ? "bg-primary-container text-white shadow-2xs"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                Recomendadas ({result.recommendedImprovements.length})
              </button>
              {result.advancedOptions.length > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab("advanced")}
                  className={`px-3 py-1.5 text-xs font-headline font-bold rounded transition-colors ${
                    activeTab === "advanced"
                      ? "bg-primary-container text-white shadow-2xs"
                      : "text-on-surface-variant hover:text-primary"
                  }`}
                >
                  Avanzadas ({result.advancedOptions.length})
                </button>
              )}
            </div>
          </div>

          {/* LISTA DE TARJETAS DE RECOMENDACIÓN */}
          <div className="space-y-6">
            {visibleRecommendations.map((rec, index) => {
              const currentStatus = tracking[rec.id]?.status || "pending";
              const userNote = tracking[rec.id]?.userNote || "";

              return (
                <article
                  key={rec.id}
                  className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-2xs transition-shadow hover:shadow-xs print:border print:shadow-none print:break-inside-avoid"
                >
                  {/* Fila superior de metadatos */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-primary px-2.5 py-0.5 rounded bg-surface-subtle border border-border-hairline">
                        PASO {index + 1 < 10 ? `0${index + 1}` : index + 1}
                      </span>
                      <span
                        className={`font-mono text-xs px-2.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                          rec.priority === "high"
                            ? "bg-amber-100 text-amber-900"
                            : rec.priority === "recommended"
                            ? "bg-secondary-container text-on-secondary-container"
                            : "bg-surface-container-low text-primary"
                        }`}
                      >
                        {rec.priority === "high"
                          ? "Prioridad Alta"
                          : rec.priority === "recommended"
                          ? "Mejora Recomendada"
                          : "Opción Avanzada"}
                      </span>
                      <span className="font-mono text-xs text-on-surface-variant">
                        Dificultad: <strong className="text-primary">{rec.difficulty}</strong>
                      </span>
                      <span className="font-mono text-xs text-on-surface-variant">
                        Riesgo: <strong className="text-primary">{rec.risk}</strong>
                      </span>
                      <span className="font-mono text-xs text-secondary font-bold">
                        {rec.estimatedCost}
                      </span>
                    </div>

                    {/* SELECTOR DE ESTADO INTERACTIVO */}
                    <div className="flex items-center gap-1.5 print:hidden">
                      <span className="font-mono text-[11px] text-on-surface-variant mr-1">Estado:</span>
                      <select
                        value={currentStatus}
                        onChange={(e) =>
                          onUpdateTracking(rec.id, e.target.value as ActionTrackingStatus, userNote)
                        }
                        className={`text-xs font-headline font-bold rounded-lg border px-2.5 py-1 transition-colors ${
                          currentStatus === "completed"
                            ? "bg-secondary-container text-on-secondary-container border-secondary"
                            : currentStatus === "not_applicable"
                            ? "bg-surface-subtle text-on-surface-variant border-border-hairline"
                            : currentStatus === "need_help"
                            ? "bg-amber-100 text-amber-900 border-amber-300"
                            : "bg-surface-canvas text-primary border-border-hairline"
                        }`}
                      >
                        <option value="pending">⏳ Pendiente</option>
                        <option value="completed">✓ Completada</option>
                        <option value="not_applicable">∅ No aplicable</option>
                        <option value="need_help">? Necesito ayuda</option>
                      </select>
                    </div>
                  </div>

                  {/* Título y resumen */}
                  <h3 className="font-headline font-bold text-xl sm:text-2xl text-primary tracking-tight mb-2">
                    {rec.title}
                  </h3>

                  <p className="font-body text-sm sm:text-base text-on-surface-variant mb-4 leading-relaxed">
                    {rec.shortSummary}
                  </p>

                  {/* Justificación técnica */}
                  <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline mb-6 text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                    <strong className="text-primary font-semibold block mb-1">
                      Por qué aparece en tu plan:
                    </strong>
                    {rec.rationale}
                  </div>

                  {/* Pasos de ejecución paso a paso */}
                  <div className="mb-6">
                    <h4 className="font-headline font-bold text-sm text-primary uppercase tracking-wider mb-3">
                      Procedimiento paso a paso
                    </h4>
                    <div className="space-y-3">
                      {rec.steps.map((st) => (
                        <div
                          key={st.stepNumber}
                          className="p-3.5 rounded-lg border border-border-hairline bg-surface-canvas flex items-start gap-3"
                        >
                          <span className="w-6 h-6 rounded-full bg-surface-subtle border border-border-hairline text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            {st.stepNumber}
                          </span>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <span className="font-headline font-bold text-sm text-primary">
                                {st.title}
                              </span>
                              {st.shortcut && (
                                <span className="font-mono text-xs text-primary bg-surface-subtle px-2 py-0.5 rounded border border-border-hairline">
                                  {st.shortcut}
                                </span>
                              )}
                            </div>
                            <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-1 leading-relaxed">
                              {st.instruction}
                            </p>
                            {st.commandSnippet && (
                              <pre className="font-mono text-xs bg-primary-container text-telemetry-emerald p-2.5 rounded mt-2 overflow-x-auto select-all">
                                <code>{st.commandSnippet}</code>
                              </pre>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Ficha de Comprobación y Reversión */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                    <div className="p-3.5 rounded-lg bg-surface-container-low border border-border-hairline text-xs">
                      <strong className="font-headline font-bold text-primary block mb-1">
                        Cómo comprobar el resultado:
                      </strong>
                      <p className="font-body text-on-surface-variant leading-relaxed">
                        {rec.howToCheck}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-lg bg-surface-subtle border border-border-hairline text-xs">
                      <strong className="font-headline font-bold text-primary block mb-1">
                        Cómo revertir el cambio:
                      </strong>
                      <p className="font-body text-on-surface-variant leading-relaxed">
                        {rec.howToRollback}
                      </p>
                    </div>
                  </div>

                  {/* Si está completada, permitir nota de cambios observados (sin promesas falsas) */}
                  {currentStatus === "completed" && (
                    <div className="mb-6 p-4 rounded-xl bg-secondary-container/20 border border-secondary/30 print:hidden">
                      <label
                        htmlFor={`note-${rec.id}`}
                        className="block font-headline font-bold text-xs text-primary mb-1.5"
                      >
                        Registro de cambios (opcional para tu control personal):
                      </label>
                      <input
                        id={`note-${rec.id}`}
                        type="text"
                        value={feedbackNotes[rec.id] ?? userNote}
                        onChange={(e) =>
                          setFeedbackNotes({ ...feedbackNotes, [rec.id]: e.target.value })
                        }
                        onBlur={() => {
                          const val = feedbackNotes[rec.id] ?? userNote;
                          onUpdateTracking(rec.id, "completed", val);
                        }}
                        placeholder="Ej. He deshabilitado Discord y Spotify del arranque. Tarda 4 segundos menos en cargar el escritorio."
                        className="w-full text-xs font-body p-2.5 rounded-lg border border-border-hairline bg-surface-canvas text-primary focus:outline-hidden focus:ring-1 focus:ring-secondary"
                      />
                      <span className="font-mono text-[10px] text-on-surface-variant mt-1 block">
                        Se conserva localmente en tu navegador.
                      </span>
                    </div>
                  )}

                  {/* Enlaces a Guías Verificadas de MyOfixina y Fuentes Oficiales */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-border-hairline text-xs">
                    {rec.internalGuide ? (
                      <Link
                        href={rec.internalGuide.url}
                        className="inline-flex items-center gap-1.5 font-headline font-bold text-secondary hover:text-[#009973] transition-colors"
                      >
                        <span>Leer guía completa en MyOfixina: {rec.internalGuide.title}</span>
                        <span className="material-symbols-outlined text-sm">arrow_forward</span>
                      </Link>
                    ) : (
                      <span className="text-on-surface-variant italic">
                        Guía editorial en validación en laboratorio MyOfixina
                      </span>
                    )}

                    {rec.officialSource && (
                      <a
                        href={rec.officialSource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-xs text-on-surface-variant hover:text-primary transition-colors flex items-center gap-1"
                      >
                        <span className="material-symbols-outlined text-xs">open_in_new</span>
                        <span>{rec.officialSource.name}</span>
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* 4. AVISOS DE RIGOR TÉCNICO Y PRIVACIDAD */}
        <section className="p-6 rounded-2xl bg-surface-subtle border border-border-hairline text-xs text-on-surface-variant space-y-2">
          <h4 className="font-headline font-bold text-xs uppercase tracking-wider text-primary">
            Declaración de integridad técnica MyOfixina
          </h4>
          {result.disclaimers.map((disc, idx) => (
            <p key={idx} className="leading-relaxed">
              • {disc}
            </p>
          ))}
          <p className="pt-2 text-[11px] font-mono text-on-surface-variant border-t border-border-hairline">
            Para borrar este diagnóstico de tu navegador en cualquier momento, utiliza el botón «Reiniciar» de la cabecera.
          </p>
        </section>
      </main>
    </div>
  );
}
