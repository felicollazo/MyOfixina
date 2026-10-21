"use client";

import { useState, useEffect } from "react";
import LandingHero from "./LandingHero";
import QuestionStep from "./QuestionStep";
import TransitionScreen from "./TransitionScreen";
import ResultsReport from "./ResultsReport";
import HowToCheckDrawer from "./HowToCheckDrawer";
import {
  PcSetupAnswers,
  ActionTrackingRecord,
  ActionTrackingStatus,
  OperatingSystem,
  DeviceFormFactor,
  PrimaryUsage,
  GpuBrand,
  RamCapacity,
  StorageType,
  StorageFreeSpace,
  DriverStatus,
  ExperienceLevel,
  PrimaryGoal,
  BudgetPreference,
  DiagnosticEvaluationResult,
} from "@/types/pc-setup";
import {
  OS_OPTIONS,
  FORM_FACTOR_OPTIONS,
  USAGE_OPTIONS,
  GPU_OPTIONS,
  RAM_OPTIONS,
  STORAGE_OPTIONS,
  STORAGE_FREE_SPACE_OPTIONS,
  DRIVER_OPTIONS,
  EXPERIENCE_OPTIONS,
  GOAL_OPTIONS,
  BUDGET_OPTIONS,
  HELP_GUIDES,
  QuestionHelpGuide,
} from "@/lib/pc-setup/questions";
import { evaluatePcSetup } from "@/lib/pc-setup/engine";

const STORAGE_KEY = "myofixina_pc_setup_state_v1";

const DEFAULT_ANSWERS: PcSetupAnswers = {
  userAlias: "",
  os: "win11",
  formFactor: "desktop",
  primaryUsage: "daily_browsing",
  cpuBrand: "unknown",
  cpuModel: "",
  gpuBrand: "unknown",
  gpuModel: "",
  ramCapacity: "16gb",
  storageType: "nvme_ssd",
  storageFreeSpace: "sufficient_over_50gb",
  driverStatus: "unknown",
  windowsSettings: {
    startupApps: "not_checked",
    backgroundApps: "not_checked",
    powerPlan: "not_checked",
    storageSense: "not_checked",
    visualEffects: "not_checked",
    pendingWindowsUpdates: "not_checked",
  },
  maintenance: {
    usesTempCleaner: false,
    hasUnusedLargeApps: false,
    antivirusUsed: "defender",
    hasRecentBackups: false,
    recentErrorsReported: false,
  },
  experienceLevel: "intermediate",
  primaryGoal: "general_smoothness",
  budget: "free_only",
  hasWorkRestrictedSoftware: false,
};

type ViewState = "landing" | "quiz" | "transition" | "results";

export default function PcSetupWizard() {
  const [viewState, setViewState] = useState<ViewState>("landing");
  const [quizStep, setQuizStep] = useState<number>(1);
  const [answers, setAnswers] = useState<PcSetupAnswers>(DEFAULT_ANSWERS);
  const [tracking, setTracking] = useState<Record<string, ActionTrackingRecord>>({});
  const [evaluationResult, setEvaluationResult] = useState<DiagnosticEvaluationResult | null>(null);

  // Drawer de ayuda técnica
  const [activeHelpGuide, setActiveHelpGuide] = useState<QuestionHelpGuide | undefined>(undefined);
  const [isHelpOpen, setIsHelpOpen] = useState<boolean>(false);

  // Carga segura desde sessionStorage (solo en cliente)
  useEffect(() => {
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.answers) setAnswers(parsed.answers);
        if (parsed.tracking) setTracking(parsed.tracking);
        if (parsed.viewState && parsed.viewState !== "transition") {
          setViewState(parsed.viewState);
        }
        if (parsed.quizStep) setQuizStep(parsed.quizStep);
      }
    } catch {
      // Ignorar fallos de acceso a sessionStorage (modo privado estricto)
    }
  }, []);

  // Guardado local
  useEffect(() => {
    try {
      sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          answers,
          tracking,
          viewState,
          quizStep,
        })
      );
    } catch {
      // Ignorar fallos de cuota
    }
  }, [answers, tracking, viewState, quizStep]);

  // Recalcular informe cuando se entra en resultados o cambian respuestas
  useEffect(() => {
    if (viewState === "results" || viewState === "transition") {
      const res = evaluatePcSetup(answers);
      setEvaluationResult(res);
    }
  }, [viewState, answers]);

  const handleStartFromLanding = (alias: string) => {
    setAnswers((prev) => ({ ...prev, userAlias: alias }));
    setQuizStep(1);
    setViewState("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleReset = () => {
    if (
      window.confirm(
        "¿Deseas reiniciar el cuestionario? Se borrarán las respuestas guardadas en este navegador."
      )
    ) {
      try {
        sessionStorage.removeItem(STORAGE_KEY);
      } catch {}
      setAnswers(DEFAULT_ANSWERS);
      setTracking({});
      setEvaluationResult(null);
      setQuizStep(1);
      setViewState("landing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleUpdateTracking = (
    id: string,
    status: ActionTrackingStatus,
    userNote?: string
  ) => {
    setTracking((prev) => ({
      ...prev,
      [id]: {
        status,
        userNote,
        markedAt: new Date().toISOString(),
      },
    }));
  };

  const openHelp = (guideKey: string) => {
    setActiveHelpGuide(HELP_GUIDES[guideKey]);
    setIsHelpOpen(true);
  };

  // Resumen del perfil en curso para la barra inferior
  const getProfileSnapshot = () => {
    const parts: string[] = [];
    if (answers.os) {
      parts.push(answers.os === "win11" ? "Windows 11" : answers.os === "win10" ? "Windows 10" : answers.os);
    }
    if (answers.formFactor && answers.formFactor !== "unknown") {
      parts.push(answers.formFactor === "laptop" ? "Portátil" : "Sobremesa");
    }
    if (answers.gpuBrand && answers.gpuBrand !== "unknown") {
      parts.push(answers.gpuBrand.toUpperCase());
    }
    if (answers.ramCapacity && answers.ramCapacity !== "unknown") {
      parts.push(answers.ramCapacity.replace("_or_less", "").replace("_or_more", "+"));
    }
    return parts.join(" • ");
  };

  // NAVEGACIÓN ENTRE PREGUNTAS
  const TOTAL_QUIZ_STEPS = 9;

  const handleNextStep = () => {
    if (quizStep < TOTAL_QUIZ_STEPS) {
      setQuizStep(quizStep + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Fin del cuestionario -> Transición
      setViewState("transition");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handlePrevStep = () => {
    if (quizStep > 1) {
      setQuizStep(quizStep - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setViewState("landing");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // =========================================================================
  // RENDER CONDICIONAL SEGÚN ESTADO
  // =========================================================================

  if (viewState === "landing") {
    return (
      <LandingHero
        initialAlias={answers.userAlias}
        onStart={handleStartFromLanding}
      />
    );
  }

  if (viewState === "transition") {
    return (
      <TransitionScreen
        userAlias={answers.userAlias}
        onComplete={() => {
          setViewState("results");
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
      />
    );
  }

  if (viewState === "results") {
    const res = evaluationResult || evaluatePcSetup(answers);
    return (
      <ResultsReport
        userAlias={answers.userAlias}
        result={res}
        tracking={tracking}
        onUpdateTracking={handleUpdateTracking}
        onModifyAnswers={() => {
          setViewState("quiz");
          setQuizStep(1);
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        onReset={handleReset}
      />
    );
  }

  // CUESTIONARIO PASO A PASO (viewState === "quiz")
  return (
    <>
      <HowToCheckDrawer
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        guide={activeHelpGuide}
      />

      {/* PASO 1: SISTEMA OPERATIVO */}
      {quizStep === 1 && (
        <QuestionStep<OperatingSystem>
          stepNumber={1}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="SISTEMA OPERATIVO // ENTORNO"
          title="¿Qué sistema operativo utiliza tu equipo principal?"
          subtitle="Cada sistema requiere recomendaciones específicas. Si utilizas Windows 10, evaluaremos su compatibilidad tras el fin de su soporte general en octubre de 2025."
          options={OS_OPTIONS}
          selectedValue={answers.os}
          onSelect={(val) => setAnswers({ ...answers, os: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.os)}
          profileSnapshot={getProfileSnapshot()}
          helpGuide={HELP_GUIDES.os_check}
          onOpenHelp={() => openHelp("os_check")}
          onReset={handleReset}
        />
      )}

      {/* PASO 2: TIPO DE EQUIPO */}
      {quizStep === 2 && (
        <QuestionStep<DeviceFormFactor>
          stepNumber={2}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="CHASIS // TÉRMICAS Y ENERGÍA"
          title="¿Qué tipo de ordenador estás analizando?"
          subtitle="Un portátil tiene limitaciones térmicas y de batería que no existen en una torre de sobremesa. Esto nos permite descartar ajustes que calienten tu equipo sin motivo."
          options={FORM_FACTOR_OPTIONS}
          selectedValue={answers.formFactor}
          onSelect={(val) => setAnswers({ ...answers, formFactor: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.formFactor)}
          profileSnapshot={getProfileSnapshot()}
          onReset={handleReset}
        />
      )}

      {/* PASO 3: USO PRINCIPAL */}
      {quizStep === 3 && (
        <QuestionStep<PrimaryUsage>
          stepNumber={3}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="PERFIL DE CARGA // PRIORIDAD"
          title="¿Cuál es el uso principal al que destinas este equipo?"
          subtitle="Adaptaremos las sugerencias para no recomendar desactivaciones de servicios o funciones que tus programas habituales necesiten."
          options={USAGE_OPTIONS}
          selectedValue={answers.primaryUsage}
          onSelect={(val) => setAnswers({ ...answers, primaryUsage: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.primaryUsage)}
          profileSnapshot={getProfileSnapshot()}
          onReset={handleReset}
        />
      )}

      {/* PASO 4: HARDWARE CLAVE (GPU) */}
      {quizStep === 4 && (
        <QuestionStep<GpuBrand>
          stepNumber={4}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="GRÁFICOS // CONTROLADORES"
          title="¿Qué tarjeta gráfica tiene tu ordenador?"
          subtitle="Identificar si tienes una gráfica dedicada (NVIDIA o AMD) o gráficos integrados nos permite orientar las comprobaciones de controladores y latencia."
          options={GPU_OPTIONS}
          selectedValue={answers.gpuBrand}
          onSelect={(val) => setAnswers({ ...answers, gpuBrand: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.gpuBrand)}
          profileSnapshot={getProfileSnapshot()}
          helpGuide={HELP_GUIDES.hardware_check}
          onOpenHelp={() => openHelp("hardware_check")}
          onReset={handleReset}
          additionalContent={
            (answers.gpuBrand === "nvidia" || answers.gpuBrand === "amd") ? (
              <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
                <label
                  htmlFor="gpu-model-input"
                  className="block font-headline font-bold text-xs text-primary mb-1"
                >
                  Modelo exacto de tarjeta gráfica (opcional si lo conoces):
                </label>
                <input
                  id="gpu-model-input"
                  type="text"
                  value={answers.gpuModel || ""}
                  onChange={(e) => setAnswers({ ...answers, gpuModel: e.target.value })}
                  placeholder="Ej. RTX 3060, GTX 1660 Super, RX 6700 XT..."
                  className="w-full text-xs font-body p-2.5 rounded-lg border border-border-hairline bg-surface-canvas text-primary focus:outline-hidden focus:ring-1 focus:ring-secondary"
                />
              </div>
            ) : undefined
          }
        />
      )}

      {/* PASO 5: MEMORIA RAM Y ALMACENAMIENTO */}
      {quizStep === 5 && (
        <QuestionStep<StorageType>
          stepNumber={5}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="ALMACENAMIENTO Y RAM // BUS"
          title="¿Qué tipo de disco principal y cuánta memoria RAM tienes?"
          subtitle="Tener Windows en un disco mecánico HDD es la causa número uno de lentitud. Por su parte, la RAM determina la capacidad multitarea."
          options={STORAGE_OPTIONS}
          selectedValue={answers.storageType}
          onSelect={(val) => setAnswers({ ...answers, storageType: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.storageType)}
          profileSnapshot={getProfileSnapshot()}
          helpGuide={HELP_GUIDES.hardware_check}
          onOpenHelp={() => openHelp("hardware_check")}
          onReset={handleReset}
          additionalContent={
            <div className="space-y-4">
              {/* Selector de Memoria RAM */}
              <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
                <span className="font-headline font-bold text-xs text-primary uppercase block mb-2">
                  Cantidad de memoria RAM instalada:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {RAM_OPTIONS.map((r) => (
                    <button
                      key={r.value}
                      type="button"
                      onClick={() => setAnswers({ ...answers, ramCapacity: r.value })}
                      className={`p-2.5 rounded-lg border text-left text-xs font-headline font-bold transition-all ${
                        answers.ramCapacity === r.value
                          ? "bg-secondary-container text-on-secondary-container border-secondary ring-1 ring-secondary"
                          : "bg-surface-canvas text-primary border-border-hairline hover:bg-surface-subtle"
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Selector de espacio libre en disco C: */}
              <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
                <span className="font-headline font-bold text-xs text-primary uppercase block mb-2">
                  Espacio libre aproximado en el disco de Windows (C:):
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {STORAGE_FREE_SPACE_OPTIONS.map((sp) => (
                    <button
                      key={sp.value}
                      type="button"
                      onClick={() => setAnswers({ ...answers, storageFreeSpace: sp.value })}
                      className={`p-2.5 rounded-lg border text-left text-xs font-body transition-all ${
                        answers.storageFreeSpace === sp.value
                          ? "bg-[#EFF4FF] border-secondary text-primary font-bold ring-1 ring-secondary"
                          : "bg-surface-canvas text-on-surface-variant border-border-hairline hover:bg-surface-subtle"
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          }
        />
      )}

      {/* PASO 6: CONTROLADORES Y FABRICANTE */}
      {quizStep === 6 && (
        <QuestionStep<DriverStatus>
          stepNumber={6}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="CONTROLADORES // SOFTWARE OFICIAL"
          title="¿Cómo actualizas los controladores de tu equipo?"
          subtitle="Desaconsejamos rotundamente aplicaciones de terceros de 'actualización automática'. Te enseñaremos a comprobar el estado oficial sin riesgos."
          options={DRIVER_OPTIONS}
          selectedValue={answers.driverStatus}
          onSelect={(val) => setAnswers({ ...answers, driverStatus: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.driverStatus)}
          profileSnapshot={getProfileSnapshot()}
          onReset={handleReset}
        />
      )}

      {/* PASO 7: CONFIGURACIÓN DE INICIO Y WINDOWS */}
      {quizStep === 7 && (
        <QuestionStep<"reviewed" | "not_reviewed" | "unknown">
          stepNumber={7}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="WINDOWS // PROCESOS DE INICIO"
          title="¿Has revisado las aplicaciones que se inician con Windows?"
          subtitle="Programas de mensajería, tiendas de juegos y suites de terceros suelen activarse en segundo plano al encender el PC, ralentizando el arranque."
          options={[
            {
              value: "reviewed",
              label: "Sí, las tengo revisadas y desactivadas las innecesarias",
              badge: "Auditado",
              badgeColor: "emerald",
              description: "Sé qué programas arrancan y mantengo solo lo imprescindible.",
              icon: "task_alt",
            },
            {
              value: "not_reviewed",
              label: "No las he revisado nunca o hace mucho tiempo",
              badge: "Mejora prioritaria",
              badgeColor: "amber",
              description: "Es probable que haya aplicaciones accesorias consumiendo RAM en segundo plano.",
              icon: "pending_actions",
            },
            {
              value: "unknown",
              label: "No sé cómo comprobar las aplicaciones de inicio",
              badge: "Te lo enseñamos",
              badgeColor: "subtle",
              description: "Te explicaremos cómo auditarlo con Ctrl + Shift + Esc sin instalar nada.",
              icon: "help_outline",
              isUnknownOption: true,
            },
          ]}
          selectedValue={
            answers.windowsSettings.startupApps === "enabled"
              ? "reviewed"
              : answers.windowsSettings.startupApps === "disabled" || answers.windowsSettings.startupApps === "not_checked"
              ? "not_reviewed"
              : "unknown"
          }
          onSelect={(val) => {
            setAnswers({
              ...answers,
              windowsSettings: {
                ...answers.windowsSettings,
                startupApps: val === "reviewed" ? "enabled" : val === "not_reviewed" ? "not_checked" : "unknown",
              },
            });
          }}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={true}
          profileSnapshot={getProfileSnapshot()}
          helpGuide={HELP_GUIDES.startup_check}
          onOpenHelp={() => openHelp("startup_check")}
          onReset={handleReset}
        />
      )}

      {/* PASO 8: EXPERIENCIA Y SEGURIDAD */}
      {quizStep === 8 && (
        <QuestionStep<ExperienceLevel>
          stepNumber={8}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="NIVEL TÉCNICO // SEGURIDAD"
          title="¿Cuál es tu nivel de experiencia configurando tu PC?"
          subtitle="Adaptaremos el vocabulario y el nivel de detalle de cada paso. No te propondremos comprobaciones avanzadas si prefieres instrucciones visuales y sencillas."
          options={EXPERIENCE_OPTIONS}
          selectedValue={answers.experienceLevel}
          onSelect={(val) => setAnswers({ ...answers, experienceLevel: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.experienceLevel)}
          profileSnapshot={getProfileSnapshot()}
          onReset={handleReset}
          additionalContent={
            <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
              <label className="flex items-start gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={answers.hasWorkRestrictedSoftware}
                  onChange={(e) =>
                    setAnswers({ ...answers, hasWorkRestrictedSoftware: e.target.checked })
                  }
                  className="w-4 h-4 rounded text-secondary focus:ring-secondary mt-0.5"
                />
                <div className="text-xs text-on-surface-variant">
                  <strong className="text-primary font-bold block mb-0.5">
                    Utilizo este equipo para trabajar o dependo de aplicaciones corporativas/críticas
                  </strong>
                  <span>
                    Marca esta casilla para que el plan filtre cualquier ajuste que pueda requerir permisos de administrador o alterar directivas de red.
                  </span>
                </div>
              </label>
            </div>
          }
        />
      )}

      {/* PASO 9: OBJETIVO PRINCIPAL Y PRESUPUESTO */}
      {quizStep === 9 && (
        <QuestionStep<PrimaryGoal>
          stepNumber={9}
          totalSteps={TOTAL_QUIZ_STEPS}
          categoryTag="OBJETIVO FINAL // PRIORIZACIÓN"
          title="¿Qué deseas conseguir principalmente con esta puesta a punto?"
          subtitle="Tu respuesta definirá qué comprobaciones situamos en lo más alto de tu plan de acción."
          options={GOAL_OPTIONS}
          selectedValue={answers.primaryGoal}
          onSelect={(val) => setAnswers({ ...answers, primaryGoal: val })}
          onNext={handleNextStep}
          onPrev={handlePrevStep}
          canGoPrev={true}
          isNextEnabled={Boolean(answers.primaryGoal)}
          profileSnapshot={getProfileSnapshot()}
          onReset={handleReset}
          additionalContent={
            <div className="p-4 rounded-xl bg-surface-subtle border border-border-hairline">
              <span className="font-headline font-bold text-xs text-primary uppercase block mb-2">
                Preferencia de presupuesto para posibles mejoras de componentes:
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {BUDGET_OPTIONS.map((b) => (
                  <button
                    key={b.value}
                    type="button"
                    onClick={() => setAnswers({ ...answers, budget: b.value })}
                    className={`p-2.5 rounded-lg border text-left text-xs font-body transition-all ${
                      answers.budget === b.value
                        ? "bg-[#EFF4FF] border-secondary text-primary font-bold ring-1 ring-secondary"
                        : "bg-surface-canvas text-on-surface-variant border-border-hairline hover:bg-surface-subtle"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-headline font-bold">{b.label}</span>
                      {b.badge && (
                        <span className="font-mono text-[10px] bg-secondary-container text-on-secondary-container px-1.5 py-0.5 rounded font-bold">
                          {b.badge}
                        </span>
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          }
        />
      )}
    </>
  );
}
