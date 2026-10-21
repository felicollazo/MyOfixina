import Link from "next/link";
import Logo from "../ui/Logo";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-tech-terminal text-white mt-auto border-t border-border-tech">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12 pt-12 sm:pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-12">
          {/* Columna de Marca e Identidad (2 cols en lg) */}
          <div className="lg:col-span-2 space-y-4">
            <Logo variant="inverted" />
            <p className="font-body text-sm text-[#A0AEC0] max-w-sm leading-relaxed">
              Guías prácticas para poner tu PC a punto sin falsas promesas ni programas engañosos. Explicado con sencillez para ayudarte de verdad.
            </p>
            <div className="pt-1 flex items-center gap-2">
              <span className="px-3 py-1 rounded bg-surface-tech-dark font-mono text-[11px] text-telemetry-emerald flex items-center gap-2 border border-border-tech font-semibold tracking-wider">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-telemetry-emerald opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-telemetry-emerald"></span>
                </span>
                GUÍAS CLARAS PARA TU ORDENADOR
              </span>
            </div>
          </div>

          {/* Columna 1: Soluciones cotidianas */}
          <div>
            <h3 className="font-headline text-sm text-white font-bold uppercase tracking-wider mb-4">
              Mejora tu PC
            </h3>
            <ul className="space-y-2.5 font-body text-[13px] sm:text-sm text-[#A0AEC0]">
              <li>
                <Link href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero" className="hover:text-telemetry-emerald transition-colors">
                  Cómo mejorar un PC antiguo
                </Link>
              </li>
              <li>
                <Link href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero" className="hover:text-telemetry-emerald transition-colors">
                  Qué hacer si el ordenador va lento
                </Link>
              </li>
              <li>
                <Link href="/rendimiento/mejorar-pc-antiguo-sin-gastar-dinero" className="hover:text-telemetry-emerald transition-colors">
                  Ajustes recomendados de Windows
                </Link>
              </li>
              <li>
                <Link href="/pc-setup" className="hover:text-telemetry-emerald transition-colors">
                  Reconocimiento de PC
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 2: Juegos y Equipo */}
          <div>
            <h3 className="font-headline text-sm text-white font-bold uppercase tracking-wider mb-4">
              Juegos y Equipo
            </h3>
            <ul className="space-y-2.5 font-body text-[13px] sm:text-sm text-[#A0AEC0]">
              <li>
                <Link href="/#articulos" className="hover:text-telemetry-emerald transition-colors">
                  Cómo reducir tirones en juegos
                </Link>
              </li>
              <li>
                <Link href="/#articulos" className="hover:text-telemetry-emerald transition-colors">
                  Temperatura y ruido de tarjeta gráfica
                </Link>
              </li>
              <li>
                <Link href="/#articulos" className="hover:text-telemetry-emerald transition-colors">
                  Solucionar problemas de sonido
                </Link>
              </li>
              <li>
                <Link href="/almacenamiento" className="hover:text-telemetry-emerald transition-colors">
                  Archivo: Almacenamiento & USB
                </Link>
              </li>
            </ul>
          </div>

          {/* Columna 3: Información y Legal */}
          <div>
            <h3 className="font-headline text-sm text-white font-bold uppercase tracking-wider mb-4">
              Información
            </h3>
            <ul className="space-y-2.5 font-body text-[13px] sm:text-sm text-[#A0AEC0]">
              <li>
                <Link href="/sobre-nosotros" className="hover:text-telemetry-emerald transition-colors">
                  Sobre MyOfixina
                </Link>
              </li>
              <li>
                <Link href="/contacto" className="hover:text-telemetry-emerald transition-colors">
                  Contacto
                </Link>
              </li>
              <li>
                <Link href="/aviso-legal" className="hover:text-telemetry-emerald transition-colors">
                  Aviso legal
                </Link>
              </li>
              <li>
                <Link href="/privacidad" className="hover:text-telemetry-emerald transition-colors">
                  Política de privacidad
                </Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-telemetry-emerald transition-colors">
                  Política de cookies
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra inferior */}
        <div className="pt-6 border-t border-border-tech/80 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-[11px] text-[#718096]">
          <div className="flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/aviso-legal" className="hover:text-white transition-colors">
              Aviso Legal
            </Link>
            <Link href="/privacidad" className="hover:text-white transition-colors">
              Privacidad
            </Link>
            <Link href="/cookies" className="hover:text-white transition-colors">
              Cookies
            </Link>
            <Link href="/contacto" className="hover:text-white transition-colors">
              Contacto
            </Link>
          </div>
          <div className="text-center md:text-right">
            © {currentYear} MyOfixina. Todos los derechos reservados. Recurso técnico independiente.
          </div>
        </div>
      </div>
    </footer>
  );
}
