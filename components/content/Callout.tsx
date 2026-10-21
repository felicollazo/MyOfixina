import React from "react";

type CalloutType = "tip" | "warning" | "danger";

export interface CalloutProps {
  type?: CalloutType;
  title?: string;
  className?: string;
  children: React.ReactNode;
}

interface CalloutConfig {
  defaultTitle: string;
  containerClass: string;
  borderClass: string;
  titleClass: string;
  badgeClass: string;
  icon: React.ReactNode;
  role: string;
}

const calloutConfigs: Record<CalloutType, CalloutConfig> = {
  // Consejo: Recomendaciones útiles de buenas prácticas
  tip: {
    defaultTitle: "Consejo práctico",
    containerClass: "bg-emerald-950/40 border-emerald-500/30 text-emerald-100",
    borderClass: "border-l-4 border-l-emerald-500",
    titleClass: "text-emerald-300",
    badgeClass: "bg-emerald-900/60 text-emerald-200",
    role: "note",
    icon: (
      <svg
        className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.516 0c.85.493 1.509 1.333 1.509 2.316V18"
        />
      </svg>
    ),
  },
  // Advertencia: Puntos importantes a tener en cuenta antes de actuar (#FFB300)
  warning: {
    defaultTitle: "Advertencia importante",
    containerClass: "bg-amber-950/40 border-amber-500/30 text-amber-100",
    borderClass: "border-l-4 border-l-amber-500",
    titleClass: "text-amber-300",
    badgeClass: "bg-amber-900/60 text-amber-200",
    role: "region",
    icon: (
      <svg
        className="w-5 h-5 text-amber-400 shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
        />
      </svg>
    ),
  },
  // Precaución / Peligro: Riesgos en registro, pérdida de datos o reinicio forzado (#D32F2F)
  danger: {
    defaultTitle: "Precaución: acción crítica",
    containerClass: "bg-red-950/40 border-red-500/30 text-red-100",
    borderClass: "border-l-4 border-l-red-500",
    titleClass: "text-red-300",
    badgeClass: "bg-red-900/60 text-red-200",
    role: "alert",
    icon: (
      <svg
        className="w-5 h-5 text-red-400 shrink-0 mt-0.5"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v3.75m0-10.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285zM12 15.75h.008v.008H12v-.008z"
        />
      </svg>
    ),
  },
};

/**
 * Componente Callout accesible para consejos, advertencias y avisos de precaución técnica.
 * No depende únicamente del color: incluye iconos semánticos, prefijos legibles y roles accesibles.
 */
export default function Callout({
  type = "tip",
  title,
  className = "",
  children,
}: CalloutProps) {
  const config = calloutConfigs[type];
  const displayTitle = title || config.defaultTitle;

  return (
    <aside
      role={config.role}
      aria-label={displayTitle}
      className={`rounded-r-xl rounded-l-xs p-5 sm:p-6 my-6 border border-border-subtle ${config.containerClass} ${config.borderClass} ${className}`.trim()}
    >
      <div className="flex items-start gap-3.5">
        <div aria-hidden="true">
          {config.icon}
        </div>
        <div className="flex-1 min-w-0">
          <p className={`font-heading font-bold text-base sm:text-lg ${config.titleClass} mb-2 tracking-tight`}>
            {displayTitle}
          </p>
          <div className="text-base sm:text-[17px] leading-[1.7] font-body">{children}</div>
        </div>
      </div>
    </aside>
  );
}
