/**
 * Enlace accesible para saltar la navegación repetitiva e ir directo al contenido principal.
 * WCAG 2.1 AA (Criterio 2.4.1 Bypass Blocks).
 */
export default function SkipLink() {
  return (
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2.5 focus:bg-brand-navy focus:text-white focus:font-medium focus:text-sm focus:rounded-lg focus:shadow-lg focus:ring-2 focus:ring-brand-teal-light focus:outline-none transition-transform"
    >
      Saltar al contenido principal
    </a>
  );
}
