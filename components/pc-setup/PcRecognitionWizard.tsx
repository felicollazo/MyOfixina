"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { RECOGNITION_QUESTIONS } from "@/lib/pc-setup/recognition-questions";
import { calculateDiagnostic } from "@/lib/pc-setup/recognition-engine";
import { UserAnswers, DiagnosticResult } from "@/types/pc-recognition";
import TelemetryMonitorScene from "./TelemetryMonitorScene";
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

/**
 * Reglas deterministas para recomendar la guía editorial más pertinente
 * según los problemas y cuellos de botella detectados en el diagnóstico.
 */
function getRecommendedArticle(answers: UserAnswers, diagnostic: DiagnosticResult) {
  const sintoma = answers.sintoma || "sin_problemas";
  const tiempoArranque = answers.tiempo_arranque || "desconocido";
  const espacioDisco = answers.espacio_disco || "desconocido";
  const almacenamiento = answers.almacenamiento || "desconocido";
  const ram = answers.ram || "desconocido";

  // Regla 1: Ralentización en arranque o apertura lenta de programas
  if (
    sintoma === "arranque_lento" ||
    tiempoArranque === "mas_3m" ||
    tiempoArranque === "entre_1_3m"
  ) {
    return {
      title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
      href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
      badge: "Guía recomendada para tu equipo",
      motivo:
        "Tu diagnóstico identificó que el arranque y los programas en segundo plano son el cuello de botella prioritario de tu ordenador. El paso 2 de esta guía te muestra exactamente cómo desactivar programas de inicio en Windows sin peligro alguno.",
      pasoClave: "Paso 2: Desactivar programas de inicio • Paso 1: Revisar procesos en segundo plano",
      tiempoLectura: "4 pasos directos • 6 min de lectura",
    };
  }

  // Regla 2: Saturación de memoria RAM y multitarea trabada
  if (sintoma === "se_traba_multitarea" || ram === "ram_4_menos") {
    return {
      title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
      href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
      badge: "Guía recomendada para tu equipo",
      motivo:
        "Tu equipo experimenta limitaciones de memoria al tener varias aplicaciones o pestañas abiertas. El paso 1 de esta guía explica cómo usar el Administrador de tareas nativo para localizar los procesos que más consumen y frenarlos de raíz.",
      pasoClave: "Paso 1: Localizar procesos con alto consumo de memoria y CPU",
      tiempoLectura: "4 pasos directos • 6 min de lectura",
    };
  }

  // Regla 3: Espacio crítico en disco o unidad mecánica HDD lenta
  if (espacioDisco === "menos_10" || almacenamiento === "hdd") {
    return {
      title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
      href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
      badge: "Guía recomendada para tu equipo",
      motivo:
        "El disco principal tiene poco margen libre o funciona mediante platos mecánicos, lo cual ralentiza la paginación de Windows. El paso 3 detalla cómo limpiar gigabytes de temporales de forma nativa sin poner en riesgo ningún archivo personal.",
      pasoClave: "Paso 3: Liberar espacio en disco con Sensor de almacenamiento y limpieza",
      tiempoLectura: "4 pasos directos • 6 min de lectura",
    };
  }

  // Regla 4: Mantenimiento preventivo general y estabilidad
  return {
    title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
    href: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
    badge: `Guía recomendada (Puntuación: ${diagnostic.puntuacion_global}/100)`,
    motivo:
      "Tu equipo mantiene una base operativa adecuada. Aplicar las cuatro comprobaciones preventivas de esta guía te servirá para blindar su velocidad frente a futuras aplicaciones pesadas y conservar la fluidez sin coste.",
    pasoClave: "Cuatro comprobaciones nativas seguras y sin instalar software de terceros",
    tiempoLectura: "4 pasos directos • 6 min de lectura",
  };
}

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
  // 4. PANTALLA DE INICIO DEL RECONOCIMIENTO REDISEÑADA (V3)
  // =========================================================================
  // 5.1. PANTALLA DE INICIO DEL RECONOCIMIENTO (V4: Telemetría dinámica)
  // Panel digital de telemetría con gráficas continuas y rectángulo delimitado.
  // =========================================================================
  if (stage === "intro") {
    return (
      <TelemetryMonitorScene>
        <div
          className={`w-full max-w-xl mx-auto rounded-3xl bg-gradient-to-br from-emerald-600 to-emerald-700 border border-emerald-400/40 p-7 sm:p-10 shadow-2xl shadow-emerald-950/80 text-white text-center flex flex-col items-center transition-all duration-300 ${
            isTransitioning ? "opacity-0 scale-95 pointer-events-none" : "opacity-100 scale-100"
          }`}
        >
          {/* Eyebrow / Badge superior */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-800/80 border border-emerald-400/30 text-emerald-100 text-xs font-mono font-semibold mb-5 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-300 animate-ping" />
            <span className="tracking-wider uppercase">Diagnóstico interactivo • 12 preguntas</span>
          </div>

          {/* Titular principal */}
          <h1 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-tight mb-3">
            Reconoce tu PC y descubre cómo mejorarlo
          </h1>

          {/* Descripción concisa */}
          <p className="text-sm sm:text-base text-emerald-50 leading-relaxed mb-6 max-w-md">
            Responde a unas preguntas sobre tu equipo y obtén un diagnóstico orientativo inmediato con recomendaciones prácticas, seguras y adaptadas a tus necesidades.
          </p>

          {/* Puntos de confianza del test */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full mb-8 text-xs font-mono text-emerald-100">
            <div className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-emerald-800/50 border border-emerald-500/30">
              <IconCheck className="w-4 h-4 text-emerald-200 shrink-0" />
              <span>100% en tu navegador</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-emerald-800/50 border border-emerald-500/30">
              <IconCheck className="w-4 h-4 text-emerald-200 shrink-0" />
              <span>Sin descargas</span>
            </div>
            <div className="flex items-center justify-center gap-1.5 p-2 rounded-xl bg-emerald-800/50 border border-emerald-500/30">
              <IconCheck className="w-4 h-4 text-emerald-200 shrink-0" />
              <span>2 minutos</span>
            </div>
          </div>

          {/* ÚNICO BOTÓN PRINCIPAL: «Comenzar reconocimiento» */}
          <button
            type="button"
            onClick={handleStartRecognition}
            autoFocus
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 rounded-xl bg-white hover:bg-slate-100 text-emerald-950 font-extrabold text-base sm:text-lg transition-all duration-200 shadow-xl hover:shadow-2xl active:scale-98 gap-3 group focus:outline-none focus-visible:ring-4 focus-visible:ring-white cursor-pointer"
            aria-label="Comenzar reconocimiento de tu PC"
          >
            <span>Comenzar reconocimiento</span>
            <IconArrowRight className="w-5 h-5 text-emerald-800 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </TelemetryMonitorScene>
    );
  }

  // =========================================================================
  // 5.2. CUESTIONARIO: 12 Preguntas con navegación, progreso discreto y animaciones
  // =========================================================================
  if (stage === "questionnaire") {
    const progressPercent = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    return (
      <div className="w-full min-h-[calc(100vh-4rem)] flex flex-col justify-between bg-[#0B1220] text-slate-100 py-6 sm:py-10">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full flex-1 flex flex-col justify-center">
          {/* Indicador de progreso discreto y accesible */}
          <div className="mb-8 w-full" aria-label={`Pregunta ${currentQuestionIndex + 1} de ${totalQuestions}`}>
            <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
              <span className="font-semibold text-slate-200">
                Pregunta {currentQuestion.number} de {totalQuestions}
              </span>
              <span>{Math.round(progressPercent)}% completado</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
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
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-6 sm:mb-8 leading-snug">
              {currentQuestion.title}
            </h2>

            {/* Opciones grandes, claras y fáciles de pulsar sobre fondo oscuro */}
            <div className="space-y-3" role="radiogroup" aria-label={currentQuestion.title}>
              {currentQuestion.options.map((option) => {
                const isSelected = currentAnswer === option.id;
                const isUnknown = option.isUnknown;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleSelectOption(option.id)}
                    className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-200 flex items-center justify-between group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0B1220] ${
                      isSelected
                        ? "border-emerald-500 bg-emerald-950/60 text-white font-semibold shadow-md shadow-emerald-950/40 ring-1 ring-emerald-500"
                        : isUnknown
                        ? "border-slate-800/90 bg-slate-900/40 hover:bg-slate-800/60 text-slate-400 hover:text-slate-200"
                        : "border-slate-800 bg-[#111827] hover:bg-[#172033] hover:border-slate-700 text-slate-200 shadow-xs hover:shadow-md"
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
                          ? "border-emerald-500 bg-emerald-500 text-white"
                          : "border-slate-700 group-hover:border-slate-600 bg-slate-800/80"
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
        <div className="max-w-2xl mx-auto px-4 sm:px-6 w-full pt-8 flex items-center justify-between border-t border-slate-800/80">
          <button
            type="button"
            onClick={handlePrevQuestion}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-400 hover:text-white hover:bg-slate-800/60 transition-colors"
          >
            <IconChevronLeft className="w-4 h-4" />
            <span>Atrás</span>
          </button>

          {currentAnswer && (
            <button
              type="button"
              onClick={handleNextQuestion}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-lg shadow-emerald-950/40"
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
    <div className="w-full bg-[#0B1220] text-slate-100 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Cabecera del informe con acciones rápidas */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800 print:hidden">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono text-emerald-400 uppercase tracking-wider mb-1 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Informe de Diagnóstico Orientativo</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Reconocimiento de tu ordenador
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#172033] border border-slate-800 text-slate-300 text-xs font-semibold shadow-xs transition-colors"
              title="Guardar como PDF o imprimir"
            >
              <IconPrinter className="w-4 h-4 text-slate-400" />
              <span>Guardar / Imprimir</span>
            </button>

            <button
              type="button"
              onClick={handleReviewAnswers}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-[#172033] border border-slate-800 text-slate-300 text-xs font-semibold shadow-xs transition-colors"
            >
              <span>Modificar respuestas</span>
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111827] hover:bg-red-950/40 border border-slate-800 hover:border-red-800/60 text-slate-300 hover:text-red-400 text-xs font-semibold shadow-xs transition-colors"
            >
              <IconRefresh className="w-4 h-4" />
              <span>Reiniciar</span>
            </button>
          </div>
        </div>

        {/* 1. Resumen general del estado del equipo */}
        <section className="bg-[#111827] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-9 h-9 rounded-xl bg-emerald-950/80 text-emerald-400 border border-emerald-500/30 flex items-center justify-center font-bold">
              <IconSpeed className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block">
                Estado general estimado
              </span>
              <h2 className="text-lg sm:text-xl font-bold text-white">
                Puntuación Global: {diagnostic.puntuacion_global}/100
              </h2>
            </div>
          </div>
          <p className="text-base text-slate-300 leading-relaxed font-normal">
            {diagnostic.resumen}
          </p>
        </section>

        {/* 2. Cuatro puntuaciones independientes (0-100) */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-[#111827] p-5 rounded-2xl border border-slate-800 shadow-xs">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
              Hardware
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">
                {diagnostic.puntuaciones.hardware}
              </span>
              <span className="text-xs font-mono text-slate-500">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-300 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.hardware}%` }}
              />
            </div>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-slate-800 shadow-xs">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
              Software
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">
                {diagnostic.puntuaciones.software}
              </span>
              <span className="text-xs font-mono text-slate-500">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-300 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.software}%` }}
              />
            </div>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-slate-800 shadow-xs">
            <span className="text-xs font-mono text-slate-400 uppercase tracking-wider block mb-1">
              Mantenimiento
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">
                {diagnostic.puntuaciones.mantenimiento}
              </span>
              <span className="text-xs font-mono text-slate-500">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-slate-300 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.mantenimiento}%` }}
              />
            </div>
          </div>

          <div className="bg-[#111827] p-5 rounded-2xl border border-emerald-500/40 bg-emerald-950/20 shadow-xs">
            <span className="text-xs font-mono text-emerald-300 uppercase tracking-wider block mb-1 font-semibold">
              Potencial de mejora
            </span>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-emerald-400">
                {diagnostic.puntuaciones.potencial_mejora}
              </span>
              <span className="text-xs font-mono text-emerald-500/60">/100</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full mt-3 overflow-hidden">
              <div
                className="h-full bg-emerald-500 rounded-full"
                style={{ width: `${diagnostic.puntuaciones.potencial_mejora}%` }}
              />
            </div>
          </div>
        </section>

        {/* 3. Puntos fuertes y 4. Factores a mejorar */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-[#111827] p-6 rounded-2xl border border-slate-800 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>Puntos fuertes identificados</span>
            </h3>
            <ul className="space-y-3">
              {diagnostic.puntos_fuertes.map((punto, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <IconCheck className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#111827] p-6 rounded-2xl border border-slate-800 shadow-xs">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2 mb-4">
              <span className="w-2 h-2 rounded-full bg-amber-400" />
              <span>Factores a mejorar</span>
            </h3>
            <ul className="space-y-3">
              {diagnostic.puntos_debiles.map((punto, index) => (
                <li key={index} className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-2" />
                  <span>{punto}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 5. Recomendaciones priorizadas por impacto */}
        <section className="bg-[#111827] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-6">
          <div>
            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold block mb-1">
              Hoja de ruta sugerida
            </span>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              Recomendaciones priorizadas
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Ordenadas de mayor a menor impacto esperado. Todas son seguras y no destructivas.
            </p>
          </div>

          <div className="space-y-4">
            {diagnostic.recomendaciones.map((rec, index) => (
              <div
                key={index}
                className="p-4 sm:p-5 rounded-2xl bg-slate-900/60 border border-slate-800/90 flex flex-col sm:flex-row sm:items-start justify-between gap-3"
              >
                <div className="space-y-1.5 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-slate-800 text-white text-xs font-mono flex items-center justify-center font-bold border border-slate-700">
                      {index + 1}
                    </span>
                    <h4 className="text-base font-bold text-white">
                      {rec.accion}
                    </h4>
                  </div>
                  <p className="text-sm text-slate-300 pl-7 leading-relaxed">
                    {rec.mejora_esperada}
                  </p>
                </div>

                <div className="pl-7 sm:pl-0 shrink-0">
                  <span
                    className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold capitalize font-mono border ${
                      rec.dificultad === "fácil"
                        ? "bg-emerald-950/80 border-emerald-500/30 text-emerald-300"
                        : rec.dificultad === "media"
                        ? "bg-amber-950/80 border-amber-500/30 text-amber-300"
                        : "bg-slate-800 border-slate-700 text-slate-300"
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
          <section className="bg-[#111827] rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center gap-2 text-white">
              <IconInfo className="w-5 h-5 text-emerald-400" />
              <h3 className="text-lg font-bold">
                Datos pendientes de averiguar
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-400">
              Marcaste «No lo sé» en algunas preguntas. No te preocupes: aquí tienes la forma más sencilla de comprobarlas en tu ordenador antes de tomar decisiones de compra.
            </p>

            <div className="space-y-3 pt-2">
              {diagnostic.datos_pendientes.map((item, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 text-xs sm:text-sm text-slate-300"
                >
                  <p className="font-bold text-white mb-1">
                    {item.dato}
                  </p>
                  <p className="text-emerald-400 leading-relaxed font-mono text-xs">
                    👉 {item.como_averiguarlo}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Guía recomendada personalizada según el problema principal detectado */}
        {(() => {
          const guia = getRecommendedArticle(answers, diagnostic);
          return (
            <section className="bg-gradient-to-br from-[#111827] via-[#172033] to-[#0B1220] text-white rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-2xl space-y-5 print:hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 font-mono text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span>{guia.badge}</span>
                </span>
                <span className="font-mono text-xs text-slate-400">
                  {guia.tiempoLectura}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-snug">
                  {guia.title}
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {guia.motivo}
                </p>
                <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-700/70 font-mono text-xs text-emerald-300">
                  👉 {guia.pasoClave}
                </div>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-slate-800">
                <p className="text-xs text-slate-400 max-w-md">
                  Guía editorial 100% gratuita con explicaciones paso a paso y capturas reales de Windows. Sin herramientas externas dudosas.
                </p>
                <Link
                  href={guia.href}
                  className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-all duration-200 shadow-lg shadow-emerald-950/50 hover:shadow-emerald-600/30 active:scale-98 gap-2.5 shrink-0 group"
                >
                  <span>Ver la guía recomendada</span>
                  <IconArrowRight className="w-4 h-4 text-emerald-100 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </section>
          );
        })()}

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
              className="text-red-400 hover:underline flex items-center gap-1"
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
