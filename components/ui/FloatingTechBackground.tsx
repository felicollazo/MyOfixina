import React from "react";

/**
 * Ilustraciones tecnológicas lineales (stroke-only) en verde esmeralda.
 * Representan el ecosistema informático de MyOfixina: CPU, GPU, ventilador,
 * teclado, ratón, mando, RAM, auriculares, chip y micrófono.
 */

function CpuIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="10" y="10" width="28" height="28" rx="4" />
      <rect x="17" y="17" width="14" height="14" rx="2" strokeDasharray="3 2" />
      {/* Pines de conexión */}
      <line x1="16" y1="4" x2="16" y2="10" />
      <line x1="24" y1="4" x2="24" y2="10" />
      <line x1="32" y1="4" x2="32" y2="10" />
      <line x1="16" y1="38" x2="16" y2="44" />
      <line x1="24" y1="38" x2="24" y2="44" />
      <line x1="32" y1="38" x2="32" y2="44" />
      <line x1="4" y1="16" x2="10" y2="16" />
      <line x1="4" y1="24" x2="10" y2="24" />
      <line x1="4" y1="32" x2="10" y2="32" />
      <line x1="38" y1="16" x2="44" y2="16" />
      <line x1="38" y1="24" x2="44" y2="24" />
      <line x1="38" y1="32" x2="44" y2="32" />
    </svg>
  );
}

function GpuIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 54 36" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Soporte PCIe lateral */}
      <path d="M4 6V30M4 10H8V26H4" />
      {/* Carcasa y PCB */}
      <rect x="8" y="8" width="42" height="20" rx="3" />
      {/* Doble ventilador en contorno */}
      <circle cx="21" cy="18" r="6" />
      <circle cx="37" cy="18" r="6" />
      <circle cx="21" cy="18" r="1.5" />
      <circle cx="37" cy="18" r="1.5" />
      {/* Conector dorado PCIe inferior */}
      <line x1="14" y1="28" x2="22" y2="28" strokeWidth="3" />
      <line x1="26" y1="28" x2="40" y2="28" strokeWidth="3" />
    </svg>
  );
}

function FanIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <circle cx="22" cy="22" r="19" />
      <circle cx="22" cy="22" r="5" />
      {/* Aspas en espiral simétrica */}
      <path d="M22 17C22 12 26 8 30 9" />
      <path d="M27 22C32 22 36 26 35 30" />
      <path d="M22 27C22 32 18 36 14 35" />
      <path d="M17 22C12 22 8 18 9 14" />
    </svg>
  );
}

function KeyboardIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 32" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="4" y="6" width="40" height="20" rx="3" />
      {/* Filas de teclas */}
      <line x1="9" y1="12" x2="13" y2="12" />
      <line x1="17" y1="12" x2="21" y2="12" />
      <line x1="25" y1="12" x2="29" y2="12" />
      <line x1="33" y1="12" x2="39" y2="12" />
      <line x1="9" y1="17" x2="15" y2="17" />
      <line x1="19" y1="17" x2="23" y2="17" />
      <line x1="27" y1="17" x2="31" y2="17" />
      <line x1="35" y1="17" x2="39" y2="17" />
      {/* Barra espaciadora */}
      <line x1="15" y1="22" x2="33" y2="22" strokeWidth="2.5" />
    </svg>
  );
}

function MouseIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="6" y="4" width="20" height="36" rx="10" />
      {/* Separación y rueda de desplazamiento */}
      <line x1="16" y1="4" x2="16" y2="18" />
      <rect x="14" y="9" width="4" height="7" rx="2" />
    </svg>
  );
}

function GamepadIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 34" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Cuerpo ergonómico */}
      <path d="M12 28C8 28 4 23 6 15C7 10 12 7 19 7H29C36 7 41 10 42 15C44 23 40 28 36 28C33 28 31 25 29 23L27 21H21L19 23C17 25 15 28 12 28Z" />
      {/* Cruceta D-pad izquierda */}
      <path d="M12 13V19M9 16H15" />
      {/* Botones de acción derecha */}
      <circle cx="34" cy="13.5" r="1.2" fill="currentColor" />
      <circle cx="37.5" cy="16" r="1.2" fill="currentColor" />
      <circle cx="34" cy="18.5" r="1.2" fill="currentColor" />
      <circle cx="30.5" cy="16" r="1.2" fill="currentColor" />
    </svg>
  );
}

function RamIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 52 28" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Módulo DIMM con muesca central */}
      <path d="M4 6H48V22H30L28 20L26 22H4V6Z" />
      {/* Chips DRAM */}
      <rect x="8" y="9" width="7" height="9" rx="1" />
      <rect x="18" y="9" width="7" height="9" rx="1" />
      <rect x="30" y="9" width="7" height="9" rx="1" />
      <rect x="40" y="9" width="7" height="9" rx="1" />
    </svg>
  );
}

function HeadphonesIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Diadema */}
      <path d="M8 24C8 14 14 7 22 7C30 7 36 14 36 24" />
      {/* Auricular izquierdo */}
      <rect x="5" y="22" width="7" height="14" rx="3.5" />
      {/* Auricular derecho */}
      <rect x="32" y="22" width="7" height="14" rx="3.5" />
    </svg>
  );
}

function ChipIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="12" y="8" width="20" height="28" rx="2" />
      <path d="M20 8C20 10 24 10 24 8" />
      {/* Pines laterales dual-inline */}
      <line x1="6" y1="14" x2="12" y2="14" />
      <line x1="6" y1="20" x2="12" y2="20" />
      <line x1="6" y1="26" x2="12" y2="26" />
      <line x1="6" y1="32" x2="12" y2="32" />
      <line x1="32" y1="14" x2="38" y2="14" />
      <line x1="32" y1="20" x2="38" y2="20" />
      <line x1="32" y1="26" x2="38" y2="26" />
      <line x1="32" y1="32" x2="38" y2="32" />
    </svg>
  );
}

function MicIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 46" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      {/* Cápsula de condensador */}
      <rect x="12" y="4" width="12" height="20" rx="6" />
      <line x1="12" y1="14" x2="24" y2="14" strokeDasharray="2 2" />
      {/* Horquilla de soporte */}
      <path d="M7 18C7 26 12 30 18 30C24 30 29 26 29 18" />
      <line x1="18" y1="30" x2="18" y2="38" />
      <line x1="11" y1="38" x2="25" y2="38" strokeWidth="2.5" />
    </svg>
  );
}

interface FloatingTechBackgroundProps {
  className?: string;
  density?: "normal" | "subtle";
}

/**
 * Fondo oscuro con ilustraciones tecnológicas flotantes en trazo verde esmeralda.
 * Los elementos se distribuyen de forma orgánica, no compiten con el texto,
 * tienen opacidad moderada y reaccionan a prefers-reduced-motion.
 */
export default function FloatingTechBackground({
  className = "",
  density = "normal",
}: FloatingTechBackgroundProps) {
  const isSubtle = density === "subtle";

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none select-none z-0 ${className}`}
      aria-hidden="true"
    >
      {/* Grupo Superior Izquierdo: CPU & Ratón */}
      <div
        className="absolute top-12 left-[4%] sm:left-[8%] text-emerald-400 opacity-20 sm:opacity-25 anim-float-1"
        style={{ animationDelay: "0s" }}
      >
        <CpuIcon className="w-10 h-10 sm:w-12 sm:h-12" />
      </div>

      <div
        className="absolute top-44 left-[14%] sm:left-[18%] text-emerald-500 opacity-15 sm:opacity-20 anim-float-2 hidden sm:block"
        style={{ animationDelay: "-3s" }}
      >
        <MouseIcon className="w-7 h-10" />
      </div>

      {/* Grupo Superior Derecho: Tarjeta gráfica & RAM */}
      <div
        className="absolute top-16 right-[5%] sm:right-[10%] text-emerald-400 opacity-20 sm:opacity-25 anim-float-2"
        style={{ animationDelay: "-2s" }}
      >
        <GpuIcon className="w-12 h-8 sm:w-14 sm:h-9" />
      </div>

      <div
        className="absolute top-48 right-[15%] sm:right-[20%] text-teal-400 opacity-15 sm:opacity-20 anim-float-3 hidden sm:block"
        style={{ animationDelay: "-5s" }}
      >
        <RamIcon className="w-12 h-7" />
      </div>

      {/* Grupo Central Flotante: Auriculares & Chip */}
      <div
        className="absolute top-[38%] left-[2%] sm:left-[6%] text-emerald-400 opacity-15 sm:opacity-20 anim-float-3"
        style={{ animationDelay: "-4s" }}
      >
        <HeadphonesIcon className="w-9 h-9 sm:w-10 sm:h-10" />
      </div>

      <div
        className="absolute top-[36%] right-[3%] sm:right-[7%] text-emerald-500 opacity-15 sm:opacity-20 anim-float-1"
        style={{ animationDelay: "-7s" }}
      >
        <ChipIcon className="w-9 h-9 sm:w-10 sm:h-10" />
      </div>

      {/* Grupo Inferior: Ventilador, Gamepad, Teclado, Micrófono */}
      {!isSubtle && (
        <>
          <div
            className="absolute bottom-28 left-[8%] sm:left-[12%] text-emerald-400 opacity-20 anim-float-2 hidden md:block"
            style={{ animationDelay: "-1s" }}
          >
            <FanIcon className="w-10 h-10" />
          </div>

          <div
            className="absolute bottom-16 left-[22%] sm:left-[28%] text-teal-400 opacity-15 anim-float-1 hidden lg:block"
            style={{ animationDelay: "-6s" }}
          >
            <KeyboardIcon className="w-12 h-8" />
          </div>

          <div
            className="absolute bottom-24 right-[10%] sm:right-[14%] text-emerald-400 opacity-20 anim-float-3 hidden md:block"
            style={{ animationDelay: "-8s" }}
          >
            <GamepadIcon className="w-11 h-8" />
          </div>

          <div
            className="absolute bottom-12 right-[24%] sm:right-[28%] text-emerald-500 opacity-15 anim-float-2 hidden lg:block"
            style={{ animationDelay: "-4s" }}
          >
            <MicIcon className="w-8 h-10" />
          </div>
        </>
      )}
    </div>
  );
}
