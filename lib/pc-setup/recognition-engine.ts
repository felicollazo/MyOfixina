import {
  UserAnswers,
  DiagnosticResult,
  RecommendationItem,
  PendingDataItem,
} from "@/types/pc-recognition";

/**
 * MOTOR DE DIAGNÓSTICO DETERMINISTA V2 — MYOFIXINA
 *
 * Evaluación local, tipada y transparente.
 * No realiza llamadas externas a APIs ni envía respuestas fuera del navegador.
 *
 * Ponderación de Puntuación Global:
 * - Hardware: 35 %
 * - Software: 35 %
 * - Mantenimiento: 30 %
 *
 * Potencial de Mejora:
 * - Siempre acotado estrictamente entre 70 y 95 puntos.
 */

export function calculateDiagnostic(answers: UserAnswers): DiagnosticResult {
  const so = answers.so || "desconocido";
  const tipoEquipo = answers.tipo_equipo || "desconocido";
  const antiguedad = answers.antiguedad || "desconocido";
  const procesador = answers.procesador || "desconocido";
  const ram = answers.ram || "desconocido";
  const almacenamiento = answers.almacenamiento || "desconocido";
  const espacioDisco = answers.espacio_disco || "desconocido";
  const grafica = answers.grafica || "desconocido";
  const usoPrincipal = answers.uso_principal || "mixto";
  const sintoma = answers.sintoma || "sin_problemas";
  const tiempoArranque = answers.tiempo_arranque || "desconocido";
  const mantenimiento = answers.mantenimiento || "desconocido";

  const isWindows = so === "win11" || so === "win10" || so === "win8_ant";
  const isMac = so === "macos";
  const isLinux = so === "linux";

  // =========================================================================
  // 1. EVALUACIÓN DE HARDWARE (0 - 100)
  // =========================================================================
  let hwScore = 70; // Base neutra

  // Antigüedad
  if (antiguedad === "menos_2") hwScore += 15;
  else if (antiguedad === "entre_2_4") hwScore += 8;
  else if (antiguedad === "entre_4_7") hwScore -= 6;
  else if (antiguedad === "mas_7") hwScore -= 18;

  // Procesador
  if (procesador === "alto" || procesador === "apple_silicon") hwScore += 15;
  else if (procesador === "medio") hwScore += 8;
  else if (procesador === "basico") {
    // Si el uso es solo ofimática, penalización muy leve; si es juegos/edición, mayor
    hwScore -= usoPrincipal === "ofimatica" ? 5 : 16;
  }

  // RAM
  if (ram === "ram_32_mas") hwScore += 12;
  else if (ram === "ram_16") hwScore += 8;
  else if (ram === "ram_8") {
    hwScore += usoPrincipal === "ofimatica" ? 2 : -8;
  } else if (ram === "ram_4_menos") {
    hwScore -= 22; // Penalización severa por cuello de botella crítico
  }

  // Almacenamiento
  if (almacenamiento === "ssd_nvme") hwScore += 14;
  else if (almacenamiento === "ssd_sata" || almacenamiento === "ssd_hdd_combo") hwScore += 8;
  else if (almacenamiento === "hdd") hwScore -= 24; // Penalización mayor por HDD mecánico

  // Gráfica
  if (grafica === "dedicada_alta") hwScore += 12;
  else if (grafica === "dedicada_entrada") hwScore += 4;
  else if (grafica === "integrada") {
    if (usoPrincipal === "videojuegos" || usoPrincipal === "edicion_diseno") {
      hwScore -= 14;
    }
  }

  const finalHardware = Math.max(10, Math.min(100, Math.round(hwScore)));

  // =========================================================================
  // 2. EVALUACIÓN DE SOFTWARE (0 - 100)
  // =========================================================================
  let swScore = 72; // Base neutra

  // Sistema Operativo y soporte
  if (so === "win11") swScore += 10;
  else if (so === "win10") swScore += 4;
  else if (so === "win8_ant") swScore -= 22; // Sin parches de seguridad activos
  else if (isMac || isLinux) swScore += 8; // Sistemas robustos no Windows

  // Tiempo de arranque
  if (tiempoArranque === "menos_30s") swScore += 12;
  else if (tiempoArranque === "entre_30_60s") swScore += 4;
  else if (tiempoArranque === "entre_1_3m") swScore -= 12;
  else if (tiempoArranque === "mas_3m") swScore -= 24;

  // Espacio libre en disco
  if (espacioDisco === "mas_25") swScore += 8;
  else if (espacioDisco === "entre_10_25") swScore -= 4;
  else if (espacioDisco === "menos_10") swScore -= 20; // Menos de 10% colapsa swap y paginación

  // Síntomas
  if (sintoma === "sin_problemas") swScore += 10;
  else if (sintoma === "arranque_lento" || sintoma === "se_traba_multitarea") swScore -= 10;
  else if (sintoma === "navegador_lento") swScore -= 8;

  const finalSoftware = Math.max(10, Math.min(100, Math.round(swScore)));

  // =========================================================================
  // 3. EVALUACIÓN DE MANTENIMIENTO (0 - 100)
  // =========================================================================
  let mtScore = 65;

  if (mantenimiento === "menos_6m") mtScore = 92;
  else if (mantenimiento === "entre_6m_2a") mtScore = 70;
  else if (mantenimiento === "mas_2a") mtScore = 44;
  else if (mantenimiento === "nunca") mtScore = 28;
  else mtScore = 55; // Desconocido

  if (sintoma === "calor_ruido") {
    mtScore -= 18;
  }

  const finalMantenimiento = Math.max(10, Math.min(100, Math.round(mtScore)));

  // =========================================================================
  // 4. POTENCIAL DE MEJORA (ESTRICTAMENTE ENTRE 70 Y 95)
  // =========================================================================
  let mejoraEstimada = 70;

  // Aumenta cuando hay oportunidades claras y de bajo coste de optimización
  if (almacenamiento === "hdd") mejoraEstimada += 12;
  if (ram === "ram_4_menos" || ram === "ram_8") mejoraEstimada += 6;
  if (tiempoArranque === "mas_3m" || tiempoArranque === "entre_1_3m") mejoraEstimada += 6;
  if (espacioDisco === "menos_10" || espacioDisco === "entre_10_25") mejoraEstimada += 5;
  if (mantenimiento === "nunca" || mantenimiento === "mas_2a") mejoraEstimada += 6;
  if (sintoma === "arranque_lento" || sintoma === "se_traba_multitarea") mejoraEstimada += 4;
  if (sintoma === "calor_ruido") mejoraEstimada += 4;

  const finalPotencialMejora = Math.max(70, Math.min(95, Math.round(mejoraEstimada)));

  // =========================================================================
  // 5. PUNTUACIÓN GLOBAL (PONDERACIÓN AUDITADA)
  // Hardware: 35%, Software: 35%, Mantenimiento: 30%
  // =========================================================================
  const puntuacionGlobal = Math.round(
    finalHardware * 0.35 + finalSoftware * 0.35 + finalMantenimiento * 0.3
  );

  // =========================================================================
  // 6. DATOS PENDIENTES DE AVERIGUAR («No lo sé»)
  // =========================================================================
  const datosPendientes: PendingDataItem[] = [];

  if (so === "desconocido") {
    datosPendientes.push({
      dato: "Versión del sistema operativo",
      como_averiguarlo:
        "Presiona la tecla Windows + R, escribe 'winver' y pulsa Enter. Verás la ventana con la versión exacta de Windows.",
    });
  }

  if (procesador === "desconocido") {
    datosPendientes.push({
      dato: "Modelo de procesador (CPU)",
      como_averiguarlo:
        "Abre el Administrador de tareas (Ctrl + Shift + Esc) y haz clic en la pestaña 'Rendimiento > CPU'. Arriba a la derecha aparece el modelo exacto.",
    });
  }

  if (ram === "desconocido") {
    datosPendientes.push({
      dato: "Cantidad de memoria RAM instalada",
      como_averiguarlo:
        "En el Administrador de tareas (Ctrl + Shift + Esc), entra en 'Rendimiento > Memoria'. Verás el total de GB y la velocidad.",
    });
  }

  if (almacenamiento === "desconocido") {
    datosPendientes.push({
      dato: "Tipo de disco principal (HDD vs SSD)",
      como_averiguarlo:
        "En el Administrador de tareas, selecciona 'Rendimiento > Disco 0 (C:)'. En la esquina inferior izquierda indica si es 'SSD' o 'HDD'.",
    });
  }

  if (espacioDisco === "desconocido") {
    datosPendientes.push({
      dato: "Espacio libre en el disco principal",
      como_averiguarlo:
        "Abre el Explorador de archivos (Win + E) y haz clic en 'Este equipo'. Revisa la barra de espacio disponible bajo la unidad C:.",
    });
  }

  if (grafica === "desconocido") {
    datosPendientes.push({
      dato: "Tarjeta gráfica (GPU)",
      como_averiguarlo:
        "En el Administrador de tareas, ve a la pestaña 'Rendimiento > GPU 0'. El nombre del fabricante y modelo aparece arriba a la derecha.",
    });
  }

  if (tiempoArranque === "desconocido") {
    datosPendientes.push({
      dato: "Tiempo de última bios / arranque",
      como_averiguarlo:
        "En el Administrador de tareas, ve a la sección 'Aplicaciones de arranque'. En la esquina superior derecha verás el 'Tiempo de última BIOS' en segundos.",
    });
  }

  // =========================================================================
  // 7. PUNTOS FUERTES Y PUNTOS DÉBILES
  // =========================================================================
  const puntosFuertes: string[] = [];
  const puntosDebiles: string[] = [];

  // Puntos fuertes
  if (almacenamiento === "ssd_nvme" || almacenamiento === "ssd_sata") {
    puntosFuertes.push("Almacenamiento en estado sólido (SSD), lo que aporta buena velocidad base de lectura y respuesta.");
  }
  if (ram === "ram_16" || ram === "ram_32_mas") {
    puntosFuertes.push(`Memoria RAM holgada (${ram === "ram_16" ? "16 GB" : "32 GB o más"}), ideal para multitarea y fluidez.`);
  }
  if (so === "win11" || isMac || isLinux) {
    puntosFuertes.push("Sistema operativo moderno con soporte activo y actualizaciones de seguridad vigentes.");
  }
  if (tiempoArranque === "menos_30s") {
    puntosFuertes.push("Tiempo de encendido excelente (menos de 30 segundos), indicio de un arranque sin bloqueos graves.");
  }
  if (mantenimiento === "menos_6m") {
    puntosFuertes.push("Mantenimiento reciente al día, lo que previene acumulación de polvo y ralentizaciones térmicas.");
  }
  if (procesador === "alto" || procesador === "apple_silicon") {
    puntosFuertes.push("Procesador de gama alta con potencia suficiente para tareas exigentes y productividad avanzada.");
  }
  if (puntosFuertes.length === 0) {
    puntosFuertes.push("Equipo funcional y apto para tareas cotidianas con margen claro de optimización de sistema.");
  }

  // Puntos débiles
  if (almacenamiento === "hdd") {
    puntosDebiles.push("Disco duro mecánico (HDD) como unidad principal: es el mayor freno de velocidad en ordenadores actuales.");
  }
  if (ram === "ram_4_menos") {
    puntosDebiles.push("Memoria RAM insuficiente (4 GB o menos): los programas y el navegador colapsan rápidamente la memoria disponible.");
  }
  if (espacioDisco === "menos_10") {
    puntosDebiles.push("Espacio libre crítico en disco (menos del 10 %): impide a Windows gestionar la memoria virtual y temporales.");
  }
  if (tiempoArranque === "mas_3m" || tiempoArranque === "entre_1_3m") {
    puntosDebiles.push("Arranque excesivamente lento: indica exceso de aplicaciones ejecutándose en segundo plano desde el inicio.");
  }
  if (so === "win8_ant") {
    puntosDebiles.push("Sistema operativo sin soporte de seguridad oficial de Microsoft.");
  }
  if (sintoma === "calor_ruido" || mantenimiento === "nunca" || mantenimiento === "mas_2a") {
    puntosDebiles.push("Mantenimiento atrasado o síntomas de temperatura: los ventiladores trabajan forzados para disipar el calor.");
  }
  if (puntosDebiles.length === 0) {
    puntosDebiles.push("No se detectan cuellos de botella graves, pero existen ajustes de Windows para maximizar la estabilidad.");
  }

  // =========================================================================
  // 8. GENERACIÓN DE RECOMENDACIONES (4 A 6 PRIORIZADAS)
  // =========================================================================
  const recomendaciones: RecommendationItem[] = [];

  // Prioridad 1: Aplicaciones de inicio (siempre aplicable y de impacto inmediato sin coste)
  if (tiempoArranque === "mas_3m" || tiempoArranque === "entre_1_3m" || sintoma === "arranque_lento") {
    recomendaciones.push({
      accion: "Desactivar programas innecesarios del inicio de Windows",
      dificultad: "fácil",
      mejora_esperada: "Arranque entre un 30 % y un 60 % más rápido y menor consumo de memoria nada más encender.",
    });
  }

  // Prioridad 2: Almacenamiento HDD vs SSD
  if (almacenamiento === "hdd") {
    const isTorre = tipoEquipo === "torre";
    recomendaciones.push({
      accion: isTorre
        ? "Migrar el sistema a un disco SSD SATA o NVMe"
        : "Valorar la sustitución del disco mecánico por un SSD (según opciones de tu modelo)",
      dificultad: "media",
      mejora_esperada: "Transformación radical de la velocidad: los programas abrirán casi al instante y el equipo se sentirá nuevo.",
    });
  }

  // Prioridad 3: Espacio en disco
  if (espacioDisco === "menos_10" || espacioDisco === "entre_10_25") {
    recomendaciones.push({
      accion: "Limpiar archivos temporales y caché del sistema de forma segura",
      dificultad: "fácil",
      mejora_esperada: "Recuperar espacio crítico para que la memoria virtual funcione sin trabas y evitar bloqueos.",
    });
  }

  // Prioridad 4: Memoria RAM si es de 4 GB o menos
  if (ram === "ram_4_menos") {
    const isExpandable = tipoEquipo === "torre";
    recomendaciones.push({
      accion: isExpandable
        ? "Ampliar la memoria RAM al menos a 8 GB o 16 GB"
        : "Revisar si tu modelo admite ampliación de memoria RAM física",
      dificultad: "media",
      mejora_esperada: "Eliminar tirones al tener varias pestañas o aplicaciones abiertas simultáneamente.",
    });
  }

  // Prioridad 5: Mantenimiento térmico si hay calor/ruido o nunca se ha limpiado
  if (sintoma === "calor_ruido" || mantenimiento === "nunca" || mantenimiento === "mas_2a") {
    recomendaciones.push({
      accion: tipoEquipo === "portatil"
        ? "Limpiar las rejillas de ventilación y comprobar que no se apoye sobre superficies blandas"
        : "Revisar y retirar el polvo acumulado en disipadores y ventiladores",
      dificultad: "fácil",
      mejora_esperada: "Menor temperatura de funcionamiento, ventiladores más silenciosos y eliminación de bajadas bruscas de rendimiento.",
    });
  }

  // Prioridad 6: Revisión de actualizaciones y estado de controladores
  if (recomendaciones.length < 5) {
    if (isWindows) {
      recomendaciones.push({
        accion: "Verificar actualizaciones pendientes en Windows Update y parches acumulativos",
        dificultad: "fácil",
        mejora_esperada: "Mayor estabilidad del sistema y corrección de errores conocidos de controladores.",
      });
    } else if (isMac) {
      recomendaciones.push({
        accion: "Revisar ítems de inicio de sesión en Ajustes del Sistema y liberar espacio en disco",
        dificultad: "fácil",
        mejora_esperada: "Arranque más limpio en macOS y menos procesos residentes en memoria.",
      });
    } else {
      recomendaciones.push({
        accion: "Revisar servicios en segundo plano y actualizar paquetes del sistema",
        dificultad: "fácil",
        mejora_esperada: "Optimización de recursos y seguridad al día.",
      });
    }
  }

  // Si hay datos pendientes esenciales, recomendar averiguarlos primero
  if (datosPendientes.length > 0 && recomendaciones.length < 5) {
    recomendaciones.push({
      accion: "Averiguar los componentes no identificados antes de plantear compras o mejoras avanzadas",
      dificultad: "fácil",
      mejora_esperada: "Conocer con certeza qué admite tu equipo para no realizar gastos innecesarios.",
    });
  }

  // Recomendaciones complementarias seguras de optimización para garantizar entre 4 y 6
  const poolSeguras: RecommendationItem[] = [
    {
      accion: isWindows
        ? "Revisar la configuración de energía para asegurar el perfil de rendimiento equilibrado"
        : "Revisar los perfiles de ahorro de energía y suspensión",
      dificultad: "fácil",
      mejora_esperada: "Evitar que el procesador quede bloqueado en frecuencias mínimas sin necesidad.",
    },
    {
      accion: "Activar el economizador de memoria en el navegador web (Chrome, Edge o Firefox)",
      dificultad: "fácil",
      mejora_esperada: "Libera memoria RAM automáticamente congelando pestañas inactivas en segundo plano.",
    },
    {
      accion: isWindows
        ? "Crear un punto de restauración del sistema de Windows como medida preventiva"
        : "Comprobar las copias de seguridad de Time Machine o rsync",
      dificultad: "fácil",
      mejora_esperada: "Protección total para volver al estado anterior si algún cambio futuro no funciona como esperas.",
    },
    {
      accion: "Comprobar que la pantalla esté configurada a su tasa máxima de refresco (Hz)",
      dificultad: "fácil",
      mejora_esperada: "Mayor suavidad visual inmediata en el movimiento del ratón y desplazamiento de páginas.",
    },
  ];

  for (const rec of poolSeguras) {
    if (recomendaciones.length >= 4) break;
    if (!recomendaciones.some((r) => r.accion === rec.accion)) {
      recomendaciones.push(rec);
    }
  }

  const finalRecomendaciones = recomendaciones.slice(0, 6);

  // =========================================================================
  // 9. RESUMEN EJECUTIVO Y MENSAJE FINAL
  // =========================================================================
  let resumen = "";
  if (puntuacionGlobal >= 80) {
    resumen =
      "Tu equipo se encuentra en un estado global muy sólido. No requiere inversiones obligatorias de hardware; con una limpieza periódica de programas de inicio y ajustes preventivos de Windows mantendrá un rendimiento óptimo.";
  } else if (puntuacionGlobal >= 60) {
    resumen =
      "Tu ordenador tiene una base funcional válida, pero presenta algunos factores que frenan su agilidad (como programas en segundo plano, espacio en disco o componentes de generación anterior). Con unos pasos concretos de optimización puede mejorar de manera notable.";
  } else {
    resumen =
      "El equipo muestra cuellos de botella importantes que comprometen la experiencia diaria. Las recomendaciones prioritarias te permitirán recuperar la fluidez sin necesidad de sustituir el ordenador por completo.";
  }

  const mensajeFinal =
    "Este diagnóstico es una estimación orientativa calculada a partir de tus respuestas. No sustituye una revisión técnica individualizada, pero te proporciona una hoja de ruta segura y contrastada para poner tu ordenador a punto.";

  return {
    puntuaciones: {
      hardware: finalHardware,
      software: finalSoftware,
      mantenimiento: finalMantenimiento,
      potencial_mejora: finalPotencialMejora,
    },
    puntuacion_global: puntuacionGlobal,
    resumen,
    puntos_fuertes: puntosFuertes,
    puntos_debiles: puntosDebiles,
    recomendaciones: finalRecomendaciones,
    datos_pendientes: datosPendientes,
    mensaje_final: mensajeFinal,
  };
}
