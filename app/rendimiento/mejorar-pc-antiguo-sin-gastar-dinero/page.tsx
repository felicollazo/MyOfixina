import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import Callout from "@/components/content/Callout";
import Kbd from "@/components/ui/Kbd";
import Badge from "@/components/ui/Badge";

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
        dateModified: "2026-10-08",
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

  return (
    <>
      {/* Datos estructurados Schema.org */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        {/* 1. Migas de pan semánticas */}
        <Breadcrumbs
          items={[
            { label: "Inicio", href: "/" },
            {
              label:
                "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
            },
          ]}
        />

        {/* 2. Cabecera editorial y Ficha técnica de partida */}
        <header className="mt-4 mb-8">
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <Badge variant="teal">Rendimiento</Badge>
            <Badge variant="neutral">Guía práctica</Badge>
          </div>

          <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-[2.25rem] text-brand-navy tracking-tight leading-tight sm:leading-tight mb-4">
            Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero
          </h1>

          {/* Ficha técnica informativa */}
          <div className="flex flex-wrap items-center gap-y-2.5 gap-x-4 text-xs sm:text-sm py-3 px-4 sm:px-5 bg-surface rounded-xl border border-border-subtle shadow-2xs">
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Dificultad:</span>
              <span className="text-brand-navy font-medium">Fácil / Media</span>
            </div>
            <span className="text-border-subtle select-none">•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Coste:</span>
              <span className="text-brand-navy font-medium">0 € (Herramientas nativas)</span>
            </div>
            <span className="text-border-subtle select-none">•</span>
            <div className="flex items-center gap-1.5">
              <span className="font-semibold text-brand-navy">Sistema:</span>
              <span className="text-brand-teal-dark font-medium">Windows 11 y Windows 10</span>
            </div>
          </div>
        </header>

        {/* 3. Introducción */}
        <section className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4 mb-10">
          <p>
            Si tienes un PC de varios años y notas que cada vez responde peor, lo
            primero que hay que decir es esto:{" "}
            <strong className="font-bold text-brand-navy">
              no todos los síntomas de «PC antiguo lento» tienen la misma causa, y
              no todos se arreglan gastando dinero
            </strong>
            .
          </p>
          <p>
            Una parte importante del rendimiento perdido en equipos antiguos puede
            estar relacionada con años de acumulación de programas que arrancan
            solos, configuraciones poco adecuadas para el uso actual, problemas
            de mantenimiento o procesos que consumen recursos en segundo plano. En
            otros casos, la limitación está en el propio hardware.
          </p>
          <p>
            Esta guía reúne cambios que merece la pena revisar en un equipo
            antiguo. En cada caso explicamos qué puedes esperar, qué limitaciones
            tiene y cómo comprobar si ha funcionado en tu PC. No todos los equipos
            reaccionan igual a los mismos ajustes.
          </p>
        </section>

        {/* 4. Bloque de punto de partida y Metodología */}
        <section
          className="mb-12 bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs"
          aria-labelledby="punto-partida-heading"
        >
          <h2
            id="punto-partida-heading"
            className="font-heading font-bold text-xl sm:text-2xl text-brand-navy tracking-tight mb-4"
          >
            Antes de empezar: identifica tu punto de partida
          </h2>

          <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
            <p>
              Si todavía no lo has hecho, te recomendamos leer primero{" "}
              <strong className="font-semibold text-brand-navy">
                «Cómo saber qué limita el rendimiento de tu PC: CPU, GPU, RAM o
                disco»
              </strong>
              . Ese artículo te ayudará a investigar si tu limitación principal
              está en el procesador, la memoria RAM, el almacenamiento o una
              combinación de factores.
            </p>
            <p className="text-sm text-brand-navy/90">
              No es obligatorio leerlo antes de seguir esta guía, pero sí puede
              ayudarte a priorizar los cambios adecuados para tu caso.
            </p>

            <div className="pt-2">
              <p className="font-semibold text-brand-navy">
                Hay otro paso que sí conviene realizar antes de modificar nada:{" "}
                <span className="underline decoration-brand-teal-dark decoration-2">
                  anota tu punto de partida
                </span>
                .
              </p>
              <p className="mt-2">
                Puedes cronometrar cuánto tarda el PC en arrancar y abrir tus
                tres programas habituales, o registrar el uso de memoria RAM
                cuando el equipo está encendido sin realizar tareas exigentes. Si
                sospechas que existe un problema térmico, registra también las
                temperaturas bajo una carga comparable.
              </p>
              <p className="mt-2 text-sm text-brand-navy/90">
                No necesitas medirlo todo. Elige una o dos señales relacionadas
                con el problema que quieres mejorar y utiliza siempre que sea
                posible las mismas condiciones antes y después.
              </p>
            </div>

            {/* Metodología MyOfixina */}
            <div className="mt-6 pt-5 border-t border-border-subtle">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                Principio metodológico MyOfixina
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-brand-navy text-white px-5 py-4 rounded-xl text-center font-heading font-bold text-xs sm:text-sm tracking-wide">
                <span>1. MEDIR</span>
                <span className="text-action-lime hidden sm:inline" aria-hidden="true">→</span>
                <span>2. CAMBIAR UNA SOLA COSA</span>
                <span className="text-action-lime hidden sm:inline" aria-hidden="true">→</span>
                <span>3. VOLVER A MEDIR</span>
              </div>
              <p className="text-xs sm:text-sm text-brand-navy mt-3 leading-relaxed">
                Si aplicas diez cambios a la vez, será difícil saber cuál ha
                marcado la diferencia. También podrías introducir un problema sin
                identificar qué modificación lo ha causado. Ninguna métrica aislada
                debe tomarse como diagnóstico definitivo sin interpretar el contexto.
              </p>
            </div>
          </div>
        </section>

        {/* 5. Pasos estructurados de Software */}
        <section className="mb-12" aria-labelledby="software-heading">
          <div className="border-b border-border-subtle pb-3 mb-8">
            <h2
              id="software-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
            >
              Cambios de software: los que merece la pena revisar
            </h2>
            <p className="text-xs sm:text-sm text-brand-navy mt-1">
              Ajustes nativos de Windows, reversibles y sin instalar aplicaciones de terceros.
            </p>
          </div>

          <div className="space-y-10">
            {/* Paso 1 */}
            <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                  aria-hidden="true"
                >
                  1
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                  Revisa los programas que arrancan con Windows
                </h3>
              </div>

              <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
                <p>
                  Cada programa que se inicia automáticamente puede añadir tiempo
                  al arranque y consumir recursos en segundo plano, aunque no lo
                  estés utilizando. En un equipo antiguo con recursos limitados,
                  reducir los programas innecesarios puede mejorar la experiencia
                  de uso.
                </p>

                <p>
                  Abre el Administrador de tareas presionando{" "}
                  <span className="inline-flex items-center gap-1 font-mono">
                    <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Esc</Kbd>
                  </span>{" "}
                  y busca la sección{" "}
                  <strong className="font-semibold text-brand-navy">
                    Aplicaciones de inicio
                  </strong>
                  . Según la versión de Windows, la sección puede aparecer con un
                  nombre ligeramente diferente.
                </p>

                <p>
                  Revisa especialmente los programas que Windows identifica con un
                  impacto de inicio alto. Ese indicador ayuda a priorizar la
                  revisión, pero{" "}
                  <strong className="font-semibold text-brand-navy">
                    no significa que debas desactivar automáticamente todo lo que
                    aparezca con impacto alto
                  </strong>
                  .
                </p>

                <p>
                  Pregúntate si realmente necesitas que cada programa se abra al
                  iniciar Windows. Algunas aplicaciones de mensajería, lanzadores o
                  utilidades pueden iniciarse manualmente cuando las necesites.
                </p>

                <Callout
                  type="warning"
                  title="Precaución con componentes desconocidos"
                  className="my-4"
                >
                  <p>
                    No desactives componentes que no reconozcas sin investigar
                    primero su función. Si tienes dudas sobre un elemento
                    relacionado con la seguridad, los controladores o el
                    funcionamiento del hardware, déjalo como está hasta
                    identificarlo. Desactivar una aplicación del inicio no equivale
                    a desinstalarla: normalmente puedes volver a habilitarla desde
                    la misma sección.
                  </p>
                </Callout>

                {/* Bloque Comprobación */}
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                  <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                    <span aria-hidden="true">✓</span>
                    <h4>Cómo comprobarlo</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                    Mide el tiempo de arranque antes y después. Comprueba también si
                    el equipo responde mejor durante los primeros minutos de uso.
                    El resultado dependerá de cuántos programas innecesarios se
                    iniciaban y de los recursos que consumían.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 2 */}
            <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                  aria-hidden="true"
                >
                  2
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                  Revisa el plan de energía
                </h3>
              </div>

              <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
                <p>
                  Los planes de energía de Windows pueden influir en cómo se gestiona
                  el rendimiento y el consumo del procesador. En algunos equipos,
                  un perfil orientado al rendimiento puede reducir ciertas
                  limitaciones relacionadas con la gestión energética, pero el
                  efecto real depende del hardware, la configuración y la carga de
                  trabajo.
                </p>

                <p>
                  Para comprobar las opciones disponibles, busca{" "}
                  <strong className="font-semibold text-brand-navy">
                    Editar plan de energía
                  </strong>{" "}
                  o{" "}
                  <strong className="font-semibold text-brand-navy">
                    Elegir un plan de energía
                  </strong>{" "}
                  en el menú Inicio. Los nombres y las opciones pueden variar según
                  la versión de Windows, el fabricante y el tipo de equipo.
                </p>

                <div className="bg-surface rounded-xl border border-border-subtle p-4 my-2">
                  <p className="font-semibold text-xs sm:text-sm text-brand-navy mb-2">
                    Antes de cambiarlo, ten en cuenta lo siguiente:
                  </p>
                  <ul className="text-xs sm:text-sm text-brand-navy space-y-1.5 list-disc list-inside">
                    <li>La mejora depende del procesador, la configuración y la carga de trabajo.</li>
                    <li>En algunos equipos, el efecto será prácticamente imperceptible; no existe una mejora universal.</li>
                    <li>En un portátil, un perfil orientado al rendimiento puede aumentar el consumo y reducir la autonomía.</li>
                    <li>El plan de energía no puede convertir un procesador antiguo en uno más potente ni solucionar por sí solo un cuello de botella de hardware.</li>
                  </ul>
                </div>

                {/* Bloque Comprobación */}
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                  <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                    <span aria-hidden="true">✓</span>
                    <h4>Cómo comprobarlo</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                    Realiza la misma tarea antes y después del cambio. Observa si
                    cambia el tiempo necesario para completarla, la fluidez o el
                    comportamiento de las frecuencias del procesador, si dispones de
                    herramientas para medirlas. No mantengas una configuración
                    diferente solo porque su nombre parezca más potente: conserva el
                    cambio únicamente si ofrece una ventaja útil para tu caso.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 3 */}
            <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                  aria-hidden="true"
                >
                  3
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                  Reduce los efectos visuales que no necesitas
                </h3>
              </div>

              <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
                <p>
                  Windows incluye animaciones, transparencias y otros efectos
                  visuales. En equipos modernos su impacto suele ser reducido y no
                  siempre produce una mejora perceptible al desactivarlos, pero en
                  ordenadores con recursos gráficos o de sistema muy limitados
                  puede ser una medida especialmente relevante.
                </p>

                <p>
                  Busca en Inicio{" "}
                  <strong className="font-semibold text-brand-navy">
                    Ajustar la apariencia y el rendimiento de Windows
                  </strong>
                  . Desde esa ventana puedes seleccionar una configuración
                  orientada al mejor rendimiento o elegir manualmente los efectos
                  que quieres conservar.
                </p>

                <p>
                  La opción de mejor rendimiento puede hacer que la interfaz tenga
                  un aspecto más sencillo. Si prefieres mantener una apariencia
                  agradable, prueba a desactivar únicamente los efectos más
                  prescindibles (como animaciones de minimizar y sombras).
                </p>

                <p className="text-sm text-brand-navy/90">
                  No esperes necesariamente una mejora importante en los FPS de los
                  juegos ni en el tiempo de cálculo de aplicaciones exigentes:
                  reducir efectos de escritorio aligera la interfaz gráfica, pero no
                  resuelve todas las limitaciones de rendimiento.
                </p>

                {/* Bloque Comprobación */}
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                  <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                    <span aria-hidden="true">✓</span>
                    <h4>Cómo comprobarlo</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                    Compara la respuesta de la interfaz, las animaciones y los
                    cambios entre ventanas antes y después. Si apenas percibes una
                    diferencia, puedes recuperar los efectos que prefieras sin
                    temor a perder rendimiento tangible.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 4 */}
            <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                  aria-hidden="true"
                >
                  4
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                  Libera espacio en el disco cuando sea necesario
                </h3>
              </div>

              <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
                <p>
                  Disponer de muy poco espacio libre puede provocar problemas de
                  rendimiento y funcionamiento, especialmente cuando Windows
                  necesita espacio para archivos temporales, actualizaciones o
                  memoria virtual. En discos mecánicos (HDD) puede existir además el
                  impacto propio de su tecnología.
                </p>

                <p>
                  El efecto depende del espacio realmente disponible, del tipo de
                  unidad, de las tareas que realice el equipo y de otros factores.{" "}
                  <strong className="font-semibold text-brand-navy">
                    No existe un porcentaje universal de ocupación a partir del cual
                    cualquier disco vaya a ralentizarse automáticamente
                  </strong>
                  . Esta métrica debe generar una hipótesis de trabajo, no un
                  diagnóstico automático.
                </p>

                <p>
                  Para empezar, abre{" "}
                  <strong className="font-semibold text-brand-navy">
                    Configuración → Sistema → Almacenamiento
                  </strong>
                  . Revisa qué categorías ocupan espacio y utiliza las opciones de
                  limpieza de Windows para identificar archivos temporales que
                  puedas eliminar. También puedes buscar{" "}
                  <strong className="font-semibold text-brand-navy">
                    Liberador de espacio en disco
                  </strong>{" "}
                  en el menú Inicio, si está disponible en tu versión de Windows.
                </p>

                <Callout
                  type="warning"
                  title="Precaución al eliminar archivos"
                  className="my-4"
                >
                  <p>
                    Antes de eliminar archivos, comprueba qué son y si los
                    necesitas. No borres documentos personales ni archivos cuya
                    función desconozcas simplemente porque ocupen mucho espacio. El
                    Sensor de almacenamiento puede ayudarte a automatizar
                    determinadas tareas de limpieza, pero revisa su configuración
                    para asegurarte de que no elimina archivos que quieras
                    conservar.
                  </p>
                </Callout>

                <p className="text-sm text-brand-navy/90">
                  Si tu equipo utiliza un HDD, recuerda que también puede sufrir
                  limitaciones propias de su tecnología mecánica. Liberar espacio no
                  lo convierte en un SSD ni soluciona por sí solo todos los
                  problemas de almacenamiento.
                </p>

                {/* Bloque Comprobación */}
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                  <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                    <span aria-hidden="true">✓</span>
                    <h4>Cómo comprobarlo</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                    Registra cuánto espacio libre tenías al empezar y comprueba si ha
                    cambiado el comportamiento que querías mejorar. Si el problema
                    era la falta de espacio para paginación o temporales, la
                    limpieza puede ayudar; si el disco continúa saturado por una
                    carga de trabajo continuada, habrá que investigar la causa.
                  </p>
                </div>
              </div>
            </div>

            {/* Paso 5 */}
            <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
              <div className="flex items-center gap-3 mb-4">
                <span
                  className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                  aria-hidden="true"
                >
                  5
                </span>
                <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                  Investiga qué procesos consumen recursos en segundo plano
                </h3>
              </div>

              <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
                <p>
                  Abre el Administrador de tareas (
                  <span className="font-mono text-xs">
                    <Kbd>Ctrl</Kbd> + <Kbd>Shift</Kbd> + <Kbd>Esc</Kbd>
                  </span>
                  ) y entra en la sección{" "}
                  <strong className="font-semibold text-brand-navy">
                    Procesos
                  </strong>
                  . Puedes ordenar la lista por CPU, Memoria o Disco para observar
                  qué aplicaciones están utilizando más recursos.
                </p>

                <p>
                  Si no estás realizando ninguna tarea exigente, comprueba si
                  existe algún proceso que mantenga un consumo elevado durante un
                  periodo prolongado. Podrías encontrar aplicaciones que no
                  necesitas, actualizadores, procesos del navegador o programas
                  instalados junto con otras aplicaciones. Sin embargo, un consumo
                  elevado no significa automáticamente que un proceso sea
                  innecesario o perjudicial.
                </p>

                <Callout
                  type="danger"
                  title="Seguridad del sistema"
                  className="my-4"
                >
                  <p>
                    Antes de cerrar o desinstalar un programa que no reconozcas,
                    busca su nombre exacto y confirma para qué sirve. Algunos
                    procesos del sistema y servicios del fabricante son necesarios
                    para el funcionamiento normal del equipo. Tampoco debes
                    desactivar la protección de seguridad de Windows para intentar
                    liberar recursos.
                  </p>
                </Callout>

                {/* Bloque Comprobación */}
                <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                  <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                    <span aria-hidden="true">✓</span>
                    <h4>Cómo comprobarlo</h4>
                  </div>
                  <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                    Identifica primero el proceso, averigua su función y decide si
                    puedes reducir su actividad de forma segura. Después, repite la
                    misma tarea y comprueba si el consumo de recursos o los síntomas
                    han mejorado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Mantenimiento físico */}
        <section className="mb-12" aria-labelledby="fisico-heading">
          <div className="border-b border-border-subtle pb-3 mb-8">
            <h2
              id="fisico-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
            >
              Mantenimiento físico: cuándo puede ayudar
            </h2>
            <p className="text-xs sm:text-sm text-brand-navy mt-1">
              La refrigeración y su impacto causal directo en la limitación térmica.
            </p>
          </div>

          <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs">
            <div className="flex items-center gap-3 mb-4">
              <span
                className="w-8 h-8 rounded-full bg-brand-navy text-white flex items-center justify-center text-sm font-extrabold shrink-0"
                aria-hidden="true"
              >
                6
              </span>
              <h3 className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight">
                Revisa la acumulación de polvo y la refrigeración
              </h3>
            </div>

            <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
              <p>
                El polvo acumulado puede dificultar la refrigeración de un PC. Si
                provoca temperaturas elevadas, el procesador o la tarjeta gráfica
                pueden reducir su rendimiento para mantenerse dentro de sus
                límites térmicos de seguridad (estrangulamiento térmico o{" "}
                <em>thermal throttling</em>).
              </p>

              {/* Cadena causal */}
              <div className="p-4 rounded-xl bg-surface border border-border-subtle my-3">
                <p className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                  Cadena causal que debemos investigar:
                </p>
                <div className="text-xs sm:text-sm font-medium text-brand-navy flex flex-wrap items-center gap-1.5 leading-relaxed">
                  <span className="bg-slate-100 px-2 py-1 rounded">Polvo acumulado</span>
                  <span className="text-brand-teal-dark font-bold">→</span>
                  <span className="bg-slate-100 px-2 py-1 rounded">Peor refrigeración</span>
                  <span className="text-brand-teal-dark font-bold">→</span>
                  <span className="bg-amber-100 text-amber-950 px-2 py-1 rounded">Temperaturas elevadas</span>
                  <span className="text-brand-teal-dark font-bold">→</span>
                  <span className="bg-amber-100 text-amber-950 px-2 py-1 rounded">Posible limitación térmica</span>
                  <span className="text-brand-teal-dark font-bold">→</span>
                  <span className="bg-red-100 text-red-950 px-2 py-1 rounded font-semibold">Pérdida de rendimiento</span>
                </div>
              </div>

              <p>
                Esto no significa que todos los ordenadores con polvo estén
                perdiendo rendimiento necesariamente. Si las temperaturas son
                adecuadas y el hardware funciona con normalidad, una limpieza no
                tiene por qué producir una mejora perceptible en velocidad.
              </p>

              <p>
                En un PC de sobremesa, puedes inspeccionar las entradas de aire y
                los ventiladores. Si decides limpiar el interior, apaga el equipo,
                desconéctalo de la corriente y sigue las precauciones adecuadas
                para evitar daños por electricidad estática o manipulación
                incorrecta.
              </p>

              <Callout
                type="warning"
                title="Precaución con la manipulación física"
                className="my-4"
              >
                <p>
                  No fuerces ventiladores ni introduzcas objetos en los
                  componentes. Si necesitas abrir un portátil y no tienes
                  experiencia previa, valora acudir a un profesional en lugar de
                  arriesgarte a dañar conectores o pistas del equipo. La limpieza
                  puede realizarse sin comprar nada si ya dispones de los medios
                  adecuados y puedes hacerla de forma segura. Si necesitas
                  herramientas o materiales específicos, deja de ser una
                  intervención completamente gratuita.
                </p>
              </Callout>

              {/* Bloque Comprobación */}
              <div className="mt-5 p-4 sm:p-5 rounded-xl bg-quick-answer-bg/60 border border-brand-teal-dark/30">
                <div className="flex items-center gap-2 mb-2 text-brand-teal-dark font-heading font-bold text-sm sm:text-base">
                  <span aria-hidden="true">✓</span>
                  <h4>Cómo comprobarlo</h4>
                </div>
                <p className="text-xs sm:text-sm text-brand-navy leading-relaxed">
                  Si tienes herramientas para medir temperaturas, registra los
                  valores antes y después bajo una carga comparable. Observa
                  también si cambian las frecuencias de reloj, el nivel de ruido o el
                  rendimiento durante esa tarea. Si las temperaturas ya eran
                  correctas antes de limpiar, no des por hecho que la limpieza
                  aumentará los FPS o la velocidad.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 7. Lo que no incluimos a propósito */}
        <section
          className="mb-12 bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs"
          aria-labelledby="no-incluimos-heading"
        >
          <h2
            id="no-incluimos-heading"
            className="font-heading font-bold text-xl sm:text-2xl text-brand-navy tracking-tight mb-4"
          >
            Lo que no incluimos aquí a propósito
          </h2>

          <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
            <p>
              No vas a encontrar promesas como «duplica el rendimiento de tu PC» ni
              enlaces a descargas de programas que prometen limpiar y acelerar
              automáticamente todo el sistema.
            </p>
            <p>
              Este tipo de herramientas de terceros no sustituye a entender qué
              estás cambiando y por qué. Algunas pueden realizar modificaciones
              innecesarias o poco transparentes en Windows, y no todas ofrecen
              beneficios demostrables en cada equipo.
            </p>
            <p>
              Tampoco incluimos modificaciones indiscriminadas del registro,
              desactivación masiva de servicios de Windows ni cambios en la
              configuración de seguridad destinados únicamente a liberar unos
              pocos megabytes de memoria.
            </p>
            <p className="font-semibold text-brand-navy">
              Preferimos que apliques menos cambios, pero que entiendas su
              función, sus límites reales y cómo volver atrás si algo sale mal.
            </p>
          </div>
        </section>

        {/* 8. Riesgos y matices */}
        <section
          className="mb-12 bg-amber-50/60 border border-amber-500/40 rounded-2xl p-6 sm:p-8"
          aria-labelledby="riesgos-heading"
        >
          <div className="flex items-center gap-3 mb-4">
            <span
              className="w-7 h-7 rounded-full bg-amber-600 text-white flex items-center justify-center text-sm font-bold shrink-0 shadow-2xs"
              aria-hidden="true"
            >
              !
            </span>
            <h2
              id="riesgos-heading"
              className="font-heading font-bold text-lg sm:text-xl text-brand-navy tracking-tight"
            >
              Riesgos y matices que debes tener en cuenta
            </h2>
          </div>

          <ul className="space-y-3 text-[15px] sm:text-base text-brand-navy leading-[1.68]">
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">No existe un ajuste que lo arregle todo:</strong> Cada cambio puede aportar una mejora pequeña o ninguna. El resultado depende del estado inicial del equipo.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">El diagnóstico determina qué merece la pena probar:</strong> Si el procesador, la memoria o el almacenamiento están realmente limitando la tarea que realizas, optimizar Windows puede aliviar algunos síntomas, pero no eliminar la limitación física.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">No desactives funciones de seguridad para ganar rendimiento:</strong> El posible ahorro de recursos no justifica dejar el equipo desprotegido frente a amenazas.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">Investiga antes de desinstalar:</strong> Dedicar unos minutos a identificar un proceso es siempre preferible a eliminar un componente necesario.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">Cambia una cosa cada vez:</strong> Así podrás atribuir mejor cualquier mejora o problema al cambio que acabas de realizar.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">Conserva una forma de revertir el cambio:</strong> Antes de modificar una configuración, asegúrate de saber cómo recuperarla.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <span className="text-amber-700 font-bold mt-0.5">•</span>
              <span>
                <strong className="font-semibold text-brand-navy">No confundas una coincidencia con una mejora demostrada:</strong> Repite las mediciones en condiciones comparables antes de sacar conclusiones definitivas.
              </span>
            </li>
          </ul>
        </section>

        {/* 9. Resultado esperado */}
        <section
          className="mb-12 bg-surface rounded-2xl border border-border-subtle p-6 sm:p-8 shadow-xs"
          aria-labelledby="resultado-heading"
        >
          <h2
            id="resultado-heading"
            className="font-heading font-bold text-xl sm:text-2xl text-brand-navy tracking-tight mb-4"
          >
            Resultado esperado
          </h2>

          <div className="text-[15px] sm:text-[17px] text-brand-navy leading-[1.7] space-y-4">
            <p>
              Aplicar estos cambios de forma progresiva puede mejorar la capacidad
              de respuesta de un PC antiguo, especialmente si acumulaba programas
              de inicio innecesarios, tenía poco espacio disponible o sufría
              problemas de refrigeración.
            </p>
            <p>
              La magnitud de la mejora depende del estado inicial del equipo y de
              la causa real de la lentitud. No existe un porcentaje universal que
              podamos prometer.
            </p>

            <div className="p-4 rounded-xl bg-slate-50 border border-border-subtle my-3">
              <p className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2">
                Secuencia recomendada de actuación:
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 bg-brand-navy text-white px-4 py-3 rounded-lg text-xs sm:text-sm font-heading font-bold">
                <span>1. DIAGNOSTICAR</span>
                <span className="text-action-lime hidden sm:inline" aria-hidden="true">→</span>
                <span>2. OPTIMIZAR</span>
                <span className="text-action-lime hidden sm:inline" aria-hidden="true">→</span>
                <span>3. MEDIR</span>
                <span className="text-action-lime hidden sm:inline" aria-hidden="true">→</span>
                <span>4. DECIDIR</span>
              </div>
            </div>

            <p>
              Si después de revisar estos aspectos el equipo sigue funcionando
              mal, el siguiente paso es investigar qué componente o condición
              limita su rendimiento antes de decidir si necesitas gastar dinero.
            </p>
            <p className="font-semibold text-brand-navy">
              La finalidad no es aplicar todos los cambios posibles, sino encontrar
              los que resultan verdaderamente útiles para tu PC.
            </p>
          </div>
        </section>

        {/* 10. Preguntas frecuentes (FAQ) */}
        <section className="mb-12" aria-labelledby="faq-heading">
          <div className="border-b border-border-subtle pb-3 mb-6">
            <h2
              id="faq-heading"
              className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
            >
              Preguntas frecuentes
            </h2>
          </div>

          <div className="space-y-4">
            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Cuánto puede mejorar realmente mi PC con estos cambios?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                Depende del estado inicial del equipo. Un ordenador que lleva años
                acumulando programas de inicio o que sufre un problema concreto de
                mantenimiento puede beneficiarse más que otro que ya está bien
                configurado. No existe un porcentaje universal. Mide tu punto de
                partida y compara los resultados después de cada cambio.
              </p>
            </details>

            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Es seguro desactivar programas de inicio?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                Puede serlo si identificas correctamente los programas y
                desactivas únicamente aquellos que no necesitas iniciar
                automáticamente. No desactives componentes de seguridad,
                controladores o utilidades esenciales sin saber qué hacen.
                Desactivar un programa del inicio normalmente no lo desinstala, y
                puedes volver a habilitarlo si lo necesitas.
              </p>
            </details>

            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Vale la pena limpiar el polvo si mi PC no hace mucho ruido?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                Puede merecer la pena como mantenimiento, pero el ruido no es
                suficiente para determinar si existe un problema térmico. Si
                sospechas que el polvo está limitando el rendimiento, compara las
                temperaturas y el comportamiento del equipo bajo una carga similar
                antes y después de la limpieza.
              </p>
            </details>

            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Y si después de todo esto mi PC sigue yendo lento?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                Es posible que el problema esté relacionado con el hardware, el
                almacenamiento, las temperaturas, una aplicación concreta u otra
                causa que todavía no hayas identificado. El siguiente paso es
                investigar qué limita realmente el rendimiento antes de comprar
                componentes o realizar cambios más complejos.
              </p>
            </details>

            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Tengo que instalar un programa para optimizar mi PC?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                No necesariamente. Para revisar programas de inicio, procesos,
                almacenamiento y efectos visuales puedes empezar con herramientas
                integradas en Windows. Si necesitas investigar temperaturas,
                frecuencias o comportamiento bajo carga, puedes valorar
                herramientas de monitorización adecuadas, descargadas desde sus
                fuentes oficiales.
              </p>
            </details>

            <details className="group bg-surface rounded-xl border border-border-subtle p-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex items-center justify-between cursor-pointer font-heading font-bold text-base sm:text-lg text-brand-navy list-none select-none">
                <span>¿Es mejor aplicar todos los cambios de una vez?</span>
                <span className="ml-4 shrink-0 text-brand-teal-dark font-bold text-lg transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-3 text-[15px] sm:text-base text-brand-navy leading-relaxed border-t border-border-subtle pt-3">
                No. Es preferible realizar un cambio, repetir las mediciones y
                comprobar el resultado antes de pasar al siguiente. De este modo
                reduces la dificultad de identificar qué ha funcionado y qué podría
                haber causado un problema.
              </p>
            </details>
          </div>
        </section>

        {/* 11. Enlace de retorno */}
        <footer className="mt-12 pt-8 border-t border-border-subtle text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-brand-teal-dark hover:underline"
          >
            ← Volver a la página principal de MyOfixina
          </Link>
        </footer>
      </article>
    </>
  );
}
