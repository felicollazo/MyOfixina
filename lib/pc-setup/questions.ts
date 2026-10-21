import {
  OperatingSystem,
  DeviceFormFactor,
  PrimaryUsage,
  CpuBrand,
  GpuBrand,
  RamCapacity,
  StorageType,
  StorageFreeSpace,
  DriverStatus,
  ExperienceLevel,
  PrimaryGoal,
  BudgetPreference,
  CheckboxState,
} from "@/types/pc-setup";

export interface OptionCard<T> {
  value: T;
  label: string;
  badge?: string;
  badgeColor?: "emerald" | "amber" | "navy" | "subtle";
  description?: string;
  icon?: string;
  isUnknownOption?: boolean;
}

export interface QuestionHelpGuide {
  title: string;
  summary: string;
  steps: string[];
  shortcut?: string;
  commandSnippet?: string;
}

export interface StepQuestionDefinition {
  id: string;
  stepNumber: number;
  totalSteps: number;
  categoryTag: string;
  telemetryId: string;
  title: string;
  subtitle: string;
  help?: QuestionHelpGuide;
}

/**
 * Catálogo de opciones para el Cuestionario
 */

export const OS_OPTIONS: OptionCard<OperatingSystem>[] = [
  {
    value: "win11",
    label: "Windows 11",
    badge: "Versión actual",
    badgeColor: "emerald",
    description: "Equipos modernos compatibles con TPM 2.0 y procesadores recientes.",
    icon: "laptop_windows",
  },
  {
    value: "win10",
    label: "Windows 10",
    badge: "Soporte general finalizado (Oct 2025)",
    badgeColor: "amber",
    description: "Muy extendido y estable. Requiere evaluar alternativas de seguridad o compatibilidad.",
    icon: "desktop_windows",
  },
  {
    value: "win_unsure",
    label: "Windows 10 u 11 (no estoy seguro)",
    badge: "Comprobaremos en el plan",
    badgeColor: "subtle",
    description: "Te indicaremos cómo verificar la versión exacta con el atajo Win + R (winver).",
    icon: "help_outline",
    isUnknownOption: true,
  },
  {
    value: "linux",
    label: "Distribución Linux",
    badge: "Entorno no Windows",
    badgeColor: "navy",
    description: "Ubuntu, Fedora, Debian, Arch u otra. Las recomendaciones excluirán ajustes de Registro de Windows.",
    icon: "terminal",
  },
  {
    value: "macos",
    label: "macOS (Apple Mac)",
    badge: "Entorno Apple",
    badgeColor: "navy",
    description: "MacBook, Mac Mini, iMac o Mac Studio.",
    icon: "devices",
  },
  {
    value: "other_unknown",
    label: "Otro / Desconocido",
    badge: "Sin identificar",
    badgeColor: "subtle",
    description: "Te ayudaremos a identificar el sistema en las primeras comprobaciones.",
    icon: "device_unknown",
    isUnknownOption: true,
  },
];

export const FORM_FACTOR_OPTIONS: OptionCard<DeviceFormFactor>[] = [
  {
    value: "desktop",
    label: "Ordenador de sobremesa (Torre estándar)",
    badge: "Torre / ATX",
    badgeColor: "subtle",
    description: "Mayor refrigeración y capacidad de ampliación de componentes.",
    icon: "desktop_windows",
  },
  {
    value: "laptop",
    label: "Portátil / Laptop",
    badge: "Batería y térmicas",
    badgeColor: "amber",
    description: "Requiere prestar especial atención a temperaturas, batería y curvas de energía del fabricante.",
    icon: "laptop",
  },
  {
    value: "compact_sff",
    label: "Equipo compacto (Mini PC / SFF)",
    badge: "Espacio reducido",
    badgeColor: "subtle",
    description: "Flujo de aire más limitado; conviene vigilar la acumulación de polvo.",
    icon: "memory",
  },
  {
    value: "all_in_one",
    label: "Todo en Uno (All-in-One)",
    badge: "Pantalla integrada",
    badgeColor: "subtle",
    description: "Componentes habitualmente similares a los de un portátil dentro de la pantalla.",
    icon: "tv",
  },
  {
    value: "unknown",
    label: "No estoy seguro",
    isUnknownOption: true,
    description: "Asumiremos un enfoque seguro de bajo consumo.",
    icon: "help_outline",
  },
];

export const USAGE_OPTIONS: OptionCard<PrimaryUsage>[] = [
  {
    value: "daily_browsing",
    label: "Uso cotidiano y navegación",
    description: "Web, correo, vídeos, compras y tareas ofimáticas ligeras.",
    icon: "public",
  },
  {
    value: "study_work",
    label: "Estudio o trabajo ofimático",
    description: "Documentos, videollamadas, hojas de cálculo y programas de empresa.",
    icon: "work_outline",
  },
  {
    value: "gaming",
    label: "Juegos (Gaming)",
    badge: "Latencia y GPU",
    badgeColor: "emerald",
    description: "Prioridad en estabilidad de fotogramas, temperaturas y controladores gráficos limpios.",
    icon: "sports_esports",
  },
  {
    value: "content_creation",
    label: "Edición de vídeo, fotografía o diseño 3D",
    badge: "Carga pesada",
    badgeColor: "navy",
    description: "Premiere, Photoshop, DaVinci, Blender u otros flujos de renderizado continuo.",
    icon: "movie_creation",
  },
  {
    value: "programming_tech",
    label: "Programación o trabajo técnico",
    description: "Entornos de desarrollo, virtualización, contenedores y compilación.",
    icon: "code",
  },
  {
    value: "mixed",
    label: "Uso mixto equilibrado",
    description: "Un poco de todo según el día.",
    icon: "dashboard",
  },
];

export const GPU_OPTIONS: OptionCard<GpuBrand>[] = [
  {
    value: "nvidia",
    label: "NVIDIA GeForce (RTX o GTX)",
    badge: "Dedicada",
    badgeColor: "emerald",
    description: "GeForce RTX serie 20/30/40/50 o GTX serie 10/16.",
    icon: "videogame_asset",
  },
  {
    value: "amd",
    label: "AMD Radeon (RX Series)",
    badge: "Dedicada",
    badgeColor: "emerald",
    description: "Radeon RX 5000/6000/7000 o series anteriores.",
    icon: "speed",
  },
  {
    value: "intel",
    label: "Intel Arc o Gráficos dedicados Intel",
    badge: "Dedicada Intel",
    badgeColor: "navy",
    description: "Tarjetas dedicadas Intel Arc serie A o B.",
    icon: "memory",
  },
  {
    value: "integrated_only",
    label: "Solo gráficos integrados (Intel UHD / Iris o AMD Radeon Vega integrada)",
    badge: "Sin gráfica dedicada",
    badgeColor: "subtle",
    description: "El procesador asume las funciones de pantalla y comparte la memoria RAM del sistema.",
    icon: "developer_board",
  },
  {
    value: "other",
    label: "Otro fabricante",
    description: "Apple Silicon, adaptadores externos u otros chips.",
    icon: "dns",
  },
  {
    value: "unknown",
    label: "No sé qué tarjeta gráfica tengo",
    badge: "Fácil de averiguar",
    badgeColor: "subtle",
    description: "Te explicaremos cómo verlo en el Administrador de tareas en 5 segundos.",
    icon: "help_outline",
    isUnknownOption: true,
  },
];

export const RAM_OPTIONS: OptionCard<RamCapacity>[] = [
  {
    value: "4gb_or_less",
    label: "4 GB o menos",
    badge: "Muy justa para Windows actual",
    badgeColor: "amber",
    description: "Requiere cuidar al máximo los programas en segundo plano y las pestañas abiertas.",
  },
  {
    value: "8gb",
    label: "8 GB",
    badge: "Estándar básico",
    badgeColor: "subtle",
    description: "Suficiente para navegación y ofimática; puede saturarse con juegos modernos o multitarea intensa.",
  },
  {
    value: "16gb",
    label: "16 GB",
    badge: "Equilibrado",
    badgeColor: "emerald",
    description: "Capacidad recomendada para la gran mayoría de usuarios de Windows 10 y 11.",
  },
  {
    value: "32gb",
    label: "32 GB",
    badge: "Holgado",
    badgeColor: "emerald",
    description: "Óptimo para juegos exigentes, edición de vídeo pesada y desarrollo de software.",
  },
  {
    value: "64gb_or_more",
    label: "64 GB o más",
    badge: "Estación de trabajo",
    badgeColor: "navy",
    description: "Sobredimensionado para uso común; ideal para virtualización o render 3D complejo.",
  },
  {
    value: "unknown",
    label: "No conozco la cantidad de RAM",
    badge: "A comprobar",
    badgeColor: "subtle",
    isUnknownOption: true,
  },
];

export const STORAGE_OPTIONS: OptionCard<StorageType>[] = [
  {
    value: "nvme_ssd",
    label: "SSD NVMe M.2 (Tarjeta delgada sobre la placa)",
    badge: "Alta velocidad (PCIe)",
    badgeColor: "emerald",
    description: "Tiempos de carga casi instantáneos y excelente respuesta en multitarea.",
    icon: "bolt",
  },
  {
    value: "sata_ssd",
    label: "SSD SATA de 2,5 pulgadas",
    badge: "Sólido SATA",
    badgeColor: "emerald",
    description: "Mucho más rápido que un disco tradicional, ideal para revitalizar equipos.",
    icon: "storage",
  },
  {
    value: "hdd_mechanical",
    label: "Disco duro tradicional mecánico (HDD)",
    badge: "Cuello de botella habitual",
    badgeColor: "amber",
    description: "Disco giratorio. Si Windows está instalado aquí, es la causa más común de lentitud general.",
    icon: "album",
  },
  {
    value: "mixed",
    label: "Combinación (SSD para Windows + HDD para datos/juegos)",
    badge: "Híbrido habitual",
    badgeColor: "subtle",
    description: "Configuración equilibrada para tener arranque ágil y mucho almacenamiento.",
    icon: "layers",
  },
  {
    value: "unknown",
    label: "No sé qué tipo de disco tengo",
    badge: "A comprobar",
    badgeColor: "subtle",
    description: "Te ayudaremos a comprobarlo desde el Administrador de tareas o Información del sistema.",
    icon: "help_outline",
    isUnknownOption: true,
  },
];

export const STORAGE_FREE_SPACE_OPTIONS: OptionCard<StorageFreeSpace>[] = [
  {
    value: "critical_under_15gb",
    label: "Menos de 15 GB libres en el disco de Windows (C:)",
    badge: "Espacio crítico",
    badgeColor: "amber",
    description: "Windows necesita espacio para actualizaciones y memoria virtual; puede ralentizarse.",
  },
  {
    value: "tight_15_to_50gb",
    label: "Entre 15 GB y 50 GB libres",
    badge: "Espacio ajustado",
    badgeColor: "subtle",
    description: "Suficiente para el día a día, pero conviene no descuidar descargas y juegos pesados.",
  },
  {
    value: "sufficient_over_50gb",
    label: "Más de 50 GB libres",
    badge: "Margen holgado",
    badgeColor: "emerald",
    description: "Margen suficiente para archivos temporales, actualizaciones y caché.",
  },
  {
    value: "unknown",
    label: "No lo he mirado recientemente",
    isUnknownOption: true,
  },
];

export const DRIVER_OPTIONS: OptionCard<DriverStatus>[] = [
  {
    value: "official_app_active",
    label: "Utilizo la aplicación oficial (NVIDIA App, AMD Adrenalin o Intel DSA)",
    badge: "Controladores directos",
    badgeColor: "emerald",
    description: "Controladores actualizados directamente desde el fabricante de la tarjeta gráfica.",
    icon: "check_circle",
  },
  {
    value: "windows_update_only",
    label: "Solo los que instala Windows Update automáticamente",
    badge: "Genéricos / Básicos",
    badgeColor: "subtle",
    description: "Windows mantiene controladores estables, pero a veces con versiones más antiguas.",
    icon: "update",
  },
  {
    value: "no_additional_tools",
    label: "No utilizo herramientas adicionales ni sé si están al día",
    description: "Sin utilidades de fabricante activas.",
    icon: "remove_circle_outline",
  },
  {
    value: "unknown",
    label: "No sé qué controladores tengo instalados",
    badge: "Comprobación recomendada",
    badgeColor: "subtle",
    description: "Te indicaremos cómo verificar la fecha del controlador antes de cambiar nada.",
    icon: "help_outline",
    isUnknownOption: true,
  },
];

export const CHECKBOX_STATE_LABELS: Record<CheckboxState, { label: string; badgeColor: string }> = {
  enabled: { label: "Lo tengo activado / revisado", badgeColor: "emerald" },
  disabled: { label: "Lo tengo desactivado", badgeColor: "subtle" },
  not_checked: { label: "No lo he comprobado", badgeColor: "amber" },
  not_applicable: { label: "No se aplica a mi equipo", badgeColor: "subtle" },
  unknown: { label: "No sé qué significa", badgeColor: "subtle" },
};

export const EXPERIENCE_OPTIONS: OptionCard<ExperienceLevel>[] = [
  {
    value: "beginner",
    label: "Principiante — Prefiero instrucciones muy sencillas",
    description: "Quiero comprobaciones visuales claras y no tener que usar comandos técnicos complejos.",
    icon: "sentiment_satisfied",
  },
  {
    value: "intermediate",
    label: "Intermedio — Me defiendo bien en la configuración de Windows",
    description: "Sé abrir el Administrador de tareas, ajustar inicio y seguir instrucciones paso a paso.",
    icon: "build",
  },
  {
    value: "advanced",
    label: "Avanzado — Tengo conocimientos de hardware y comandos",
    description: "Entiendo conceptos de BIOS/UEFI, curvas de energía, servicios y copias de seguridad previas.",
    icon: "terminal",
  },
];

export const GOAL_OPTIONS: OptionCard<PrimaryGoal>[] = [
  {
    value: "general_smoothness",
    label: "Mejorar la fluidez general del equipo",
    badge: "Uso diario",
    badgeColor: "emerald",
    description: "Que las ventanas abran rápido, el ratón no se congele y la multitarea responda sin tirones.",
    icon: "auto_mode",
  },
  {
    value: "boot_speed",
    label: "Reducir el tiempo de arranque de Windows",
    badge: "Inicio",
    badgeColor: "subtle",
    description: "Que el ordenador esté listo para usar en pocos segundos tras pulsar el botón de encendido.",
    icon: "power_settings_new",
  },
  {
    value: "gaming_performance",
    label: "Mejorar la estabilidad en juegos (evitar micro-tirones / stuttering)",
    badge: "Juegos",
    badgeColor: "emerald",
    description: "Controladores limpios, mitigación de procesos en segundo plano y revisión de frecuencias.",
    icon: "sports_esports",
  },
  {
    value: "temperatures_noise",
    label: "Reducir temperaturas y ruido de los ventiladores",
    badge: "Térmicas",
    badgeColor: "amber",
    description: "Diagnóstico térmico, curvas de ventilación y prevención de aceleraciones continuas.",
    icon: "thermostat",
  },
  {
    value: "free_disk_space",
    label: "Liberar espacio en disco de forma segura",
    badge: "Almacenamiento",
    badgeColor: "subtle",
    description: "Limpieza nativa de archivos temporales de actualizaciones y aplicaciones residuales.",
    icon: "cleaning_services",
  },
  {
    value: "security_maintenance",
    label: "Revisar seguridad y estado del mantenimiento",
    badge: "Seguridad",
    badgeColor: "navy",
    description: "Comprobar copias de seguridad, antivirus y parches sin instalar programas extraños.",
    icon: "shield",
  },
  {
    value: "general_audit",
    label: "Auditoría general y puesta a punto ordenada",
    badge: "Completo",
    badgeColor: "emerald",
    description: "Un plan paso a paso que cubra hardware, sistema operativo, inicio y seguridad.",
    icon: "fact_check",
  },
];

export const BUDGET_OPTIONS: OptionCard<BudgetPreference>[] = [
  {
    value: "free_only",
    label: "Solo quiero soluciones gratuitas (sin gastar dinero)",
    badge: "0 €",
    badgeColor: "emerald",
    description: "Ajustes del sistema operativo, limpieza nativa, configuración de software y revisiones.",
    icon: "savings",
  },
  {
    value: "open_to_affordable_upgrades",
    label: "Acepto sugerencias de piezas asequibles si están justificadas",
    badge: "Hardware opcional",
    badgeColor: "subtle",
    description: "Ej. si tu equipo mejoraría notablemente con un SSD o añadiendo un módulo de RAM económico.",
    icon: "shopping_cart",
  },
];

/**
 * Guías de ayuda rápida "¿Cómo puedo averiguarlo?"
 */
export const HELP_GUIDES: Record<string, QuestionHelpGuide> = {
  os_check: {
    title: "¿Cómo saber qué versión de Windows tienes?",
    summary: "Windows incluye una utilidad nativa muy rápida llamada 'winver'.",
    steps: [
      "Pulsa las teclas Win + R en tu teclado para abrir el cuadro Ejecutar.",
      "Escribe 'winver' y pulsa Enter.",
      "Aparecerá una ventana indicando si tienes Windows 10 u 11, junto a la versión exacta (ej. 22H2, 23H2 o 24H2).",
    ],
    shortcut: "Win + R > winver",
  },
  hardware_check: {
    title: "¿Cómo ver tu procesador, memoria RAM y gráfica en 10 segundos?",
    summary: "El Administrador de tareas de Windows muestra todos tus componentes en tiempo real.",
    steps: [
      "Presiona las teclas Ctrl + Shift + Esc para abrir el Administrador de tareas.",
      "Haz clic en la pestaña 'Rendimiento' en el panel lateral izquierdo.",
      "Verás listas separadas: 'CPU' (modelo del procesador), 'Memoria' (capacidad en GB) y 'GPU 0 / GPU 1' (tu tarjeta gráfica).",
      "Haz clic en 'Disco' para ver el tipo de almacenamiento (SSD o HDD).",
    ],
    shortcut: "Ctrl + Shift + Esc",
  },
  startup_check: {
    title: "¿Cómo revisar las aplicaciones que se inician con Windows?",
    summary: "Puedes ver el impacto de cada programa en el arranque sin instalar nada.",
    steps: [
      "Abre el Administrador de tareas con Ctrl + Shift + Esc.",
      "Selecciona la sección 'Aplicaciones de inicio' (icono de velocímetro).",
      "Observa la columna 'Impacto de inicio' (Alto, Medio, Bajo o Ninguno).",
      "No desactives programas sin saber su función (los controladores de audio o seguridad deben mantenerse).",
    ],
    shortcut: "Ctrl + Shift + Esc > Aplicaciones de inicio",
  },
  disk_space_check: {
    title: "¿Cómo comprobar el espacio libre de tu disco?",
    summary: "El Explorador de Windows muestra la barra de capacidad de cada unidad.",
    steps: [
      "Presiona Win + E para abrir el Explorador de archivos.",
      "Haz clic en 'Este equipo' en el panel izquierdo.",
      "Localiza la unidad '(C:)' y lee los gigabytes (GB) libres indicados debajo de la barra.",
    ],
    shortcut: "Win + E > Este equipo",
  },
};
