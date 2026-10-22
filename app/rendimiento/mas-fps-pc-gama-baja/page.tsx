import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import QuickAnswer from "@/components/content/QuickAnswer";
import Callout from "@/components/content/Callout";
import ArticleTOC from "@/components/content/ArticleTOC";
import { IconArrowRight, IconCheck, IconShieldCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: {
    absolute: "Cómo conseguir más FPS en un PC de gama baja: ajustes reales de Windows 11 — MyOfixina",
  },
  description:
    "Guía práctica de optimización de Windows 11: aplicaciones de inicio, plan de energía, limpieza de disco, controladores oficiales de GPU y qué ajustes evitar.",
  alternates: {
    canonical: "https://myofixina.com/rendimiento/mas-fps-pc-gama-baja",
  },
  keywords: [
    "más fps pc gama baja",
    "subir fps pc bajos recursos",
    "aumentar fps Windows 11",
    "optimizar Windows 11 para juegos",
    "mejorar fps portátil",
    "juegos van lentos PC",
  ],
  openGraph: {
    title: "Cómo conseguir más FPS en un PC de gama baja: ajustes reales de Windows 11 | MyOfixina",
    description:
      "Guía práctica de optimización de Windows 11: aplicaciones de inicio, plan de energía, limpieza de disco, controladores oficiales de GPU y qué ajustes evitar.",
    url: "https://myofixina.com/rendimiento/mas-fps-pc-gama-baja",
    type: "article",
    locale: "es_ES",
    siteName: "MyOfixina",
    images: [
      {
        url: "/images/card-mas-fps.svg",
        width: 1200,
        height: 675,
        alt: "Guía práctica de optimización de Windows 11 para videojuegos en MyOfixina",
      },
    ],
  },
};

export default function MasFpsPcGamaBajaPage() {
  const publishedDate = "2026-10-22";
  const modifiedDate = "2026-10-22";

  // Schema.org TechArticle
  const techArticleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Cómo conseguir más FPS en un PC de gama baja: ajustes reales de Windows 11",
    description:
      "Guía técnica paso a paso para optimizar Windows 11 y mejorar la fluidez en videojuegos: arranque limpio, plan de energía, controladores GPU y limpieza de disco segura.",
    url: "https://myofixina.com/rendimiento/mas-fps-pc-gama-baja",
    inLanguage: "es-ES",
    datePublished: publishedDate,
    dateModified: modifiedDate,
    proficiencyLevel: "Beginner",
    publisher: {
      "@type": "Organization",
      name: "MyOfixina",
      url: "https://myofixina.com",
      logo: {
        "@type": "ImageObject",
        url: "https://myofixina.com/icon.svg",
      },
    },
    image: "https://myofixina.com/images/card-mas-fps.svg",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": "https://myofixina.com/rendimiento/mas-fps-pc-gama-baja",
    },
  };

  const tocSections = [
    { id: "inicio-aplicaciones", label: "1. Quita aplicaciones innecesarias del inicio" },
    { id: "plan-energia", label: "2. Activa el plan de máximo rendimiento" },
    { id: "limpieza-temporales", label: "3. Limpia archivos temporales sin borrar lo importante" },
    { id: "analisis-espacio", label: "4. Encuentra qué está ocupando el disco" },
    { id: "controlador-gpu", label: "5. Descarga el controlador adecuado para tu GPU" },
    { id: "segundo-plano", label: "6. Reduce aplicaciones en segundo plano" },
    { id: "antivirus-limpiadores", label: "7. Antivirus y limpiadores: qué instalar y qué evitar" },
    { id: "servicios-windows", label: "8. Servicios de Windows: no uses scripts a ciegas" },
    { id: "verificar-rendimiento", label: "9. Comprueba si realmente ha mejorado" },
  ];

  return (
    <>
      {/* Datos estructurados JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(techArticleSchema) }}
      />

      <main className="w-full bg-[#0B1220] text-slate-100 py-8 sm:py-14 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Migas de pan */}
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Rendimiento", href: "/#articulos" },
                { label: "Más FPS en PC de gama baja" },
              ]}
            />
          </div>

          {/* Encabezado del artículo */}
          <header className="space-y-4 mb-10 pb-8 border-b border-slate-800">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>OPTIMIZACIÓN PRÁCTICA // WINDOWS 11</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.16]">
              Cómo conseguir más FPS en un PC de gama baja: qué ajustes tocar y cuáles no
            </h1>

            {/* Introducción directa: máximo 2 párrafos cortos */}
            <div className="space-y-3 text-base sm:text-lg text-slate-300 leading-relaxed">
              <p>
                Si tus juegos van a tirones o con fotogramas por segundo (FPS) bajos, no siempre necesitas cambiar de hardware. En esta guía vamos a revisar los ajustes de Windows 11 que merece la pena comprobar, limpiar archivos temporales, desactivar programas innecesarios en el arranque y actualizar correctamente los controladores de la gráfica.
              </p>
              <p>
                No existen fórmulas mágicas que dupliquen el rendimiento por software. El objetivo es eliminar cuellos de botella innecesarios, liberar memoria RAM y asegurarte de que Windows no consuma recursos que tu videojuego necesita.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-y-2 gap-x-4 text-xs font-mono text-slate-400 pt-2 border-t border-slate-800/80">
              <span className="text-slate-300">
                <strong className="text-white">Tiempo de lectura:</strong> ~8 minutos
              </span>
              <span>•</span>
              <span className="text-slate-300">
                <strong className="text-white">Sistema:</strong> Windows 11
              </span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">
                Sin instaladores sospechosos ni promesas irreales
              </span>
            </div>
          </header>

          {/* Bloque prioritario de respuesta rápida */}
          <section aria-label="Tres acciones prioritarias de respuesta rápida" className="mb-10">
            <QuickAnswer
              title="Respuesta rápida: 3 acciones prioritarias"
              whatHappens="Los tirones y los FPS bajos en Windows 11 suelen deberse a procesos acumulados en el arranque, modos de energía que limitan la frecuencia del procesador y controladores gráficos desactualizados o mal asignados."
              whatToDo="Aplica estas 3 comprobaciones en orden: 1. Desactiva programas secundarios de inicio; 2. Configura el modo de energía de rendimiento; 3. Limpia archivos temporales y verifica el controlador oficial de tu GPU."
            >
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 pt-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>
                  Regla de oro: aplica un solo ajuste cada vez y prueba el juego. Si tocas diez cosas juntas, no sabrás cuál funcionó ni cuál causó problemas.
                </span>
              </div>
            </QuickAnswer>
          </section>

          {/* Índice navegable */}
          <div className="mb-12">
            <ArticleTOC items={tocSections} title="Índice de pasos y ajustes" />
          </div>

          {/* CUERPO DEL ARTÍCULO */}
          <article className="space-y-16">
            {/* =========================================================================
                APARTADO 1: APLICACIONES DE INICIO
               ========================================================================= */}
            <section id="inicio-aplicaciones" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  1
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Quita aplicaciones innecesarias del inicio
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: libera cientos de megabytes de RAM y ciclos de procesador desde el primer minuto, evitando que programas en segundo plano compitan con tus juegos.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Procedimiento paso a paso
                </h3>
                <ol className="space-y-2.5 text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Presiona el atajo <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Ctrl + Shift + Esc</kbd> para abrir el Administrador de tareas.
                  </li>
                  <li>
                    Haz clic en el icono de <strong className="text-white">Aplicaciones de inicio</strong> en el panel lateral izquierdo.
                  </li>
                  <li>
                    Haz clic en la cabecera de la columna <strong className="text-white">Impacto de inicio</strong> para ordenar las aplicaciones de mayor a menor consumo.
                  </li>
                  <li>
                    Haz clic derecho y selecciona <strong className="text-white">Deshabilitar</strong> únicamente en aquellas que reconoces y no necesitas en cada arranque (como clientes de juegos que no uses a diario, Spotify, Discord o sincronizadores secundarios).
                  </li>
                </ol>
              </div>

              <Callout type="warning" title="Qué NO debes deshabilitar">
                <p>
                  No toques controladores de audio (Realtek), software del panel táctil (Synaptics/ELAN), antivirus o utilidades de seguridad. Si necesitas volver a activar un programa, basta con hacer clic derecho sobre él en esta misma lista y elegir <strong>Habilitar</strong>.
                </p>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 2: PLAN DE ENERGÍA
               ========================================================================= */}
            <section id="plan-energia" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  2
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Activa el plan de máximo rendimiento cuando tenga sentido
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: evita que Windows reduzca agresivamente la frecuencia del procesador en momentos de alta carga gráfica.
              </p>

              <div className="space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  Windows oculta en muchos ordenadores el plan <em>Ultimate Performance</em> (Máximo rendimiento). Puedes duplicar este esquema abriendo la Terminal o PowerShell como administrador y ejecutando:
                </p>

                {/* Comando 1 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-900 px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-800">
                    <span>PowerShell (como administrador)</span>
                    <span className="text-emerald-400">Paso 1: crear plan</span>
                  </div>
                  <pre className="font-mono text-xs sm:text-sm bg-[#070D18] text-emerald-400 p-3.5 rounded-b-lg border border-slate-800 overflow-x-auto select-all shadow-inner">
                    <code>powercfg -duplicatescheme e9a42b02-d5df-448d-aa00-03f14749eb61</code>
                  </pre>
                </div>

                <p>
                  A continuación, consulta la lista de planes disponibles para ver el identificador (GUID) que Windows le ha asignado en tu equipo:
                </p>

                {/* Comando 2 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-900 px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-800">
                    <span>PowerShell (como administrador)</span>
                    <span className="text-emerald-400">Paso 2: listar GUIDs</span>
                  </div>
                  <pre className="font-mono text-xs sm:text-sm bg-[#070D18] text-white p-3.5 rounded-b-lg border border-slate-800 overflow-x-auto select-all shadow-inner">
                    <code>powercfg /list</code>
                  </pre>
                </div>

                <p>
                  Copia el código alfanumérico que aparece junto a «Rendimiento máximo» y actívalo sustituyendo el marcador <code className="text-emerald-300 font-mono">GUID_DEL_PLAN_CREADO</code> por tu identificador real:
                </p>

                {/* Comando 3 */}
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-900 px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-800">
                    <span>PowerShell (como administrador)</span>
                    <span className="text-amber-400">Paso 3: activar sustituyendo el GUID</span>
                  </div>
                  <pre className="font-mono text-xs sm:text-sm bg-[#070D18] text-emerald-400 p-3.5 rounded-b-lg border border-slate-800 overflow-x-auto select-all shadow-inner">
                    <code>powercfg /setactive GUID_DEL_PLAN_CREADO</code>
                  </pre>
                </div>

                <p className="text-xs text-slate-400">
                  * Ejemplo real: si tu GUID es <code className="text-slate-300 font-mono">e9a42b02-d5df-448d-aa00-03f14749eb61</code>, el comando exacto será <code className="text-slate-300 font-mono">powercfg /setactive e9a42b02-d5df-448d-aa00-03f14749eb61</code>.
                </p>

                {/* Comando Revertir */}
                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <strong className="text-xs uppercase tracking-wider text-emerald-400 font-mono block">
                    Cómo volver al plan equilibrado original:
                  </strong>
                  <pre className="font-mono text-xs sm:text-sm bg-[#070D18] text-slate-200 p-2.5 rounded border border-slate-800 overflow-x-auto select-all">
                    <code>powercfg /setactive SCHEME_BALANCED</code>
                  </pre>
                </div>
              </div>

              <Callout type="warning" title="Qué debes tener en cuenta">
                <p>
                  El plan de máximo rendimiento <strong>no garantiza más FPS</strong> si la tarjeta gráfica ya trabaja al 100 %. Además, aumenta el consumo energético, la temperatura y el ruido del ventilador. En portátiles utilízalo únicamente con el cargador conectado a la red eléctrica; si dependes de la batería, conserva el plan equilibrado.
                </p>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 3: LIMPIEZA DE TEMPORALES
               ========================================================================= */}
            <section id="limpieza-temporales" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  3
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Limpia archivos temporales sin borrar archivos importantes
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: libera espacio en la unidad principal (C:) para que Windows gestione el archivo de paginación y la caché sin sufrir bloqueos.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-4 text-sm text-slate-300">
                <p>
                  Tener el disco lleno ralentiza la lectura y escritura del sistema. Utiliza la herramienta nativa de Windows ejecutando desde la consola o el menú Ejecutar (<kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Win + R</kbd>):
                </p>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 bg-slate-900 px-3.5 py-1.5 rounded-t-lg border-t border-x border-slate-800">
                    <span>CMD / PowerShell / Ejecutar</span>
                    <span className="text-emerald-400">Liberador nativo</span>
                  </div>
                  <pre className="font-mono text-xs sm:text-sm bg-[#070D18] text-emerald-400 p-3 rounded-b-lg border border-slate-800 select-all">
                    <code>cleanmgr</code>
                  </pre>
                </div>

                <p>
                  Si deseas guardar una selección fija de limpieza para ejecutarla periódicamente:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <span className="text-[11px] font-mono text-slate-400 block">Paso A: configurar selección</span>
                    <code className="text-emerald-300 font-mono text-xs select-all block bg-[#070D18] p-2 rounded border border-slate-800">
                      cleanmgr /sageset:1
                    </code>
                    <span className="text-[11px] text-slate-400 block pt-1">
                      Marca las casillas seguras (temporales, miniaturas, papelera).
                    </span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                    <span className="text-[11px] font-mono text-slate-400 block">Paso B: ejecutar guardado</span>
                    <code className="text-emerald-300 font-mono text-xs select-all block bg-[#070D18] p-2 rounded border border-slate-800">
                      cleanmgr /sagerun:1
                    </code>
                    <span className="text-[11px] text-slate-400 block pt-1">
                      Aplica la selección previa sin volver a preguntar.
                    </span>
                  </div>
                </div>

                <p className="text-xs text-slate-400 border-t border-slate-800 pt-3">
                  También puedes gestionarlo desde <strong className="text-white">Configuración &gt; Sistema &gt; Almacenamiento &gt; Archivos temporales</strong>, desmarcando la carpeta «Descargas» si conservas archivos personales en ella.
                </p>
              </div>

              <Callout type="danger" title="Prácticas destructivas que debes evitar">
                <ul className="space-y-1.5 text-xs sm:text-sm list-disc pl-5">
                  <li>No elimines a mano el contenido de carpetas del sistema como <strong>WinSxS</strong> ni borres la carpeta <strong>Prefetch</strong> (Windows la necesita para acelerar la carga de programas).</li>
                  <li>No ejecutes scripts de borrado forzado (.bat) descargados de foros que eliminen archivos sin pedir confirmación.</li>
                  <li>Liberar espacio en disco no aumenta automáticamente los FPS, pero evita que el SSD caiga en estados de degradación grave cuando tiene menos del 10 % libre.</li>
                </ul>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 4: ENCUENTRA QUÉ OCUPA EL DISCO
               ========================================================================= */}
            <section id="analisis-espacio" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  4
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Encuentra qué está ocupando el disco
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: localiza carpetas olvidadas de juegos antiguos o archivos gigantescos que saturan tu almacenamiento en segundos.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  Para ver con claridad qué carpetas consumen espacio, recomendamos utilizar una herramienta de análisis visual como{" "}
                  <a
                    href="https://diskanalyzer.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 font-semibold underline hover:text-emerald-300"
                  >
                    WizTree (diskanalyzer.com)
                  </a>
                  , que escanea la tabla de archivos NTFS en apenas un par de segundos.
                </p>
                <ol className="space-y-2 text-sm text-slate-200 list-decimal pl-5">
                  <li>Descarga WizTree desde su portal oficial y ejecuta un análisis de la unidad C:.</li>
                  <li>Revisa el árbol visual ordenado por tamaño en gigabytes.</li>
                  <li>Identifica carpetas de juegos que ya no utilices, archivos residuales de instalaciones o grabaciones de vídeo antiguas.</li>
                </ol>
              </div>

              <Callout type="warning" title="Uso como herramienta de diagnóstico, no de borrado automático">
                <p>
                  WizTree sirve para <strong>analizar</strong>, no para borrar a ciegas. Elimina únicamente archivos personales o desinstala juegos desde sus respectivos clientes. No borres carpetas dentro de <code className="text-amber-200 font-mono">Windows</code> o <code className="text-amber-200 font-mono">ProgramData</code> aunque ocupen mucho espacio.
                </p>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 5: CONTROLADORES DE LA GPU
               ========================================================================= */}
            <section id="controlador-gpu" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  5
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Descarga el controlador adecuado para tu GPU
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: corrige problemas de compatibilidad, soluciona cuelgues del motor gráfico y desbloquea funciones de escalado temporal.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-4 text-sm text-slate-300">
                <ol className="space-y-2 text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Comprueba tu tarjeta gráfica exacta abriendo el Administrador de tareas (<kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Ctrl + Shift + Esc</kbd>) en la pestaña <strong className="text-white">Rendimiento &gt; GPU</strong>.
                  </li>
                  <li>
                    Entra en la página oficial del fabricante de tu tarjeta:
                  </li>
                </ol>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  <a
                    href="https://www.nvidia.com/Download/index.aspx"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all text-center group"
                  >
                    <span className="block font-bold text-white group-hover:text-emerald-400 text-sm">NVIDIA GeForce</span>
                    <span className="text-[11px] text-slate-400 font-mono">nvidia.com/Download</span>
                  </a>

                  <a
                    href="https://www.amd.com/en/support/download/drivers.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all text-center group"
                  >
                    <span className="block font-bold text-white group-hover:text-emerald-400 text-sm">AMD Radeon</span>
                    <span className="text-[11px] text-slate-400 font-mono">amd.com/support</span>
                  </a>

                  <a
                    href="https://www.intel.com/content/www/us/en/download-center/home.html"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 hover:bg-slate-800/80 transition-all text-center group"
                  >
                    <span className="block font-bold text-white group-hover:text-emerald-400 text-sm">Intel Arc / Xe</span>
                    <span className="text-[11px] text-slate-400 font-mono">intel.com/download-center</span>
                  </a>
                </div>

                <div className="text-xs text-slate-400 space-y-1.5 border-t border-slate-800 pt-3">
                  <p>• <strong>En portátiles:</strong> si tienes gráficos híbridos (CPU con GPU integrada + GPU dedicada), consulta también la página de soporte del fabricante del portátil para controladores específicos de energía.</p>
                  <p>• <strong>Uso de DDU:</strong> no es necesario utilizar Display Driver Uninstaller en cada actualización rutinaria. Resérvalo como recurso avanzado solo si experimentas pantallazos azules o fallos persistentes al instalar.</p>
                </div>
              </div>
            </section>

            {/* =========================================================================
                APARTADO 6: PROGRAMAS EN SEGUNDO PLANO
               ========================================================================= */}
            <section id="segundo-plano" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  6
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Reduce aplicaciones en segundo plano
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: devuelve núcleos de procesador y ancho de banda de memoria al juego, eliminando microtirones durante la partida.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3 text-sm text-slate-300">
                <ol className="space-y-2 text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>Abre el Administrador de tareas (<kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Ctrl + Shift + Esc</kbd>) en la pestaña <strong className="text-white">Procesos</strong>.</li>
                  <li>Ordena por la columna <strong className="text-white">CPU</strong> o <strong className="text-white">Memoria</strong>.</li>
                  <li>Cierra navegadores con muchas pestañas abiertas, clientes de descarga o grabadores de vídeo que no estés usando.</li>
                  <li>Desactiva temporalmente las superposiciones (overlays) de clientes como Discord o Steam si notas que el juego sufre caídas de fotogramas al mover la cámara.</li>
                </ol>
              </div>

              <Callout type="warning" title="Cuidado con el Modo de eficiencia">
                <p>
                  En Windows 11 puedes aplicar el <em>Modo de eficiencia</em> haciendo clic derecho en un proceso específico para reducir su prioridad. <strong>Nunca apliques este modo al videojuego</strong> ni a servicios esenciales del sistema. La recomendación segura es cerrar las aplicaciones prescindibles, no alterar los procesos a ciegas.
                </p>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 7: ANTIVIRUS Y LIMPIADORES
               ========================================================================= */}
            <section id="antivirus-limpiadores" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  7
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Antivirus y limpiadores: qué instalar y qué evitar
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: protege tu equipo sin saturar el sistema con múltiples analizadores en segundo plano compitiendo entre sí.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  Tener dos o más antivirus con protección en tiempo real activos a la vez degrada notablemente el rendimiento. La recomendación principal es mantener <strong className="text-white">Seguridad de Windows (Microsoft Defender)</strong> activo y actualizado, ya que se integra con el sistema reduciendo su consumo en primer plano.
                </p>
                <p>
                  Si sospechas de un malware o adware que esté ralentizando tu equipo, puedes realizar un escaneo puntual bajo demanda con la versión gratuita de{" "}
                  <a
                    href="https://www.malwarebytes.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 font-semibold underline hover:text-emerald-300"
                  >
                    Malwarebytes (malwarebytes.com)
                  </a>
                  . Recuerda que su función es detectar amenazas concretas, no acelerar los FPS.
                </p>

                <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5 text-xs">
                  <strong className="text-white block font-semibold">Diferencia claramente estos cuatro problemas:</strong>
                  <ul className="space-y-1 text-slate-300 list-disc pl-4">
                    <li><strong>Liberar espacio:</strong> se soluciona con el Liberador de disco (cleanmgr).</li>
                    <li><strong>Eliminar programas sobrantes:</strong> desde Configuración &gt; Aplicaciones instaladas.</li>
                    <li><strong>Buscar archivos gigantes:</strong> mediante WizTree.</li>
                    <li><strong>Buscar infecciones:</strong> mediante Windows Defender o Malwarebytes.</li>
                  </ul>
                </div>
              </div>

              <Callout type="danger" title="Qué evitar por completo">
                <p>
                  No instales limpiadores de registro automáticos ni programas «Game Booster» milagrosos que prometen aumentar los FPS con un clic. La mayoría son utilidades invasivas que añaden publicidad y consumen la misma memoria que prometen ahorrar.
                </p>
              </Callout>
            </section>

            {/* =========================================================================
                APARTADO 8: SERVICIOS DE WINDOWS Y SCRIPTS
               ========================================================================= */}
            <section id="servicios-windows" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-red-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  8
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Servicios de Windows: no desactives todo con un script
                </h2>
              </div>

              <p className="text-sm sm:text-base text-red-400 font-medium">
                Beneficio directo: evita que tu sistema operativo sufra errores irreversibles, cortes de conectividad o fallos en tiendas de juegos.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3 text-sm text-slate-300 leading-relaxed">
                <p>
                  Muchos scripts de «debloat» prometen aligerar Windows desactivando decenas de servicios en bloque. En equipos modernos la ganancia es prácticamente nula, pero el riesgo de provocar fallos en audio, conectividad Bluetooth, mandos de juego, tienda de Microsoft o actualizaciones de seguridad es muy elevado.
                </p>

                <div className="p-4 rounded-xl bg-red-950/20 border border-red-500/30 text-xs sm:text-sm text-red-200 space-y-2">
                  <strong className="block text-red-300 font-bold uppercase tracking-wider font-mono">
                    Líneas rojas que nunca debes cruzar:
                  </strong>
                  <ul className="space-y-1 list-disc pl-4 text-slate-300">
                    <li>No ejecutes scripts que apaguen permanentemente Microsoft Defender o el Firewall.</li>
                    <li>No deshabilites Windows Update con trucos de registro.</li>
                    <li>No apliques modificaciones masivas del registro que no puedas restaurar fácilmente.</li>
                  </ul>
                </div>

                <p className="text-xs text-slate-400">
                  Si alguna vez decides utilizar una herramienta de personalización avanzada, asegúrate de que tenga código abierto verificable, te permita seleccionar cada ajuste individualmente y disponga de una función de restauración clara.
                </p>
              </div>
            </section>

            {/* =========================================================================
                APARTADO 9: COMPRUEBA SI HA MEJORADO
               ========================================================================= */}
            <section id="verificar-rendimiento" className="space-y-4 scroll-mt-20">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  9
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Comprueba si realmente ha mejorado
                </h2>
              </div>

              <p className="text-sm sm:text-base text-emerald-400 font-medium">
                Beneficio directo: valida con datos reales qué ajuste ha tenido impacto positivo y revierte aquellos que no hayan aportado nada.
              </p>

              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3 text-sm text-slate-200">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Protocolo de comprobación en 4 pasos:
                </h3>
                <ol className="space-y-2.5 list-decimal pl-5 leading-relaxed">
                  <li>
                    <strong className="text-white">Abre el mismo juego y la misma escena:</strong> repite un recorrido similar durante 60 segundos con la misma resolución.
                  </li>
                  <li>
                    <strong className="text-white">Compara los FPS y los tirones:</strong> comprueba si los tiempos entre fotogramas son más estables y si han desaparecido las pausas bruscas al girar la cámara.
                  </li>
                  <li>
                    <strong className="text-white">Comprueba la estabilidad del sistema:</strong> asegúrate de que el juego no se cierre de forma imprevista y que la temperatura no se dispare.
                  </li>
                  <li>
                    <strong className="text-white">Si el cambio no ayuda, reviértelo:</strong> conserva solo los ajustes que aporten una mejora perceptible.
                  </li>
                </ol>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-300 leading-relaxed">
                <strong className="text-white block font-semibold mb-1">
                  Criterio técnico de MyOfixina:
                </strong>
                <span>
                  Si tras aplicar estos pasos el rendimiento sigue siendo insuficiente, el límite no está en la configuración de Windows, sino en el hardware. En ese caso, el paso correcto es diagnosticar si el cuello de botella se encuentra en la tarjeta gráfica, la CPU, la memoria RAM o las temperaturas antes de plantearte sustituir ningún componente.
                </span>
              </div>
            </section>
          </article>

          {/* Bloque de continuidad editorial y diagnóstico */}
          <section className="mt-16 pt-10 border-t border-slate-800">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#111827] border border-slate-800 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                  Siguiente paso recomendado
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  ¿Quieres evaluar los componentes de tu PC?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
                  Realiza nuestro reconocimiento guiado de 12 preguntas para identificar si el cuello de botella está en la RAM, el procesador o el disco.
                </p>
              </div>

              <Link
                href="/pc-setup"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-950/40"
              >
                <span>Hacer test interactivo</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Enlace de regreso al inicio */}
          <footer className="mt-12 text-center">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-sm font-semibold text-slate-400 hover:text-emerald-400 transition-colors"
            >
              ← Volver a la portada de MyOfixina
            </Link>
          </footer>
        </div>
      </main>
    </>
  );
}
