import Link from "next/link";
import SearchBar from "@/components/ui/SearchBar";
import Card, { CardTitle, CardDescription, CardMeta } from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import QuickAnswer from "@/components/content/QuickAnswer";
import Kbd from "@/components/ui/Kbd";

export default function Home() {
  return (
    <div className="flex flex-col gap-16 sm:gap-24 pb-16 sm:pb-24">
      {/* =========================================================================
          1. HERO SECTION (Foco en Almacenamiento, Unidades y Archivos)
         ========================================================================= */}
      <section
        className="pt-12 sm:pt-20 pb-4 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center w-full"
        aria-labelledby="hero-heading"
      >
        {/* Badge de especialización */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold bg-quick-answer-bg text-brand-teal-dark border border-brand-teal-dark/20 mb-6">
          <span className="w-2 h-2 rounded-full bg-brand-teal-dark animate-pulse" aria-hidden="true" />
          <span>Especialistas en almacenamiento y rescate de archivos en Windows</span>
        </div>

        {/* H1 centrado en el dolor de almacenamiento */}
        <h1
          id="hero-heading"
          className="font-heading font-extrabold text-3xl sm:text-5xl lg:text-6xl text-brand-navy tracking-tight leading-[1.15] sm:leading-[1.15] mb-6 max-w-4xl mx-auto"
        >
          ¿Qué problema tienes con tu USB, disco o archivos?
        </h1>

        {/* Subtítulo empático y tranquilizador */}
        <p className="text-base sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10">
          Soluciones directas, paso a paso y sin programas engañosos.
          Aprende a recuperar el acceso a tus unidades y archivos de forma segura sin formatear.
        </p>

        {/* Buscador protagonista */}
        <div className="mb-6">
          <SearchBar placeholder="Busca tu problema (ej. USB pide formatear, protección contra escritura, disco no aparece...)" />
        </div>

        {/* Chips de problemas reales del MVP */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-2.5 text-xs text-text-secondary max-w-4xl mx-auto">
          <span className="font-semibold text-brand-navy shrink-0">Problemas habituales:</span>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { label: "USB pide formatear", query: "USB pide formatear" },
              { label: "Quitar protección contra escritura", query: "Quitar proteccion contra escritura" },
              { label: "USB no aparece", query: "USB no aparece" },
              { label: "Windows reconoce el USB pero no lo muestra", query: "Windows reconoce el USB pero no lo muestra" },
              { label: "Recuperar archivos borrados", query: "Recuperar archivos borrados" },
            ].map((chip) => (
              <Link
                key={chip.label}
                href={`/buscar?q=${encodeURIComponent(chip.query)}`}
                className="inline-flex items-center justify-center min-h-[44px] px-3.5 py-2 rounded-full bg-surface border border-border-subtle text-text-secondary hover:text-brand-navy hover:border-brand-teal-dark hover:bg-slate-50 transition-colors shadow-2xs text-center"
              >
                {chip.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          2. ÁREAS DE ALMACENAMIENTO (Los 4 Sub-clústeres del Hub)
         ========================================================================= */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        aria-labelledby="areas-heading"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
            Centro de Almacenamiento
          </span>
          <h2
            id="areas-heading"
            className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy tracking-tight mt-1 mb-3"
          >
            Encuentra la solución según tu dispositivo
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Diagnósticos y procedimientos específicos para resolver problemas de hardware extraíble, discos y recuperación de archivos.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Sub-clúster 1: Memorias USB */}
          <Card href="/almacenamiento#usb" className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="teal" size="sm">
                  Pendrives
                </Badge>
                <span className="text-xs font-semibold text-text-secondary">01</span>
              </div>
              <CardTitle>Memorias USB</CardTitle>
              <CardDescription>
                Soluciona problemas de unidades protegidas contra escritura, memorias que piden formatear al conectar o que no aparecen en el Explorador.
              </CardDescription>
            </div>
            <CardMeta>
              <span>Protección escritura</span>
              <span>•</span>
              <span>Formato RAW</span>
            </CardMeta>
          </Card>

          {/* Sub-clúster 2: Tarjetas SD / MicroSD */}
          <Card href="/almacenamiento#sd" className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="teal" size="sm">
                  Tarjetas
                </Badge>
                <span className="text-xs font-semibold text-text-secondary">02</span>
              </div>
              <CardTitle>Tarjetas SD / MicroSD</CardTitle>
              <CardDescription>
                Rescate de tarjetas de cámara o móvil dañadas, ilegibles o que solicitan formateo al insertarlas en el ordenador.
              </CardDescription>
            </div>
            <CardMeta>
              <span>Fotos perdidas</span>
              <span>•</span>
              <span>SD dañada</span>
            </CardMeta>
          </Card>

          {/* Sub-clúster 3: Discos HDD / SSD */}
          <Card href="/almacenamiento#discos" className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="warning" size="sm">
                  Unidades
                </Badge>
                <span className="text-xs font-semibold text-text-secondary">03</span>
              </div>
              <CardTitle>Discos HDD / SSD</CardTitle>
              <CardDescription>
                Diagnóstico de discos externos e internos no detectados, particiones sin asignar y comprobación de errores en el sistema de archivos.
              </CardDescription>
            </div>
            <CardMeta>
              <span>Discos externos</span>
              <span>•</span>
              <span>Particiones</span>
            </CardMeta>
          </Card>

          {/* Sub-clúster 4: Recuperación de Archivos */}
          <Card href="/almacenamiento#recuperacion" className="flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <Badge variant="lime" size="sm">
                  Rescate
                </Badge>
                <span className="text-xs font-semibold text-text-secondary">04</span>
              </div>
              <CardTitle>Recuperación de Archivos</CardTitle>
              <CardDescription>
                Guías para rescatar archivos borrados de la papelera o unidades formateadas con herramientas nativas y software libre verificado.
              </CardDescription>
            </div>
            <CardMeta>
              <span>Papelera</span>
              <span>•</span>
              <span>TestDisk / PhotoRec</span>
            </CardMeta>
          </Card>
        </div>
      </section>

      {/* =========================================================================
          3. METODOLOGÍA QUICKANSWER (La Solución Primero)
         ========================================================================= */}
      <section
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        aria-labelledby="metodo-heading"
      >
        <div className="bg-surface rounded-2xl border border-border-subtle p-6 sm:p-10 shadow-xs">
          <div className="max-w-2xl mb-6">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
              Nuestra metodología
            </span>
            <h2
              id="metodo-heading"
              className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy tracking-tight mt-1 mb-3"
            >
              La solución primero. Sin formateos apresurados.
            </h2>
            <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
              En MyOfixina sabemos que lo primero es proteger tus datos. Cada guía incluye al inicio una respuesta rápida para que sepas qué ocurre y qué hacer antes de tomar una decisión irreversible:
            </p>
          </div>

          {/* Bloque demostrativo de almacenamiento */}
          <QuickAnswer
            title="Ejemplo: Mi memoria USB está conectada pero no aparece en el Explorador"
            whatHappens="Windows reconoce el dispositivo físico en el Administrador de dispositivos pero no le ha asignado una letra de unidad o el volumen está sin inicializar."
            whatToDo={
              <span>
                Abre el Administrador de discos pulsando <Kbd>Win</Kbd> + <Kbd>X</Kbd>, localiza la unidad en la lista inferior, haz clic derecho sobre la partición y selecciona <em>«Cambiar la letra y rutas de acceso de unidad»</em>.
              </span>
            }
          >
            <span>
              Nota de seguridad: Nunca aceptes la sugerencia de Windows de «formatear el disco» antes de verificar si los datos se pueden leer o rescatar.
            </span>
          </QuickAnswer>

          <div className="pt-4 flex flex-wrap items-center justify-between gap-4 text-xs text-text-secondary border-t border-border-subtle/70">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-brand-teal-dark" aria-hidden="true" />
              <span>Diagnóstico claro en 30 segundos</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-action-lime" aria-hidden="true" />
              <span>Sin sugerir descargas de software comercial abusivo</span>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          4. PILARES DE CONFIANZA (Especialistas de confianza)
         ========================================================================= */}
      <section
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        aria-labelledby="filosofia-heading"
      >
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
            Por qué MyOfixina
          </span>
          <h2
            id="filosofia-heading"
            className="font-heading font-extrabold text-2xl sm:text-3xl text-brand-navy tracking-tight mt-1 mb-3"
          >
            Tranquilidad cuando tus archivos están en juego
          </h2>
          <p className="text-sm sm:text-base text-text-secondary leading-relaxed">
            Sin programas milagrosos de pago, sin publicidad engañosa y con explicaciones paso a paso.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Pilar 1 */}
          <div className="bg-surface rounded-xl border border-border-subtle p-6 flex flex-col gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-quick-answer-bg text-brand-teal-dark flex items-center justify-center font-bold text-base"
              aria-hidden="true"
            >
              1
            </div>
            <h3 className="font-heading font-bold text-lg text-brand-navy">
              Ayudar primero. Siempre.
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              No somos una web creada para colocarte una licencia de recuperación de 80$. Nuestro objetivo es que agotes las soluciones seguras y gratuitas antes de gastar dinero.
            </p>
          </div>

          {/* Pilar 2 */}
          <div className="bg-surface rounded-xl border border-border-subtle p-6 flex flex-col gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-quick-answer-bg text-brand-teal-dark flex items-center justify-center font-bold text-base"
              aria-hidden="true"
            >
              2
            </div>
            <h3 className="font-heading font-bold text-lg text-brand-navy">
              Herramientas nativas y código abierto
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Priorizamos comandos nativos de Windows (<Kbd>diskpart</Kbd>, <Kbd>chkdsk</Kbd>) y utilidades libres ampliamente contrastadas como TestDisk y PhotoRec.
            </p>
          </div>

          {/* Pilar 3 */}
          <div className="bg-surface rounded-xl border border-border-subtle p-6 flex flex-col gap-3">
            <div
              className="w-10 h-10 rounded-lg bg-quick-answer-bg text-brand-teal-dark flex items-center justify-center font-bold text-base"
              aria-hidden="true"
            >
              3
            </div>
            <h3 className="font-heading font-bold text-lg text-brand-navy">
              Validación física en laboratorio
            </h3>
            <p className="text-sm text-text-secondary leading-relaxed">
              Nuestro compromiso metodológico es comprobar físicamente cada procedimiento con memorias y discos reales antes de su publicación definitiva. Si un método entraña riesgos, te lo advertimos con claridad.
            </p>
          </div>
        </div>
      </section>

      {/* =========================================================================
          5. ROADMAP TEASER (Arquitectura preparada para crecer)
         ========================================================================= */}
      <section
        className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full"
        aria-labelledby="roadmap-heading"
      >
        <div className="rounded-2xl border border-border-subtle bg-slate-50/80 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
                Roadmap de MyOfixina
              </span>
              <Badge variant="neutral" size="sm">
                En desarrollo
              </Badge>
            </div>
            <h2
              id="roadmap-heading"
              className="font-heading font-bold text-xl text-brand-navy mb-2"
            >
              Próximamente: Soporte para Windows y Herramientas Web
            </h2>
            <p className="text-sm text-text-secondary leading-relaxed">
              Una vez consolidado el clúster de almacenamiento, incorporaremos utilidades web interactivas de diagnóstico y guías de rendimiento general para Windows.
            </p>
          </div>

          <div className="shrink-0 flex items-center gap-3">
            <Link
              href="/almacenamiento"
              className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-xs font-bold bg-white text-brand-navy border border-border-subtle hover:border-brand-teal-dark hover:text-brand-teal-dark transition-colors shadow-2xs"
            >
              Explorar Almacenamiento →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
