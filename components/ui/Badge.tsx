import React from "react";

type BadgeVariant =
  | "teal"
  | "lime"
  | "navy"
  | "neutral"
  | "warning"
  | "danger";

type BadgeSize = "sm" | "md";

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: BadgeSize;
  rounded?: "full" | "md";
  className?: string;
  children: React.ReactNode;
}

const variantStyles: Record<BadgeVariant, string> = {
  // Teal oficial de marca
  teal: "bg-emerald-950/80 text-emerald-300 border border-emerald-500/30",
  // Lime de acción / éxito
  lime: "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold",
  // Navy corporativo de alta jerarquía
  navy: "bg-slate-800 text-slate-200 border border-slate-700 font-semibold",
  // Neutro para metadatos o etiquetas secundarias
  neutral: "bg-slate-800/80 text-slate-300 font-semibold border border-slate-700",
  // Advertencia / Consejo (contraste accesible garantizado)
  warning: "bg-amber-950/60 text-amber-300 border border-amber-500/30",
  // Precaución / Peligro
  danger: "bg-red-950/60 text-red-300 border border-red-500/30",
};

const sizeStyles: Record<BadgeSize, string> = {
  sm: "px-2.5 py-1 text-xs font-semibold leading-normal tracking-wide",
  md: "px-3 py-1.5 text-xs sm:text-[13px] font-bold leading-normal tracking-wide",
};

/**
 * Componente Badge para categorías, estados de dificultad y etiquetas.
 */
export default function Badge({
  variant = "teal",
  size = "md",
  rounded = "full",
  className = "",
  children,
}: BadgeProps) {
  const roundedClass = rounded === "full" ? "rounded-full" : "rounded-md";

  return (
    <span
      className={`inline-flex items-center gap-1.5 select-none ${variantStyles[variant]} ${sizeStyles[size]} ${roundedClass} ${className}`.trim()}
    >
      {children}
    </span>
  );
}
