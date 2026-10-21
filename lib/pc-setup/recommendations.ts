import { Recommendation } from "@/types/pc-setup";

/**
 * Catálogo maestro de recomendaciones de MyOfixina PC Setup.
 * Cada recomendación tiene un ID estable, justificación técnica explícita,
 * nivel de riesgo, dificultad, pasos claros, método de comprobación, método de reversión,
 * y enlaces oficiales o internos verificados.
 */
export const RECOMMENDATIONS_CATALOG: Record<string, Recommendation> = {
  // =========================================================================
  // 1. RECOMENDACIONES DE INICIO Y PROCESOS
  // =========================================================================
  "audit-startup-apps": {
    id: "audit-startup-apps",
    title: "Auditar y depurar programas que se inician con Windows",
    shortSummary:
      "Evita que aplicaciones de terceros (tiendas de juegos, mensajería, suites secundarias) consuman RAM y CPU en el arranque sin que las estés usando.",
    rationale:
      "Cada programa configurado para arrancar con el sistema añade tiempo al inicio y deja procesos residentes en segundo plano. Desactivar el inicio automático no desinstala el programa: simplemente evita que cargue hasta que tú decidas abrirlo.",
    priority: "high",
    difficulty: "Fácil",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el usuario no ha revisado sus programas de inicio o busca mejorar el arranque y la fluidez.",
    steps: [
      {
        stepNumber: 1,
        title: "Abre el Administrador de tareas",
        instruction: "Presiona el atajo de teclado Ctrl + Shift + Esc.",
        shortcut: "Ctrl + Shift + Esc",
      },
      {
        stepNumber: 2,
        title: "Accede a la pestaña de inicio",
        instruction:
          "En el menú lateral izquierdo, haz clic en 'Aplicaciones de inicio' (icono de velocímetro).",
      },
      {
        stepNumber: 3,
        title: "Filtra por impacto en el arranque",
        instruction:
          "Haz clic en la columna 'Impacto de inicio' para ver arriba las aplicaciones de impacto 'Alto' o 'Medio'.",
      },
      {
        stepNumber: 4,
        title: "Deshabilita únicamente aplicaciones conocidas que no necesitas al encender",
        instruction:
          "Haz clic derecho sobre aplicaciones accesorias (Discord, Spotify, Steam, Epic Games, navegadores secundarios) y pulsa 'Deshabilitar'. Mantén siempre habilitados controladores de sonido (Realtek), software del ratón/teclado y Windows Security.",
      },
    ],
    howToCheck:
      "Reinicia el equipo y comprueba en el Administrador de tareas si el tiempo de última BIOS (esquina superior derecha de la pestaña Inicio) y la fluidez al cargar el escritorio han mejorado.",
    howToRollback:
      "Vuelve a la misma pestaña en el Administrador de tareas, haz clic derecho sobre la aplicación que desees recuperar y selecciona 'Habilitar'.",
    internalGuide: {
      title: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero: Programas de inicio",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero#programas-inicio",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Soporte de Microsoft: Cambiar qué aplicaciones se ejecutan automáticamente al inicio en Windows",
      url: "https://support.microsoft.com/es-es/windows/cambiar-qu%C3%A9-aplicaciones-se-ejecutan-autom%C3%A1ticamente-al-inicio-en-windows-10-40344421-41a8-77aa-60e3-40711a5e2f69",
    },
  },

  // =========================================================================
  // 2. RECOMENDACIONES DE ALMACENAMIENTO Y ESPACIO
  // =========================================================================
  "safe-storage-sense-cleanup": {
    id: "safe-storage-sense-cleanup",
    title: "Liberar espacio de forma segura con Sensor de almacenamiento y Cleanmgr",
    shortSummary:
      "Elimina archivos residuales de instalaciones previas de Windows y copias temporales del sistema sin recurrir a programas limpiadores de terceros que puedan dañar el sistema.",
    rationale:
      "Cuando la unidad del sistema (C:) tiene poco espacio disponible, Windows no puede crear archivos de intercambio (pagefile) de forma eficiente ni descomprimir parches de seguridad. Las herramientas nativas de Windows limpian directorios temporales de forma segura sin tocar datos personales.",
    priority: "high",
    difficulty: "Fácil",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el disco de sistema tiene menos de 50 GB libres o el usuario busca liberar espacio.",
    steps: [
      {
        stepNumber: 1,
        title: "Abre Configuración de almacenamiento",
        instruction: "Presiona Win + I, entra en 'Sistema' y selecciona 'Almacenamiento'.",
        shortcut: "Win + I > Sistema > Almacenamiento",
      },
      {
        stepNumber: 2,
        title: "Revisa los archivos temporales",
        instruction:
          "Haz clic en 'Archivos temporales'. Windows calculará el espacio ocupado por instalaciones previas (Windows.old), caché de actualización y volcados de errores.",
      },
      {
        stepNumber: 3,
        title: "Selecciona categorías seguras",
        instruction:
          "Marca 'Limpieza de actualizaciones de Windows' y 'Archivos temporales de Internet'. Deja DESMARCADA la carpeta 'Descargas' para no perder archivos personales guardados allí.",
      },
      {
        stepNumber: 4,
        title: "Opcional: ejecutar cleanmgr nativo para limpiezas profundas",
        instruction:
          "Pulsa Win + R, escribe 'cleanmgr' y pulsa Enter. Haz clic en 'Limpiar archivos de sistema' para un escaneo nativo completo de archivos de actualización obsoletos.",
        commandSnippet: "cleanmgr",
      },
    ],
    howToCheck:
      "Abre el Explorador de archivos (Win + E) y comprueba el nuevo espacio libre en el disco local (C:). Debe haber aumentado sin que ninguna aplicación haya dejado de funcionar.",
    howToRollback:
      "Los archivos temporales eliminados son prescindibles y el sistema los vuelve a generar cuando los necesita. No obstante, si borras 'Instalaciones anteriores de Windows', ya no podrás volver a una compilación previa de Windows.",
    internalGuide: {
      title: "Centro de Almacenamiento MyOfixina",
      url: "/almacenamiento",
      categoryLabel: "Almacenamiento",
    },
    officialSource: {
      name: "Microsoft Learn: Liberar espacio en disco en Windows",
      url: "https://support.microsoft.com/es-es/windows/liberar-espacio-en-disco-en-windows-85529ccb-c365-490d-b548-831022bc9b32",
    },
  },

  // =========================================================================
  // 3. HARDWARE: MIGRACIÓN DE DISCO MECÁNICO (HDD) A SSD
  // =========================================================================
  "hdd-to-ssd-migration-priority": {
    id: "hdd-to-ssd-migration-priority",
    title: "Considerar el cambio a un disco SSD para la unidad de Windows",
    shortSummary:
      "Si Windows está instalado en un disco mecánico tradicional (HDD), ningún ajuste de software logrará el salto de fluidez que aporta un SSD SATA o NVMe.",
    rationale:
      "Los sistemas operativos modernos como Windows 10 y 11 realizan lecturas y escrituras aleatorias continuas (telemetría, indexación, parches). Un disco mecánico tarda entre 12 y 18 milisegundos por cada búsqueda física del cabezal, frente a menos de 0,1 milisegundos de un SSD. Es el cambio con mayor impacto real por cada euro invertido.",
    priority: "high",
    difficulty: "Media",
    risk: "Bajo",
    estimatedCost: "Asequible (SSD SATA de 500 GB ronda los 25-40 €)",
    conditionsDescription:
      "Aplicable si el usuario ha indicado tener un HDD mecánico como disco principal y está abierto a mejoras asequibles.",
    steps: [
      {
        stepNumber: 1,
        title: "Confirma el tipo de disco desde Windows",
        instruction:
          "Abre el Administrador de tareas (Ctrl+Shift+Esc), pestaña Rendimiento > Disco 0. Comprueba si indica 'HDD' o 'SSD' y su tiempo de respuesta medio en reposo.",
        shortcut: "Ctrl + Shift + Esc",
      },
      {
        stepNumber: 2,
        title: "Determina si tu placa admite M.2 NVMe o requiere SATA de 2.5\"",
        instruction:
          "Si el equipo tiene menos de 8-10 años, suele tener ranura M.2. Si es más antiguo, cualquier puerto SATA estándar permite conectar un SSD de 2.5 pulgadas de forma universal.",
      },
      {
        stepNumber: 3,
        title: "Planifica clonar o instalar Windows desde cero",
        instruction:
          "Recomendamos siempre hacer copia previa de tus documentos antes de clonar el disco o realizar una instalación limpia con la herramienta oficial de Microsoft Media Creation Tool.",
      },
    ],
    howToCheck:
      "Tras migrar a SSD, el uso de disco en el Administrador de tareas ya no permanecerá al 100% durante minutos al encender el equipo.",
    howToRollback:
      "Conserva tu disco HDD original intacto durante las primeras dos semanas hasta certificar que el nuevo SSD arranca y funciona con todos tus datos.",
    internalGuide: {
      title: "Guía de rendimiento: Diferencia real entre disco HDD y SSD",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero#disco-ssd",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Microsoft Learn: Comparativa de rendimiento de unidades de almacenamiento",
      url: "https://learn.microsoft.com/es-es/windows-hardware/test/assessments/storage-benchmarks",
    },
  },

  // =========================================================================
  // 4. WINDOWS 10: CICLO DE VIDA Y EVALUACIÓN DE COMPATIBILIDAD
  // =========================================================================
  "win10-support-lifecycle-audit": {
    id: "win10-support-lifecycle-audit",
    title: "Evaluar opciones tras el fin de soporte general de Windows 10",
    shortSummary:
      "El soporte general gratuito de Windows 10 finalizó el 14 de octubre de 2025. Analiza con criterio si tu equipo admite Windows 11 o si te conviene acogerte a actualizaciones extendidas (ESU) o alternativas.",
    rationale:
      "Windows 10 no deja de funcionar de la noche a la mañana, pero deja de recibir parches de seguridad acumulativos gratuitos. No se debe forzar una actualización a Windows 11 en equipos sin TPM 2.0 o con procesadores antiguos sin comprobar antes la estabilidad de los controladores.",
    priority: "high",
    difficulty: "Media",
    risk: "Bajo",
    estimatedCost: "Gratuito para comprobación de compatibilidad",
    conditionsDescription:
      "Aplicable si el usuario utiliza Windows 10.",
    steps: [
      {
        stepNumber: 1,
        title: "Comprueba si tu equipo cumple oficialmente los requisitos de Windows 11",
        instruction:
          "Descarga la herramienta oficial 'Comprobación del estado del equipo' (PC Health Check) de Microsoft y ejecuta el análisis.",
      },
      {
        stepNumber: 2,
        title: "Si el equipo es compatible y quieres actualizar",
        instruction:
          "Realiza una copia completa de seguridad de tus archivos antes de proceder a la actualización desde Windows Update o el Asistente oficial.",
      },
      {
        stepNumber: 3,
        title: "Si el equipo NO es compatible con Windows 11",
        instruction:
          "No fuerces scripts no oficiales para saltarte los requisitos si dependes del equipo para trabajar. Valora el programa oficial de soporte extendido (ESU de Microsoft para particulares y empresas) o, si el uso es meramente navegación y ofimática, evaluar sistemas ligeros como distribuciones Linux modernas.",
      },
    ],
    howToCheck:
      "En Configuración > Actualización y seguridad > Windows Update, consulta si tu versión actual (ej. 22H2) tiene parches al día.",
    howToRollback:
      "Si actualizas a Windows 11 desde Windows 10, dispones de una ventana nativa de 10 días para volver a Windows 10 desde Configuración > Sistema > Recuperación.",
    officialSource: {
      name: "Microsoft Lifecycle: Finalización del soporte de Windows 10 Home y Pro",
      url: "https://learn.microsoft.com/es-es/lifecycle/products/windows-10-home-and-pro",
    },
  },

  // =========================================================================
  // 5. CONTROLADORES GRÁFICOS: AUDITORÍA Y LIMPIEZA
  // =========================================================================
  "verify-gpu-drivers-clean": {
    id: "verify-gpu-drivers-clean",
    title: "Comprobar fecha del controlador gráfico y descargar solo desde el fabricante",
    shortSummary:
      "Evita programas de terceros que prometen 'actualizar todos tus drivers en un clic' y verifica tu gráfica directamente con NVIDIA, AMD o Intel.",
    rationale:
      "Las herramientas de terceros para actualizar controladores a menudo instalan versiones genéricas o añaden software no deseado. Los controladores de vídeo deben obtenerse siempre del fabricante oficial o de Windows Update.",
    priority: "recommended",
    difficulty: "Fácil",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el usuario desconoce sus controladores o tiene tarjeta gráfica dedicada sin software oficial.",
    steps: [
      {
        stepNumber: 1,
        title: "Abre el Administrador de dispositivos",
        instruction: "Presiona Win + X y selecciona 'Administrador de dispositivos'.",
        shortcut: "Win + X > Administrador de dispositivos",
      },
      {
        stepNumber: 2,
        title: "Consulta tu adaptador de pantalla",
        instruction:
          "Despliega 'Adaptadores de pantalla', haz clic derecho sobre tu gráfica > Propiedades > pestaña 'Controlador'. Observa la fecha del controlador.",
      },
      {
        stepNumber: 3,
        title: "Si la fecha tiene más de un año y juegas habitualmente",
        instruction:
          "Accede a la web oficial de NVIDIA (nvidia.es/drivers), AMD (amd.com/support) o Intel (intel.es/support). Descarga el paquete oficial para tu modelo exacto y selecciona 'Instalación limpia' en las opciones del instalador.",
      },
    ],
    howToCheck:
      "Tras la instalación, reinicia y vuelve a Propiedades del controlador para confirmar que la fecha se ha actualizado a una versión reciente.",
    howToRollback:
      "En la misma pestaña 'Controlador' de Propiedades, si algo falla, puedes pulsar el botón 'Revertir al controlador anterior'.",
    internalGuide: {
      title: "Optimización de juegos y controladores en MyOfixina",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Soporte de controladores NVIDIA",
      url: "https://www.nvidia.es/Download/index.aspx?lang=es",
    },
  },

  // =========================================================================
  // 6. MEMORIA RAM: COMPROBACIÓN DE CANAL DUAL Y PERFIL XMP / EXPO
  // =========================================================================
  "ram-frequency-xmp-check": {
    id: "ram-frequency-xmp-check",
    title: "Comprobar velocidad de la RAM y activación del perfil XMP / EXPO",
    shortSummary:
      "Muchos usuarios compran módulos de RAM de alta velocidad (3200, 3600 o 6000 MHz) pero funcionan a la velocidad base estándar (2133 o 4800 MHz) por no activar el perfil en la placa base.",
    rationale:
      "Tanto los procesadores AMD Ryzen como Intel Core dependen del ancho de banda de la memoria para alimentar los núcleos. Activar el perfil oficial XMP (Intel) o DOCP/EXPO (AMD) homologado por el fabricante de la memoria es una mejora gratuita y segura.",
    priority: "recommended",
    difficulty: "Media",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el usuario tiene un sobremesa con 16 GB o más de RAM y busca rendimiento en juegos o tareas pesadas.",
    steps: [
      {
        stepNumber: 1,
        title: "Comprueba la velocidad actual en Windows",
        instruction:
          "Abre el Administrador de tareas (Ctrl+Shift+Esc), ve a la pestaña 'Rendimiento' y haz clic en 'Memoria'.",
        shortcut: "Ctrl + Shift + Esc > Memoria",
      },
      {
        stepNumber: 2,
        title: "Lee la cifra de 'Velocidad'",
        instruction:
          "Comprueba si la velocidad indicada (ej. 2133 MHz o 2400 MHz en DDR4, o 4800 MHz en DDR5) coincide con la que compraste en la caja de tus módulos (ej. 3200 MHz o 6000 MHz).",
      },
      {
        stepNumber: 3,
        title: "Si funciona a velocidad base y tus módulos son de mayor frecuencia",
        instruction:
          "Reinicia el PC, pulsa Supr o F2 para entrar en la BIOS/UEFI, localiza el ajuste 'XMP' o 'EXPO / DOCP' y cámbialo a 'Perfil 1'. Guarda los cambios con F10 y sal.",
      },
    ],
    howToCheck:
      "Al volver a Windows, la pestaña Memoria del Administrador de tareas debe reflejar la frecuencia superior especificada por el fabricante.",
    howToRollback:
      "Si el equipo experimenta inestabilidad, vuelve a entrar en la BIOS y desactiva el perfil XMP/EXPO dejándolo en 'Auto / Desactivado'.",
    internalGuide: {
      title: "Guía de RAM y cuellos de botella en MyOfixina",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Intel: ¿Qué es Intel XMP y cómo se activa?",
      url: "https://www.intel.es/content/www/es/es/gaming/extreme-memory-profile-xmp.html",
    },
  },

  // =========================================================================
  // 7. PORTÁTILES Y TÉRMICAS: PLAN DE ENERGÍA Y FLUJO DE AIRE
  // =========================================================================
  "laptop-thermal-power-sanity": {
    id: "laptop-thermal-power-sanity",
    title: "Comprobar temperaturas, ventilación y modo de energía en portátil",
    shortSummary:
      "En portátiles, la acumulación de polvo en las aletas de cobre provoca 'thermal throttling' (bajada repentina de velocidad del procesador para no quemarse) que ningún software de limpieza soluciona.",
    rationale:
      "Un portátil que se calienta en exceso reduce sus frecuencias de trabajo drásticamente. Además, utilizar planes de energía alterados puede disparar las temperaturas en reposo sin aportar ningún beneficio tangible.",
    priority: "high",
    difficulty: "Fácil",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el equipo es un portátil o el usuario ha marcado problemas de temperatura/ruido.",
    steps: [
      {
        stepNumber: 1,
        title: "Verifica el modo de energía de Windows",
        instruction:
          "En Windows 11 o 10, ve a Configuración > Sistema > Energía y batería. Selecciona el modo 'Equilibrado' recomendado.",
        shortcut: "Win + I > Sistema > Energía",
      },
      {
        stepNumber: 2,
        title: "Eleva ligeramente la parte trasera del portátil",
        instruction:
          "Colocar un pequeño soporte o unos tacos de 1 cm bajo las patas traseras permite que las tomas de aire inferiores aspiren aire fresco sin restricciones, reduciendo habitualmente entre 3 y 6 °C de temperatura bajo carga.",
      },
      {
        stepNumber: 3,
        title: "Evita usar el portátil sobre mantas o sofás",
        instruction:
          "Las superficies blandas bloquean por completo las rejillas inferiores de ventilación e introducen pelusa en el disipador.",
      },
    ],
    howToCheck:
      "Comprueba si los ventiladores dejan de soplar al máximo cuando el equipo está en reposo navegando por internet.",
    howToRollback:
      "En cualquier momento puedes restaurar los valores predeterminados del plan de energía en el Panel de Control > Opciones de energía.",
    internalGuide: {
      title: "Temperaturas y curvas de ventilación en PC",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero#temperaturas",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Soporte de Microsoft: Administración de energía y batería en Windows",
      url: "https://support.microsoft.com/es-es/windows/cuidado-de-la-bater%C3%ADa-en-windows-219f695f-0a3e-4b6e-873b-4c07b0689b6b",
    },
  },

  // =========================================================================
  // 8. EFECTOS VISUALES EN EQUIPOS CON POCA RAM O CPU MODESTA
  // =========================================================================
  "visual-effects-lightweight-triage": {
    id: "visual-effects-lightweight-triage",
    title: "Optimizar efectos visuales conservando bordes de fuentes legibles",
    shortSummary:
      "Desactiva animaciones y sombras superfluas en Windows, manteniendo siempre activa la suavización de fuentes para no perder legibilidad en la pantalla.",
    rationale:
      "Las sombras bajo las ventanas y las animaciones de minimizado obligan al chip gráfico a redibujar capas continuas en segundo plano. Desactivar solo las animaciones alivia la carga en equipos modestos o con gráficos integrados sin que Windows se vuelva tosco o ilegible.",
    priority: "recommended",
    difficulty: "Fácil",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable si el equipo tiene 8 GB o menos de RAM, gráficos integrados o el usuario busca fluidez máxima.",
    steps: [
      {
        stepNumber: 1,
        title: "Abre Opciones de rendimiento",
        instruction: "Pulsa Win + R, escribe 'sysdm.cpl' y pulsa Enter.",
        shortcut: "Win + R > sysdm.cpl",
      },
      {
        stepNumber: 2,
        title: "Entra en Rendimiento",
        instruction:
          "En la pestaña 'Opciones avanzadas', dentro de la sección 'Rendimiento', haz clic en el botón 'Configuración...'.",
      },
      {
        stepNumber: 3,
        title: "Configuración personalizada recomendada",
        instruction:
          "Selecciona 'Personalizar'. Desmarca 'Animaciones en la barra de tareas' y 'Sombras bajo las ventanas'. Asegúrate de DEJAR MARCADA la opción 'Suavizar bordes para las fuentes de pantalla' para que el texto siga viéndose nítido.",
      },
    ],
    howToCheck:
      "Minimiza y maximiza ventanas: notarás una respuesta instantánea sin el retraso visual de la animación.",
    howToRollback:
      "Vuelve a la misma ventana y marca 'Dejar que Windows elija la configuración más adecuada para el equipo'.",
    internalGuide: {
      title: "Ajuste de efectos visuales sin perder calidad de lectura",
      url: "/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero#efectos-visuales",
      categoryLabel: "Rendimiento",
    },
    officialSource: {
      name: "Microsoft Learn: Configuración de propiedades avanzadas del sistema",
      url: "https://learn.microsoft.com/es-es/windows-hardware/manufacture/desktop/performance-options-overview",
    },
  },

  // =========================================================================
  // 9. AJUSTES AVANZADOS (SOLO JUSTIFICADOS Y CON REQUISITO DE COPIA)
  // =========================================================================
  "system-restore-point-creation": {
    id: "system-restore-point-creation",
    title: "Crear un Punto de Restauración antes de cualquier cambio avanzado",
    shortSummary:
      "Crea una instantánea del sistema operativo para que puedas deshacer en 3 minutos cualquier ajuste de controlador, servicio o actualización si algo no va como esperabas.",
    rationale:
      "El principio fundamental del laboratorio de MyOfixina es la reversibilidad. Antes de tocar cualquier ajuste avanzado o directiva, un punto de restauración nativo garantiza que el Registro y los archivos del sistema quedan protegidos.",
    priority: "high",
    difficulty: "Fácil",
    risk: "Nulo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Requisito previo obligatorio si el usuario planea realizar ajustes avanzados.",
    steps: [
      {
        stepNumber: 1,
        title: "Abre la herramienta de Protección del sistema",
        instruction: "Pulsa Win + R, escribe 'sysdm.cpl' y pulsa Enter.",
        shortcut: "Win + R > sysdm.cpl",
      },
      {
        stepNumber: 2,
        title: "Ve a la pestaña Protección del sistema",
        instruction:
          "Comprueba que en tu disco '(C:) (Sistema)' la columna indique 'Activada'. Si está desactivada, haz clic en 'Configurar' y márcala.",
      },
      {
        stepNumber: 3,
        title: "Haz clic en 'Crear...'",
        instruction:
          "Escribe un nombre descriptivo (ej. 'Antes de optimización MyOfixina') y pulsa 'Crear'. Tardará apenas 20 segundos.",
      },
    ],
    howToCheck:
      "Aparecerá el mensaje 'El punto de restauración se creó correctamente'.",
    howToRollback:
      "Si en algún momento el equipo falla, abre la misma ventana y haz clic en 'Restaurar sistema' para elegir el punto creado.",
    officialSource: {
      name: "Soporte de Microsoft: Crear un punto de restauración del sistema",
      url: "https://support.microsoft.com/es-es/windows/crear-un-punto-de-restauraci%C3%B3n-del-sistema-a5ae3ed9-07c4-fd56-45ee-096777ecd14e",
    },
  },

  "dpc-latency-background-audit": {
    id: "dpc-latency-background-audit",
    title: "Auditoría de latencia DPC y software conflictivo para juegos y audio",
    shortSummary:
      "Identifica controladores defectuosos que provocan cortes de audio o micro-parones en juegos, sin aplicar scripts masivos a ciegas.",
    rationale:
      "Los micro-tirones en juegos a menudo no son falta de potencia de la GPU, sino controladores con mala gestión de interrupciones (DPC Latency) como suites de audio de terceros o software RGB pesado. Medir con rigor identifica el controlador exacto.",
    priority: "advanced",
    difficulty: "Avanzada",
    risk: "Bajo",
    estimatedCost: "Gratuito (0 €)",
    conditionsDescription:
      "Aplicable solo a usuarios de nivel Intermedio o Avanzado con objetivo de juegos o creación de contenido.",
    steps: [
      {
        stepNumber: 1,
        title: "Descarga LatencyMon desde su sitio oficial verificado",
        instruction:
          "Descarga la herramienta gratuita de diagnóstico de Resplendence Software (resplendence.com/latencymon).",
      },
      {
        stepNumber: 2,
        title: "Ejecuta una medición bajo uso real",
        instruction:
          "Pulsa el botón verde 'Play' y utiliza el equipo durante 5 minutos en el juego o aplicación donde notes tirones.",
      },
      {
        stepNumber: 3,
        title: "Comprueba la pestaña 'Drivers'",
        instruction:
          "Ordena por 'Highest execution time'. Si ves un controlador como 'nvlddmkm.sys' (NVIDIA), 'ndis.sys' (red) o 'storport.sys' (almacenamiento) en rojo, ese es el controlador concreto que requiere actualizarse de forma limpia.",
      },
    ],
    howToCheck:
      "Tras actualizar el controlador identificado, la barra principal de LatencyMon debe mantenerse en verde con el mensaje 'Your system appears suitable for handling real-time audio'.",
    howToRollback:
      "LatencyMon es una herramienta de solo lectura; no modifica nada por sí misma. Desinstálala desde Configuración > Aplicaciones cuando termines el diagnóstico.",
    officialSource: {
      name: "Resplendence: LatencyMon Real-Time Audio Latency Checker",
      url: "https://www.resplendence.com/latencymon",
    },
  },
};
