"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { RECOGNITION_QUESTIONS } from "@/lib/pc-setup/recognition-questions";
import { calculateDiagnostic } from "@/lib/pc-setup/recognition-engine";
import { UserAnswers, DiagnosticResult } from "@/types/pc-recognition";
import {
  IconArrowRight,
  IconCheck,
  IconChevronLeft,
  IconChevronRight,
  IconPrinter,
  IconRefresh,
  IconTrash,
  IconInfo,
  IconSpeed,
} from "@/components/ui/Icons";

const STORAGE_KEY = "myofixina_pc_recognition_v2";

export default function PcRecognitionWizard() {
  // Estados de flujo: "intro" | "questionnaire" | "results"
  const [stage, setStage] = useState<"intro" | "questionnaire" | "results">("intro");
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<UserAnswers>({});
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [direction, setDirection] = useState<"next" | "prev">("next");

  // Cargar persistencia local segura al montar
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved);
          if (parsed.answers && Object.keys(parsed.answers).length > 0) {
            setAnswers(parsed.answers);
            if (parsed.stage === "results") {
              setStage("results");
            }
          }
        }
      } catch {
        // Ignorar errores de localStorage privado/modo incógnito
      }
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Guardar en persistencia local
  useEffect(() => {
    if (stage === "intro" && Object.keys(answers).length === 0) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          stage,
          answers,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignorar cuota excedida o almacenamiento deshabilitado
    }
  }, [stage, answers]);

  const currentQuestion = RECOGNITION_QUESTIONS[currentQuestionIndex];
  const totalQuestions = RECOGNITION_QUESTIONS.length;
  const currentAnswer = currentQuestion ? answers[currentQuestion.id] : undefined;

  // Manejo de comenzar reconocimiento
  const handleStartRecognition = () => {
    setIsTransitioning(true);
    setTimeout(() => {
      setStage("questionnaire");
      setCurrentQuestionIndex(0);
      setIsTransitioning(false);
    }, 280);
  };

  // Seleccionar una opción
  const handleSelectOption = (optionId: string) => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: optionId,
    };
    setAnswers(updatedAnswers);

    // Transición suave hacia la siguiente pregunta
    setDirection("next");
    setIsTransitioning(true);
    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex((prev) => prev + 1);
      } else {
        setStage("results");
      }
      setIsTransitioning(false);
    }, 220);
  };

  // Navegación atrás
  const handlePrevQuestion = () => {
    if (currentQuestionIndex > 0) {
      setDirection("prev");
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev - 1);
        setIsTransitioning(false);
      }, 180);
    } else {
      setStage("intro");
    }
  };

  // Navegación adelante (si ya está respondida)
  const handleNextQuestion = () => {
    if (currentAnswer && currentQuestionIndex < totalQuestions - 1) {
      setDirection("next");
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrentQuestionIndex((prev) => prev + 1);
        setIsTransitioning(false);
      }, 180);
    } else if (currentAnswer && currentQuestionIndex === totalQuestions - 1) {
      setStage("results");
    }
  };

  // Reiniciar reconocimiento
  const handleRestart = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setStage("intro");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar
    }
  };

  // Volver a revisar respuestas desde resultados
  const handleReviewAnswers = () => {
    setCurrentQuestionIndex(0);
    setStage("questionnaire");
  };

  // Borrar datos locales
  const handleClearLocalStorage = () => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignorar
    }
    setAnswers({});
    setStage("intro");
    setCurrentQuestionIndex(0);
  };

  // Impresión nativa del informe
  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // Cálculo determinista del informe
  const diagnostic: DiagnosticResult = calculateDiagnostic(answers);

  // =========================================================================
  // 5.1. PANTALLA DE ENTRADA: Minimalista de fondo verde que ocupa toda la ventana
  // En el centro exacto: ÚNICAMENTE «Comenzar reconocimiento»
  // =========================================================================
  if (stage === "intro") {
    return (
      <div
        className={`fixed inset-0 z-40 flex items-center justify-center bg-emerald-600 text-white transition-opacity duration-300 ${
          isTransitioning ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        <button
          type="button"
          onClick={handleStartRecognition}
          autoFocus
          className="group relative cursor-pointer px-6 py-4 text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white transition-all duration-300 hover:scale-105 active:scale-95 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/80 focus-visible:ring-offset-4 focus-visible:ring-offset-emerald-600 rounded-2xl"
          aria-label="Comenzar reconocimiento de tu PC"
        >
          <span className="relative z-10 transition-colors group-hover:text-emerald-50">
            Comenzar reconocimiento
          </span>
          <span
            className="absolute bottom-2 left-6 right-6 h-1 bg-white/40 group-hover:bg-white rounded-full transition-all duration-300 group-hover:h-1.5"
            aria-hidden="true"
          />
        </button>
      </div>
    );
  }

  // =========================================================================
  // 5.2. CUESTIONARIO: 12 Preguntas con navegación, progreso discreto y animaciones
  // =========================================================================
  if (stage === "questionnaire") {
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-white text-slate-900 py-6 sm:py-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col justify-center">
          {/* Indicador de progreso discreto y accesible */}
          <div className="mb-8 w-full" aria-label={`Pregunta ${currentQuestionIndex + 1} de ${totalQuestions}`}>
            <div className="flex items-center justify-between text-xs font-mono text-slate-500 mb-2">
              <span className="font-semibold text-slate-800">
                Pregunta {currentQuestion.number} de {totalQuestions}
              </span>
              <span>{Math.round(progressPercent)}% completado</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* Pregunta única visible con animación fluida */}
          <div
            className={`transition-all duration-200 ease-out ${
              isTransitioning
                ? direction === "next"
                  ? "opacity-0 -translate-x-4"
                  : "opacity-0 translate-x-4"
                : "opacity-100 translate-x-0"
            }`}
          >
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-6 sm:mb-8 leading-snug">
              {currentQuestion.title}
            </h2>

            {/* Opciones grandes, claras y fáciles de pulsar */}
            <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.title}>
              {currentQuestion.options.map((option) => {
                const isSelected = currentAnswer === option.id;
                const isUnknown = option.isUnknown;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 ${
                      isSelected
                        ? "border-emerald-600 bg-emerald-50/80 text-emerald-950 font-semibold shadow-xs"
                        : isUnknown
                        ? "border-slate-200/90 bg-slate-50/80 hover:bg-slate-100/80 text-slate-600 hover:text-slate-900"
                        : "border-slate-200 bg-white hover:bg-slate-50 hover:border-slate-300 text-slate-800 shadow-xs hover:shadow-md"
                    }`}
                    role="radio"
                    aria-checked={isSelected}
                  >
                    <span className="text-base sm:text-lg leading-relaxed pr-4">
                      {option.label}
                    </span>

                    {/* Indicador visual de selección */}
                    <div
                      className={`w-6 h-6 rounded-full shrink-0 flex items-center justify-center border transition-all ${
                        isSelected
                          ? "border-emerald-600 bg-emerald-600 text-white"
                          : "border-slate-300 group-hover:border-slate-400 bg-white"
                      }`}
                      aria-hidden="true"
                    >
                      {isSelected && <IconCheck className="w-3.5 h-3.5 stroke-[3]" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Barra inferior de navegación: Atrás y Siguiente */}
        <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full pt-8 flex items-center justify-between border-t border-slate-100">
          <button
            type="button"
            onClick={handlePrevQuestion}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors"
          >
            <IconChevronLeft className="w-4 h-4" />
            <span>Atrás</span>
          </button>

          {currentAnswer && (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-slate-900 hover:bg-slate-800 text-white transition-colors shadow-xs"
            >
              <span>{currentQuestionIndex === totalQuestions - 1 ? "Ver diagnóstico" : "Siguiente"}</span>
              <IconChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // =========================================================================
  // 7. PANTALLA DE RESULTADOS: Formato claro, visual, breve y ordenado
  // =========================================================================
  return (
    <div className="w-full bg-slate-50 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabecera del informe con acciones rápidas */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 print:hidden">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 block mb-1">
              Informe de diagnóstico
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Reconocimiento de tu ordenador
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold shadow-xs transition-colors"
              title="Guardar como PDF o imprimir"
            >
              <IconPrinter className="w-4 h-4 text-slate-500" />
              <span>Guardar / Imprimir</span>
            </button>

            <button
              type="button"
              onClick={handleReviewAnswers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold shadow-xs transition-colors"
            >
              <span>Modificar respuestas</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-red-50 border border-slate-200 hover:border-red-200 text-slate-700 hover:text-red-600 text-xs font-semibold shadow-xs transition-colors"
            >
              <IconRefresh className="w-4 h-4" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* 1. Resumen general del estado del equipo */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <IconSpeed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Estado general estimado
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                Puntuación Global: {diagnostic.puntuacion_global}/100
              </h2>
            </div>
          </div>
          <p className="text-base text-slate-700 leading-relaxed font-normal">
            {diagnostic.resumen}
          </p>
        </section>

        {/* 2. Cuatro puntuaciones independientes (0-100) */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1">
              Hardware
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-900">
                {diagnostic.puntuaciones.hardware}
              </span>
              <span className="text-xs font-mono text-slate-400">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-900 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.hardware}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1">
              Software
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-900">
                {diagnostic.puntuaciones.software}
              </span>
              <span className="text-xs font-mono text-slate-400">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-900 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.software}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-wider block mb-1">
              Mantenimiento
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-slate-900">
                {diagnostic.puntuaciones.mantenimiento}
              </span>
              <span className="text-xs font-mono text-slate-400">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-100 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-900 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.mantenimiento}%` }}
              />
            </div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-emerald-300 bg-emerald-50/30 shadow-xs">
            <span className="text-xs font-mono text-emerald-800 uppercase tracking-wider block mb-1 font-semibold">
              Potencial de mejora
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-emerald-600">
                {diagnostic.puntuaciones.potencial_mejora}
              </span>
              <span className="text-xs font-mono text-emerald-700/60">/100</span>
            </div>
            <div className="w-full h-1.5 bg-emerald-100 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.potencial_mejora}%` }}
              />
            </div>
          </div>
        </section>

        {/* 3. Puntos fuertes y 4. Puntos débiles */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              <span>Puntos fuertes identificados</span>
            </h3>
            <ul className="space-y-3">
              {diagnostic.puntos_fuertes.map((punto, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <IconCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>Factores a mejorar</span>
            </h3>
            <ul className="space-y-3">
              {diagnostic.puntos_debiles.map((punto, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-700 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-500 shrink-0 mt-2" />
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Recomendaciones priorizadas por impacto */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          <div>
            <span className="text-xs font-mono text-emerald-600 uppercase tracking-wider font-semibold block mb-1">
              Hoja de ruta sugerida
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              Recomendaciones priorizadas
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-1">
              Ordenadas de mayor a menor impacto esperado. Todas son seguras y no destructivas.
            </p>
          </div>

          <div className="space-y-4">
            {diagnostic.recomendaciones.map((rec, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50/80 border border-slate-200/90 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-white text-xs font-mono flex items-center justify-center font-bold">
                      {index + 1}
                    </span>
                    <h4 className="text-base font-bold text-slate-900">
                      {rec.accion}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-600 pl-7 leading-relaxed">
                    {rec.mejora_esperada}
                  </p>
                </div>

                <div className="pl-7 sm:pl-0 shrink-0">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize font-mono ${
                      rec.dificultad === "fácil"
                        ? "bg-emerald-100 text-emerald-800"
                        : rec.dificultad === "media"
                        ? "bg-amber-100 text-amber-800"
                        : "bg-slate-200 text-slate-800"
                    }`}
                  >
                    Dificultad {rec.dificultad}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Datos pendientes de averiguar («No lo sé») */}
        {diagnostic.datos_pendientes.length > 0 && (
          <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-4">
            <div className="flex items-center gap-2 text-slate-900">
              <IconInfo className="w-5 h-5 text-emerald-600" />
              <h3 className="text-lg font-bold">
                Datos pendientes de averiguar
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-600">
              Marcaste «No lo sé» en algunas preguntas. No te preocupes: aquí tienes la forma más sencilla de comprobarlas en tu ordenador antes de tomar decisiones de compra.
            </p>

            <div className="space-y-3 pt-2">
              {diagnostic.datos_pendientes.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm text-slate-700"
                >
                  <p className="font-bold text-slate-900 mb-1">
                    {item.dato}
                  </p>
                  <p className="text-slate-600 leading-relaxed font-mono text-xs">
                    👉 {item.como_averiguarlo}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 7. Estos artículos te pueden ayudar (conexión con artículos reales) */}
        <section className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 space-y-4 print:hidden">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider block mb-1">
              Recursos recomendados
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-white">
              Estos artículos te pueden ayudar
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <Link
              href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
              className="p-4 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-emerald-500/50 transition-all group"
            >
              <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors mb-1">
                Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                Cuatro pasos directos para revisar procesos, desactivar aplicaciones de inicio y ganar agilidad.
              </p>
              <div className="mt-3 flex items-center gap-1 text-xs text-emerald-400 font-semibold">
                <span>Ver guía paso a paso</span>
                <IconArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          </div>
        </section>

        {/* 8. Invitación final a solicitar optimización personalizada */}
        <section className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 text-center space-y-4 shadow-sm print:hidden">
          <div className="max-w-xl mx-auto space-y-2">
            <h3 className="text-lg sm:text-xl font-extrabold text-slate-900">
              ¿Quieres que revisemos tu caso de forma individual?
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Si tienes dudas sobre qué componentes admite tu equipo o prefieres asistencia para resolver un problema complejo, estamos a tu disposición.
            </p>
          </div>
          <Link
            href="/contacto"
            className="inline-flex items-center justify-center px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-colors shadow-xs"
          >
            Consultar optimización personalizada
          </Link>
        </section>

        {/* Nota de privacidad y persistencia local */}
        <div className="text-center pt-4 pb-12 print:hidden space-y-2">
          <p className="text-[11px] text-slate-400 max-w-lg mx-auto">
            {diagnostic.mensaje_final}
          </p>
          <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
            <span>Privacidad garantizada: las respuestas solo se conservan en tu navegador.</span>
            <span>•</span>
            <button
              type="button"
              onClick={handleClearLocalStorage}
              className="text-red-500 hover:underline flex items-center gap-1"
            >
              <IconTrash className="w-3.5 h-3.5" />
              <span>Borrar datos guardados</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
