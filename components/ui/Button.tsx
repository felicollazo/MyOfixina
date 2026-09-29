import Link from "next/link";
import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

interface BaseButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  children: React.ReactNode;
}

type ButtonAsButton = BaseButtonProps &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseButtonProps> & {
    href?: undefined;
  };

type ButtonAsLink = BaseButtonProps &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseButtonProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantClasses: Record<ButtonVariant, string> = {
  // Primario: Action Lime (#8BC34A) con texto Navy (#0B2038) estricto (nunca texto blanco)
  primary:
    "bg-action-lime text-brand-navy font-bold hover:bg-action-lime-hover shadow-xs active:translate-y-[1px]",
  // Secundario: Superficie blanca con borde sutil y acento en hover
  secondary:
    "bg-surface text-brand-navy font-semibold border border-border-subtle hover:border-brand-teal-dark hover:text-brand-teal-dark hover:bg-slate-50/80 active:translate-y-[1px]",
  // Contorno: Borde y texto en Teal oscuro corporativo
  outline:
    "bg-transparent text-brand-teal-dark font-semibold border border-brand-teal-dark hover:bg-brand-teal-dark hover:text-white active:translate-y-[1px]",
  // Fantasma / Sutil
  ghost:
    "bg-transparent text-brand-navy font-medium hover:bg-slate-100 hover:text-brand-teal-dark",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-xs rounded-md min-h-[36px]",
  md: "px-4 py-2.5 text-sm rounded-lg min-h-[44px]",
  lg: "px-6 py-3.5 text-base rounded-xl min-h-[48px]",
};

/**
 * Componente Button polimórfico y accesible.
 * Renderiza un enlace `next/link` si se proporciona `href`, o un `<button>` nativo si no.
 */
export default function Button({
  variant = "primary",
  size = "md",
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 select-none text-center cursor-pointer transition-all duration-150 ease-in-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none disabled:cursor-not-allowed";

  const widthClass = fullWidth ? "w-full" : "";
  const combinedClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className}`.trim();

  if (props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link href={href} className={combinedClasses} {...linkProps}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={props.type || "button"}
      className={combinedClasses}
      {...(props as React.ButtonHTMLAttributes<HTMLButtonElement>)}
    >
      {children}
    </button>
  );
}
