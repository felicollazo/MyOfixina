import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import Callout from "@/components/content/Callout";
import Kbd from "@/components/ui/Kbd";
import Badge from "@/components/ui/Badge";
import TechnicalDiagram from "@/components/content/TechnicalDiagram";
import ArticleTOC from "@/components/content/ArticleTOC";
import DiagnosticComparison from "@/components/content/DiagnosticComparison";

export const metadata: Metadata = {
  title: {
    absolute: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
  },
  description:
    "Guía práctica para poner a punto un PC antiguo sin comprar nada: qué cambiar, cómo medir si funciona de verdad y qué no merece la pena tocar.",
  alternates: {
    canonical:
      "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/",
  },
  openGraph: {
    title:
      "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero | MyOfixina",
    description:
      "Guía práctica para poner a punto un PC antiguo sin comprar nada: qué cambiar, cómo medir si funciona de verdad y qué no merece la pena tocar.",
    url: "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/",
    type: "article",
    locale: "es_ES",
    siteName: "MyOfixina",
  },
};

export default function MejorarPCAntiguoPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "TechArticle",
        "@id":
          "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/#article",
        headline:
          "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
        description:
          "Guía práctica para poner a punto un PC antiguo sin comprar nada: qué cambiar, cómo medir si funciona de verdad y qué no merece la pena tocar.",
        url: "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/",
        inLanguage: "es-ES",
        datePublished: "2026-10-08",
        dateModified: "2026-10-14",
        publisher: {
          "@type": "Organization",
          name: "MyOfixina",
          url: "https://myofixina.com",
        },
        mainEntityOfPage:
          "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/",
      },
      {
        "@type": "FAQPage",
        "@id":
          "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero/#faq",
        mainEntity: [
          {
            "@type": "Question",
            name: "¿Cuánto puede mejorar realmente mi PC con estos cambios?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Depende del estado inicial del equipo. Un ordenador que lleva años acumulando programas de inicio o que sufre un problema concreto de mantenimiento puede beneficiarse más que otro que ya está bien configurado. No existe un porcentaje universal. Mide tu punto de partida y compara los resultados después de cada cambio.",
            },
          },
          {
            "@type": "Question",
            name: "¿Es seguro desactivar programas de inicio?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Puede serlo si identificas correctamente los programas y desactivas únicamente aquellos que no necesitas iniciar automáticamente. No desactives componentes de seguridad, controladores o utilidades esenciales sin saber qué hacen. Desactivar un programa del inicio normalmente no lo desinstala, y puedes volver a habilitarlo si lo necesitas.",
            },
          },
          {
            "@type": "Question",
            name: "¿Vale la pena limpiar el polvo si mi PC no hace mucho ruido?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Puede merecer la pena como mantenimiento, pero el ruido no es suficiente para determinar si existe un problema térmico. Si sospechas que el polvo está limitando el rendimiento, compara las temperaturas y el comportamiento del equipo bajo una carga similar antes y después de la limpieza.",
            },
          },
          {
            "@type": "Question",
            name: "¿Y si después de todo esto mi PC sigue yendo lento?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Es posible que el problema esté relacionado con el hardware, el almacenamiento, las temperaturas, una aplicación concreta u otra causa que todavía no hayas identificado. El siguiente paso es investigar qué limita realmente el rendimiento antes de comprar componentes o realizar cambios más complejos.",
            },
          },
          {
            "@type": "Question",
            name: "¿Tengo que instalar un programa para optimizar mi PC?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No necesariamente. Para revisar programas de inicio, procesos, almacenamiento y efectos visuales puedes empezar con herramientas integradas en Windows. Si necesitas investigar temperaturas, frecuencias o comportamiento bajo carga, puedes valorar herramientas de monitorización adecuadas, descargadas desde sus fuentes oficiales.",
            },
          },
          {
            "@type": "Question",
            name: "¿Es mejor aplicar todos los cambios de una vez?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "No. Es preferible realizar un cambio, repetir las mediciones y comprobar el resultado antes de pasar al siguiente. De este modo reduces la dificultad de identificar qué ha funcionado y qué podría haber causado un problema.",
            },
          },
        ],
      },
    ],
  };

  const tocItems = [
    { id: "punto-partida", label: "Identifica tu punto de partida" },
    { id: "metodologia", label: "El ciclo seguro de optimización" },
    { id: "software-inicio", label: "Programas de inicio en Windows" },
    { id: "software-energia", label: "Plan de energía y rendimiento" },
    { id: "software-efectos", label: "Efectos visuales y respuesta" },
    { id: "software-disco", label: "Espacio en disco y temporales" },
    { id: "software-procesos", label: "Procesos en segundo plano" },
    { id: "mantenimiento-polvo", label: "Mantenimiento físico y polvo" },
    { id: "limites-hardware", label: "Límites reales: HDD vs. SSD" },
    { id: "riesgos-matices", label: "Riesgos y qué no tocar" },
    { id: "faq", label: "Preguntas frecuentes" },
  ];

  const diagnosticMetrics = [
    {
      label: "Carga y tiempo de respuesta al arrancar",
      before: "Múltiples servicios y aplicaciones compitiendo por disco y CPU; el escritorio tarda en responder.",
      after: "Arranque limpio con solo los servicios esenciales; respuesta ágil del puntero e iconos.",
    },
    {
      label: "Programas residentes en segundo plano",
      before: "Lanzadores, utilidades, mensajería y sincronizadores consumiendo memoria de forma continua.",
      after: "Se ejecutan únicamente cuando tú decides abrirlos de forma manual para trabajar o jugar.",
    },
    {
      label: "Margen de memoria RAM disponible",
      before: "Gran parte de la memoria reservada por procesos inactivos, reduciendo el margen de maniobra.",
      after: "Memoria despejada y disponible para el navegador habitual y tus programas principales.",
    },
    {
      label: "Comportamiento del disco mecánico (HDD)",
      before: "Cola de lectura saturada durante minutos mientras el cabezal atiende decenas de peticiones simultáneas.",
      after: "Menor contención de accesos simultáneos y reducción de tirones mecánicos prolongados.",
    },
    {
      label: "Apertura del navegador de uso diario",
      before: "Retardo apreciable con ventanas en blanco y bloqueos temporales al cargar varias pestañas.",
      after: "Apertura más fluida y respuesta inmediata de la interfaz al empezar a navegar.",
    },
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
              { label: "Rendimiento", href: "/#areas" },
              {
                label:
                  "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
              },
            ]}
          />
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-secondary-container/40 text-on-secondary-container font-mono text-xs font-bold">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
              PROCEDIMIENTO REVERSIBLE
            </span>
            <span className="text-on-surface-variant text-xs hidden md:inline font-mono">
              Windows 11 &amp; 10 • 0 €
            </span>
          </div>
        </div>
      </div>

      {/* Cabecera Editorial Principal */}
      <header className="w-full bg-surface-canvas border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-8 pb-10">
          <div className="max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2 sm:gap-3">
              <Badge variant="navy">HARDWARE &amp; RENDIMIENTO</Badge>
              <Badge variant="neutral">GUÍA PASO A PASO</Badge>
              <span className="editorial-meta text-xs sm:text-[13px] px-2.5 py-1 rounded bg-surface-container-high font-medium">
                10 min de lectura práctica
              </span>
              <span className="editorial-meta text-xs sm:text-[13px] hidden sm:inline">
                Revisión 2.1 • Herramientas nativas
              </span>
            </div>

            <h1 className="editorial-h1">
              Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero
            </h1>

            <p className="editorial-lead">
              Guía práctica para poner a punto tu ordenador sin comprar nada:
              qué cambiar paso a paso, cómo medir si funciona de verdad y qué
              ajustes no merece la pena tocar.
            </p>

            {/* Ficha técnica informativa */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 sm:gap-x-5 text-xs sm:text-sm py-3 px-3.5 sm:px-5 bg-surface-container-low rounded-xl border border-border-hairline font-medium text-on-surface">
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Dificultad:</span>
                <span className="font-bold text-primary">Fácil / Media</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Coste:</span>
                <span className="font-bold text-secondary">0 € (Nativo)</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Sistemas:</span>
                <span className="font-bold text-primary">Windows 11 / 10</span>
              </div>
              <span className="text-outline-variant select-none hidden sm:inline">•</span>
              <div className="flex items-center gap-2">
                <span className="text-on-surface-variant">Riesgo:</span>
                <span className="font-bold text-telemetry-emerald">Bajo (Reversible)</span>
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
                  La lentitud de un PC antiguo no siempre se arregla gastando dinero.
                  Reduciendo programas de inicio innecesarios, ajustando efectos visuales
                  y limpiando el polvo del disipador puedes recuperar agilidad de respuesta.
                  Si tu equipo tiene un disco duro mecánico (HDD), explicamos por qué
                  un disco sólido (SSD) es la única inversión que transforma de verdad el equipo.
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
            
            {/* Columna Lateral Izquierda (4 columnas): TOC Adhesivo y Fichas */}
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
                    Cuenta de usuario con permisos de administrador.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    Windows 10 o Windows 11 instalado.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="text-secondary font-bold">✓</span>
                    Un cronómetro (el del móvil) para medir antes y después.
                  </li>
                  <li className="flex items-center gap-2 text-status-danger font-medium">
                    <span className="text-status-danger font-bold">✕</span>
                    No requiere instalar aplicaciones de terceros.
                  </li>
                </ul>
              </div>

              {/* Tarjeta de Seguridad y Confianza */}
              <div className="p-5 rounded-xl bg-surface-tech-dark text-white border border-border-tech shadow-xs space-y-2.5">
                <div className="flex items-center gap-2 text-telemetry-emerald font-headline text-xs font-bold uppercase tracking-wider">
                  <span className="w-2 h-2 rounded-full bg-telemetry-emerald"></span>
                  Garantía de Seguridad
                </div>
                <p className="font-body text-xs text-surface-variant leading-relaxed">
                  En MyOfixina nunca recomendamos programas de limpieza que modifiquen
                  el registro ni scripts agresivos. Todos los pasos son estándar de
                  Windows y totalmente reversibles.
                </p>
              </div>
            </aside>

            {/* Columna Principal de Contenido (8 columnas) */}
            <article className="lg:col-span-8 space-y-12 order-1 lg:order-2 min-w-0 max-w-full">
              
              {/* Introducción Editorial */}
              <section className="editorial-body space-y-5">
                <p>
                  Si tienes un PC de varios años y notas que cada vez responde peor, lo
                  primero que hay que decir es esto:{" "}
                  <strong className="font-bold text-primary">
                    no todos los síntomas de «PC antiguo lento» tienen la misma causa, y
                    no todos se arreglan gastando dinero
                  </strong>
                  .
                </p>
                <p>
                  Una parte importante del rendimiento perdido en equipos antiguos suele
                  estar relacionada con años de acumulación de programas que arrancan
                  solos, configuraciones poco adecuadas para el uso actual, problemas
                  de mantenimiento térmico o procesos que consumen recursos en segundo plano. En
                  otros casos, la limitación está en la propia tecnología del hardware.
                </p>
                <p>
                  Esta guía reúne los cambios que realmente merece la pena revisar en un equipo
                  antiguo. En cada caso explicamos qué puedes esperar, qué limitaciones
                  tiene y cómo comprobar si ha funcionado en tu PC con mediciones objetivas.
                </p>
              </section>

              {/* 1. Identifica tu punto de partida */}
              <section id="punto-partida" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    FASE 01 // DIAGNÓSTICO PREVIO
                  </span>
                  <h2 className="editorial-h2">
                    Antes de empezar: identifica tu punto de partida
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Antes de modificar cualquier ajuste del sistema, conviene responder
                    a una pregunta fundamental:{" "}
                    <strong className="font-semibold text-primary">
                      ¿dónde se produce exactamente el embudo de velocidad?
                    </strong>
                  </p>
                  <p>
                    El rendimiento no se degrada en abstracto. Se frena en un componente concreto
                    cuando alcanza su límite físico o lógico: el procesador (CPU), la memoria RAM,
                    el disco de almacenamiento o la temperatura.
                  </p>
                </div>

                {/* Diagrama 1: Cuello de botella */}
                <TechnicalDiagram
                  src="/images/diagrama-cuello-botella.svg"
                  alt="Esquema diagnóstico para identificar si el cuello de botella es CPU, Memoria, Disco o Temperatura en Windows"
                  caption="Los 4 componentes principales que pueden limitar la velocidad de un PC antiguo. Abrir el Administrador de tareas te permite verificar cuál de ellos se encuentra al 100% durante tus tareas habituales."
                  badge="DIAGRAMA DIAGNÓSTICO"
                />

                <div className="editorial-body space-y-4">
                  <p className="font-semibold text-primary">
                    Anota tus números de partida antes de cambiar nada:
                  </p>
                  <p>
                    Coge el cronómetro del teléfono y mide exactamente cuánto tarda tu ordenador
                    en completar dos acciones cotidianas:
                  </p>
                  <ul className="space-y-2 list-disc list-inside pl-2">
                    <li>
                      <strong className="font-medium text-primary">Tiempo de arranque:</strong>{" "}
                      desde que pulsas el botón de encendido hasta que el escritorio se muestra estable y el cursor deja de cargar.
                    </li>
                    <li>
                      <strong className="font-medium text-primary">Tiempo de apertura del navegador:</strong>{" "}
                      cuántos segundos tarda en abrirse tu navegador habitual (Chrome, Edge o Firefox) recién encendido el equipo.
                    </li>
                  </ul>
                  <p className="editorial-meta text-xs sm:text-sm">
                    No necesitas medirlo todo. Anota estos dos datos en un papel; serán tu referencia objetiva para saber si cada ajuste ha servido de algo o si conviene revertirlo.
                  </p>
                </div>
              </section>

              {/* 2. Metodología MyOfixina */}
              <section id="metodologia" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    FASE 02 // MÉTODO DE TRABAJO
                  </span>
                  <h2 className="editorial-h2">
                    El ciclo seguro: Medir → Cambiar una sola cosa → Volver a medir
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    El error más común al intentar acelerar un ordenador es aplicar
                    diez trucos diferentes al mismo tiempo sin orden ni comprobación.
                  </p>
                  <p>
                    Si cambias diez ajustes a la vez y el ordenador mejora, no sabrás
                    cuál ha marcado la diferencia. Y si el ordenador empieza a dar errores
                    o se comporta de forma extraña, no podrás saber qué cambio ha sido el culpable.
                  </p>
                </div>

                {/* Diagrama 2: Método de trabajo */}
                <TechnicalDiagram
                  src="/images/diagrama-metodo-medir-cambiar.svg"
                  alt="Infografía del ciclo metodológico seguro de MyOfixina: Medir punto de partida, aplicar una sola modificación y volver a medir."
                  caption="Principio metodológico fundamental: aplicar un solo cambio por ciclo permite atribuir resultados con total certeza y revertir cualquier ajuste que no aporte ventajas tangibles."
                  badge="REGLA METODOLÓGICA"
                />
              </section>

              {/* 3. Cambios de software paso a paso */}
              <section id="software-inicio" className="space-y-8 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    FASE 03 // PROCEDIMIENTOS DE SOFTWARE
                  </span>
                  <h2 className="editorial-h2">
                    Cambios de software: los que merece la pena revisar
                  </h2>
                  <p className="editorial-meta text-sm mt-1">
                    Ajustes nativos de Windows, completamente reversibles y sin instalar herramientas sospechosas.
                  </p>
                </div>

                {/* Paso 1: Programas de inicio */}
                <div className="bg-surface-canvas rounded-xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      1
                    </span>
                    <h3 className="editorial-h3">
                      Revisa los programas que arrancan con Windows
                    </h3>
                  </div>

                  <div className="editorial-body space-y-4">
                    <p>
                      Cada programa que se inicia automáticamente añade tiempo al arranque
                      y consume memoria RAM en segundo plano de forma continuada, aunque no lo
                      estés utilizando. En un equipo antiguo con recursos limitados,
                      reducir estos programas es casi siempre la medida gratuita más eficaz.
                    </p>

                    <p>
                      Abre el Administrador de tareas presionando el atajo{" "}
                      <span className="inline-flex items-center gap-1 font-mono text-xs">
                        <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Esc</Kbd>
                      </span>{" "}
                      y haz clic en la pestaña{" "}
                      <strong className="font-semibold text-primary">
                        Aplicaciones de inicio
                      </strong>
                      .
                    </p>
                  </div>

                  {/* Diagrama 3: Decisión de inicio */}
                  <TechnicalDiagram
                    src="/images/diagrama-programas-inicio.svg"
                    alt="Esquema de decisión para aplicaciones de inicio en Windows: qué programas es seguro desactivar y cuáles conservar"
                    caption="Criterio de seguridad para el Administrador de tareas: desactiva lanzadores de juegos y mensajería secundaria; mantén siempre los controladores de sonido, panel gráfico y seguridad."
                    badge="CRITERIO DE DECISIÓN"
                  />

                  <Callout
                    type="warning"
                    title="Precaución con componentes que no conozcas"
                  >
                    <p>
                      No desactives componentes cuyo nombre desconozcas sin investigar
                      primero su función en un buscador. Si tienes dudas sobre un elemento
                      relacionado con el audio, la seguridad o el teclado de tu portátil, déjalo
                      como está. Desactivar una aplicación del inicio no la borra ni la desinstala:
                      puedes volver a habilitarla en cualquier momento desde la misma ventana.
                    </p>
                  </Callout>

                  {/* Bloque Comprobación */}
                  <div className="p-4 sm:p-5 rounded-lg bg-surface-container-low border border-border-hairline space-y-1.5">
                    <div className="flex items-center gap-2 text-secondary font-heading font-bold text-sm sm:text-base">
                      <span aria-hidden="true">✓</span>
                      <h4>Cómo comprobar si ha funcionado</h4>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-on-surface leading-relaxed">
                      Reinicia el ordenador y mide el tiempo de arranque con el cronómetro.
                      Comprueba también si el escritorio responde con mayor soltura durante los
                      primeros minutos de uso. La mejora dependerá de cuántos programas innecesarios
                      arrancaban antes.
                    </p>
                  </div>
                </div>

                {/* Paso 2: Plan de energía */}
                <div id="software-energia" className="bg-surface-canvas rounded-xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      2
                    </span>
                    <h3 className="editorial-h3">
                      Revisa el plan de energía de Windows
                    </h3>
                  </div>

                  <div className="editorial-body space-y-4">
                    <p>
                      Los planes de energía de Windows gestionan la frecuencia con la que el
                      procesador sube o baja de velocidad según la carga de trabajo. En algunos
                      equipos de sobremesa antiguos, un perfil de energía excesivamente conservador
                      (como «Economizador») puede retrasar innecesariamente la respuesta del procesador.
                    </p>
                    <p>
                      Para revisarlo, pulsa la tecla Windows, escribe{" "}
                      <strong className="font-semibold text-primary">
                        Elegir un plan de energía
                      </strong>{" "}
                      y pulsa Enter.
                    </p>

                    <div className="p-4 rounded-lg bg-surface-container-low border border-border-hairline text-xs sm:text-sm space-y-2">
                      <p className="font-bold text-primary">
                        Pautas clave para configurar el plan de energía:
                      </p>
                      <ul className="space-y-1.5 list-disc list-inside text-on-surface-variant">
                        <li>En equipos de sobremesa, el perfil «Equilibrado» suele ser el más estable y adecuado.</li>
                        <li>Si pruebas «Alto rendimiento», observa si notas más fluidez; si no hay diferencia, vuelve a «Equilibrado».</li>
                        <li>En portátiles con batería, «Alto rendimiento» consumirá más energía y calentará más el chasis.</li>
                      </ul>
                    </div>
                  </div>

                  {/* Bloque Comprobación */}
                  <div className="p-4 sm:p-5 rounded-lg bg-surface-container-low border border-border-hairline space-y-1.5">
                    <div className="flex items-center gap-2 text-secondary font-heading font-bold text-sm sm:text-base">
                      <span aria-hidden="true">✓</span>
                      <h4>Cómo comprobar si ha funcionado</h4>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-on-surface leading-relaxed">
                      Ejecuta la tarea habitual en la que notabas retraso (por ejemplo, abrir documentos pesados o reproducir vídeo). Si la respuesta es igual, mantén el perfil Equilibrado para no elevar el consumo innecesariamente.
                    </p>
                  </div>
                </div>

                {/* Paso 3: Efectos visuales */}
                <div id="software-efectos" className="bg-surface-canvas rounded-xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      3
                    </span>
                    <h3 className="editorial-h3">
                      Reduce los efectos visuales y animaciones innecesarias
                    </h3>
                  </div>

                  <div className="editorial-body space-y-4">
                    <p>
                      Windows incluye sombras bajo las ventanas, animaciones al minimizar y
                      transparencias translúcidas. En un procesador antiguo o con gráfica integrada
                      muy básica, calcular estas animaciones puede restar agilidad a las ventanas.
                    </p>
                    <p>
                      Busca en Inicio{" "}
                      <strong className="font-semibold text-primary">
                        Ajustar la apariencia y el rendimiento de Windows
                      </strong>
                      . Selecciona «Personalizar» y desactiva las animaciones de minimizar,
                      las sombras de ventanas y las transparencias. Mantén activada la opción
                      «Suavizar bordes para las fuentes de pantalla» para no perder nitidez en los textos.
                    </p>
                  </div>

                  {/* Bloque Comprobación */}
                  <div className="p-4 sm:p-5 rounded-lg bg-surface-container-low border border-border-hairline space-y-1.5">
                    <div className="flex items-center gap-2 text-secondary font-heading font-bold text-sm sm:text-base">
                      <span aria-hidden="true">✓</span>
                      <h4>Cómo comprobar si ha funcionado</h4>
                    </div>
                    <p className="font-body text-xs sm:text-sm text-on-surface leading-relaxed">
                      Abre y cierra ventanas del Explorador de archivos. Comprueba si el cambio entre aplicaciones se siente instantáneo y sin tirones gráficos.
                    </p>
                  </div>
                </div>

                {/* Paso 4: Espacio en disco y temporales */}
                <div id="software-disco" className="bg-surface-canvas rounded-xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      4
                    </span>
                    <h3 className="editorial-h3">
                      Libera espacio en el disco y limpia archivos temporales
                    </h3>
                  </div>

                  <div className="editorial-body space-y-4">
                    <p>
                      Tener un disco casi lleno (con menos del 10% o 15% de espacio libre)
                      puede ralentizar el sistema operativo, ya que Windows necesita espacio
                      libre continuo para la memoria virtual (archivo de paginación) y las
                      actualizaciones automáticas.
                    </p>
                    <p>
                      Accede a{" "}
                      <strong className="font-semibold text-primary">
                        Configuración → Sistema → Almacenamiento
                      </strong>{" "}
                      y pulsa en «Archivos temporales». Windows te mostrará descargas antiguas,
                      versiones anteriores de actualizaciones e historiales de caché que puedes
                      eliminar con total seguridad.
                    </p>
                  </div>

                  <Callout type="tip" title="Sensor de almacenamiento de Windows">
                    <p>
                      Puedes activar el «Sensor de almacenamiento» integrado en Windows para que
                      elimine automáticamente los archivos temporales de aplicaciones que ya no se
                      utilizan, evitando que el disco vuelva a llenarse sin que te des cuenta.
                    </p>
                  </Callout>
                </div>

                {/* Paso 5: Procesos en segundo plano */}
                <div id="software-procesos" className="bg-surface-canvas rounded-xl border border-border-hairline p-6 sm:p-8 shadow-xs space-y-5 scroll-mt-24">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-full bg-primary text-white flex items-center justify-center font-heading font-bold text-sm shrink-0">
                      5
                    </span>
                    <h3 className="editorial-h3">
                      Investiga qué procesos consumen recursos en reposo
                    </h3>
                  </div>

                  <div className="editorial-body space-y-4">
                    <p>
                      Abre el Administrador de tareas (
                      <span className="font-mono text-xs">
                        <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Esc</Kbd>
                      </span>
                      ) y quédate observando la pestaña «Procesos» sin abrir ningún programa durante un minuto.
                    </p>
                    <p>
                      En un equipo bien configurado, el uso de CPU en reposo debería oscilar
                      entre el 1% y el 5%. Si observas que un programa desconocido mantiene la CPU
                      o el Disco al 50% o al 100% de forma constante, investiga su nombre en internet
                      para saber si pertenece a una aplicación que puedas desinstalar o configurar.
                    </p>
                  </div>
                </div>

                {/* Tarjeta Bento Comparativa Antes vs Después */}
                <DiagnosticComparison
                  title="Comparativa Cualitativa: Comportamiento Antes vs. Después"
                  subtitle="Ejemplo conceptual de lo que cambia en la experiencia de uso tras aplicar la limpieza de inicio y efectos."
                  beforeTitle="Equipo con software acumulado"
                  afterTitle="Equipo tras la puesta a punto"
                  metrics={diagnosticMetrics}
                  beforeNote="Múltiples programas compitiendo por CPU, disco y memoria RAM desde el primer segundo de encendido."
                  afterNote="Arranque limpio, menor consumo en segundo plano y respuesta ágil al abrir tus herramientas de trabajo."
                  disclaimer="Ejemplo ilustrativo conceptual: los resultados reales dependen del punto de partida de tu ordenador, especialmente de si utilizas disco mecánico (HDD) o de estado sólido (SSD), y del software acumulado. Te recomendamos comprobar tus propios tiempos con un cronómetro."
                />
              </section>

              {/* 4. Mantenimiento físico y refrigeración */}
              <section id="mantenimiento-polvo" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-telemetry-crimson font-bold uppercase tracking-wider block mb-1">
                    FASE 04 // MANTENIMIENTO FÍSICO
                  </span>
                  <h2 className="editorial-h2">
                    Mantenimiento físico: polvo, temperatura y disipación
                  </h2>
                  <p className="editorial-meta text-sm mt-1">
                    El impacto térmico directo en la velocidad del procesador.
                  </p>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Ningún ajuste de Windows servirá de mucho si el ordenador sufre un problema
                    físico de temperatura. Con los años, los ventiladores aspiran polvo del ambiente
                    y lo comprimen contra las aletas de aluminio del disipador.
                  </p>
                  <p>
                    Cuando ese tapón de polvo impide que el aire fresco enfríe el metal, el procesador
                    alcanza su límite de seguridad (habitualmente entre 85 °C y 100 °C) y activa el
                    mecanismo de protección denominado{" "}
                    <strong className="font-semibold text-primary">Thermal Throttling</strong>.
                  </p>
                </div>

                {/* Diagrama 4: Flujo térmico */}
                <TechnicalDiagram
                  src="/images/diagrama-flujo-termico.svg"
                  alt="Esquema explicativo del estrangulamiento térmico y cómo el polvo acumulado en disipadores bloquea la disipación obligando al chip a bajar su frecuencia"
                  caption="Mecanismo de protección térmica: para no destruirse por calor, la CPU reduce sus gigahercios drásticamente, haciendo que el equipo parezca funcionar a cámara lenta."
                  badge="CADENA TÉRMICA EXPLICADA"
                />

                <Callout type="danger" title="Precauciones obligatorias para la limpieza física">
                  <p>
                    Si vas a limpiar el interior de una torre de sobremesa: apaga el equipo y desconecta
                    el cable de la fuente. Sujeta siempre las aspas de los ventiladores con el dedo o un
                    bastoncillo para que no giren libremente al aplicar aire comprimido (hacerlos girar
                    a toda velocidad con aire puede quemar su rodamiento o generar corriente estática).
                    Si tienes un portátil fino y no tienes experiencia abriéndolo, no fuerces las carcasas
                    ni uses herramientas metálicas que puedan rayar la placa.
                  </p>
                </Callout>
              </section>

              {/* 5. Límites reales de hardware: HDD vs SSD */}
              <section id="limites-hardware" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-telemetry-amber font-bold uppercase tracking-wider block mb-1">
                    FASE 05 // LÍMITES TÉCNICOS REALES
                  </span>
                  <h2 className="editorial-h2">
                    Cuándo el software no es suficiente: el límite del disco mecánico
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    Es fundamental ser honestos:{" "}
                    <strong className="font-semibold text-primary">
                      si tu ordenador tiene el sistema operativo instalado en un disco duro mecánico tradicional (HDD), ningún ajuste de software conseguirá que vuele
                    </strong>
                    .
                  </p>
                  <p>
                    Windows 10 y Windows 11 fueron diseñados pensando en discos de estado sólido (SSD).
                    Un disco mecánico depende de un cabezal físico que debe moverse mecánicamente
                    sobre platos giratorios. Cuando Windows solicita cientos de pequeños archivos a la vez,
                    el cabezal no da abasto y el Administrador de tareas muestra el temido «Disco al 100%».
                  </p>
                </div>

                {/* Diagrama 5: HDD vs SSD */}
                <TechnicalDiagram
                  src="/images/diagrama-hdd-vs-ssd.svg"
                  alt="Comparativa técnica entre disco duro mecánico HDD y disco sólido SSD mostrando tiempos de acceso y por qué Windows satura los discos mecánicos"
                  caption="Comparación de tiempos de acceso: un SSD es 200 veces más rápido respondiendo a peticiones aleatorias que un HDD magnético. Es la única modificación física que rejuvenece por completo un PC antiguo."
                  badge="COMPARATIVA FÍSICA"
                />

                <div className="editorial-body space-y-4">
                  <p>
                    Los cambios gratuitos que hemos visto en esta guía (quitar programas de inicio,
                    desactivar animaciones y liberar espacio) ayudan a reducir el número de peticiones
                    que recibe tu disco, logrando que el equipo sea más utilizable.
                  </p>
                  <p>
                    Pero si en el futuro decides realizar una mejora de hardware con presupuesto mínimo,
                    sustituir el disco mecánico del sistema por un disco SSD SATA (cuyo coste suele rondar
                    entre 20 € y 30 €) es la única inversión que transforma radicalmente la experiencia
                    de uso, mucho más que ampliar la memoria RAM o cambiar el procesador.
                  </p>
                </div>
              </section>

              {/* 6. Riesgos y lo que no incluimos a propósito */}
              <section id="riesgos-matices" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-primary font-bold uppercase tracking-wider block mb-1">
                    FASE 06 // CRITERIO Y TRANSPARENCIA
                  </span>
                  <h2 className="editorial-h2">
                    Lo que no recomendamos a propósito: huye de las soluciones milagro
                  </h2>
                </div>

                <div className="editorial-body space-y-4">
                  <p>
                    En internet abundan vídeos y artículos que prometen «multiplicar por diez los FPS»
                    o «acelerar tu PC al máximo con un solo clic». Casi siempre implican descargar
                    programas limpiadores de dudosa procedencia o ejecutar scripts que desactivan servicios
                    críticos de Windows.
                  </p>
                  <p>
                    En MyOfixina evitamos expresamente este tipo de recomendaciones por razones muy claras:
                  </p>
                  <ul className="space-y-3 pl-2">
                    <li className="flex items-start gap-3">
                      <span className="text-status-danger font-bold text-lg mt-[-2px]">•</span>
                      <div>
                        <strong className="font-semibold text-primary">Los limpiadores de registro no aportan velocidad:</strong>{" "}
                        Windows no se ralentiza por tener entradas antiguas en el registro. Sin embargo, un limpiador automático que borre una clave necesaria puede provocar que un programa deje de abrirse o que el sistema no arranque.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-status-danger font-bold text-lg mt-[-2px]">•</span>
                      <div>
                        <strong className="font-semibold text-primary">No desactives la seguridad de Windows:</strong>{" "}
                        Desactivar Windows Defender para «ahorrar un 2% de CPU» deja tu equipo expuesto a malware. El rendimiento ganado no compensa jamás el riesgo de perder tus datos o contraseñas.
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-status-danger font-bold text-lg mt-[-2px]">•</span>
                      <div>
                        <strong className="font-semibold text-primary">Cuidado con las suites de fabricantes:</strong>{" "}
                        Programas como Dragon Center, Armoury Crate o similares suelen consumir más memoria en segundo plano de lo que optimizan. Si no los usas para funciones específicas de hardware, desactívalos del inicio.
                      </div>
                    </li>
                  </ul>
                </div>
              </section>

              {/* 7. Preguntas Frecuentes (FAQ) */}
              <section id="faq" className="space-y-6 scroll-mt-24">
                <div className="border-b border-border-hairline pb-3">
                  <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider block mb-1">
                    FASE 07 // RESOLUCIÓN DE DUDAS
                  </span>
                  <h2 className="editorial-h2">
                    Preguntas frecuentes sobre cómo mejorar un PC antiguo
                  </h2>
                </div>

                <div className="space-y-4">
                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Cuánto puede mejorar realmente mi PC con estos cambios?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      Depende del estado inicial del equipo. Un ordenador que lleva años
                      acumulando programas de inicio o que sufre un problema concreto de
                      mantenimiento puede beneficiarse más que otro que ya está bien
                      configurado. No existe un porcentaje universal. Mide tu punto de
                      partida y compara los resultados después de cada cambio.
                    </p>
                  </details>

                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Es seguro desactivar programas de inicio?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      Puede serlo si identificas correctamente los programas y
                      desactivas únicamente aquellos que no necesitas iniciar
                      automáticamente. No desactives componentes de seguridad,
                      controladores o utilidades esenciales sin saber qué hacen.
                      Desactivar un programa del inicio normalmente no lo desinstala, y
                      puedes volver a habilitarlo si lo necesitas.
                    </p>
                  </details>

                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Vale la pena limpiar el polvo si mi PC no hace mucho ruido?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      Puede merecer la pena como mantenimiento, pero el ruido no es
                      suficiente para determinar si existe un problema térmico. Si
                      sospechas que el polvo está limitando el rendimiento, compara las
                      temperaturas y el comportamiento del equipo bajo una carga similar
                      antes y después de la limpieza.
                    </p>
                  </details>

                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Y si después de todo esto mi PC sigue yendo lento?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      Es posible que el problema esté relacionado con el hardware, el
                      almacenamiento, las temperaturas, una aplicación concreta u otra
                      causa que todavía no hayas identificado. El siguiente paso es
                      investigar qué limita realmente el rendimiento antes de comprar
                      componentes o realizar cambios más complejos.
                    </p>
                  </details>

                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Tengo que instalar un programa para optimizar mi PC?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      No necesariamente. Para revisar programas de inicio, procesos,
                      almacenamiento y efectos visuales puedes empezar con herramientas
                      integradas en Windows. Si necesitas investigar temperaturas,
                      frecuencias o comportamiento bajo carga, puedes valorar
                      herramientas de monitorización adecuadas, descargadas desde sus
                      fuentes oficiales.
                    </p>
                  </details>

                  <details className="group bg-surface-canvas rounded-xl border border-border-hairline p-5 [&_summary::-webkit-details-marker]:hidden shadow-2xs">
                    <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-primary list-none select-none">
                      <span>¿Es mejor aplicar todos los cambios de una vez?</span>
                      <span className="ml-4 shrink-0 text-secondary font-bold text-lg transition-transform group-open:rotate-45">
                        +
                      </span>
                    </summary>
                    <p className="mt-3 font-body text-sm sm:text-base text-on-surface-variant leading-relaxed border-t border-border-hairline pt-3">
                      No. Es preferible realizar un cambio, repetir las mediciones y
                      comprobar el resultado antes de pasar al siguiente. De este modo
                      reduces la dificultad de identificar qué ha funcionado y qué podría
                      haber causado un problema.
                    </p>
                  </details>
                </div>
              </section>

              {/* Pie de artículo con enlaces internos recomendados */}
              <div className="pt-8 border-t border-border-hairline space-y-4">
                <h3 className="font-headline text-base font-bold text-primary">
                  Siguientes guías recomendadas en MyOfixina
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Link
                    href="/quitar-proteccion-escritura-usb"
                    className="p-4 rounded-xl bg-surface-canvas border border-border-hairline hover:border-secondary transition-all group block shadow-2xs"
                  >
                    <span className="font-mono text-xs text-secondary font-semibold uppercase">
                      Almacenamiento
                    </span>
                    <h4 className="font-headline font-bold text-sm sm:text-base text-primary group-hover:text-secondary transition-colors mt-1">
                      Cómo quitar la protección contra escritura de una memoria USB
                    </h4>
                    <p className="font-body text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      Desbloquea pendrives con atributos de solo lectura mediante comandos nativos sin perder datos.
                    </p>
                  </Link>

                  <Link
                    href="/#areas"
                    className="p-4 rounded-xl bg-surface-canvas border border-border-hairline hover:border-secondary transition-all group block shadow-2xs"
                  >
                    <span className="font-mono text-xs text-secondary font-semibold uppercase">
                      Diagnóstico
                    </span>
                    <h4 className="font-headline font-bold text-sm sm:text-base text-primary group-hover:text-secondary transition-colors mt-1">
                      Explorar las áreas prioritarias de rendimiento
                    </h4>
                    <p className="font-body text-xs text-on-surface-variant mt-1.5 leading-relaxed">
                      Consulta soluciones para caídas de FPS en juegos, problemas de temperatura y errores comunes.
                    </p>
                  </Link>
                </div>
              </div>

              {/* Botón de retorno al inicio */}
              <footer className="pt-6 border-t border-border-hairline text-center">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:text-primary transition-colors"
                >
                  ← Volver a la portada de MyOfixina
                </Link>
              </footer>
            </article>

          </div>
        </div>
      </main>
    </>
  );
}
