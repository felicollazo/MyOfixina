"use client";

import { useEffect } from "react";
import { QuestionHelpGuide } from "@/lib/pc-setup/questions";

interface HowToCheckDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  guide?: QuestionHelpGuide;
}

export default function HowToCheckDrawer({
  isOpen,
  onClose,
  guide,
}: HowToCheckDrawerProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !guide) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-primary/50 backdrop-blur-xs transition-opacity duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="drawer-title"
    >
      <div
        className="w-full max-w-lg bg-surface-canvas rounded-xl border border-border-hairline shadow-2xl p-6 sm:p-8 relative max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Botón cerrar */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-on-surface-variant hover:text-primary rounded-lg hover:bg-surface-subtle transition-colors"
          aria-label="Cerrar panel de ayuda"
        >
          <span className="material-symbols-outlined text-xl">close</span>
        </button>

        {/* Encabezado */}
        <div className="flex items-center gap-2 mb-3">
          <span className="w-8 h-8 rounded bg-secondary-container text-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-lg">info</span>
          </span>
          <span className="font-mono text-xs text-secondary font-semibold uppercase tracking-wider">
            Comprobación en Windows
          </span>
        </div>

        <h3
          id="drawer-title"
          className="font-headline font-bold text-xl text-primary mb-2"
        >
          {guide.title}
        </h3>

        <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
          {guide.summary}
        </p>

        {/* Atajo rápido si existe */}
        {guide.shortcut && (
          <div className="mb-6 p-3.5 bg-surface-subtle border border-border-hairline rounded-lg flex items-center justify-between">
            <span className="text-xs font-medium text-on-surface-variant">Atajo directo:</span>
            <span className="font-mono text-xs font-bold text-primary bg-surface-canvas px-2.5 py-1 rounded border border-border-hairline shadow-2xs">
              {guide.shortcut}
            </span>
          </div>
        )}

        {/* Pasos ordenados */}
        <div className="space-y-4 mb-6">
          {guide.steps.map((step, idx) => (
            <div key={idx} className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-surface-subtle border border-border-hairline text-primary font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <p className="text-sm text-on-surface leading-relaxed">
                {step}
              </p>
            </div>
          ))}
        </div>

        {/* Nota técnica */}
        <div className="p-3.5 bg-surface-container-low border border-border-hairline rounded-lg text-xs text-on-surface-variant mb-6 leading-relaxed">
          <strong className="text-primary font-semibold">Sin programas de terceros:</strong>{" "}
          Esta comprobación utiliza exclusivamente herramientas oficiales integradas en Windows.
        </div>

        {/* Botón de cierre */}
        <button
          onClick={onClose}
          className="w-full py-2.5 px-4 bg-primary-container text-white font-headline text-sm font-semibold rounded hover:bg-[#132F4C] transition-colors"
        >
          Entendido, volver a la pregunta
        </button>
      </div>
    </div>
  );
}
