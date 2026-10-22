import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import { IconArrowRight, IconCheck } from "@/components/ui/Icons";

export const metadata: Metadata = {
  title: {
    absolute: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero — MyOfixina",
  },
  description:
    "Guía simplificada en cuatro pasos directos para acelerar tu ordenador antiguo en Windows 11: revisar procesos, desactivar programas de inicio, liberar espacio y comprobar actualizaciones.",
  alternates: {
    canonical:
      "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
  },
  openGraph: {
    title:
      "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero | MyOfixina",
    description:
      "Guía simplificada en cuatro pasos directos para acelerar tu ordenador antiguo en Windows 11 con herramientas nativas y seguras.",
    url: "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
    type: "article",
    locale: "es_ES",
    siteName: "MyOfixina",
  },
};

export default function MejorarPCAntiguoPage() {
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: "Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero",
    description:
      "Cuatro pasos sencillos para optimizar el rendimiento de un PC en Windows 11 con herramientas nativas sin instalar programas innecesarios.",
    url: "https://myofixina.com/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero",
    inLanguage: "es-ES",
    datePublished: "2026-10-08",
    dateModified: "2026-10-21",
    publisher: {
      "@type": "Organization",
      name: "MyOfixina",
      url: "https://myofixina.com",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <main className="w-full bg-[#0B1220] text-slate-100 py-8 sm:py-14 min-h-screen">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Breadcrumbs */}
          <div className="mb-6">
            <Breadcrumbs
              items={[
                { label: "Inicio", href: "/" },
                { label: "Rendimiento", href: "/#articulos" },
                { label: "Cómo mejorar un PC antiguo" },
              ]}
            />
          </div>

          {/* Encabezado del artículo */}
          <header className="space-y-4 mb-10 pb-8 border-b border-slate-800">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 font-mono text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>GUÍA EDITORIAL PRÁCTICA</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15]">
              Cómo mejorar el rendimiento de un PC antiguo sin gastar dinero
            </h1>

            <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
              Un ordenador con varios años de uso puede recuperar agilidad sin necesidad de formatear a ciegas ni instalar aplicaciones dudosas. Esta guía reúne exclusivamente cuatro comprobaciones seguras y nativas de Windows 11 para devolver la respuesta rápida a tu equipo.
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400 pt-2">
              <span>Tiempo estimado: 10 minutos</span>
              <span>•</span>
              <span>Válido para: Windows 11 y Windows 10</span>
              <span>•</span>
              <span className="text-emerald-400 font-semibold">Sin descargas adicionales</span>
            </div>
          </header>

          {/* CUATRO PASOS EXACTOS */}
          <article className="space-y-16">
            {/* =========================================================================
                PASO 1
               ========================================================================= */}
            <section id="paso-1" className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  1
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Comprueba qué está ralentizando el ordenador
                </h2>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                Antes de cambiar ninguna configuración, conviene saber qué componente está al límite. Cuando un PC va lento, casi siempre se debe a que el procesador, la memoria RAM o el disco principal están trabajando al 100 %.
              </p>

              {/* Instrucciones numeradas */}
              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Instrucciones paso a paso
                </h3>
                <ol className="space-y-3 text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Presiona el atajo <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Ctrl + Shift + Esc</kbd> para abrir el <strong className="text-white">Administrador de tareas</strong>.
                  </li>
                  <li>
                    En la pestaña <strong className="text-white">Procesos</strong>, haz clic en la columna <strong className="text-white">CPU</strong> o <strong className="text-white">Memoria</strong> para ordenar los programas de mayor a menor consumo.
                  </li>
                  <li>
                    Revisa si hay aplicaciones que no estás utilizando activamente (por ejemplo, navegadores con decenas de pestañas o utilidades en segundo plano) consumiendo recursos elevados.
                  </li>
                </ol>
              </div>

              {/* Imagen de referencia Windows 11 */}
              <div className="space-y-2">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
                  <Image
                    src="/images/win11-taskmgr-processes.jpg"
                    alt="Referencia visual ilustrativa de Windows 11: pestaña Procesos del Administrador de tareas"
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-slate-400 font-mono text-center">
                  * Referencia visual ilustrativa de Windows 11: Administrador de tareas (Pestaña Procesos y Rendimiento).
                </p>
              </div>

              {/* Qué comprobar al terminar */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-sm text-emerald-100">
                <IconCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold text-emerald-300">Qué comprobar al terminar:</strong>
                  <span>El consumo de CPU en reposo debería estabilizarse por debajo del 10 % o 15 % cuando no tengas programas pesados abiertos.</span>
                </div>
              </div>
            </section>

            {/* =========================================================================
                PASO 2
               ========================================================================= */}
            <section id="paso-2" className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  2
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Desactiva las aplicaciones innecesarias que se inician con Windows
                </h2>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                Muchos programas configuran su inicio automático durante la instalación. Al encender el ordenador, Windows intenta cargarlos todos a la vez, lo que alarga el tiempo de arranque y satura la memoria RAM desde el primer minuto.
              </p>

              {/* Instrucciones numeradas */}
              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Instrucciones paso a paso
                </h3>
                <ol className="space-y-3 text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Dentro del Administrador de tareas, haz clic en el icono de <strong className="text-white">Aplicaciones de arranque</strong> en el menú lateral izquierdo.
                  </li>
                  <li>
                    Observa la columna <strong className="text-white">Impacto de inicio</strong> para identificar los programas con impacto «Alto» o «Medio».
                  </li>
                  <li>
                    Haz clic derecho sobre aplicaciones accesorias que no necesites de inmediato (clientes de mensajería, launchers de videojuegos, reproductores o sincronizadores secundarios) y pulsa <strong className="text-white">Deshabilitar</strong>.
                  </li>
                </ol>
              </div>

              {/* Imagen de referencia Windows 11 */}
              <div className="space-y-2">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
                  <Image
                    src="/images/win11-taskmgr-startup.jpg"
                    alt="Referencia visual ilustrativa de Windows 11: pestaña Aplicaciones de arranque"
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-slate-400 font-mono text-center">
                  * Referencia visual ilustrativa de Windows 11: Administrador de tareas (Aplicaciones de arranque con interruptores de estado).
                </p>
              </div>

              {/* Qué comprobar al terminar */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-sm text-emerald-100">
                <IconCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold text-emerald-300">Qué comprobar al terminar:</strong>
                  <span>La próxima vez que enciendas el ordenador, el escritorio tardará significativamente menos segundos en estar listo para trabajar.</span>
                </div>
              </div>
            </section>

            {/* =========================================================================
                PASO 3
               ========================================================================= */}
            <section id="paso-3" className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  3
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Libera espacio de forma segura
                </h2>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                Cuando a la unidad principal (C:) le queda menos del 10 % o 15 % de capacidad, Windows tiene dificultades para gestionar la memoria virtual, los archivos de paginación y las memorias intermedias, lo que provoca continuos microbloqueos.
              </p>

              {/* Instrucciones numeradas */}
              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Instrucciones paso a paso
                </h3>
                <ol className="space-y-3 text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Abre la Configuración de Windows con la combinación <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Win + I</kbd> y accede a <strong className="text-white">Sistema &gt; Almacenamiento</strong>.
                  </li>
                  <li>
                    Haz clic en <strong className="text-white">Archivos temporales</strong>. Windows analizará cachés de actualización antiguas, miniaturas y la papelera de reciclaje.
                  </li>
                  <li>
                    Revisa las casillas (asegúrate de desmarcar la carpeta «Descargas» si guardas archivos personales allí) y haz clic en <strong className="text-white">Quitar archivos</strong>.
                  </li>
                </ol>
              </div>

              {/* Imagen de referencia Windows 11 */}
              <div className="space-y-2">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
                  <Image
                    src="/images/win11-settings-storage.jpg"
                    alt="Referencia visual ilustrativa de Windows 11: Configuración de almacenamiento y limpieza"
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-slate-400 font-mono text-center">
                  * Referencia visual ilustrativa de Windows 11: Configuración de almacenamiento (Gestión y limpieza de archivos temporales).
                </p>
              </div>

              {/* Qué comprobar al terminar */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-sm text-emerald-100">
                <IconCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold text-emerald-300">Qué comprobar al terminar:</strong>
                  <span>Abre el Explorador de archivos (Win + E) y comprueba en «Este equipo» que la barra del disco C: vuelva a mostrarse en color azul con holgura.</span>
                </div>
              </div>
            </section>

            {/* =========================================================================
                PASO 4
               ========================================================================= */}
            <section id="paso-4" className="space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-8 h-8 rounded-xl bg-emerald-600 text-white font-mono font-bold flex items-center justify-center text-sm shrink-0 shadow-xs">
                  4
                </span>
                <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                  Revisa las actualizaciones y vuelve a comprobar el rendimiento
                </h2>
              </div>

              <p className="text-slate-300 text-base leading-relaxed">
                Tener actualizaciones acumulativas a medio instalar o controladores desfasados puede provocar que el servicio en segundo plano de Windows Update consuma CPU en bucle intentando completarlas.
              </p>

              {/* Instrucciones numeradas */}
              <div className="bg-[#111827] rounded-2xl p-5 sm:p-6 border border-slate-800 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 font-mono">
                  Instrucciones paso a paso
                </h3>
                <ol className="space-y-3 text-sm text-slate-200 list-decimal pl-5 leading-relaxed">
                  <li>
                    Abre la Configuración pulsando <kbd className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-100 font-mono text-xs">Win + I</kbd> y dirígete al apartado <strong className="text-white">Windows Update</strong>.
                  </li>
                  <li>
                    Pulsa en <strong className="text-white">Buscar actualizaciones</strong> y permite que el sistema descargue e instale los parches oficiales de estabilidad y seguridad pendientes.
                  </li>
                  <li>
                    Si el sistema indica que requiere reinicio, reinicia el equipo para asentar los cambios de forma limpia.
                  </li>
                </ol>
              </div>

              {/* Imagen de referencia Windows 11 */}
              <div className="space-y-2">
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-800 shadow-xl bg-slate-950">
                  <Image
                    src="/images/win11-settings-update.jpg"
                    alt="Referencia visual ilustrativa de Windows 11: Configuración de Windows Update"
                    fill
                    sizes="(max-width: 768px) 100vw, 768px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs text-slate-400 font-mono text-center">
                  * Referencia visual ilustrativa de Windows 11: Configuración de Windows Update (Estado del sistema actualizado).
                </p>
              </div>

              {/* Qué comprobar al terminar */}
              <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-500/30 flex items-start gap-3 text-sm text-emerald-100">
                <IconCheck className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold text-emerald-300">Qué comprobar al terminar:</strong>
                  <span>Abre tus aplicaciones cotidianas (navegador, ofimática) y comprueba si la agilidad de respuesta general y la apertura de ventanas han mejorado.</span>
                </div>
              </div>
            </section>
          </article>

          {/* Bloque de continuidad: Reconocimiento de PC */}
          <section className="mt-16 pt-10 border-t border-slate-800">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#111827] border border-slate-800 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
              <div className="space-y-2 text-center sm:text-left">
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold">
                  Siguiente paso recomendado
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-white">
                  ¿Tu PC sigue lento o tienes dudas sobre sus componentes?
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 max-w-md leading-relaxed">
                  Realiza nuestro reconocimiento guiado de 12 preguntas para evaluar si el cuello de botella está en la RAM, el disco o el procesador.
                </p>
              </div>

              <Link
                href="/pc-setup"
                className="shrink-0 inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm transition-colors shadow-lg shadow-emerald-950/40"
              >
                <span>Hacer test de PC</span>
                <IconArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </section>

          {/* Lectura complementaria: Optimización para videojuegos */}
          <section className="mt-8">
            <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-semibold block mb-1">
                  Guía de rendimiento gráfico
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white">
                  ¿Buscas más fotogramas y menos tirones en juegos?
                </h4>
                <p className="text-xs text-slate-400 mt-0.5">
                  Aprende qué ajustes gráficos tocar primero, cómo forzar la GPU dedicada y qué trucos evitar.
                </p>
              </div>
              <Link
                href="/rendimiento/mas-fps-pc-gama-baja"
                className="shrink-0 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 font-semibold text-xs border border-slate-700 transition-colors"
              >
                <span>Ver guía de FPS</span>
                <IconArrowRight className="w-3.5 h-3.5" />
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
