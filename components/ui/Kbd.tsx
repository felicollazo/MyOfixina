import React from "react";

export interface KbdProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  className?: string;
}

/**
 * Componente Kbd semántico para representar atajos de teclado y pulsaciones de teclas en Windows.
 * Proporciona el aspecto visual de una tecla física clara y accesible.
 */
export default function Kbd({ children, className = "", ...props }: KbdProps) {
  return (
    <kbd
      className={`inline-flex items-center justify-center font-mono font-semibold text-xs text-brand-navy bg-white border border-border-subtle border-b-2 rounded-md px-1.5 py-0.5 min-w-[20px] shadow-2xs select-none ${className}`.trim()}
      {...props}
    >
      {children}
    </kbd>
  );
}
