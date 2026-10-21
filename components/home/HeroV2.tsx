"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { IconArrowRight, IconShieldCheck, IconSpeed } from "@/components/ui/Icons";

export default function HeroV2() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [activeMetric, setActiveMetric] = useState<"fluidez" | "arranque" | "temperatura">("fluidez");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animationFrameId: number;
    let width = 0;
    let height = 0;
    let dpr = 1;

    const handleResize = () => {
      if (!canvas.parentElement) return;
      const rect = canvas.parentElement.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      ctx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    // Conjunto de puntos para la gráfica animada
    const points = Array.from({ length: 40 }, () => 0.45);
    let step = 0;

    const render = () => {
      step++;
      ctx.clearRect(0, 0, width, height);

      if (!prefersReducedMotion && step % 3 === 0) {
        points.shift();
        // Curva suavemente modulada con variación armónica
        const wave = 0.52 + Math.sin(step * 0.035) * 0.2 + Math.cos(step * 0.06) * 0.08;
        const jitter = (Math.random() - 0.5) * 0.08;
        points.push(Math.max(0.18, Math.min(0.88, wave + jitter)));
      }

      const dx = width / Math.max(points.length - 1, 1);

      // Línea de base tenue
      ctx.strokeStyle = "rgba(16, 185, 129, 0.15)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 6]);
      ctx.beginPath();
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);

      // Degradado vertical verde esmeralda translúcido
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(16, 185, 129, 0.35)");
      grad.addColorStop(0.7, "rgba(16, 185, 129, 0.08)");
      grad.addColorStop(1, "rgba(16, 185, 129, 0)");

      // Área con curva bezier suave
      ctx.beginPath();
      ctx.moveTo(0, height);
      for (let i = 0; i < points.length; i++) {
        const x = i * dx;
        const y = height - points[i] * height;
        if (i === 0) {
          ctx.lineTo(x, y);
        } else {
          const prevX = (i - 1) * dx;
          const prevY = height - points[i - 1] * height;
          const cx = (prevX + x) / 2;
          ctx.quadraticCurveTo(prevX, prevY, cx, (prevY + y) / 2);
        }
      }
      ctx.lineTo(width, height);
      ctx.closePath();
      ctx.fillStyle = grad;
      ctx.fill();

      // Línea verde esmeralda luminosa
      ctx.beginPath();
      for (let i = 0; i < points.length; i++) {
        const x = i * dx;
        const y = height - points[i] * height;
        if (i === 0) {
          ctx.moveTo(x, y);
        } else {
          const prevX = (i - 1) * dx;
          const prevY = height - points[i - 1] * height;
          const cx = (prevX + x) / 2;
          ctx.quadraticCurveTo(prevX, prevY, cx, (prevY + y) / 2);
        }
      }
      ctx.strokeStyle = "#10B981";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "rgba(16, 185, 129, 0.6)";
      ctx.shadowBlur = 10;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <section className="relative w-full pt-10 sm:pt-16 pb-14 sm:pb-20 bg-gradient-to-b from-white via-slate-50 to-white border-b border-slate-200/80 overflow-hidden">
      {/* Fondo con sutil cuadrícula técnica */}
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[radial-gradient(#0F172A_1px,transparent_1px)] [background-size:24px_24px]"
        aria-hidden="true"
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        {/* Badge de entrada */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold mb-6 shadow-xs animate-fade-in">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-600"></span>
          </span>
          <span>Optimización de PC sin falsas promesas</span>
        </div>

        {/* Titular Principal Centrado y Rotundo */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] max-w-3xl">
          Haz que tu PC vaya mejor,{" "}
          <span className="text-emerald-600 block sm:inline">sin gastar de más.</span>
        </h1>

        {/* Descripción Breve Exacta */}
        <p className="mt-5 text-base sm:text-lg text-slate-600 max-w-2xl leading-relaxed">
          MyOfixina te ayuda a mejorar el rendimiento, solucionar problemas y sacar el máximo partido a tu ordenador, tanto si lo acabas de comprar como si tiene muchos años.
        </p>

        {/* Botones de acción principales */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 w-full sm:w-auto">
          <Link
            href="/pc-setup"
            className="inline-flex items-center justify-center px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-semibold text-sm transition-all duration-200 shadow-md hover:shadow-lg active:scale-98 gap-2.5 group"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-400 group-hover:scale-125 transition-transform" />
            <span>Reconocer mi PC</span>
            <IconArrowRight className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform" />
          </Link>

          <Link
            href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero"
            className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-white hover:bg-slate-50 border border-slate-300 text-slate-800 font-semibold text-sm transition-all duration-200 hover:border-emerald-500 shadow-xs"
          >
            Guía para PC antiguo (4 pasos)
          </Link>
        </div>

        {/* Composición visual del PC con gráfica de rendimiento integrada */}
        <div className="mt-10 sm:mt-12 w-full max-w-4xl relative rounded-2xl overflow-hidden shadow-2xl border border-slate-800 bg-slate-950 group">
          {/* Imagen dominante del ordenador */}
          <div className="relative aspect-[16/9] w-full overflow-hidden">
            <Image
              src="/images/hero-desktop-pc.jpg"
              alt="Composición visual de ordenador de sobremesa de alta gama con gráfica de telemetría de rendimiento"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-cover opacity-90 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />

            {/* Degradado para fundir con la interfaz técnica */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent pointer-events-none" />

            {/* Canvas de gráfica de rendimiento fluida */}
            <div className="absolute inset-x-0 bottom-10 sm:bottom-12 h-28 sm:h-36 pointer-events-none">
              <canvas
                ref={canvasRef}
                className="w-full h-full block"
                aria-hidden="true"
              />
            </div>

            {/* HUD de telemetría e interacciones sobre el PC */}
            <div className="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-white font-mono text-xs">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="font-semibold text-emerald-400">TELEMETRÍA EN DIRECTO</span>
                <span className="text-slate-400 hidden sm:inline">| Simulación visual de estabilidad</span>
              </div>

              {/* Selector interactivo de modos de monitorización */}
              <div className="hidden sm:flex items-center gap-1.5 p-1 rounded-lg bg-slate-900/80 backdrop-blur-md border border-slate-700/80 text-xs font-mono">
                <button
                  type="button"
                  onClick={() => setActiveMetric("fluidez")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    activeMetric === "fluidez"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Fluidez
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMetric("arranque")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    activeMetric === "arranque"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Arranque
                </button>
                <button
                  type="button"
                  onClick={() => setActiveMetric("temperatura")}
                  className={`px-2.5 py-1 rounded-md transition-colors ${
                    activeMetric === "temperatura"
                      ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/40"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  Temperatura
                </button>
              </div>
            </div>

            {/* Barra inferior explicativa con métricas de referencia */}
            <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 p-3 sm:p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-700/70 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                  <IconSpeed className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[11px] uppercase tracking-wider text-slate-400 block font-medium">
                    {activeMetric === "fluidez"
                      ? "Índice de estabilidad"
                      : activeMetric === "arranque"
                      ? "Tiempo de inicio óptimo"
                      : "Control térmico"}
                  </span>
                  <span className="font-semibold text-slate-100 text-sm">
                    {activeMetric === "fluidez"
                      ? "Respuesta ágil y reducción de tirones"
                      : activeMetric === "arranque"
                      ? "Arranque limpio sin apps en segundo plano"
                      : "Ventiladores regulados y temperaturas bajo control"}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-auto text-emerald-400 text-[11px] font-semibold bg-emerald-950/60 border border-emerald-700/40 px-2.5 py-1 rounded-lg">
                <IconShieldCheck className="w-3.5 h-3.5" />
                <span>MÉTODOS NATIVOS SEGUROS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Indicación de transparencia técnica bajo la imagen */}
        <p className="mt-3 text-[11px] sm:text-xs text-slate-400 font-mono">
          * Representación visual ilustrativa de rendimiento y estabilidad. No mide el hardware del usuario.
        </p>
      </div>
    </section>
  );
}
