import Link from "next/link";
import Logo from "../ui/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-white border-t border-border-subtle mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Columna de Marca y Propósito (2 columnas en lg) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Logo />
            <p className="text-sm text-text-secondary max-w-sm leading-relaxed">
              Soluciones directas, verificadas y seguras para problemas de almacenamiento, unidades USB, tarjetas SD, discos y recuperación de archivos en Windows.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-brand-teal-dark bg-quick-answer-bg/60 border border-brand-teal-dark/20 rounded-full px-3 py-1 w-fit">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-teal-dark animate-pulse" />
              <span>Ayudar primero. Soluciones verificadas.</span>
            </div>
          </div>

          {/* Columna: Áreas de Almacenamiento */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-4">
              Almacenamiento
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/almacenamiento"
                  className="font-medium text-brand-navy hover:text-brand-teal-dark transition-colors"
                >
                  Hub de Almacenamiento
                </Link>
              </li>
              <li>
                <Link
                  href="/almacenamiento#usb"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Memorias USB
                </Link>
              </li>
              <li>
                <Link
                  href="/almacenamiento#sd"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Tarjetas SD / MicroSD
                </Link>
              </li>
              <li>
                <Link
                  href="/almacenamiento#discos"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Discos HDD / SSD
                </Link>
              </li>
              <li>
                <Link
                  href="/almacenamiento#recuperacion"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Recuperación de archivos
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna: Proyecto */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-4">
              Proyecto
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/sobre-nosotros"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Sobre MyOfixina
                </Link>
              </li>
              <li>
                <Link
                  href="/contacto"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Contacto y soporte
                </Link>
              </li>
              <li>
                <span className="text-text-secondary/70 text-xs italic">
                  Windows (Próximamente)
                </span>
              </li>
              <li>
                <span className="text-text-secondary/70 text-xs italic">
                  Herramientas (Próximamente)
                </span>
              </li>
            </ul>
          </div>

          {/* Columna: Información Legal */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-4">
              Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/aviso-legal"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Aviso legal
                </Link>
              </li>
              <li>
                <Link
                  href="/privacidad"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link
                  href="/cookies"
                  className="text-text-secondary hover:text-brand-teal-dark transition-colors"
                >
                  Política de cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-secondary">
          <p>
            © {currentYear} MyOfixina. Todos los derechos reservados.
          </p>
          <p className="text-center sm:text-right">
            Windows es una marca registrada de Microsoft Corporation. Este sitio es un recurso técnico independiente.
          </p>
        </div>
      </div>
    </footer>
  );
}
