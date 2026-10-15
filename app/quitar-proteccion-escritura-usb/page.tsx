import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import QuickAnswer from "@/components/content/QuickAnswer";
import Callout from "@/components/content/Callout";
import StepItem from "@/components/content/StepItem";
import TechnicalDiagram from "@/components/content/TechnicalDiagram";
import ArticleTOC from "@/components/content/ArticleTOC";
import Kbd from "@/components/ui/Kbd";
import Badge from "@/components/ui/Badge";
import Card, { CardTitle, CardDescription, CardMeta } from "@/components/ui/Card";

export const metadata: Metadata = {
  title: {
    absolute: "Cómo quitar la protección contra escritura en una memoria USB en Windows",
  },
  description:
    "Guía técnica paso a paso para desbloquear una memoria USB o tarjeta SD protegida contra escritura en Windows 11 y 10: diagnóstico físico, Diskpart, Registro y salvaguarda de datos.",
  alternates: {
    canonical: "https://myofixina.com/quitar-proteccion-escritura-usb",
  },
  openGraph: {
    title:
      "Cómo quitar la protección contra escritura en una memoria USB en Windows | MyOfixina",
    description:
      "Guía técnica paso a paso para desbloquear una memoria USB o tarjeta SD protegida contra escritura en Windows 11 y 10 sin arriesgar tus archivos.",
    url: "https://myofixina.com/quitar-proteccion-escritura-usb",
    type: "article",
    locale: "es_ES",
    siteName: "MyOfixina",
  },
};

export default function QuitarProteccionEscrituraUSBPage() {
  const faqItems = [
    {
      question: "¿Por qué mi memoria USB se pone en solo lectura si yo no he tocado nada?",
      answer:
        "Puede deberse a tres causas principales: una pestaña física de bloqueo activada accidentalmente (habitual en adaptadores SD), una directiva o atributo lógico de solo lectura en Windows, o un mecanismo de protección de la memoria flash ante errores graves de escritura o degradación de celdas.",
    },
    {
      question: "¿Puedo perder mis archivos si uso Diskpart para quitar la protección?",
      answer:
        "No si ejecutas únicamente 'attributes disk clear readonly'. Este comando de Windows solo modifica el atributo de lectura del disco en el sistema operativo; no altera las particiones ni los archivos. Sin embargo, nunca debes introducir comandos destructivos como 'clean', 'format' o de borrado de particiones.",
    },
    {
      question: "¿Por qué no debo formatear el USB como primera opción?",
      answer:
        "Porque formatear destruye los archivos existentes y no resuelve el bloqueo. Si la protección proviene de un interruptor físico, de una directiva del sistema o de un fallo de hardware, Windows mostrará el error «El disco está protegido contra escritura» y el formateo fallará, habiendo puesto en riesgo la información legible.",
    },
    {
      question: "¿Qué hago si Diskpart dice que los atributos se borraron pero sigo sin poder escribir?",
      answer:
        "Si Diskpart indica éxito al borrar atributos pero el dispositivo sigue bloqueado en este y otros ordenadores independientes, es un indicio razonable de que la memoria ha activado un bloqueo interno de protección por fallo de hardware o degradación de celdas. En este estado, la prioridad absoluta es copiar tus archivos legibles a un lugar seguro y sustituir la unidad.",
    },
    {
      question: "¿Es normal que en mi Registro de Windows no aparezca StorageDevicePolicies?",
      answer:
        "Sí, es lo habitual en instalaciones domésticas estándar de Windows 10 y 11. Dicha clave solo suele existir si un administrador de red, una política de grupo corporativa o un software de seguridad configuró restricciones de USB. Si no existe, confirma que Windows no está aplicando un bloqueo de directiva en ese equipo: no debes crearla manualmente.",
    },
    {
      question: "Si la memoria ha entrado en modo de protección por degradación física, ¿se puede reparar?",
      answer:
        "No de forma fiable para uso cotidiano. Cuando el dispositivo rechaza escrituras para proteger los datos ante fallos en sus estructuras internas, forzar reparaciones o herramientas no oficiales puede dejar la memoria completamente inaccesible. Tras rescatar tus archivos, conviene retirar la unidad.",
    },
  ];

  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id": "https://myofixina.com/quitar-proteccion-escritura-usb#article",
        headline:
          "Cómo quitar la protección contra escritura en una memoria USB en Windows",
        description:
          "Guía técnica paso a paso para diagnosticar y desbloquear una memoria USB o tarjeta SD protegida contra escritura en Windows 11 y 10, distinguiendo bloqueos físicos, banderas lógicas y fallos de hardware.",
        url: "https://myofixina.com/quitar-proteccion-escritura-usb",
        inLanguage: "es-ES",
        datePublished: "2026-09-29",
        dateModified: "2026-10-15",
        publisher: {
          "@type": "Organization",
          name: "MyOfixina",
          url: "https://myofixina.com",
        },
        mainEntityOfPage: "https://myofixina.com/quitar-proteccion-escritura-usb",
      },
      {
        "@type": "FAQPage",
        "@id": "https://myofixina.com/quitar-proteccion-escritura-usb#faq",
        mainEntity: faqItems.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  const tocItems = [
    { id: "prioridad-archivos", label: "Prioridad: rescata tus archivos" },
    { id: "diagnostico-inicial", label: "Diagnóstico inicial: Físico vs Lógico vs Hardware" },
    { id: "inspeccion-fisica", label: "Paso 1: Interruptor físico y adaptadores SD" },
    { id: "arbol-decision", label: "Protocolo y árbol de decisión seguro" },
    { id: "solucion-diskpart", label: "Paso 2: Retirar atributo con Diskpart" },
    { id: "registro-windows", label: "Paso 3: Directiva StorageDevicePolicies en Regedit" },
    { id: "comprobacion-chkdsk", label: "Paso 4: Verificación del sistema de archivos" },
    { id: "fallo-hardware", label: "Paso 5: Triage de fallo de hardware (NAND)" },
    { id: "verificacion-final", label: "Comprobación final del resultado" },
    { id: "faq", label: "Preguntas frecuentes" },
  ];

  return (
    <>
      {/* Datos estructurados Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      {/* Franja superior de Migas de pan y Estado */}
      <div className="w-full bg-surface-canvas border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
          <Breadcrumbs
            className="my-0"
            includeJsonLd={false}
            items={[
              { label: "Inicio", href: "/" },
              { label: "Almacenamiento", href: "/almacenamiento" },
              {
                label:
                  "Cómo quitar la protección contra escritura en USB",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-secondary-container/40 text-on-secondary-container font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              PROCEDIMIENTO NO DESTRUCTIVO
            </span>
            <span className="text-on-surface-variant text-xs hidden md:inline font-mono">
              Windows 11 &amp; 10 • Diskpart Nativo
            </span>
          </div>
        </div>
      </div>

      {/* Cabecera Editorial Principal */}
      <header className="w-full bg-surface-canvas border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 pb-10">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Badge variant="navy">ALMACENAMIENTO &amp; DISPOSITIVOS</Badge>
              <Badge variant="neutral">GUÍA PASO A PASO</Badge>
              <span className="editorial-meta text-xs sm:text-[13px] px-2.5 py-1 rounded bg-surface-container-high font-medium">
                8 min de lectura técnica
              </span>
              <span className="editorial-meta text-xs sm:text-[13px] hidden sm:inline">
                Revisión 2.2 • Comandos seguros
              </span>
            </div>

            <h1 className="editorial-h1">
              Cómo quitar la protección contra escritura en una memoria USB en Windows
            </h1>

            <p className="editorial-lead">
              Guía técnica estructurada para desbloquear un pendrive o tarjeta SD cuando
              Windows impide guardar, modificar o borrar archivos. Aprende a distinguir
              un bloqueo mecánico o de directivas de un fallo físico de la memoria flash,
              priorizando siempre la integridad de tus datos.
            </p>

            {/* Ficha técnica informativa */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-5 text-xs sm:text-sm py-3 px-3.5 sm:px-5 bg-surface-container-low rounded-xl border border-border-hairline font-medium text-on-surface">
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant font-semibold">Dificultad:</span>
                <span className="font-bold text-primary">Fácil / Media</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant font-semibold">Prioridad:</span>
                <span className="font-bold text-secondary">Copiar archivos primero</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant font-semibold">Sistemas:</span>
                <span className="font-bold text-primary">Windows 11 / 10</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant font-semibold">Riesgo:</span>
                <span className="font-bold text-telemetry-emerald">Bajo (Sin formateos forzados)</span>
              </div>
            </div>

            {/* Resumen Ejecutivo / En pocas palabras */}
            <div className="p-5 sm:p-6 rounded-xl bg-surface-container-low border border-border-hairline shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mt-6">
              <div className="space-y-1.5">
                <span className="font-mono text-xs uppercase font-bold text-secondary flex items-center gap-1.5 tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-secondary"></span>
                  En pocas palabras (Resumen de partida)
                </span>
                <p className="font-body text-sm sm:text-base text-on-surface leading-relaxed max-w-3xl">
                  Que una memoria USB esté protegida contra escritura significa que el sistema
                  bloquea cualquier modificación física o lógica en sus celdas. Si aún puedes
                  abrir tus archivos,{" "}
                  <strong className="text-primary font-semibold">
                    cópialos a tu ordenador de inmediato
                  </strong>
                  . A continuación, revisa si el adaptador o pendrive tiene un interruptor
                  físico «Lock» y retira el atributo de solo lectura con la utilidad nativa{" "}
                  <code className="text-primary font-mono font-bold">Diskpart</code>. No intentes
                  formatear la unidad como primer recurso: si el bloqueo se debe a desgaste
                  interno de la memoria, formatear puede destruir tus datos sin resolver el problema.
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Contenedor Asimétrico Editorial (12 Columnas) */}
      <main className="w-full bg-background">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 py-10 sm:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            
            {/* Columna Lateral Izquierda (4 columnas): TOC Adhesivo y Alertas */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-20 order-2 lg:order-1 min-w-0 max-w-full">
              {/* Índice de navegación */}
              <ArticleTOC items={tocItems} />

              {/* Ficha de Requisitos Previos */}
              <div className="p-5 rounded-xl bg-surface-canvas border border-border-hairline shadow-xs space-y-3">
                <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-primary">
                  Requisitos del Procedimiento
                </h3>
                <ul className="space-y-2.5 font-body text-xs sm:text-[13px] text-on-surface-variant">
                  <li className="flex items-center gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    Permisos de administrador en Windows.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    Herramientas nativas (Diskpart, Símbolo del sistema, Regedit).
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    Espacio disponible en tu PC para respaldar tus archivos.
                  </li>
                  <li className="flex items-center gap-2 text-status-danger font-medium">
                    <span className="text-status-danger font-bold">✕</span>
                    No requiere programas milagrosos de terceros ni formateadores dudosos.
                  </li>
                </ul>
              </div>

              {/* Tarjeta de Seguridad Crítica */}
              <div className="p-5 rounded-xl bg-surface-tech-dark text-white border border-border-tech shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-telemetry-emerald font-headline text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-telemetry-emerald"></span>
                  Regla de Seguridad MyOfixina
                </div>
                <p className="font-body text-xs text-surface-variant leading-relaxed">
                  Bajo ninguna circunstancia ejecutes comandos de borrado como{" "}
                  <code className="text-telemetry-amber font-mono font-bold">clean</code> o{" "}
                  <code className="text-telemetry-amber font-mono font-bold">format</code>{" "}
                  mientras intentas desbloquear la unidad. El objetivo prioritario es preservar
                  tus datos accesibles.
                </p>
              </div>

              {/* Fotografía de banco de trabajo técnico */}
              <div className="overflow-hidden rounded-xl border border-border-hairline bg-surface-canvas shadow-xs">
                <Image
                  src="/images/hardware-usb-workbench.jpg"
                  alt="Inspección técnica de memorias USB en banco de pruebas"
                  width={688}
                  height={384}
                  className="w-full h-auto object-cover"
                />
                <div className="p-3 bg-surface-container-low text-[11px] text-on-surface-variant font-mono border-t border-border-hairline">
                  Inspección técnica: comprobación de estado de lectura y diagnóstico previo a la ejecución de comandos en el sistema.
                </div>
              </div>
            </aside>

            {/* Columna Principal de Contenido (8 columnas) */}
            <article className="lg:col-span-8 space-y-12 order-1 lg:order-2 min-w-0 max-w-full">
              
              {/* Bloque prioritario QuickAnswer */}
              <section aria-label="Respuesta rápida al problema">
                <QuickAnswer
                  whatHappens="Windows bloquea la creación, modificación o borrado de archivos porque la unidad tiene activo el atributo lógico de solo lectura, la directiva del sistema StorageDevicePolicies está habilitada, el adaptador tiene un interruptor físico LOCK o la memoria flash ha entrado en modo preventivo de solo lectura por agotamiento de celdas."
                  whatToDo="Si el explorador aún te permite abrir tus archivos, cópialos de inmediato a tu disco duro. Luego inspecciona si existe pestaña física de bloqueo y retira el atributo de solo lectura ejecutando Diskpart con el comando 'attributes disk clear readonly'."
                >
                  <p className="mt-2 text-xs sm:text-sm text-brand-navy">
                    <strong className="font-bold">Prioridad técnica:</strong> Mientras la memoria
                    permita leer archivos, mantén la calma y haz una copia completa. No fuerces
                    formateos ni inicializaciones de disco en esta etapa.
                  </p>
                </QuickAnswer>
              </section>

              {/* Sección 1: Prioridad de archivos */}
              <section id="prioridad-archivos" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    PROTOCOLO PREVIO // SEGURIDAD DE DATOS
                  </span>
                  <h2 className="editorial-h2">
                    Prioridad absoluta: comprueba y rescata tus archivos antes de hacer nada
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    El error <em className="text-primary font-semibold">«El disco está protegido contra escritura»</em> suele
                    causar alarma inmediata. Sin embargo, en la mayoría de los casos el dispositivo
                    continúa en modo <strong className="font-bold text-primary">lectura accesible</strong>: puedes
                    entrar en las carpetas, ver los documentos y abrirlos con normalidad.
                  </p>
                  <p>
                    Antes de abrir la consola, modificar el registro de Windows o tocar cualquier
                    opción avanzada, sigue esta regla básica de precaución:
                  </p>
                </div>

                <Callout type="warning" title="Paso 0: Copia de seguridad inmediata">
                  <p className="leading-relaxed">
                    Abre el Explorador de archivos, entra en tu memoria USB, selecciona todos
                    los documentos importantes y <strong className="font-bold text-amber-950">cópialos a una carpeta
                    de tu ordenador o a la nube</strong>. No intentes «cortar» (mover), solo «copiar».
                    Tener los datos a buen recaudo transforma un problema crítico en una simple gestión de
                    hardware sin riesgo.
                  </p>
                </Callout>

                <div className="editorial-body space-y-4">
                  <h3 className="font-headline text-lg sm:text-xl font-bold text-primary">
                    Por qué nunca debes formatear como primera solución
                  </h3>
                  <p>
                    Muchos tutoriales apresurados recomiendan «hacer clic derecho y formatear».
                    En una memoria protegida contra escritura, esta recomendación es contraproducente
                    por dos motivos fundamentales:
                  </p>
                  <ul className="space-y-2 list-disc list-inside pl-2 text-on-surface">
                    <li>
                      <strong className="font-bold text-primary">Elimina tus archivos:</strong> Si el formateo
                      llegara a ejecutarse, destruiría el sistema de archivos y vaciaría la unidad.
                    </li>
                    <li>
                      <strong className="font-bold text-primary">Casi nunca funciona:</strong> Si la unidad
                      está bloqueada por hardware o por directivas de Windows, el propio formateo
                      fallará inmediatamente con el mensaje «Windows no pudo completar el formato»,
                      generando frustración y pudiendo dejar la partición en estado RAW no asignado.
                    </li>
                  </ul>
                </div>
              </section>

              {/* Sección 2: Diagnóstico inicial */}
              <section id="diagnostico-inicial" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    FASE 01 // DIAGNÓSTICO ESTRUCTURADO
                  </span>
                  <h2 className="editorial-h2">
                    Diagnóstico inicial: Físico vs. Lógico vs. Hardware
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Para aplicar la solución correcta sin perder el tiempo, primero debemos clasificar
                    en qué nivel del sistema se ha producido el bloqueo. No todas las memorias USB
                    funcionan igual ni todos los problemas tienen el mismo origen.
                  </p>
                </div>

                {/* Diagrama 1: Clasificación de Causas */}
                <TechnicalDiagram
                  src="/images/diagrama-diagnostico-usb.svg"
                  alt="Esquema técnico que distingue tres niveles de protección contra escritura: mecánico, directiva lógica de Windows y modo seguro de controladora NAND"
                  caption="Los tres niveles de protección contra escritura. Identificar si el origen es una pestaña física, una bandera lógica de Windows o el modo preventivo del chip de memoria determina si la solución es reversible o si la unidad ha alcanzado su fin de vida útil."
                  badge="DIAGRAMA DE DIAGNÓSTICO"
                />

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                    <span className="font-mono text-xs font-bold text-telemetry-emerald flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-telemetry-emerald"></span>
                      NIVEL 1: FÍSICO
                    </span>
                    <h4 className="font-headline text-sm font-bold text-primary">Pestaña mecánica</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      El lector o pendrive tiene un interruptor deslizable que bloquea la patilla
                      de detección de escritura.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                    <span className="font-mono text-xs font-bold text-telemetry-amber flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-telemetry-amber"></span>
                      NIVEL 2: LÓGICO
                    </span>
                    <h4 className="font-headline text-sm font-bold text-primary">Windows / Atributos</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      Windows ha asignado la bandera de solo lectura al disco o existe una directiva
                      en el Registro que restringe el almacenamiento masivo.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                    <span className="font-mono text-xs font-bold text-telemetry-crimson flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-telemetry-crimson"></span>
                      NIVEL 3: HARDWARE
                    </span>
                    <h4 className="font-headline text-sm font-bold text-primary">Modo seguro NAND</h4>
                    <p className="text-xs text-on-surface-variant leading-relaxed">
                      La controladora del pendrive detecta agotamiento de celdas flash y se bloquea
                      en modo solo lectura para proteger los datos legibles.
                    </p>
                  </div>
                </div>
              </section>

              {/* Sección 3: Inspección física */}
              <section id="inspeccion-fisica" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    PASO 1 // INSPECCIÓN MECÁNICA
                  </span>
                  <h2 className="editorial-h2">
                    Paso 1: Interruptor físico (Lock) y adaptadores de tarjeta SD
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Antes de ejecutar ningún comando, conviene examinar detenidamente la carcasa de tu
                    dispositivo. Es una comprobación de 10 segundos que resuelve el problema en una
                    gran cantidad de casos relacionados con tarjetas de memoria.
                  </p>
                </div>

                {/* Diagrama 2: Interruptor físico */}
                <TechnicalDiagram
                  src="/images/diagrama-interruptor-fisico-usb.svg"
                  alt="Esquema comparativo entre adaptadores SD con pestaña LOCK, pendrives especiales con switch y memorias USB convencionales selladas"
                  caption="Ubicación del interruptor físico en adaptadores SD y memorias especializadas. En los pendrives convencionales de consumo, la carcasa suele presentarse completamente sellada y sin interruptores mecánicos externos; en tales unidades, el estado de solo lectura responde a una directiva del sistema operativo, a atributos de volumen o a mecanismos internos del hardware."
                  badge="ANATOMÍA DEL DISPOSITIVO"
                />

                <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="space-y-3">
                    <h3 className="font-headline text-base sm:text-lg font-bold text-primary">
                      ¿Qué debes revisar exactamente según el tipo de dispositivo?
                    </h3>
                    <ul className="space-y-3 text-sm sm:text-base text-on-surface list-disc list-inside">
                      <li>
                        <strong className="text-primary font-semibold">Adaptadores de tarjeta microSD a SD:</strong>{" "}
                        Revisa el lateral izquierdo del adaptador de plástico. La especificación estándar de tarjetas SD
                        incorpora una pequeña pestaña mecánica deslizante que indica la posición <span className="font-mono font-bold text-secondary">LOCK</span>.
                        Al insertar el adaptador en la ranura del ordenador o lector, es frecuente que la pestaña se mueva
                        accidentalmente hacia abajo debido a la fricción física, activando la protección de solo lectura.
                        Deslízala firmemente hacia arriba (hacia los contactos dorados) para desbloquearla antes de volver a insertar la tarjeta.
                      </li>
                      <li>
                        <strong className="text-primary font-semibold">Pendrives USB estándar de consumo:</strong>{" "}
                        La inmensa mayoría de memorias USB comerciales de consumo general disponen de carcasas
                        plásticas o metálicas selladas de una sola pieza y <strong className="font-bold text-primary">carecen de conmutadores mecánicos exteriores</strong>.
                        Si tu memoria no muestra a simple vista ningún interruptor o palanca deslizante, no intentes forzar la carcasa;
                        el mensaje de bloqueo en este tipo de dispositivos tiene origen lógico o de hardware interno. Continúa directamente con el Paso 2.
                      </li>
                      <li>
                        <strong className="text-primary font-semibold">Unidades especializadas de seguridad:</strong>{" "}
                        Únicamente ciertas unidades USB destinadas a entornos corporativos, forenses o de auditoría técnica
                        incluyen un microconmutador físico integrado para impedir escrituras accidentales durante el análisis.
                        Si dispones de un dispositivo de estas características, comprueba que el conmutador se encuentre en posición de lectura y escritura.
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Sección 4: Árbol de decisión */}
              <section id="arbol-decision" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    METODOLOGÍA // SECUENCIA ORDENADA
                  </span>
                  <h2 className="editorial-h2">
                    Protocolo y árbol de decisión seguro
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Para actuar con prudencia y no dañar archivos ni desconfigurar tu sistema,
                    las soluciones deben aplicarse en un orden técnico estricto: de lo más inocuo
                    y probable a lo más profundo.
                  </p>
                </div>

                {/* Diagrama 3: Árbol de decisión */}
                <TechnicalDiagram
                  src="/images/diagrama-arbol-decision-usb.svg"
                  alt="Árbol de decisión paso a paso para abordar la protección contra escritura de una memoria USB de forma segura"
                  caption="Esquema secuencial de MyOfixina. El rescate de archivos precede a cualquier orden técnica. Si Diskpart y las directivas no desbloquean la unidad y esta falla en otros equipos, se detiene el procedimiento para evitar daños permanentes."
                  badge="ESQUEMA DE DECISIÓN SEGURO"
                />

                <div className="p-4 sm:p-5 rounded-xl bg-surface-container-low border border-border-hairline text-xs sm:text-sm text-on-surface-variant space-y-2">
                  <span className="font-mono font-bold text-primary uppercase block">
                    Prueba del segundo equipo (Descarte rápido de Windows):
                  </span>
                  <p className="leading-relaxed">
                    Si tienes otro ordenador a mano (portátil o PC de un compañero), conecta el USB en él.
                    Si en el segundo equipo puedes guardar archivos sin problemas, el USB está perfecto: el bloqueo
                    proviene de una directiva o configuración de Windows en tu ordenador principal (Paso 3).
                    Si en el segundo equipo también sale protegido contra escritura, el problema reside en el
                    propio pendrive (Paso 2 o Paso 5).
                  </p>
                </div>
              </section>

              {/* Sección 5: Solución por Diskpart */}
              <section id="solucion-diskpart" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    PASO 2 // COMANDOS NATIVOS DE WINDOWS
                  </span>
                  <h2 className="editorial-h2">
                    Paso 2: Retirar el atributo de solo lectura con Diskpart
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    <code className="text-primary font-mono font-bold">Diskpart</code> es la utilidad oficial de gestión
                    de discos en línea de comandos incluida en todas las versiones de Windows. Permite modificar
                    las banderas de estado a bajo nivel de forma totalmente segura y reversible.
                  </p>
                </div>

                {/* Contenedor de Pasos Estructurados */}
                <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs">
                  <div className="space-y-8">
                    
                    {/* Subpaso 1: Abrir terminal admin */}
                    <StepItem
                      stepNumber={1}
                      title="Abre la consola de comandos como Administrador"
                      description="Se requieren privilegios elevados para cambiar atributos de disco."
                      shortcut={
                        <span className="flex items-center gap-1 font-mono">
                          <Kbd>Win</Kbd> + <Kbd>X</Kbd>
                        </span>
                      }
                    >
                      <ul className="space-y-2 text-sm sm:text-base text-on-surface list-disc list-inside">
                        <li>Presiona el atajo <Kbd>Win</Kbd> + <Kbd>X</Kbd> o haz clic derecho sobre el botón Inicio de Windows.</li>
                        <li>Selecciona <strong className="text-primary font-semibold">«Terminal (Administrador)»</strong> o <strong className="text-primary font-semibold">«Símbolo del sistema (Administrador)»</strong>.</li>
                        <li>Si aparece la ventana del Control de cuentas de usuario preguntando si deseas permitir cambios, pulsa <strong className="text-secondary font-semibold">«Sí»</strong>.</li>
                      </ul>
                    </StepItem>

                    {/* Subpaso 2: Iniciar Diskpart y listar discos */}
                    <StepItem
                      stepNumber={2}
                      title="Inicia Diskpart y lista las unidades de almacenamiento"
                      description="Enumera los discos conectados para localizar el número asignado a tu memoria USB."
                    >
                      <p className="text-sm sm:text-base text-on-surface mb-3">
                        Escribe el siguiente comando y pulsa <Kbd>Enter</Kbd>:
                      </p>
                      
                      <div className="my-3">
                        <div className="flex items-center justify-between bg-slate-900 text-slate-200 text-[11px] font-mono uppercase tracking-wider px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-700">
                          <span className="flex items-center gap-1.5">
                            <span className="w-2 h-2 rounded-full bg-slate-400 inline-block" />
                            <span>Símbolo del sistema</span>
                          </span>
                          <span className="text-[10px] text-slate-300 normal-case">administrador</span>
                        </div>
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-b-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">diskpart</code>
                        </pre>
                      </div>

                      <p className="text-sm sm:text-base text-on-surface my-3">
                        Una vez dentro del entorno de Diskpart, escribe la siguiente orden para mostrar todos los discos:
                      </p>

                      <div className="my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">list disk</code>
                        </pre>
                      </div>

                      <Callout type="danger" title="Identificación obligatoria: compara capacidad y detén el proceso ante cualquier duda">
                        <p className="leading-relaxed">
                          Revisa minuciosamente la columna <strong className="text-red-950 font-bold">Tamaño</strong> para identificar tu memoria USB
                          (por ejemplo, 14 GB, 29 GB, 58 GB o 119 GB). <strong className="text-red-950 font-bold">Nunca selecciones
                          a ciegas</strong> ni elijas el Disco 0 si corresponde a la unidad principal de tu sistema (256 GB, 512 GB o 1 TB).
                          Si tienes varios discos externos conectados, si las capacidades resultan confusas o si no puedes identificar
                          tu memoria USB de forma inequívoca, <strong className="text-red-950 font-bold">DETENTE INMEDIATAMENTE</strong>.
                          Cierra la consola con <code className="font-bold">exit</code>, desconecta los discos externos secundarios para evitar confusiones y vuelve a empezar.
                        </p>
                      </Callout>
                    </StepItem>

                    {/* Subpaso 3: Seleccionar y verificar modelo */}
                    <StepItem
                      stepNumber={3}
                      title="Selecciona la unidad y comprueba su modelo antes de modificar nada"
                      description="Confirma la identidad exacta del dispositivo con detail disk para descartar errores."
                    >
                      <p className="text-sm sm:text-base text-on-surface mb-3">
                        Selecciona el disco correspondiente (sustituyendo <code className="font-mono font-bold text-primary">X</code> por el número de tu USB):
                      </p>

                      <div className="space-y-3 my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">select disk X</code>
                        </pre>
                        <p className="text-xs text-on-surface-variant font-mono">
                          Ejemplo: si tu memoria USB es el Disco 2, escribe <span className="text-primary font-bold">select disk 2</span>.
                        </p>
                      </div>

                      <p className="text-sm sm:text-base text-on-surface my-3">
                        A continuación, antes de ejecutar ningún cambio de atributos, comprueba los detalles completos del dispositivo:
                      </p>

                      <div className="my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">detail disk</code>
                        </pre>
                      </div>

                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed mb-2">
                        Diskpart mostrará el <strong className="text-primary font-medium">modelo del dispositivo</strong>, el tipo de bus
                        (debe indicar <code className="font-mono">USB</code>) y las letras de volumen asignadas en el Explorador.
                        Si el modelo no coincide con tu pendrive o el tipo de bus indica SATA/NVMe, <strong className="text-status-danger font-semibold">no continúes</strong>: escribe <code className="font-mono font-bold">exit</code> para abortar la operación.
                      </p>
                    </StepItem>

                    {/* Subpaso 4: Retirar atributo de solo lectura */}
                    <StepItem
                      stepNumber={4}
                      title="Retira el atributo de solo lectura con attributes disk clear readonly"
                      description="Aplica la orden lógica de limpieza de banderas administradas por Windows."
                    >
                      <p className="text-sm sm:text-base text-on-surface mb-3">
                        Una vez confirmada la identidad inequívoca de tu memoria USB, ejecuta la orden de limpieza:
                      </p>

                      <div className="my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">attributes disk clear readonly</code>
                        </pre>
                      </div>

                      <div className="p-3.5 rounded-lg bg-surface-container-low border border-border-hairline text-xs sm:text-sm text-on-surface space-y-1 mb-4">
                        <span className="font-bold text-secondary flex items-center gap-1.5">
                          ✓ Respuesta esperada en pantalla:
                        </span>
                        <p className="font-mono text-xs text-on-surface-variant">
                          «Atributos de disco borrados correctamente.» (Disk attributes cleared successfully).
                        </p>
                      </div>

                      <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2 text-xs sm:text-sm text-on-surface-variant">
                        <span className="font-mono font-bold text-primary uppercase block">
                          Alcance y limitaciones técnicas del comando:
                        </span>
                        <p className="leading-relaxed">
                          Conforme a la documentación técnica de Microsoft Learn (<code className="font-mono text-primary">attributes disk</code>),
                          esta orden elimina exclusivamente la bandera de solo lectura administrada por Windows a nivel de software.
                          <strong className="text-primary font-medium"> No garantiza resolver el bloqueo</strong> si este responde a un interruptor mecánico físico,
                          a una directiva de grupo externa del sistema o a un estado de protección de emergencia activado por el firmware de la memoria.
                        </p>
                        <p className="leading-relaxed text-red-950 bg-red-50 p-2.5 rounded-lg border border-red-200">
                          <strong className="font-bold">Prohibición de órdenes destructivas:</strong> Este procedimiento no requiere ni admite
                          comandos destructivos como <code className="font-mono font-bold">clean</code>, <code className="font-mono font-bold">clean all</code>,{" "}
                          <code className="font-mono font-bold">format</code> ni <code className="font-mono font-bold">delete partition</code>.
                          No ejecutes ninguna de estas órdenes, ya que destruirán de forma irrecuperable tus particiones y archivos sin solucionar un bloqueo de hardware.
                        </p>
                      </div>
                    </StepItem>

                    {/* Subpaso 5: Verificación y salida */}
                    <StepItem
                      stepNumber={5}
                      title="Verifica el estado del flag y sal de Diskpart"
                      description="Comprueba si el estado actual refleja la retirada del bloqueo."
                      isLast={true}
                    >
                      <p className="text-sm sm:text-base text-on-surface mb-3">
                        Para revisar cómo han quedado las banderas del disco, vuelve a escribir:
                      </p>

                      <div className="my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">detail disk</code>
                        </pre>
                      </div>

                      <div className="space-y-2 text-xs sm:text-sm text-on-surface-variant mb-4">
                        <p className="leading-relaxed">
                          Examina atentamente las líneas de estado de solo lectura:
                        </p>
                        <ul className="list-disc list-inside space-y-1.5 pl-1">
                          <li>
                            <strong className="text-primary font-medium">«Solo lectura: No» y «Solo lectura actual: No»:</strong> El atributo se ha retirado con éxito. El dispositivo ya debería permitir crear y guardar archivos.
                          </li>
                          <li>
                            <strong className="text-primary font-medium">«Solo lectura: No» pero «Solo lectura actual: Sí»:</strong> Windows ha limpiado la bandera lógica, pero el dispositivo sigue reportando bloqueo. Esto indica que el origen no es un flag de software de Windows, sino una política del sistema (Paso 3) o un bloqueo del propio hardware (Paso 5).
                          </li>
                        </ul>
                      </div>

                      <p className="text-sm sm:text-base text-on-surface mb-3">
                        Por último, cierra la utilidad para regresar a la consola de Windows:
                      </p>

                      <div className="my-3">
                        <pre className="font-mono text-sm sm:text-base bg-[#0B2038] text-white px-4 py-3 rounded-lg border border-slate-800 w-full overflow-x-auto select-all shadow-inner">
                          <code className="text-emerald-400 font-semibold">exit</code>
                        </pre>
                      </div>
                    </StepItem>
                  </div>
                </div>
              </section>

              {/* Sección 6: Registro de Windows */}
              <section id="registro-windows" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    PASO 3 // DIRECTIVAS DE SISTEMA OPERATIVO
                  </span>
                  <h2 className="editorial-h2">
                    Paso 3: Directiva StorageDevicePolicies en el Registro de Windows
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Windows cuenta con una directiva de seguridad que permite a administradores de sistemas
                    bloquear la escritura en cualquier dispositivo de almacenamiento externo por motivos de control
                    de fuga de información en entornos corporativos o educativos. En ocasiones, herramientas de seguridad,
                    antivirus o directivas de grupo locales (GPO) pueden dejar este valor activo.
                  </p>
                </div>

                {/* Diagrama 4: Diskpart vs Registro */}
                <TechnicalDiagram
                  src="/images/diagrama-comandos-registro-usb.svg"
                  alt="Esquema técnico que compara la consola de comandos Diskpart con la directiva StorageDevicePolicies en el Editor del Registro"
                  caption="Representación esquemática conceptual de Diskpart y el Editor del Registro. Diskpart actúa sobre el flag propio de la memoria, mientras que la clave StorageDevicePolicies dicta a Windows cómo tratar cualquier USB conectado al equipo."
                  badge="ESQUEMA CONCEPTUAL DE HERRAMIENTAS"
                />

                <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-6">
                  <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline text-xs sm:text-sm text-on-surface-variant space-y-2">
                    <span className="font-mono font-bold text-primary uppercase block">
                      ¿Cuándo tiene sentido examinar esta directiva?
                    </span>
                    <p className="leading-relaxed">
                      Solo debe investigarse esta vía si existen <strong className="text-primary font-semibold">indicios razonables de que la restricción procede de Windows</strong>.
                      El indicio clave es la prueba del segundo equipo: si la memoria USB permite guardar archivos con normalidad
                      en otro ordenador (por ejemplo, en un portátil personal), o si el equipo forma parte de una red empresarial o educativa
                      administrada. Si el pendrive tampoco permite escribir en otros equipos ajenos, la causa reside en la propia unidad y
                      abrir el Registro de Windows no resolverá el problema.
                    </p>
                  </div>

                  <h3 className="font-headline text-base sm:text-lg font-bold text-primary">
                    Procedimiento para revisar la directiva en Regedit
                  </h3>

                  <ol className="space-y-4 text-sm sm:text-base text-on-surface list-decimal list-inside">
                    <li className="leading-relaxed">
                      Presiona el atajo <Kbd>Win</Kbd> + <Kbd>R</Kbd>, escribe <code className="font-mono font-bold text-primary">regedit</code> y pulsa <Kbd>Enter</Kbd> para abrir el Editor del Registro.
                    </li>
                    <li className="leading-relaxed">
                      En la barra de direcciones superior del Registro, pega o navega hasta la siguiente ruta exacta:
                      <div className="my-2 p-3 rounded-lg bg-surface-container-low border border-border-hairline font-mono text-xs sm:text-sm text-primary select-all overflow-x-auto">
                        HKEY_LOCAL_MACHINE\SYSTEM\CurrentControlSet\Control\StorageDevicePolicies
                      </div>
                    </li>
                    <li className="leading-relaxed">
                      <strong className="text-primary font-semibold">Caso A (La clave existe):</strong> Si la carpeta existe y dentro ves un valor llamado <code className="font-mono font-bold text-secondary">WriteProtect</code>, haz doble clic sobre él. Si su información de valor está establecida en <span className="font-mono font-bold text-telemetry-crimson">1</span>, cámbiala a <span className="font-mono font-bold text-telemetry-emerald">0</span> y pulsa Aceptar.
                    </li>
                    <li className="leading-relaxed">
                      <strong className="text-primary font-semibold">Caso B (La clave NO existe):</strong> En instalaciones estándar de Windows para usuarios particulares, la clave <code className="font-mono text-xs">StorageDevicePolicies</code> habitualmente <strong className="font-semibold text-primary">no viene creada</strong>. Esto es el comportamiento esperado y confirma que Windows no está aplicando ningún bloqueo global por directiva: <strong className="text-secondary font-semibold">no debes crear la clave manualmente</strong>, pues no corregirá un fallo de disco ni de hardware. Cierra el Registro y continúa con la comprobación de integridad.
                    </li>
                  </ol>

                  <Callout type="warning" title="Precaución con el Registro de Windows">
                    <p className="leading-relaxed">
                      El Editor del Registro contiene la configuración básica de todo el sistema operativo.
                      No alteres ningún otro valor ni agregues claves sin justificación técnica. Un cambio
                      erróneo en ramas del sistema puede comprometer la estabilidad y el arranque de Windows.
                    </p>
                  </Callout>
                </div>
              </section>

              {/* Sección 7: Verificación de sistema de archivos CHKDSK */}
              <section id="comprobacion-chkdsk" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    PASO 4 // INTEGRIDAD DE VOLUMEN
                  </span>
                  <h2 className="editorial-h2">
                    Paso 4: Comprobación del sistema de archivos con CHKDSK
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Cuando desconectas una memoria USB del puerto sin utilizar la opción «Expulsar de forma segura»,
                    o si se produce un corte de energía mientras el sistema escribía metadatos, el sistema de archivos
                    (FAT32, exFAT o NTFS) puede quedar en un estado inconsistente conocido técnicamente como{" "}
                    <em className="text-primary font-semibold">dirty bit</em> (marcado de volumen sucio).
                  </p>
                  <p>
                    En estas circunstancias, para evitar que escrituras posteriores agraven la corrupción de la tabla de asignación,
                    Windows a menudo monta la partición en modo de solo lectura defensivo.
                  </p>
                </div>

                <Callout type="warning" title="Prioridad técnica: copia de seguridad antes de cualquier reparación">
                  <p className="leading-relaxed">
                    Si los archivos de la memoria USB son legibles y de valor irremplazable,{" "}
                    <strong className="text-amber-950 font-bold">cópialos a tu ordenador antes de ejecutar comandos de reparación</strong>.
                    Nunca utilices una orden de reparación sobre un soporte con datos críticos sin respaldo previo: cualquier proceso de corrección
                    del sistema de archivos modifica las estructuras del disco y, si la memoria presenta debilidad física, las escrituras pueden
                    provocar la pérdida definitiva de los datos.
                  </p>
                </Callout>

                <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-6">
                  <h3 className="font-headline text-base sm:text-lg font-bold text-primary">
                    Diferenciación de modos en CHKDSK y procedimiento seguro
                  </h3>
                  <p className="text-sm text-on-surface leading-relaxed">
                    Abre el Símbolo del sistema como Administrador (<Kbd>Win</Kbd> + <Kbd>X</Kbd>) y ten en cuenta las tres formas distintas de invocar la utilidad,
                    sustituyendo <code className="font-mono font-bold text-primary">E:</code> por la letra de tu memoria USB:
                  </p>

                  <div className="space-y-4">
                    {/* Modo 1: Diagnóstico solo lectura */}
                    <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-telemetry-emerald uppercase tracking-wider">
                          1. Comprobación de estado (Modo Solo Lectura — No modifica el disco)
                        </span>
                        <span className="text-[11px] font-mono bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded font-semibold">
                          Recomendado primero
                        </span>
                      </div>
                      <pre className="font-mono text-xs sm:text-sm bg-[#0B2038] text-white px-3.5 py-2.5 rounded-lg border border-slate-800 overflow-x-auto select-all">
                        <code className="text-emerald-400 font-semibold">chkdsk E:</code>
                      </pre>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        Ejecutar <code className="font-mono text-primary font-bold">chkdsk</code> sin parámetros analiza la estructura del volumen
                        e informa de posibles errores lógicos <strong className="text-primary font-medium">sin escribir cambios en el dispositivo</strong>.
                        Es la prueba de diagnóstico ideal para verificar si el sistema de archivos está corrupto sin exponer la unidad a escrituras.
                      </p>
                    </div>

                    {/* Modo 2: Reparación lógica */}
                    <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-telemetry-amber uppercase tracking-wider">
                          2. Reparación de errores lógicos (Modifica la estructura)
                        </span>
                        <span className="text-[11px] font-mono bg-amber-100 text-amber-800 px-2 py-0.5 rounded font-semibold">
                          Solo tras respaldar
                        </span>
                      </div>
                      <pre className="font-mono text-xs sm:text-sm bg-[#0B2038] text-white px-3.5 py-2.5 rounded-lg border border-slate-800 overflow-x-auto select-all">
                        <code className="text-emerald-400 font-semibold">chkdsk E: /f</code>
                      </pre>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        El parámetro <code className="font-mono font-bold">/f</code> corrige activamente las inconsistencias del sistema de archivos.
                        <strong className="text-primary font-medium"> Modifica el disco</strong>: para restablecer la coherencia de la tabla de archivos,
                        CHKDSK puede truncar archivos dañados o descartar cadenas huérfanas de clústeres. Úsalo únicamente si ya has asegurado tus archivos legibles.
                      </p>
                    </div>

                    {/* Modo 3: Sectores defectuosos */}
                    <div className="p-4 rounded-xl bg-surface-container-low border border-border-hairline space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-bold text-telemetry-crimson uppercase tracking-wider">
                          3. Búsqueda de sectores físicos defectuosos (Lectura intensiva)
                        </span>
                        <span className="text-[11px] font-mono bg-red-100 text-red-800 px-2 py-0.5 rounded font-semibold">
                          Carga extrema
                        </span>
                      </div>
                      <pre className="font-mono text-xs sm:text-sm bg-[#0B2038] text-white px-3.5 py-2.5 rounded-lg border border-slate-800 overflow-x-auto select-all">
                        <code className="text-emerald-400 font-semibold">chkdsk E: /r</code>
                      </pre>
                      <p className="text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                        El modificador <code className="font-mono font-bold">/r</code> localiza sectores físicos defectuosos y recupera la información legible,
                        incluyendo implícitamente la funcionalidad de <code className="font-mono">/f</code>. Realiza un escaneo de lectura intensivo
                        sobre la totalidad de la unidad flash. Si la memoria está físicamente degradada, este estrés continuo puede acelerar el fallo definitivo del chip.
                      </p>
                    </div>
                  </div>

                  <Callout type="danger" title="Cuándo detenerse y recurrir a un profesional de recuperación">
                    <p className="leading-relaxed">
                      Si durante el escaneo observas que CHKDSK se bloquea repetidamente, si la unidad genera errores continuos de dispositivo de E/S,
                      si se desconecta de repente del puerto o si el Explorador de archivos deja de responder,{" "}
                      <strong className="text-red-950 font-bold">detén el proceso de inmediato</strong>. No insistas con comandos de lectura o reparación reiterados.
                      Forzar ciclos intensivos sobre una memoria en degradación física reduce drásticamente las opciones de rescate.
                      Si los datos son críticos e irremplazables, desconecta la unidad con seguridad y consulta a un laboratorio profesional de recuperación de datos.
                    </p>
                  </Callout>
                </div>
              </section>

              {/* Sección 8: Fallo de hardware y límite NAND */}
              <section id="fallo-hardware" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-status-danger font-bold uppercase tracking-wider block mb-1">
                    PASO 5 // DIAGNÓSTICO AVANZADO DE HARDWARE
                  </span>
                  <h2 className="editorial-h2">
                    Paso 5: Triage de degradación física y mecanismos de protección
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Si has completado todos los pasos previos (no hay conmutador físico en el dispositivo,
                    Diskpart reportó atributos borrados con éxito, no existen directivas de registro restrictivas
                    y la memoria continúa rechazando escrituras en otros ordenadores independientes), es imprescindible
                    comprender la realidad física del almacenamiento de estado sólido.
                  </p>
                </div>

                <div className="bg-surface-tech-dark text-white rounded-2xl border border-border-tech p-6 sm:p-8 space-y-5">
                  <div className="flex items-center gap-2.5 text-telemetry-amber font-mono text-xs font-bold uppercase tracking-wider">
                    <span className="w-2.5 h-2.5 rounded-full bg-telemetry-amber"></span>
                    Mecanismo de protección y posibles causas a nivel de hardware
                  </div>

                  <p className="font-body text-sm sm:text-base text-surface-variant leading-relaxed">
                    Las memorias USB están compuestas por una controladora (un microprocesador que gestiona la comunicación
                    y el almacenamiento) y uno o varios chips de memoria flash NAND. A diferencia de un disco mecánico tradicional,
                    las celdas de memoria flash experimentan desgaste físico con cada ciclo de escritura y borrado.
                  </p>

                  <div className="p-4 rounded-xl bg-surface-tech-terminal border border-border-tech space-y-3">
                    <h4 className="font-headline text-sm font-bold text-telemetry-emerald">
                      ¿Por qué una memoria flash puede pasar a modo de solo lectura?
                    </h4>
                    <div className="space-y-2 text-xs sm:text-sm text-surface-variant leading-relaxed">
                      <p>
                        <strong className="text-white font-medium">1. Hecho documentado:</strong> Las celdas de memoria flash
                        tienen una durabilidad finita. Las operaciones reiteradas de escritura provocan la degradación paulatina
                        de la capa de óxido que retiene la carga eléctrica.
                      </p>
                      <p>
                        <strong className="text-white font-medium">2. Posible respuesta de la controladora:</strong> En muchos
                        diseños de memorias flash y unidades de estado sólido, el firmware del dispositivo incorpora rutinas de contingencia.
                        Si la controladora detecta una acumulación crítica de errores de corrección (ECC) o se agotan los bloques disponibles
                        para reasignación, puede responder rechazando nuevas operaciones de escritura. Este mecanismo de seguridad defensivo busca
                        evitar la corrupción o pérdida total de la estructura de datos existente, permitiendo al usuario leer los archivos accesibles.
                      </p>
                      <p>
                        <strong className="text-white font-medium">3. Límite de diagnóstico:</strong> El mensaje genérico «El disco está protegido
                        contra escritura» en Windows no permite determinar por sí solo, sin instrumental de laboratorio ni utilidades de diagnóstico
                        a bajo nivel, el estado físico exacto de los componentes. Sin embargo, si la unidad rechaza sistemáticamente cualquier
                        escritura en distintos sistemas operativos y equipos tras haber descartado bloqueos de software, la probabilidad de un fallo
                        físico o del microcódigo del dispositivo es muy elevada.
                      </p>
                    </div>
                  </div>

                  <p className="font-body text-xs sm:text-sm text-surface-variant leading-relaxed">
                    Ninguna orden de software de Windows ni programa de formateo puede revertir un bloqueo determinado internamente
                    por la electrónica o el microcódigo del dispositivo. Forzar herramientas invasivas de reprogramación en este estado
                    suele provocar la pérdida definitiva de comunicación con la controladora, impidiendo cualquier lectura posterior de los archivos.
                  </p>
                </div>

                <Callout type="danger" title="Cuándo detenerse definitivamente">
                  <p className="leading-relaxed">
                    Si tu memoria USB permite leer pero rechaza cualquier escritura en varios ordenadores
                    diferentes tras aplicar Diskpart, <strong className="font-bold text-red-950">el dispositivo no es fiable para seguir utilizándose</strong>.
                    Copia todos los datos importantes a tu ordenador, retira la memoria del uso habitual y sustitúyela por una nueva.
                    Continuar almacenando información sensible en un dispositivo con síntomas de degradación física conlleva un riesgo crítico de pérdida permanente.
                  </p>
                </Callout>
              </section>

              {/* Sección 9: Verificación final */}
              <section id="verificacion-final" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    VALIDACIÓN TÉCNICA // CONTROL DE CALIDAD
                  </span>
                  <h2 className="editorial-h2">
                    Comprobación final: cómo verificar si el problema se ha resuelto
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Una vez realizados los pasos prudentes de desbloqueo, realiza estas tres pruebas
                    sencillas para verificar que la memoria USB vuelve a ser 100% operativa:
                  </p>
                </div>

                <div className="bg-surface-canvas rounded-2xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-4">
                  <ul className="space-y-3.5 text-sm sm:text-base text-on-surface">
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        1
                      </span>
                      <div>
                        <strong className="text-primary font-semibold">Prueba de creación:</strong> Abre el Explorador de archivos, entra en la memoria USB, haz clic derecho en un área vacía y selecciona <span className="font-medium text-secondary">«Nuevo &gt; Documento de texto»</span>. Si el archivo se crea sin mostrar la alerta de protección contra escritura, la escritura está rehabilitada.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        2
                      </span>
                      <div>
                        <strong className="text-primary font-semibold">Prueba de modificación y borrado:</strong> Escribe una palabra dentro del archivo creado, guárdalo y luego elimínalo pulsando <Kbd>Supr</Kbd>. Si se borra con normalidad, las operaciones de modificación de la tabla de archivos son plenamente funcionales.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-secondary-container text-on-secondary-container font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                        3
                      </span>
                      <div>
                        <strong className="text-primary font-semibold">Prueba de persistencia tras reconexión:</strong> Expulsa la memoria de forma segura desde la bandeja del sistema, desconéctala físicamente del puerto, espera 5 segundos y vuelve a enchufarla. Comprueba que el estado desbloqueado se mantiene y no regresa a solo lectura.
                      </div>
                    </li>
                  </ul>
                </div>
              </section>

              {/* Sección 10: FAQ */}
              <section id="faq" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    RESOLUCIÓN DE DUDAS // PREGUNTAS FRECUENTES
                  </span>
                  <h2 className="editorial-h2">
                    Preguntas frecuentes sobre la protección contra escritura en USB
                  </h2>
                </div>

                <div className="space-y-4">
                  {faqItems.map((faq, index) => (
                    <details
                      key={index}
                      className="group p-5 rounded-xl bg-surface-canvas border border-border-hairline transition-all duration-200 open:shadow-xs"
                    >
                      <summary className="font-headline font-bold text-base sm:text-lg text-primary cursor-pointer list-none flex items-center justify-between gap-4">
                        <span>{faq.question}</span>
                        <span className="text-secondary font-mono text-lg transition-transform duration-200 group-open:rotate-45 shrink-0">
                          +
                        </span>
                      </summary>
                      <div className="mt-3.5 pt-3.5 border-t border-border-hairline font-body text-sm sm:text-base text-on-surface-variant leading-relaxed">
                        <p>{faq.answer}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </section>

              {/* Fuentes y Referencias Técnicas */}
              <section className="pt-6 border-t border-border-hairline space-y-3">
                <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-on-surface-variant">
                  Fuentes técnicas oficiales consultadas
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-on-surface-variant">
                  <li className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                    <strong className="font-semibold text-primary">Microsoft Learn (attributes disk):</strong>
                    <a
                      href="https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/attributes-disk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline break-all"
                    >
                      https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/attributes-disk
                    </a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                    <strong className="font-semibold text-primary">Microsoft Learn (chkdsk):</strong>
                    <a
                      href="https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/chkdsk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline break-all"
                    >
                      https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/chkdsk
                    </a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                    <strong className="font-semibold text-primary">Microsoft Learn (diskpart):</strong>
                    <a
                      href="https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/diskpart"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline break-all"
                    >
                      https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/diskpart
                    </a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                    <strong className="font-semibold text-primary">Microsoft Learn (Directivas de almacenamiento extraíble USB):</strong>
                    <a
                      href="https://learn.microsoft.com/es-es/windows/security/operating-system-security/device-management/control-usb-devices-using-intune-and-gpo"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-secondary hover:underline break-all"
                    >
                      https://learn.microsoft.com/es-es/windows/security/operating-system-security/device-management/control-usb-devices-using-intune-and-gpo
                    </a>
                  </li>
                  <li className="flex flex-col sm:flex-row sm:items-baseline gap-1">
                    <strong className="font-semibold text-primary">SD Association:</strong>
                    <span>Especificaciones estándar sobre el mecanismo mecánico de protección contra escritura (Write Protect switch) en formato SD físico.</span>
                  </li>
                </ul>
              </section>

              {/* Artículos y soluciones relacionadas */}
              <section className="pt-8 border-t border-border-hairline space-y-6">
                <h2 className="editorial-h2">
                  Guías relacionadas de almacenamiento y recuperación
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Card
                    href="/almacenamiento"
                    className="flex flex-col justify-between"
                  >
                    <div>
                      <Badge variant="teal" size="sm" className="mb-2.5">
                        Centro de Almacenamiento
                      </Badge>
                      <CardTitle className="text-base sm:text-lg">
                        Diagnóstico integral de memorias USB y discos duros
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm">
                        Explora todas las soluciones técnicas para dispositivos no reconocidos, formateo seguro y gestión de particiones.
                      </CardDescription>
                    </div>
                    <CardMeta>
                      <span className="text-brand-teal-dark font-medium text-xs sm:text-sm">
                        Ver centro de almacenamiento →
                      </span>
                    </CardMeta>
                  </Card>

                  <Card
                    href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
                    className="flex flex-col justify-between"
                  >
                    <div>
                      <Badge variant="navy" size="sm" className="mb-2.5">
                        Rendimiento &amp; Hardware
                      </Badge>
                      <CardTitle className="text-base sm:text-lg">
                        Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero
                      </CardTitle>
                      <CardDescription className="text-xs sm:text-sm">
                        Optimización práctica paso a paso: qué cambiar, cómo medir resultados y qué componentes conviene actualizar.
                      </CardDescription>
                    </div>
                    <CardMeta>
                      <span className="text-brand-teal-dark font-medium text-xs sm:text-sm">
                        Ver guía de rendimiento →
                      </span>
                    </CardMeta>
                  </Card>
                </div>
              </section>

              {/* Enlace de regreso al Hub */}
              <div className="pt-6 text-center">
                <Link
                  href="/almacenamiento"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-teal-dark hover:underline"
                >
                  ← Volver al Centro de Almacenamiento
                </Link>
              </div>

            </article>
          </div>
        </div>
      </main>
    </>
  );
}
