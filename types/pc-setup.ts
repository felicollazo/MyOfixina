/**
 * Tipos de datos para MyOfixina PC Setup
 * Experiencia interactiva de diagnóstico personalizado de hardware y software.
 */

export type OperatingSystem =
  | "win11"
  | "win10"
  | "win_unsure"
  | "linux"
  | "macos"
  | "other_unknown";

export type DeviceFormFactor =
  | "desktop"
  | "laptop"
  | "compact_sff"
  | "all_in_one"
  | "unknown";

export type PrimaryUsage =
  | "daily_browsing"
  | "study_work"
  | "gaming"
  | "content_creation"
  | "programming_tech"
  | "mixed";

export type CpuBrand = "intel" | "amd" | "apple" | "other" | "unknown";

export type GpuBrand =
  | "nvidia"
  | "amd"
  | "intel"
  | "integrated_only"
  | "other"
  | "unknown";

export type RamCapacity =
  | "4gb_or_less"
  | "8gb"
  | "16gb"
  | "32gb"
  | "64gb_or_more"
  | "unknown";

export type StorageType =
  | "nvme_ssd"
  | "sata_ssd"
  | "hdd_mechanical"
  | "mixed"
  | "unknown";

export type StorageFreeSpace =
  | "critical_under_15gb"
  | "tight_15_to_50gb"
  | "sufficient_over_50gb"
  | "unknown";

export type DriverStatus =
  | "official_app_active" // NVIDIA App / AMD Software / Intel DSA
  | "windows_update_only"
  | "no_additional_tools"
  | "unknown";

export type ExperienceLevel = "beginner" | "intermediate" | "advanced";

export type PrimaryGoal =
  | "general_smoothness"
  | "boot_speed"
  | "gaming_performance"
  | "temperatures_noise"
  | "free_disk_space"
  | "security_maintenance"
  | "general_audit";

export type BudgetPreference = "free_only" | "open_to_affordable_upgrades";

export type CheckboxState =
  | "enabled"
  | "disabled"
  | "not_checked"
  | "not_applicable"
  | "unknown";

export interface WindowsSettingsReview {
  startupApps: CheckboxState;
  backgroundApps: CheckboxState;
  powerPlan: CheckboxState;
  storageSense: CheckboxState;
  visualEffects: CheckboxState;
  pendingWindowsUpdates: CheckboxState;
}

export interface MaintenanceStatus {
  usesTempCleaner: boolean;
  hasUnusedLargeApps: boolean;
  antivirusUsed: "defender" | "third_party" | "none" | "unknown";
  hasRecentBackups: boolean;
  recentErrorsReported: boolean;
}

export interface AdvancedSettingsReview {
  reviewedServices: boolean;
  reviewedScheduledTasks: boolean;
  modifiedRegistryPreviously: boolean;
  willingToPerformBackupsBeforeChanges: boolean;
}

/**
 * Respuestas del usuario en el cuestionario
 */
export interface PcSetupAnswers {
  userAlias?: string;
  os: OperatingSystem;
  osEditionDetails?: string;
  formFactor: DeviceFormFactor;
  primaryUsage: PrimaryUsage;
  
  // Hardware
  cpuBrand: CpuBrand;
  cpuModel?: string;
  gpuBrand: GpuBrand;
  gpuModel?: string;
  ramCapacity: RamCapacity;
  storageType: StorageType;
  storageFreeSpace: StorageFreeSpace;
  
  // Software y controladores
  driverStatus: DriverStatus;
  driverToolUsed?: string;
  
  // Ajustes de Windows
  windowsSettings: WindowsSettingsReview;
  
  // Mantenimiento
  maintenance: MaintenanceStatus;
  
  // Nivel y preferencias
  experienceLevel: ExperienceLevel;
  primaryGoal: PrimaryGoal;
  budget: BudgetPreference;
  hasWorkRestrictedSoftware: boolean;
  workSoftwareDetails?: string;
  
  // Ajustes avanzados (solo si intermedio/avanzado)
  advanced?: AdvancedSettingsReview;
}

/**
 * Estados de seguimiento para cada recomendación
 */
export type ActionTrackingStatus =
  | "pending"
  | "completed"
  | "not_applicable"
  | "need_help";

export interface ActionTrackingRecord {
  status: ActionTrackingStatus;
  userNote?: string;
  markedAt?: string;
}

export type RecommendationPriority = "high" | "recommended" | "advanced";
export type RecommendationDifficulty = "Fácil" | "Media" | "Avanzada";
export type RecommendationRisk = "Nulo" | "Bajo" | "Moderado" | "Requiere precaución";

export interface InternalGuideReference {
  title: string;
  url: string;
  categoryLabel: string;
}

export interface OfficialSourceReference {
  name: string;
  url: string;
  note?: string;
}

export interface RecommendationStep {
  stepNumber: number;
  title: string;
  instruction: string;
  shortcut?: string;
  commandSnippet?: string;
}

export interface Recommendation {
  id: string;
  title: string;
  shortSummary: string;
  rationale: string;
  priority: RecommendationPriority;
  difficulty: RecommendationDifficulty;
  risk: RecommendationRisk;
  estimatedCost: string; // ej. "Gratuito (0 €)" o "Hardware opcional"
  
  // Condiciones y datos
  missingDataWarning?: string;
  conditionsDescription: string;
  
  // Pasos de ejecución
  steps: RecommendationStep[];
  howToCheck: string;
  howToRollback: string;
  
  // Enlaces
  internalGuide?: InternalGuideReference;
  officialSource?: OfficialSourceReference;
}

/**
 * Ficha de resumen técnico del equipo
 */
export interface HardwareProfileSummary {
  osLabel: string;
  formFactorLabel: string;
  usageLabel: string;
  cpuSummary: string;
  gpuSummary: string;
  ramSummary: string;
  storageSummary: string;
  experienceLabel: string;
  primaryGoalLabel: string;
  isWindows: boolean;
  isWin10: boolean;
  isWin11: boolean;
  hasUnknownKeyHardware: boolean;
}

/**
 * Aspecto favorable justificado
 */
export interface FavorableAspect {
  title: string;
  description: string;
  justification: string;
}

/**
 * Comprobación pendiente fundamentada
 */
export interface PendingVerification {
  title: string;
  whyItAppears: string;
  whatToVerify: string;
  decisionOutcome: string;
  shortcut?: string;
}

/**
 * Resultado completo del motor de diagnóstico
 */
export interface DiagnosticEvaluationResult {
  profile: HardwareProfileSummary;
  favorableAspects: FavorableAspect[];
  pendingVerifications: PendingVerification[];
  recommendations: Recommendation[];
  highPriorityRecommendations: Recommendation[];
  recommendedImprovements: Recommendation[];
  advancedOptions: Recommendation[];
  unknownDataPoints: string[];
  disclaimers: string[];
}
