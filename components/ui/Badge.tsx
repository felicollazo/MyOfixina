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
  teal: "bg-quick-answer-bg text-brand-teal-dark border border-brand-teal-dark/20",
  // Lime de acción / éxito (siempre texto oscuro)
  lime: "bg-action-lime/25 text-brand-navy font-semibold border border-action-lime/40",
  // Navy corporativo de alta jerarquía
  navy: "bg-brand-navy/10 text-brand-navy border border-brand-navy/15 font-semibold",
  // Neutro para metadatos o etiquetas secundarias
  neutral: "bg-slate-100 text-brand-navy font-semibold border border-border-subtle",
  // Advertencia / Consejo (contraste accesible garantizado)
  warning: "bg-amber-50 text-amber-900 border border-status-warning/40",
  // Precaución / Peligro
  danger: "bg-red-50 text-red-800 border border-status-danger/30",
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
