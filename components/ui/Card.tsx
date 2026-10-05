import Link from "next/link";
import React from "react";

interface BaseCardProps {
  as?: "div" | "article" | "section";
  className?: string;
  children: React.ReactNode;
}

interface StaticCardProps extends BaseCardProps {
  href?: undefined;
}

interface LinkCardProps extends BaseCardProps {
  href: string;
}

export type CardProps = StaticCardProps | LinkCardProps;

/**
 * Componente Card limpio y reutilizable.
 * Cumple con los tokens de MyOfixina: fondo blanco, radio 12px, borde #CFD8DC.
 * Si se incluye `href`, se comporta como enlace interactivo accesible con microinteracción hover.
 */
export default function Card({
  as: Component = "div",
  className = "",
  children,
  ...props
}: CardProps) {
  const baseCardStyles =
    "bg-surface border border-border-subtle rounded-xl p-5 sm:p-6 transition-all duration-150 ease-in-out";

  if (props.href) {
    return (
      <Link
        href={props.href}
        className={`group block ${baseCardStyles} hover:border-brand-teal-dark hover:-translate-y-0.5 hover:shadow-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal-dark focus-visible:ring-offset-2 ${className}`}
      >
        {children}
      </Link>
    );
  }

  return (
    <Component className={`${baseCardStyles} ${className}`}>
      {children}
    </Component>
  );
}

export function CardTitle({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h3
      className={`font-heading font-bold text-lg text-brand-navy group-hover:text-brand-teal-dark transition-colors tracking-tight ${className}`}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={`text-sm text-brand-navy leading-relaxed mt-2 ${className}`}
    >
      {children}
    </p>
  );
}

export function CardMeta({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`flex flex-wrap items-center gap-3 text-xs sm:text-[13px] font-medium text-brand-navy mt-4 pt-3 border-t border-border-subtle ${className}`}
    >
      {children}
    </div>
  );
}
