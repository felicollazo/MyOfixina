import React from "react";
import Image from "next/image";

export interface TechnicalDiagramProps {
  src: string;
  alt: string;
  caption: string;
  badge?: string;
  className?: string;
}

export default function TechnicalDiagram({
  src,
  alt,
  caption,
  badge = "ESQUEMA EXPLICATIVO",
  className = "",
}: TechnicalDiagramProps) {
  return (
    <figure
      className={`my-8 overflow-hidden rounded-xl border border-border-hairline bg-surface-tech-dark shadow-md w-full max-w-full ${className}`.trim()}
    >
      <div className="w-full bg-surface-tech-terminal p-2.5 sm:p-4 flex items-center justify-center overflow-hidden">
        <Image
          src={src}
          alt={alt}
          width={880}
          height={380}
          className="w-full h-auto max-h-[440px] object-contain rounded-lg"
          unoptimized
        />
      </div>
      <figcaption className="p-4 sm:p-5 bg-surface-tech-dark border-t border-border-tech text-white flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1 flex-1">
          <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-telemetry-emerald flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-telemetry-emerald"></span>
            {badge}
          </span>
          <p className="font-body text-xs sm:text-sm text-surface-variant leading-relaxed">
            {caption}
          </p>
        </div>
      </figcaption>
    </figure>
  );
}


