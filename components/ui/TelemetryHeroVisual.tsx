"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

/**
 * Gráfico animado del Hero recuperado fielmente de la versión original de Google Stitch.
 * Dibuja un osciloscopio fluido y dinámico en HTML5 Canvas con trazo verde esmeralda,
 * curva suave bezier y degradado volumétrico inferior.
 *
 * Características técnicas:
 * - Respeta estrictamente 'prefers-reduced-motion' deteniendo el bucle si está activo.
 * - Soporta pantallas de alta densidad (Retina/DPI) sin pérdida de nitidez.
 * - Se limpia correctamente al desmontarse evitando fugas de memoria o errores de consola.
 * - No simula mediciones del ordenador del usuario; es una representación puramente conceptual.
 */
export default function TelemetryHeroVisual() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Respeto por preferencias de accesibilidad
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

    // Conjunto de puntos del osciloscopio (fórmula fiel a Stitch MCP)
    const points = Array.from({ length: 48 }, () => Math.random() * 0.4 + 0.3);
    let step = 0;

    const renderWaveform = () => {
      step++;
      ctx.clearRect(0, 0, width, height);

      // Desplazamiento orgánico y modulación senoidal cada 4 frames
      if (!prefersReducedMotion && step % 4 === 0) {
        points.shift();
        const base = 0.5 + Math.sin(step * 0.04) * 0.22;
        const jitter = (Math.random() - 0.5) * 0.22;
        points.push(Math.max(0.15, Math.min(0.85, base + jitter)));
      }

      const dx = width / Math.max(points.length - 1, 1);

      // Línea de referencia central tenue
      ctx.strokeStyle = "rgba(30, 46, 64, 0.45)";
      ctx.lineWidth = 1;
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(0, height * 0.5);
      ctx.lineTo(width, height * 0.5);
      ctx.stroke();
      ctx.setLineDash([]);

      // Degradado vertical verde esmeralda (#00B487 a transparente)
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      grad.addColorStop(0, "rgba(0, 180, 135, 0.28)");
      grad.addColorStop(1, "rgba(0, 180, 135, 0.0)");

      // Trazado del área con curvas cuadráticas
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

      // Trazo de línea verde esmeralda con resplandor neón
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
      ctx.strokeStyle = "#00B487";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = "#00B487";
      ctx.shadowBlur = 8;
      ctx.stroke();
      ctx.shadowBlur = 0;

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(renderWaveform);
      }
    };

    renderWaveform();

    return () => {
      window.removeEventListener("resize", handleResize);
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, []);

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-border-hairline bg-surface-tech-dark shadow-2xl group">
      {/* Cabecera del módulo visual */}
      <div className="px-4 py-2.5 bg-surface-tech-terminal border-b border-border-tech flex items-center justify-between text-xs font-mono text-outline-variant select-none">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2" aria-hidden="true">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-emerald opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-emerald"></span>
          </span>
          <span className="text-white font-medium text-[11px] uppercase tracking-wider">
            Rendimiento visual constante
          </span>
        </div>
        <span className="text-[11px] text-telemetry-emerald font-semibold uppercase tracking-wider">
          Fluidez y estabilidad
        </span>
      </div>

      {/* Contenedor de imagen con canvas animado superpuesto */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-surface-tech-terminal">
        <Image
          src="/images/hero-telemetry-monitor.jpg"
          alt="Monitor de pruebas con curvas fluidas en pantalla"
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-105"
        />

        {/* Gradiente de integración sobre la imagen */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface-tech-terminal via-surface-tech-terminal/45 to-transparent pointer-events-none" />

        {/* Canvas del osciloscopio verde dinámico en tiempo real */}
        <div className="absolute inset-x-0 bottom-8 h-24 pointer-events-none opacity-90">
          <canvas
            ref={canvasRef}
            className="w-full h-full block"
            aria-hidden="true"
          />
        </div>

        {/* Ficha explicativa clara en la parte inferior */}
        <div className="absolute bottom-3 left-3 right-3 p-3 rounded-lg bg-surface-tech-dark/90 backdrop-blur-md border border-border-tech text-white flex items-center justify-between gap-3 text-xs font-mono">
          <div className="space-y-0.5">
            <span className="text-[10px] uppercase text-[#A0AEC0] tracking-wider block">
              Objetivo de MyOfixina
            </span>
            <span className="font-semibold text-white text-[12px]">
              Menos tirones y mejor respuesta
            </span>
          </div>
          <div className="flex items-center gap-1.5 shrink-0 px-2 py-1 rounded bg-surface-tech-terminal border border-telemetry-emerald/30 text-telemetry-emerald text-[11px] font-bold">
            <span>PASO A PASO</span>
          </div>
        </div>
      </div>
    </div>
  );
}
