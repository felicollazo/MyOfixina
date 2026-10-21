"use client";

import { useState } from "react";

interface LandingHeroProps {
  initialAlias?: string;
  onStart: (alias: string) => void;
}

export default function LandingHero({ initialAlias = "", onStart }: LandingHeroProps) {
  const [alias, setAlias] = useState(initialAlias);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onStart(alias.trim());
  };

  return (
    <div className="w-full">
      {/* 1. SECCIÓN HERO */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-border-hairline bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge de telemetría local */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-subtle border border-border-hairline mb-6">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-emerald opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-emerald"></span>
            </span>
            <span className="font-mono text-xs font-semibold text-secondary uppercase tracking-wider">
              Diagnóstico interactivo / v1.0 • Ejecución local
            </span>
          </div>

          {/* Titular principal */}
          <h1 className="font-headline font-bold text-3xl sm:text-5xl lg:text-6xl text-primary tracking-tight mb-4">
            Conoce tu PC. <br className="hidden sm:inline" />
            <span className="text-secondary">Mejora con criterio.</span>
          </h1>

          {/* Subtítulo riguroso */}
          <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-2xl mx-auto mb-10 leading-relaxed">
            Responde a unas preguntas y prepararemos una lista de comprobaciones y mejoras adaptada a tu equipo, sin programas milagro ni falsos escaneos de disco.
          </p>

          {/* Tarjeta de Inicio Rápido y Personalización */}
          <form
            onSubmit={handleSubmit}
            className="max-w-xl mx-auto bg-surface-canvas p-6 sm:p-8 rounded-2xl border border-border-hairline shadow-md relative"
          >
            <div className="text-left mb-4">
              <label
                htmlFor="pc-alias-input"
                className="block font-headline font-semibold text-sm text-primary mb-1.5"
              >
                Identificador de tu equipo o alias (opcional)
              </label>
              <p className="font-body text-xs text-on-surface-variant mb-3">
                Solo se utilizará para titular tu informe final en este navegador.
              </p>
              <input
                id="pc-alias-input"
                type="text"
                value={alias}
                onChange={(e) => setAlias(e.target.value)}
                placeholder="Ej. Mi Sobremesa, Portátil de Trabajo, Alex..."
                maxLength={40}
                className="w-full px-4 py-3 rounded-lg border border-border-hairline bg-surface-subtle focus:bg-surface-canvas text-primary text-sm font-body focus:outline-hidden focus:ring-2 focus:ring-secondary/50 focus:border-secondary transition-all"
              />
            </div>

            {/* Botón CTA Principal */}
            <button
              type="submit"
              className="w-full py-3.5 px-6 rounded-lg bg-primary-container hover:bg-[#132F4C] text-white font-headline text-base font-bold flex items-center justify-center gap-2 group transition-all duration-200 shadow-sm active:scale-98"
            >
              <span>Empezar diagnóstico interactivo</span>
              <span className="material-symbols-outlined text-lg group-hover:translate-x-1 transition-transform text-telemetry-emerald">
                arrow_forward
              </span>
            </button>

            {/* Microgarantías de privacidad */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 mt-4 pt-4 border-t border-border-hairline text-xs font-mono text-on-surface-variant">
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-secondary">lock</span>
                100% en tu navegador
              </span>
              <span className="select-none text-border-hairline">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-secondary">timer</span>
                Aprox. 3 a 5 minutos
              </span>
              <span className="select-none text-border-hairline">•</span>
              <span className="flex items-center gap-1">
                <span className="material-symbols-outlined text-sm text-secondary">verified_user</span>
                Sin registro ni correo
              </span>
            </div>
          </form>
        </div>
      </section>

      {/* 2. TRES GARANTÍAS TÉCNICAS */}
      <section className="py-12 bg-surface-canvas border-b border-border-hairline">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Tarjeta 1 */}
            <div className="p-6 rounded-xl border border-border-hairline bg-surface-subtle/50">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 border border-border-hairline">
                <span className="material-symbols-outlined text-xl">privacy_tip</span>
              </div>
              <h3 className="font-headline font-bold text-base text-primary mb-2">
                100% en tu navegador y privado
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Toda la evaluación se procesa en el cliente mediante JavaScript local. Ningún dato sobre tus componentes ni tus respuestas se envía a servidores externos.
              </p>
            </div>

            {/* Tarjeta 2 */}
            <div className="p-6 rounded-xl border border-border-hairline bg-surface-subtle/50">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 border border-border-hairline">
                <span className="material-symbols-outlined text-xl">fact_check</span>
              </div>
              <h3 className="font-headline font-bold text-base text-primary mb-2">
                Reglas explícitas sin porcentajes inventados
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                No inventamos falsas puntuaciones de salud ni prometemos un «+300% de FPS». Cada sugerencia se fundamenta en reglas técnicas transparentes y verificables.
              </p>
            </div>

            {/* Tarjeta 3 */}
            <div className="p-6 rounded-xl border border-border-hairline bg-surface-subtle/50">
              <div className="w-10 h-10 rounded-lg bg-surface-container-low text-secondary flex items-center justify-center mb-4 border border-border-hairline">
                <span className="material-symbols-outlined text-xl">terminal</span>
              </div>
              <h3 className="font-headline font-bold text-base text-primary mb-2">
                Recomendaciones seguras con reversión
              </h3>
              <p className="font-body text-xs sm:text-sm text-on-surface-variant leading-relaxed">
                Priorizamos utilidades nativas de Windows, atajos oficiales y métodos de comprobación y vuelta atrás. Si un dato se desconoce, te sugerimos medir antes de tocar.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VISTA PREVIA DE LAS 4 FASES DEL CUESTIONARIO */}
      <section className="py-12 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-10">
            <span className="font-mono text-xs font-semibold uppercase tracking-wider text-secondary">
              Metodología de diagnóstico
            </span>
            <h2 className="font-headline font-bold text-2xl sm:text-3xl text-primary mt-1">
              Las 4 fases de análisis
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-xl border border-border-hairline bg-surface-canvas shadow-2xs">
              <span className="font-mono text-xs font-bold text-secondary">FASE 01</span>
              <h4 className="font-headline font-bold text-base text-primary mt-1 mb-1.5">
                Hardware y Silicio
              </h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Procesador, gráfica dedicada vs integrada, memoria RAM y velocidad del almacenamiento SSD/HDD.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border-hairline bg-surface-canvas shadow-2xs">
              <span className="font-mono text-xs font-bold text-secondary">FASE 02</span>
              <h4 className="font-headline font-bold text-base text-primary mt-1 mb-1.5">
                Controladores Oficiales
              </h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Antigüedad del driver de pantalla y auditoría de software de fabricante (NVIDIA, AMD o Intel).
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border-hairline bg-surface-canvas shadow-2xs">
              <span className="font-mono text-xs font-bold text-secondary">FASE 03</span>
              <h4 className="font-headline font-bold text-base text-primary mt-1 mb-1.5">
                Configuración Windows
              </h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Programas de inicio, espacio en disco (C:), planes de energía y opciones de mantenimiento.
              </p>
            </div>

            <div className="p-5 rounded-xl border border-border-hairline bg-surface-canvas shadow-2xs">
              <span className="font-mono text-xs font-bold text-secondary">FASE 04</span>
              <h4 className="font-headline font-bold text-base text-primary mt-1 mb-1.5">
                Plan Personalizado
              </h4>
              <p className="font-body text-xs text-on-surface-variant leading-relaxed">
                Informe priorizado con casillas de seguimiento, atajos nativos y versión imprimible en PDF.
              </p>
            </div>
          </div>

          {/* Cita de laboratorio MyOfixina */}
          <div className="mt-10 p-5 rounded-xl bg-surface-container-low border border-border-hairline text-center">
            <p className="font-headline text-sm sm:text-base font-semibold text-primary italic">
              «El mejor ajuste es el que comprende cómo funciona el silicio, no el que promete soluciones mágicas en un clic.»
            </p>
            <span className="font-mono text-xs text-on-surface-variant mt-1.5 block">
              — Laboratorio técnico de MyOfixina
            </span>
          </div>
        </div>
      </section>
    </div>
  );
}
