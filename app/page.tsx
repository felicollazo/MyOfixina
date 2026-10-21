import Link from "next/link";
import Image from "next/image";
import TelemetryHeroVisual from "@/components/ui/TelemetryHeroVisual";
import {
  IconArrowRight,
  IconClock,
  IconSpeed,
  IconWindows,
  IconGamepad,
  IconThermometer,
  IconShieldCheck,
  IconSearch,
  IconCheck,
  IconAlertTriangle,
} from "@/components/ui/Icons";

export default function Home() {
  return (
    <div className="flex flex-col w-full bg-background min-h-screen">
      {/* =========================================================================
          1. HERO PRINCIPAL
         ========================================================================= */}
      <section className="relative w-full overflow-hidden bg-surface-canvas pt-8 sm:pt-12 pb-12 sm:pb-16 border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Columna Izquierda: Mensaje Claro y Directo */}
            <div className="lg:col-span-7 flex flex-col items-start space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle border border-border-hairline shadow-xs">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-emerald opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-emerald"></span>
                </span>
                <span className="font-mono text-[11px] text-on-surface-variant font-bold uppercase tracking-wider">
                  Guías prácticas para todos
                </span>
              </div>

              <h1 className="font-headline text-3xl sm:text-5xl lg:text-[52px] font-bold text-primary tracking-tight leading-[1.14]">
                Haz que tu PC vaya mejor,{" "}
                <span className="text-secondary block sm:inline">sin gastar de más.</span>
              </h1>

              <p className="font-body text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-2xl">
                Guías claras para mejorar el rendimiento de tu ordenador, solucionar problemas de Windows y jugar con menos tirones. Aprende qué hacer, cómo hacerlo y cómo comprobar si funciona.
              </p>

              {/* Botones de acción */}
              <div className="flex flex-wrap items-center gap-3 pt-2 w-full sm:w-auto">
                <Link
                  href="/pc-setup"
                  className="anim-shimmer inline-flex items-center justify-center px-5 py-3 rounded-lg bg-primary hover:bg-[#132F4C] text-white font-headline text-sm font-bold transition-all duration-200 active:scale-95 shadow-sm gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-telemetry-emerald" />
                  <span>Diagnóstico PC Setup</span>
                  <IconArrowRight className="w-4 h-4 text-telemetry-emerald" />
                </Link>

                <Link
                  href="#guias"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-surface-subtle hover:bg-surface-canvas border border-border-hairline text-primary font-headline text-sm font-semibold transition-all duration-200 hover:border-secondary"
                >
                  Ver guías prácticas
                </Link>

                <Link
                  href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
                  className="inline-flex items-center justify-center px-4 py-3 rounded-lg bg-surface-subtle hover:bg-surface-canvas border border-border-hairline text-primary font-headline text-sm font-semibold transition-all duration-200 hover:border-secondary"
                >
                  Mejorar un PC antiguo
                </Link>
              </div>

              {/* Tres atributos visuales breves */}
              <div className="w-full pt-4 border-t border-border-hairline/80 grid grid-cols-1 sm:grid-cols-3 gap-3 font-body text-xs text-on-surface-variant">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-secondary flex items-center justify-center shrink-0">
                    <IconCheck className="w-3 h-3 text-secondary" />
                  </span>
                  <span className="font-medium text-primary">Explicado paso a paso</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-secondary flex items-center justify-center shrink-0">
                    <IconShieldCheck className="w-3.5 h-3.5 text-secondary" />
                  </span>
                  <span className="font-medium text-primary">Sin programas milagro</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-surface-container-low text-secondary flex items-center justify-center shrink-0">
                    <IconWindows className="w-3.5 h-3.5 text-secondary" />
                  </span>
                  <span className="font-medium text-primary">Pensado para tu ordenador</span>
                </div>
              </div>
            </div>

            {/* Columna Derecha: Gráfico Animado Recuperado de Stitch */}
            <div className="lg:col-span-5 w-full">
              <TelemetryHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. SECCIÓN DE ÁREAS PRINCIPALES
         ========================================================================= */}
      <section id="areas" className="w-full py-12 sm:py-16 bg-background border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">
              Soluciones por categorías
            </span>
            <h2 className="font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight mt-1">
              ¿Qué quieres mejorar de tu PC?
            </h2>
            <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-2">
              Encuentra una solución para lo que te está pasando y sigue los pasos a tu ritmo.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {/* Tarjeta 1 — PC lento */}
            <Link
              href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
              className="diag-interactive bg-surface-canvas p-5 rounded-xl border border-border-hairline shadow-xs flex flex-col justify-between group hover:border-secondary transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <IconSpeed className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-base font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  PC lento
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  ¿Tu ordenador tarda demasiado en arrancar o se queda atascado? Aprende a mejorar su rendimiento antes de pensar en comprar otro.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-hairline font-headline text-xs font-bold text-secondary flex items-center justify-between">
                <span>Ver la guía</span>
                <IconArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Tarjeta 2 — Windows */}
            <Link
              href="#guias"
              className="diag-interactive bg-surface-canvas p-5 rounded-xl border border-border-hairline shadow-xs flex flex-col justify-between group hover:border-secondary transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <IconWindows className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-base font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  Windows
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Soluciona errores y configura Windows para que funcione como necesitas, sin tocar opciones que no entiendes.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-hairline font-headline text-xs font-bold text-secondary flex items-center justify-between">
                <span>Explorar guías</span>
                <IconArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Tarjeta 3 — Juegos */}
            <Link
              href="#guias"
              className="diag-interactive bg-surface-canvas p-5 rounded-xl border border-border-hairline shadow-xs flex flex-col justify-between group hover:border-secondary transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <IconGamepad className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-base font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  Juegos
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Mejora la experiencia al jugar, revisa los ajustes importantes y busca formas de reducir los tirones.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-hairline font-headline text-xs font-bold text-secondary flex items-center justify-between">
                <span>Consejos de juego</span>
                <IconArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            {/* Tarjeta 4 — Temperatura y ruido */}
            <Link
              href="#hardware"
              className="diag-interactive bg-surface-canvas p-5 rounded-xl border border-border-hairline shadow-xs flex flex-col justify-between group hover:border-secondary transition-all"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 group-hover:scale-105 transition-transform">
                  <IconThermometer className="w-5 h-5" />
                </div>
                <h3 className="font-headline text-base font-bold text-primary mb-2 group-hover:text-secondary transition-colors">
                  Temperatura y ruido
                </h3>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Descubre por qué tu ordenador se calienta o hace demasiado ruido y qué puedes hacer para solucionarlo.
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-border-hairline font-headline text-xs font-bold text-secondary flex items-center justify-between">
                <span>Revisar consejos</span>
                <IconArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. SECCIÓN DE GUÍAS DESTACADAS
         ========================================================================= */}
      <section id="guias" className="w-full py-12 sm:py-16 bg-surface-canvas border-b border-border-hairline">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-10 gap-4">
            <div>
              <span className="font-mono text-xs text-secondary font-bold uppercase tracking-wider">
                Soluciones comprobadas
              </span>
              <h2 className="font-headline text-2xl sm:text-3xl font-bold text-primary tracking-tight mt-1">
                Guías prácticas para problemas reales
              </h2>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-2">
                Soluciones explicadas con claridad para que sepas qué hacer y por qué.
              </p>
            </div>
            <Link
              href="/buscar"
              className="inline-flex items-center text-xs font-headline font-bold text-secondary hover:underline gap-1 shrink-0"
            >
              <span>Buscar más soluciones</span>
              <IconArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Guía destacada 1: PC Antiguo */}
            <article className="card-interactive flex flex-col justify-between bg-surface-canvas rounded-xl overflow-hidden shadow-xs border border-border-hairline group">
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-secondary-container text-on-secondary-container font-bold text-[11px]">
                    RENDIMIENTO
                  </span>
                  <span className="text-outline-variant flex items-center gap-1.5 text-[11px]">
                    <IconClock className="w-3.5 h-3.5" />
                    <span>15 min de lectura</span>
                  </span>
                </div>
                <h3 className="font-headline text-lg sm:text-xl text-primary font-bold group-hover:text-secondary transition-colors leading-snug">
                  <Link href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero">
                    Cómo mejorar un PC antiguo sin gastar dinero
                  </Link>
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-3 leading-relaxed flex-1">
                  Tu ordenador puede tener más vida de la que parece. Descubre qué ajustes puedes cambiar, cómo comprobar si mejoran el rendimiento y qué cosas no merece la pena tocar.
                </p>
                <div className="pt-4 mt-4 flex items-center justify-between font-headline text-xs border-t border-border-hairline">
                  <span className="text-outline-variant font-mono">Windows 10 y 11</span>
                  <Link
                    href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
                    className="text-secondary font-bold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Leer la guía</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Guía destacada 2: USB Protegida contra Escritura */}
            <article className="card-interactive flex flex-col justify-between bg-surface-canvas rounded-xl overflow-hidden shadow-xs border border-border-hairline group">
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-4 font-mono text-xs">
                  <span className="px-2.5 py-1 rounded bg-surface-container-high text-primary font-bold text-[11px]">
                    WINDOWS Y USB
                  </span>
                  <span className="text-outline-variant flex items-center gap-1.5 text-[11px]">
                    <IconClock className="w-3.5 h-3.5" />
                    <span>5 min de lectura</span>
                  </span>
                </div>
                <h3 className="font-headline text-lg sm:text-xl text-primary font-bold group-hover:text-secondary transition-colors leading-snug">
                  <Link href="/quitar-proteccion-escritura-usb">
                    Cómo solucionar el problema de una memoria USB protegida contra escritura
                  </Link>
                </h3>
                <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-3 leading-relaxed flex-1">
                  ¿No puedes copiar, borrar o modificar archivos en tu USB? Comprueba las posibles causas y sigue los pasos disponibles para intentar solucionarlo sin formatear la memoria innecesariamente.
                </p>
                <div className="pt-4 mt-4 flex items-center justify-between font-headline text-xs border-t border-border-hairline">
                  <span className="text-outline-variant font-mono">Uso de comandos nativos</span>
                  <Link
                    href="/quitar-proteccion-escritura-usb"
                    className="text-secondary font-bold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span>Leer la guía</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </article>

            {/* Tarjeta destacada de hardware: Próximamente */}
            <article id="hardware" className="card-interactive flex flex-col justify-between bg-surface-canvas rounded-xl overflow-hidden shadow-xs border border-border-hairline group">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-surface-container-high">
                <Image
                  src="/images/hardware-motherboard.jpg"
                  alt="Placa base y componentes de disipación"
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 px-2.5 py-1 rounded bg-primary/90 text-white font-mono text-[10px] font-bold uppercase tracking-wider backdrop-blur-xs">
                  PRÓXIMAMENTE
                </div>
              </div>
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div>
                  <div className="flex items-center justify-between mb-2 font-mono text-xs">
                    <span className="text-secondary font-bold text-[11px]">HARDWARE</span>
                    <span className="text-outline-variant text-[11px]">En redacción</span>
                  </div>
                  <h3 className="font-headline text-lg text-primary font-bold group-hover:text-secondary transition-colors leading-snug">
                    Cómo reducir el calor y el ruido de tu tarjeta gráfica
                  </h3>
                  <p className="font-body text-xs text-on-surface-variant mt-2 leading-relaxed">
                    Aprende a revisar la temperatura de tu GPU, ajustar sus ventiladores y conocer las opciones para reducir su consumo sin perder de vista la estabilidad.
                  </p>
                </div>
                <div className="pt-4 mt-4 flex items-center justify-between font-headline text-xs border-t border-border-hairline text-outline-variant">
                  <span>Tarjeta gráfica</span>
                  <span className="text-secondary font-semibold">Estamos preparando esta guía</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. BLOQUE BREVE DE CONFIANZA
         ========================================================================= */}
      <section className="w-full py-12 sm:py-16 bg-background">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
          <div className="rounded-xl bg-surface-container-low p-6 sm:p-10 border border-border-hairline">
            <div className="max-w-3xl mb-8">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-surface-canvas text-secondary mb-3 border border-border-hairline shadow-xs">
                <IconShieldCheck className="w-4 h-4 text-telemetry-emerald" />
                <span className="font-mono text-[11px] uppercase font-bold tracking-wider">
                  Nuestra forma de ayudar
                </span>
              </div>
              <h2 className="font-headline text-2xl sm:text-3xl text-primary font-bold tracking-tight">
                Soluciones claras. Sin trucos innecesarios.
              </h2>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant mt-2 leading-relaxed">
                En MyOfixina queremos ayudarte a entender qué le pasa a tu ordenador y qué puedes hacer al respecto. Explicamos los pasos, advertimos de los riesgos cuando los hay y evitamos recomendar cambios porque sí.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
              {/* Atributo 1 */}
              <div className="p-4 rounded-lg bg-surface-canvas border border-border-hairline space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                    <IconCheck className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="font-headline text-sm font-bold text-primary">
                    Pasos claros
                  </h3>
                </div>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Te explicamos qué hacer y en qué orden.
                </p>
              </div>

              {/* Atributo 2 */}
              <div className="p-4 rounded-lg bg-surface-canvas border border-border-hairline space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                    <IconShieldCheck className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="font-headline text-sm font-bold text-primary">
                    Sin programas milagro
                  </h3>
                </div>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Priorizamos las herramientas adecuadas para cada problema y evitamos instalaciones innecesarias.
                </p>
              </div>

              {/* Atributo 3 */}
              <div className="p-4 rounded-lg bg-surface-canvas border border-border-hairline space-y-2">
                <div className="flex items-center gap-2.5">
                  <span className="w-6 h-6 rounded-full bg-secondary text-white flex items-center justify-center shrink-0">
                    <IconAlertTriangle className="w-3.5 h-3.5" />
                  </span>
                  <h3 className="font-headline text-sm font-bold text-primary">
                    Con precauciones
                  </h3>
                </div>
                <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                  Te avisamos cuando un ajuste puede tener riesgos o cuando conviene guardar tus archivos antes de continuar.
                </p>
              </div>
            </div>

            {/* =========================================================================
                5. LLAMADA A LA ACCIÓN FINAL
               ========================================================================= */}
            <div className="mt-8 pt-6 border-t border-border-hairline flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-surface-canvas border border-border-hairline text-secondary flex items-center justify-center shrink-0">
                  <IconSearch className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <div className="font-headline text-sm font-bold text-primary">
                    ¿No encuentras lo que necesitas?
                  </div>
                  <div className="font-body text-xs text-on-surface-variant">
                    Cuéntanos qué problema tienes y busca una guía que te ayude a dar el siguiente paso.
                  </div>
                </div>
              </div>
              <Link
                href="/buscar"
                className="shrink-0 px-4 py-2.5 rounded-lg bg-primary hover:bg-secondary text-white font-headline text-xs font-bold transition-colors inline-flex items-center gap-1.5"
              >
                <span>Buscar una solución</span>
                <IconSearch className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
