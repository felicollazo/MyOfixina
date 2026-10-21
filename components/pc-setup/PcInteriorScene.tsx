"use client";

import React from "react";

interface PcInteriorSceneProps {
  children: React.ReactNode;
}

/**
 * Escena tecnológica de interior de PC de sobremesa (MyOfixina V3)
 *
 * Recrea fielmente el interior de un ordenador:
 * - Placa base ATX con pistas de circuito y disipadores metálicos VRM y M.2
 * - Ventilador de refrigeración con aspas aerodinámicas y rotación fluida creíble
 * - Retroiluminación verde esmeralda sutil como acento sin saturar
 * - Ranuras de memoria RAM con trazas LED y socket reforzado
 * - Respeto estricto por 'prefers-reduced-motion' (animación detenida)
 * - Técnicas CSS y SVG vectoriales ultraligeras sin dependencias WebGL pesadas
 */
export default function PcInteriorScene({ children }: PcInteriorSceneProps) {
  return (
    <div className="relative w-full min-h-screen bg-[#070A0F] text-white flex items-center justify-center overflow-hidden py-10 sm:py-16 px-4 sm:px-6">
      {/* 1. Fondo atmosférico con viñeteado y gradientes neutros oscuros */}
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900/60 via-[#070A0F] to-[#04060A] pointer-events-none"
        aria-hidden="true"
      />

      {/* 2. Iluminación ambiental verde esmeralda sutil */}
      <div
        className="absolute top-1/4 left-1/3 w-[550px] h-[550px] bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none anim-ambient-glow"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-teal-500/6 rounded-full blur-[130px] pointer-events-none"
        aria-hidden="true"
      />

      {/* 3. Composición vectorial del interior del PC (Placa base, disipadores y ventilador) */}
      <div
        className="absolute inset-0 max-w-7xl mx-auto flex items-center justify-center opacity-65 sm:opacity-80 pointer-events-none select-none overflow-hidden"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1280 820"
          className="w-full h-full object-contain"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Gradientes metálicos para disipadores y chasis */}
            <linearGradient id="vrmMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <linearGradient id="m2Metal" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1E293B" />
              <stop offset="35%" stopColor="#334155" />
              <stop offset="70%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#0F172A" />
            </linearGradient>

            <linearGradient id="fanHubMetal" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#475569" />
              <stop offset="50%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>

            {/* Brillo verde esmeralda detrás del ventilador */}
            <radialGradient id="emeraldFanGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#10B981" stopOpacity="0.45" />
              <stop offset="60%" stopColor="#059669" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#047857" stopOpacity="0" />
            </radialGradient>

            {/* Gradiente de las aspas del ventilador con sombra aerodinámica */}
            <linearGradient id="bladeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="45%" stopColor="#1E293B" />
              <stop offset="100%" stopColor="#090D14" />
            </linearGradient>

            {/* Filtro de sombra suave para profundidad */}
            <filter id="pcShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.7" />
            </filter>
          </defs>

          {/* Chasis interior y placa base ATX */}
          <rect
            x="60"
            y="50"
            width="1160"
            height="720"
            rx="20"
            fill="#080C14"
            stroke="#1E293B"
            strokeWidth="2.5"
          />

          {/* Orificios de montaje de la placa base con tornillos reforzados */}
          <circle cx="95" cy="85" r="8" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <circle cx="95" cy="85" r="3" fill="#0B0F17" />
          <circle cx="1185" cy="85" r="8" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <circle cx="1185" cy="85" r="3" fill="#0B0F17" />
          <circle cx="95" cy="735" r="8" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <circle cx="95" cy="735" r="3" fill="#0B0F17" />
          <circle cx="1185" cy="735" r="8" fill="#334155" stroke="#64748B" strokeWidth="2" />
          <circle cx="1185" cy="735" r="3" fill="#0B0F17" />

          {/* Pistas de circuito en verde esmeralda con trazos de telemetría */}
          <g stroke="#10B981" strokeWidth="1.5" strokeOpacity="0.25" fill="none">
            <path d="M120 160 H280 L320 200 V340" />
            <path d="M120 180 H260 L300 220 V360" />
            <path d="M120 200 H240 L280 240 V380" />
            <path d="M960 480 H1060 L1100 520 H1180" />
            <path d="M980 500 H1050 L1080 530 H1180" />
            <path d="M220 620 H420 L460 660 H680" />
            <path d="M720 720 V660 H860 L900 620" />
          </g>

          {/* Nodos de circuito iluminados */}
          <g fill="#10B981" fillOpacity="0.45">
            <circle cx="280" cy="160" r="3" />
            <circle cx="320" cy="200" r="3" />
            <circle cx="1060" cy="480" r="3" />
            <circle cx="1100" cy="520" r="3" />
            <circle cx="460" cy="660" r="3" />
            <circle cx="860" cy="660" r="3" />
          </g>

          {/* Disipador de alimentación VRM (lado izquierdo superior) */}
          <g filter="url(#pcShadow)">
            <rect x="130" y="110" width="130" height="260" rx="8" fill="url(#vrmMetal)" stroke="#334155" strokeWidth="1.5" />
            {Array.from({ length: 10 }).map((_, i) => (
              <rect key={`vrm-fin-${i}`} x="145" y={130 + i * 23} width="100" height="8" rx="2" fill="#06090F" />
            ))}
            {/* Tira LED sutil en el disipador VRM */}
            <line x1="145" y1="355" x2="245" y2="355" stroke="#10B981" strokeWidth="3.5" strokeOpacity="0.8" />
          </g>

          {/* Disipador VRM horizontal superior */}
          <g filter="url(#pcShadow)">
            <rect x="280" y="110" width="240" height="65" rx="8" fill="url(#vrmMetal)" stroke="#334155" strokeWidth="1.5" />
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={`vrm-top-${i}`} x={300 + i * 27} y="120" width="16" height="45" rx="2" fill="#06090F" />
            ))}
          </g>

          {/* Ranuras de memoria RAM DDR5 (lado derecho superior) */}
          <g filter="url(#pcShadow)">
            {[1000, 1030, 1060, 1090].map((x, idx) => (
              <g key={`ram-${idx}`}>
                <rect x={x} y="120" width="18" height="280" rx="3" fill="#0B0F17" stroke="#334155" strokeWidth="1" />
                <rect x={x + 3} y="130" width="12" height="260" rx="2" fill="#1E293B" />
                <rect x={x + 4} y="140" width="10" height="240" rx="1" fill="#475569" />
                {/* Iluminación RGB esmeralda superior en cada módulo */}
                <rect x={x + 2} y="123" width="14" height="6" rx="2" fill="#10B981" fillOpacity="0.9" />
                <rect x={x + 2} y="116" width="14" height="5" rx="1" fill="#64748B" />
                <rect x={x + 2} y="399" width="14" height="5" rx="1" fill="#64748B" />
              </g>
            ))}
          </g>

          {/* Ranura PCIe 5.0 x16 reforzada (lado izquierdo inferior) */}
          <g filter="url(#pcShadow)">
            <rect x="130" y="520" width="380" height="26" rx="4" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
            <rect x="140" y="526" width="320" height="14" rx="2" fill="#020617" />
            <rect x="475" y="516" width="22" height="34" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1" />
          </g>

          {/* Disipador térmico M.2 NVMe SSD */}
          <g filter="url(#pcShadow)">
            <rect x="140" y="460" width="230" height="38" rx="4" fill="url(#m2Metal)" stroke="#334155" strokeWidth="1" />
            <text x="155" y="484" fill="#94A3B8" fontSize="11" fontFamily="monospace" fontWeight="700" letterSpacing="2">
              PCIE 4.0 NVME M.2
            </text>
            <circle cx="355" cy="479" r="4.5" fill="#475569" stroke="#64748B" />
          </g>

          {/* =========================================================================
              VENTILADOR DE REFRIGERACIÓN PRINCIPAL EN MOVIMIENTO FLUIDO Y CREÍBLE
              Posicionado en la zona derecha para máxima visibilidad
             ========================================================================= */}
          <g transform="translate(1050, 580)">
            {/* Brillo ambiental esmeralda proyectado detrás del ventilador */}
            <circle cx="0" cy="0" r="145" fill="url(#emeraldFanGlow)" />

            {/* Carcasa circular exterior del ventilador (120mm shroud) */}
            <circle cx="0" cy="0" r="125" fill="#0B0F17" stroke="#334155" strokeWidth="3.5" filter="url(#pcShadow)" />
            <circle cx="0" cy="0" r="115" fill="#04060A" stroke="#1E293B" strokeWidth="1.5" />

            {/* Soportes de esquina de la carcasa con tornillos antivibración */}
            {[[-105, -105], [105, -105], [-105, 105], [105, 105]].map(([sx, sy], sidx) => (
              <g key={`corner-fan1-${sidx}`}>
                <rect x={sx - 14} y={sy - 14} width="28" height="28" rx="6" fill="#1E293B" stroke="#475569" strokeWidth="1.2" />
                <circle cx={sx} cy={sy} r="6" fill="#0F172A" stroke="#64748B" strokeWidth="1.5" />
                <line x1={sx - 3} y1={sy - 3} x2={sx + 3} y2={sy + 3} stroke="#94A3B8" strokeWidth="1.5" />
                <line x1={sx + 3} y1={sy - 3} x2={sx - 3} y2={sy + 3} stroke="#94A3B8" strokeWidth="1.5" />
              </g>
            ))}

            {/* Anillo de acento esmeralda interior con sutil brillo LED */}
            <circle
              cx="0"
              cy="0"
              r="108"
              stroke="#10B981"
              strokeWidth="1.8"
              strokeOpacity="0.75"
              strokeDasharray="14 7"
            />

            {/* ASPAS ROTATORIAS: Grupo animado con clase CSS anim-pc-fan */}
            <g className="anim-pc-fan">
              {/* 7 Aspas aerodinámicas de refrigeración con curvatura suave */}
              {Array.from({ length: 7 }).map((_, bidx) => {
                const angle = (bidx * 360) / 7;
                return (
                  <path
                    key={`fan1-blade-${bidx}`}
                    d="M0 0 C 20 -32, 65 -78, 104 -46 C 90 -16, 62 12, 0 0 Z"
                    transform={`rotate(${angle})`}
                    fill="url(#bladeGrad)"
                    stroke="#1E293B"
                    strokeWidth="1.2"
                    opacity="0.95"
                  />
                );
              })}

              {/* Cubo central (Hub del motor) con textura metálica concéntrica */}
              <circle cx="0" cy="0" r="36" fill="url(#fanHubMetal)" stroke="#475569" strokeWidth="2" />
              <circle cx="0" cy="0" r="26" fill="#0B0F17" stroke="#10B981" strokeWidth="1.2" strokeOpacity="0.85" />
              <circle cx="0" cy="0" r="9" fill="#10B981" fillOpacity="0.9" />
              <circle cx="0" cy="0" r="3.5" fill="#FFFFFF" />
            </g>

            {/* LED de diagnóstico de la placa base (Heartbeat pulsante) */}
            <circle cx="106" cy="106" r="4" fill="#10B981" className="animate-pulse" />
          </g>

          {/* =========================================================================
              VENTILADOR SECUNDARIO (Chasis posterior superior)
             ========================================================================= */}
          <g transform="translate(190, 600)">
            <circle cx="0" cy="0" r="105" fill="url(#emeraldFanGlow)" />
            <circle cx="0" cy="0" r="90" fill="#0B0F17" stroke="#334155" strokeWidth="3" filter="url(#pcShadow)" />
            <circle cx="0" cy="0" r="82" fill="#04060A" stroke="#1E293B" strokeWidth="1" />

            <g className="anim-pc-fan">
              {Array.from({ length: 7 }).map((_, bidx) => {
                const angle = (bidx * 360) / 7;
                return (
                  <path
                    key={`fan2-blade-${bidx}`}
                    d="M0 0 C 15 -24, 48 -60, 78 -35 C 68 -12, 46 8, 0 0 Z"
                    transform={`rotate(${angle})`}
                    fill="url(#bladeGrad)"
                    stroke="#1E293B"
                    strokeWidth="1"
                    opacity="0.95"
                  />
                );
              })}
              <circle cx="0" cy="0" r="28" fill="url(#fanHubMetal)" stroke="#475569" strokeWidth="1.5" />
              <circle cx="0" cy="0" r="7" fill="#10B981" fillOpacity="0.85" />
            </g>
          </g>

          {/* Letras de identificación serigrafiadas en el PCB */}
          <text x="360" y="745" fill="#475569" fontSize="11" fontFamily="monospace" fontWeight="700" letterSpacing="3">
            MYOFIXINA HARDWARE LAB • TESTBENCH V3 • ATX ARCHITECTURE
          </text>
        </svg>
      </div>

      {/* 4. Rectángulo en primer plano con el contenido principal y acción */}
      <div className="relative z-10 w-full flex items-center justify-center">
        {children}
      </div>
    </div>
  );
}
