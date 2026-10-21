import {
  PcSetupAnswers,
  DiagnosticEvaluationResult,
  HardwareProfileSummary,
  FavorableAspect,
  PendingVerification,
  Recommendation,
} from "@/types/pc-setup";
import { RECOMMENDATIONS_CATALOG } from "./recommendations";

/**
 * Motor determinista de diagnóstico de MyOfixina PC Setup.
 * Transforma respuestas explícitas en un perfil de hardware y un plan de acción justificado.
 */
export function evaluatePcSetup(answers: PcSetupAnswers): DiagnosticEvaluationResult {
  const isWindows =
    answers.os === "win11" ||
    answers.os === "win10" ||
    answers.os === "win_unsure";
  const isWin10 = answers.os === "win10";
  const isWin11 = answers.os === "win11";

  const unknownDataPoints: string[] = [];

  if (answers.os === "win_unsure" || answers.os === "other_unknown") {
    unknownDataPoints.push("Versión exacta del Sistema Operativo");
  }
  if (answers.formFactor === "unknown") {
    unknownDataPoints.push("Factor de forma (Portátil / Sobremesa)");
  }
  if (answers.cpuBrand === "unknown") {
    unknownDataPoints.push("Fabricante y modelo de Procesador (CPU)");
  }
  if (answers.gpuBrand === "unknown") {
    unknownDataPoints.push("Modelo de Tarjeta Gráfica (GPU)");
  }
  if (answers.ramCapacity === "unknown") {
    unknownDataPoints.push("Cantidad total de memoria RAM");
  }
  if (answers.storageType === "unknown") {
    unknownDataPoints.push("Tipo de disco principal (SSD vs HDD)");
  }
  if (answers.storageFreeSpace === "unknown") {
    unknownDataPoints.push("Espacio libre disponible en la unidad C:");
  }
  if (answers.driverStatus === "unknown") {
    unknownDataPoints.push("Estado y antigüedad de los controladores gráficos");
  }

  // 1. Ficha de resumen técnico
  const profile: HardwareProfileSummary = {
    osLabel: formatOsLabel(answers.os),
    formFactorLabel: formatFormFactorLabel(answers.formFactor),
    usageLabel: formatUsageLabel(answers.primaryUsage),
    cpuSummary: formatCpuSummary(answers.cpuBrand, answers.cpuModel),
    gpuSummary: formatGpuSummary(answers.gpuBrand, answers.gpuModel),
    ramSummary: formatRamSummary(answers.ramCapacity),
    storageSummary: formatStorageSummary(answers.storageType, answers.storageFreeSpace),
    experienceLabel: formatExperienceLabel(answers.experienceLevel),
    primaryGoalLabel: formatGoalLabel(answers.primaryGoal),
    isWindows,
    isWin10,
    isWin11,
    hasUnknownKeyHardware: unknownDataPoints.length >= 2,
  };

  // 2. Aspectos favorables justificados con las respuestas
  const favorableAspects: FavorableAspect[] = [];

  if (answers.storageType === "nvme_ssd" || answers.storageType === "sata_ssd") {
    favorableAspects.push({
      title: "Almacenamiento de estado sólido (SSD)",
      description: "Dispones de una unidad SSD para tu sistema operativo.",
      justification:
        "No sufres el cuello de botella físico de un disco mecánico giratorio tradicional. Tu tiempo de respuesta en lectura aleatoria es inferior a 0,1 ms.",
    });
  }

  if (answers.ramCapacity === "16gb" || answers.ramCapacity === "32gb" || answers.ramCapacity === "64gb_or_more") {
    favorableAspects.push({
      title: "Margen holgado de memoria RAM (16 GB o más)",
      description: "Tu equipo cuenta con memoria suficiente para multitarea y juegos modernos.",
      justification:
        "Windows no se ve forzado a paginar memoria masivamente hacia el disco en condiciones normales de uso.",
    });
  }

  if (answers.gpuBrand === "nvidia" || answers.gpuBrand === "amd") {
    favorableAspects.push({
      title: "Tarjeta gráfica dedicada identificada",
      description: `Dispones de un chip gráfico dedicado (${answers.gpuBrand === "nvidia" ? "NVIDIA" : "AMD"}).`,
      justification:
        "Tu equipo cuenta con memoria de vídeo propia (VRAM) y acceso directo a controladores oficiales optimizados para juegos y aceleración de hardware.",
    });
  }

  if (answers.os === "win11") {
    favorableAspects.push({
      title: "Sistema operativo moderno con ciclo de soporte activo",
      description: "Windows 11 recibe actualizaciones continuas de seguridad y mejoras de programación de hilos.",
      justification:
        "Admite las directivas de seguridad más recientes de Microsoft y optimizaciones para procesadores con arquitectura híbrida (núcleos P y E).",
    });
  }

  if (answers.windowsSettings.startupApps === "enabled") {
    favorableAspects.push({
      title: "Control previo sobre programas de inicio",
      description: "Has indicado haber revisado las aplicaciones que arrancan con el sistema.",
      justification:
        "Evitar que programas secundarios colapsen el inicio es una de las prácticas más efectivas para mantener el equipo ágil.",
    });
  }

  // 3. Comprobaciones pendientes fundamentadas
  const pendingVerifications: PendingVerification[] = [];

  if (answers.windowsSettings.startupApps !== "enabled" && isWindows) {
    pendingVerifications.push({
      title: "Revisar aplicaciones con impacto alto en el inicio",
      whyItAppears: "No has confirmado tener auditados los programas que arrancan con Windows.",
      whatToVerify:
        "Abre el Administrador de tareas (Ctrl+Shift+Esc), ve a 'Aplicaciones de inicio' y comprueba cuántas apps tienen impacto 'Alto' o 'Medio'.",
      decisionOutcome:
        "Si detectas programas de mensajería, tiendas de juegos o utilidades que no usas a diario, deshabilitarlos acelerará el arranque de inmediato.",
      shortcut: "Ctrl + Shift + Esc > Aplicaciones de inicio",
    });
  }

  if (answers.storageFreeSpace === "critical_under_15gb" || answers.storageFreeSpace === "unknown") {
    pendingVerifications.push({
      title: "Verificar espacio libre en el disco de Windows (C:)",
      whyItAppears:
        answers.storageFreeSpace === "critical_under_15gb"
          ? "Has declarado tener menos de 15 GB libres, lo que puede causar congelaciones del sistema."
          : "Desconoces el espacio disponible en tu disco principal.",
      whatToVerify:
        "Abre el Explorador de archivos (Win+E) y consulta los gigabytes libres en la unidad C:.",
      decisionOutcome:
        "Si tienes menos de 20 GB libres, conviene liberar archivos temporales con cleanmgr antes de que falle una actualización de Windows.",
      shortcut: "Win + E > Este equipo",
    });
  }

  if (isWin10) {
    pendingVerifications.push({
      title: "Auditar compatibilidad de Windows 10 frente a fin de soporte",
      whyItAppears:
        "Windows 10 alcanzó el final de su soporte general el 14 de octubre de 2025.",
      whatToVerify:
        "Comprobar con la herramienta oficial PC Health Check si el hardware admite Windows 11 o si te conviene valorar el programa de actualizaciones extendidas (ESU).",
      decisionOutcome:
        "Permite decidir si actualizar, mantenerte con soporte extendido o continuar con medidas reforzadas de seguridad.",
    });
  }

  if ((answers.gpuBrand === "nvidia" || answers.gpuBrand === "amd") && answers.driverStatus !== "official_app_active") {
    pendingVerifications.push({
      title: "Comprobar versión y fecha del controlador de vídeo",
      whyItAppears:
        "Tienes una tarjeta gráfica dedicada pero no utilizas la herramienta oficial del fabricante o desconoces su versión.",
      whatToVerify:
        "Consultar la fecha del controlador en el Administrador de dispositivos (Win+X > Adaptadores de pantalla).",
      decisionOutcome:
        "Si el controlador tiene más de 12 meses y juegas a títulos recientes, una instalación limpia resolverá incompatibilidades.",
      shortcut: "Win + X > Administrador de dispositivos",
    });
  }

  if (answers.formFactor === "laptop" || answers.primaryGoal === "temperatures_noise") {
    pendingVerifications.push({
      title: "Inspeccionar temperaturas bajo carga y salida de aire",
      whyItAppears:
        "Los portátiles acumulan polvo en los conductos de refrigeración, provocando pérdida de rendimiento térmico.",
      whatToVerify:
        "Comprobar si el equipo se calienta excesivamente en el teclado o si los ventiladores giran al 100% con tareas sencillas.",
      decisionOutcome:
        "Si hay sobrecalentamiento, elevar la base o realizar una limpieza física aportará más que cualquier truco de software.",
    });
  }

  // 4. Selección determinista de recomendaciones
  const selectedRecsMap = new Map<string, Recommendation>();

  const addRec = (id: string) => {
    const rec = RECOMMENDATIONS_CATALOG[id];
    if (rec && !selectedRecsMap.has(id)) {
      selectedRecsMap.set(id, rec);
    }
  };

  // Regla A: Inicio de Windows
  if (isWindows && answers.windowsSettings.startupApps !== "enabled") {
    addRec("audit-startup-apps");
  }

  // Regla B: Espacio en disco
  if (
    isWindows &&
    (answers.storageFreeSpace === "critical_under_15gb" ||
      answers.storageFreeSpace === "tight_15_to_50gb" ||
      answers.primaryGoal === "free_disk_space")
  ) {
    addRec("safe-storage-sense-cleanup");
  }

  // Regla C: Disco mecánico HDD
  if (answers.storageType === "hdd_mechanical") {
    addRec("hdd-to-ssd-migration-priority");
  }

  // Regla D: Windows 10
  if (isWin10) {
    addRec("win10-support-lifecycle-audit");
  }

  // Regla E: Controladores de GPU
  if (
    isWindows &&
    (answers.gpuBrand === "nvidia" || answers.gpuBrand === "amd") &&
    answers.driverStatus !== "official_app_active"
  ) {
    addRec("verify-gpu-drivers-clean");
  }

  // Regla F: Portátil o térmicas
  if (answers.formFactor === "laptop" || answers.primaryGoal === "temperatures_noise") {
    addRec("laptop-thermal-power-sanity");
  }

  // Regla G: RAM XMP (Solo sobremesa, 16GB+, objetivo juegos o auditoría)
  if (
    isWindows &&
    answers.formFactor === "desktop" &&
    (answers.ramCapacity === "16gb" || answers.ramCapacity === "32gb" || answers.ramCapacity === "64gb_or_more") &&
    (answers.primaryGoal === "gaming_performance" || answers.primaryGoal === "general_audit")
  ) {
    addRec("ram-frequency-xmp-check");
  }

  // Regla H: Efectos visuales para equipos justos
  if (
    isWindows &&
    (answers.ramCapacity === "4gb_or_less" ||
      answers.ramCapacity === "8gb" ||
      answers.gpuBrand === "integrated_only" ||
      answers.primaryGoal === "boot_speed")
  ) {
    addRec("visual-effects-lightweight-triage");
  }

  // Regla I: Punto de restauración si el usuario es intermedio/avanzado o busca auditoría profunda
  if (
    isWindows &&
    (answers.experienceLevel === "intermediate" || answers.experienceLevel === "advanced")
  ) {
    addRec("system-restore-point-creation");
  }

  // Regla J: Auditoría DPC para stuttering en juegos en usuarios avanzados
  if (
    isWindows &&
    answers.primaryGoal === "gaming_performance" &&
    answers.experienceLevel !== "beginner" &&
    !answers.hasWorkRestrictedSoftware
  ) {
    addRec("dpc-latency-background-audit");
  }

  // Si después de las reglas no hay suficientes recomendaciones, asegurar las fundamentales
  if (isWindows && !selectedRecsMap.has("audit-startup-apps")) {
    addRec("audit-startup-apps");
  }
  if (isWindows && !selectedRecsMap.has("safe-storage-sense-cleanup")) {
    addRec("safe-storage-sense-cleanup");
  }

  const allRecommendations = Array.from(selectedRecsMap.values());

  const highPriorityRecommendations = allRecommendations.filter(
    (r) => r.priority === "high"
  );
  const recommendedImprovements = allRecommendations.filter(
    (r) => r.priority === "recommended"
  );
  const advancedOptions = allRecommendations.filter(
    (r) => r.priority === "advanced"
  );

  // 5. Advertencias de transparencia técnica y rigor
  const disclaimers: string[] = [
    "Diagnóstico generado 100% en el navegador a partir de tus respuestas declaradas. No se ha realizado ningún escaneo físico de hardware ni acceso a tus archivos personales.",
    "No se calculan porcentajes de salud, compatibilidad o mejora: cada recomendación está respaldada por una causa técnica comprobable.",
    "Principio de reversibilidad de MyOfixina: antes de realizar cualquier cambio, consulta el apartado de cómo comprobar el resultado y cómo revertirlo.",
  ];

  if (answers.hasWorkRestrictedSoftware) {
    disclaimers.push(
      "Has indicado utilizar software de trabajo o restricciones corporativas. No apliques modificaciones de servicios ni controladores no aprobados por el administrador de tu organización."
    );
  }

  return {
    profile,
    favorableAspects,
    pendingVerifications,
    recommendations: allRecommendations,
    highPriorityRecommendations,
    recommendedImprovements,
    advancedOptions,
    unknownDataPoints,
    disclaimers,
  };
}

// =========================================================================
// FUNCIONES AUXILIARES DE FORMATEO EDITORIAL
// =========================================================================

function formatOsLabel(os: PcSetupAnswers["os"]): string {
  switch (os) {
    case "win11":
      return "Windows 11";
    case "win10":
      return "Windows 10 (Soporte general finalizado en Oct 2025)";
    case "win_unsure":
      return "Windows 10 u 11 (Pendiente de confirmación)";
    case "linux":
      return "Distribución Linux";
    case "macos":
      return "macOS (Apple)";
    default:
      return "Sistema no identificado";
  }
}

function formatFormFactorLabel(form: PcSetupAnswers["formFactor"]): string {
  switch (form) {
    case "desktop":
      return "Sobremesa (Torre)";
    case "laptop":
      return "Portátil / Laptop";
    case "compact_sff":
      return "Equipo compacto (Mini PC / SFF)";
    case "all_in_one":
      return "Todo en Uno (All-in-One)";
    default:
      return "Factor de forma no especificado";
  }
}

function formatUsageLabel(usage: PcSetupAnswers["primaryUsage"]): string {
  switch (usage) {
    case "daily_browsing":
      return "Cotidiano y navegación";
    case "study_work":
      return "Estudio o trabajo";
    case "gaming":
      return "Juegos (Gaming)";
    case "content_creation":
      return "Creación de contenido / Render";
    case "programming_tech":
      return "Programación y trabajo técnico";
    case "mixed":
      return "Uso mixto equilibrado";
    default:
      return "Uso general";
  }
}

function formatCpuSummary(brand: PcSetupAnswers["cpuBrand"], model?: string): string {
  if (model && model.trim().length > 0) return model.trim();
  switch (brand) {
    case "intel":
      return "Intel Core (Modelo sin especificar)";
    case "amd":
      return "AMD Ryzen (Modelo sin especificar)";
    case "apple":
      return "Apple Silicon";
    default:
      return "Procesador no especificado";
  }
}

function formatGpuSummary(brand: PcSetupAnswers["gpuBrand"], model?: string): string {
  if (model && model.trim().length > 0) return model.trim();
  switch (brand) {
    case "nvidia":
      return "NVIDIA GeForce (Dedicada)";
    case "amd":
      return "AMD Radeon (Dedicada)";
    case "intel":
      return "Intel Arc (Dedicada)";
    case "integrated_only":
      return "Gráficos integrados (Sin tarjeta dedicada)";
    default:
      return "Tarjeta gráfica desconocida";
  }
}

function formatRamSummary(ram: PcSetupAnswers["ramCapacity"]): string {
  switch (ram) {
    case "4gb_or_less":
      return "4 GB o menos (Límite crítico)";
    case "8gb":
      return "8 GB";
    case "16gb":
      return "16 GB (Estándar recomendado)";
    case "32gb":
      return "32 GB (Óptimo)";
    case "64gb_or_more":
      return "64 GB o más";
    default:
      return "RAM no especificada";
  }
}

function formatStorageSummary(
  type: PcSetupAnswers["storageType"],
  freeSpace: PcSetupAnswers["storageFreeSpace"]
): string {
  let typeStr = "Almacenamiento no especificado";
  switch (type) {
    case "nvme_ssd":
      typeStr = "SSD NVMe M.2";
      break;
    case "sata_ssd":
      typeStr = "SSD SATA 2.5\"";
      break;
    case "hdd_mechanical":
      typeStr = "Disco mecánico HDD";
      break;
    case "mixed":
      typeStr = "Configuración mixta (SSD + HDD)";
      break;
  }

  let spaceStr = "";
  switch (freeSpace) {
    case "critical_under_15gb":
      spaceStr = " (<15 GB libres: Crítico)";
      break;
    case "tight_15_to_50gb":
      spaceStr = " (15-50 GB libres: Ajustado)";
      break;
    case "sufficient_over_50gb":
      spaceStr = " (>50 GB libres: Holgado)";
      break;
  }

  return `${typeStr}${spaceStr}`;
}

function formatExperienceLabel(exp: PcSetupAnswers["experienceLevel"]): string {
  switch (exp) {
    case "beginner":
      return "Principiante (Instrucciones sencillas)";
    case "intermediate":
      return "Intermedio";
    case "advanced":
      return "Avanzado";
    default:
      return "Intermedio";
  }
}

function formatGoalLabel(goal: PcSetupAnswers["primaryGoal"]): string {
  switch (goal) {
    case "general_smoothness":
      return "Mejorar fluidez general";
    case "boot_speed":
      return "Reducir tiempo de arranque";
    case "gaming_performance":
      return "Estabilidad en juegos y menor latencia";
    case "temperatures_noise":
      return "Reducir temperaturas y ruido";
    case "free_disk_space":
      return "Liberar espacio en disco";
    case "security_maintenance":
      return "Seguridad y mantenimiento";
    case "general_audit":
      return "Auditoría general y puesta a punto";
    default:
      return "Optimización general";
  }
}
