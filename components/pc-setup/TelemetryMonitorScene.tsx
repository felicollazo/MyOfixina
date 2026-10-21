"use client";

import React, { useEffect, useRef, useState } from "react";

interface TelemetryMonitorSceneProps {
  children: React.ReactNode;
}

/**
 * Escena tecnológica de medición dinámica de capacidades del equipo.
 * Presenta un monitor/panel digital con tres gráficas animadas continuas
 * (Fluidez, Arranque y Temperatura) que fluctúan de forma suave y creíble
 * mediante un canvas ligero sin depender de APIs externas ni telemetría física.
 */
export default function TelemetryMonitorScene({ children }: TelemetryMonitorSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [metrics, setMetrics] = useState({
    fps: 62,
    bootLatency: 1.2,
    temp: 45,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId: number;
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

    // Buffers de datos para las 3 líneas de telemetría
    const historyLength = 65;
    const fluidezPoints = Array.from({ length: historyLength }, () => 0.65);
    const arranquePoints = Array.from({ length: historyLength }, () => 0.45);
    const tempPoints = Array.from({ length: historyLength }, () => 0.35);

    let t = 0;

    const render = () => {
      t += 0.04;
      ctx.clearRect(0, 0, width, height);

      // Si no hay reducción de movimiento, modular datos dinámicamente
      if (!prefersReducedMotion) {
        // Fluidez (FPS: oscilación entre 54 y 74 fps, centrada y con picos moderados)
        const waveFluidez = 0.62 + Math.sin(t * 1.2) * 0.12 + Math.cos(t * 0.65) * 0.08 + (Math.random() - 0.5) * 0.04;
        fluidezPoints.shift();
        fluidezPoints.push(Math.max(0.35, Math.min(0.88, waveFluidez)));

        // Arranque (Rendimiento de E/S: picos periódicos y valles)
        const waveArranque = 0.48 + Math.sin(t * 0.8 + 1.5) * 0.14 + Math.sin(t * 1.9) * 0.06;
        arranquePoints.shift();
        arranquePoints.push(Math.max(0.25, Math.min(0.78, waveArranque)));

        // Temperatura (Carga térmica: variación muy suave y estable)
        const waveTemp = 0.36 + Math.sin(t * 0.4) * 0.07 + Math.cos(t * 0.9) * 0.04;
        tempPoints.shift();
        tempPoints.push(Math.max(0.20, Math.min(0.55, waveTemp)));

        // Actualizar valores de lectura cada ~30 frames
        if (Math.floor(t * 25) % 20 === 0) {
          setMetrics({
            fps: Math.round(56 + waveFluidez * 20),
            bootLatency: parseFloat((0.9 + (1 - waveArranque) * 0.8).toFixed(1)),
            temp: Math.round(41 + waveTemp * 18),
          });
        }
      }

      // Dibujar cuadrícula técnica tenue
      ctx.strokeStyle = "rgba(16, 185, 129, 0.07)";
      ctx.lineWidth = 1;
      const gridRows = 6;
      for (let r = 1; r < gridRows; r++) {
        const y = (height / gridRows) * r;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      const gridCols = 10;
      for (let c = 1; c < gridCols; c++) {
        const x = (width / gridCols) * c;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      const stepX = width / (historyLength - 1);

      // Función auxiliar para trazar curvas bezier suaves
      const drawTelemetryWave = (
        points: number[],
        strokeColor: string,
        glowColor: string,
        fillColorStart: string,
        lineWidth: number
      ) => {
        // Trazar área bajo la curva con gradiente
        const grad = ctx.createLinearGradient(0, 0, 0, height);
        grad.addColorStop(0, fillColorStart);
        grad.addColorStop(1, "rgba(0, 0, 0, 0)");

        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < points.length; i++) {
          const x = i * stepX;
          const y = height - points[i] * height;
          if (i === 0) {
            ctx.lineTo(x, y);
          } else {
            const prevX = (i - 1) * stepX;
            const prevY = height - points[i - 1] * height;
            const cx = (prevX + x) / 2;
            ctx.quadraticCurveTo(prevX, prevY, cx, (prevY + y) / 2);
          }
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // Trazar línea de datos luminosa con sombra de neón
        ctx.save();
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = lineWidth;
        ctx.shadowColor = glowColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        for (let i = 0; i < points.length; i++) {
          const x = i * stepX;
          const y = height - points[i] * height;
          if (i === 0) {
            ctx.moveTo(x, y);
          } else {
            const prevX = (i - 1) * stepX;
            const prevY = height - points[i - 1] * height;
            const cx = (prevX + x) / 2;
            ctx.quadraticCurveTo(prevX, prevY, cx, (prevY + y) / 2);
          }
        }
        ctx.stroke();
        ctx.restore();
      };

      // 1. Línea de Temperatura (Tono Ámbar/Menta de carga térmica)
      drawTelemetryWave(
        tempPoints,
        "rgba(52, 211, 153, 0.75)",
        "rgba(52, 211, 153, 0.4)",
        "rgba(52, 211, 153, 0.05)",
        1.5
      );

      // 2. Línea de Arranque (Teal de tasa de transferencia y E/S)
      drawTelemetryWave(
        arranquePoints,
        "rgba(20, 184, 166, 0.85)",
        "rgba(20, 184, 166, 0.5)",
        "rgba(20, 184, 166, 0.08)",
        2
      );

      // 3. Línea de Fluidez (Verde Esmeralda principal de rendimiento)
      drawTelemetryWave(
        fluidezPoints,
        "#10B981",
        "rgba(16, 185, 129, 0.9)",
        "rgba(16, 185, 129, 0.16)",
        2.5
      );

      if (!prefersReducedMotion) {
        animId = requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animId) cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="relative w-full min-h-[calc(100vh-4rem)] flex items-center justify-center p-4 sm:p-6 lg:p-8 overflow-hidden bg-[#070A0F]">
      {/* Fondo de resplandor ambiental tecnológico */}
      <div
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[450px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Interfaz digital / Marco de Monitor de Telemetría */}
      <div className="w-full max-w-5xl rounded-3xl border border-slate-800 bg-[#0B1220]/95 shadow-2xl shadow-emerald-950/40 relative overflow-hidden backdrop-blur-md">
        {/* Cabecera superior del panel de control de telemetría */}
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-800/90 bg-slate-950/60 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
            </span>
            <span className="font-bold text-white tracking-wider uppercase">
              Simulador Dinámico de Telemetría
            </span>
            <span className="text-slate-400 hidden md:inline">| Visualización de indicadores</span>
          </div>

          {/* Tres indicadores visuales dinámicos */}
          <div className="flex items-center gap-4 text-[11px] sm:text-xs">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-500/30 text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Fluidez: <strong>{metrics.fps} FPS</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-teal-950/60 border border-teal-500/30 text-teal-300 hidden sm:flex">
              <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span>Arranque: <strong>{metrics.bootLatency}s</strong></span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900 border border-slate-700 text-slate-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Temp: <strong>{metrics.temp}°C</strong></span>
            </div>
          </div>
        </div>

        {/* Cuerpo del monitor con el lienzo de gráficas animadas de fondo */}
        <div className="relative min-h-[480px] sm:min-h-[540px] flex items-center justify-center p-4 sm:p-8">
          {/* Gráficos de telemetría de fondo */}
          <div className="absolute inset-0 pointer-events-none opacity-45 sm:opacity-55">
            <canvas ref={canvasRef} className="w-full h-full block" aria-hidden="true" />
          </div>

          {/* Escalas discretas laterales decorativas */}
          <div className="absolute left-3 top-8 bottom-8 flex flex-col justify-between font-mono text-[10px] text-emerald-500/40 select-none pointer-events-none hidden sm:flex">
            <span>100%</span>
            <span>75%</span>
            <span>50%</span>
            <span>25%</span>
            <span>0%</span>
          </div>

          {/* Contenido interactivo central: Rectángulo delimitado verde esmeralda */}
          <div className="relative z-10 w-full max-w-xl">
            {children}
          </div>
        </div>

        {/* Pie del monitor con aclaración transparente y ética */}
        <div className="px-5 py-2.5 bg-slate-950/80 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
          <span>* Representación estética orientativa. El diagnóstico se basa en tus respuestas reales.</span>
          <span className="hidden md:inline text-emerald-400/80 font-semibold">MyOfixina Diagnostics V4</span>
        </div>
      </div>
    </div>
  );
}
