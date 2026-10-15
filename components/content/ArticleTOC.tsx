import React from "react";

export interface TOCItem {
  id: string;
  label: string;
  phase?: string;
}

export interface ArticleTOCProps {
  items: TOCItem[];
  title?: string;
  className?: string;
}

export default function ArticleTOC({
  items,
  title = "Índice del Procedimiento",
  className = "",
}: ArticleTOCProps) {
  return (
    <div
      className={`p-5 rounded-xl bg-surface-canvas border border-border-hairline shadow-xs space-y-4 ${className}`.trim()}
    >
      <div className="flex items-center justify-between pb-2 border-b border-border-hairline">
        <h3 className="font-headline text-xs font-bold uppercase tracking-wider text-primary flex items-center gap-2">
          <svg
            className="w-4 h-4 text-secondary"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="2"
            stroke="currentColor"
            aria-hidden="true"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
            />
          </svg>
          {title}
        </h3>
        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-surface-container-high text-on-surface-variant font-semibold">
          {items.length} SECCIONES
        </span>
      </div>

      <nav className="space-y-1 font-body text-xs sm:text-[13px]" aria-label="Índice de la página">
        {items.map((item, index) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="flex items-center justify-between p-2 rounded hover:bg-surface-container-low text-on-surface-variant hover:text-primary transition-all group font-medium"
          >
            <span className="truncate pr-2">
              <span className="font-mono text-[11px] text-secondary font-bold mr-1.5">
                {String(index + 1).padStart(2, "0")}.
              </span>
              {item.label}
            </span>
            <span
              className="text-secondary opacity-0 group-hover:opacity-100 transition-opacity font-bold shrink-0"
              aria-hidden="true"
            >
              →
            </span>
          </a>
        ))}
      </nav>
    </div>
  );
}
