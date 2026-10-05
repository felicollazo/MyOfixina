import type { Metadata } from "next";
import Breadcrumbs from "@/components/content/Breadcrumbs";
import Badge from "@/components/ui/Badge";
import Callout from "@/components/content/Callout";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Almacenamiento y Recuperación de Datos",
  description:
    "Soluciones técnicas, paso a paso y seguras para problemas de memorias USB, tarjetas SD, discos HDD/SSD y recuperación de archivos en Windows.",
};

const SUB_CLUSTERS = [
  {
    id: "usb",
    badge: "Memorias Flash",
    title: "Memorias USB",
    description:
      "Solución de problemas cuando el pendrive no aparece en el Explorador, pide formatear al conectar, tiene protección contra escritura o muestra formato RAW.",
    topics: [
      "USB no reconocido pero emite sonido",
      "Quitar protección contra escritura",
      "USB pide formatear con datos",
      "Unidad RAW no accesible",
    ],
  },
  {
    id: "sd",
    badge: "Tarjetas de Memoria",
    title: "Tarjetas SD y MicroSD",
    description:
      "Diagnóstico y rescate de tarjetas SD de cámaras, teléfonos o consolas que no son leídas por Windows o presentan corrupción en su sistema de archivos.",
    topics: [
      "Tarjeta SD pide formatear",
      "SD dañada o ilegible en PC",
      "Recuperar fotos de tarjeta SD",
      "Error de lectura en lector de tarjetas",
    ],
  },
  {
    id: "discos",
    badge: "Almacenamiento Masivo",
    title: "Discos Duros y SSD",
    description:
      "Guías para discos externos e internos que no son detectados, particiones sin letra asignada, errores de redundancia cíclica y comprobaciones de salud del disco.",
    topics: [
      "Disco duro externo no aparece",
      "Partición no asignada en Administrador de discos",
      "Comprobación de errores con herramientas nativas",
      "Paso seguro de RAW a NTFS",
    ],
  },
  {
    id: "recuperacion",
    badge: "Rescate de Datos",
    title: "Recuperación de Archivos",
    description:
      "Métodos de rescate para archivos borrados por error, vaciados de la papelera de reciclaje o inaccesibles, priorizando herramientas nativas y software libre verificado.",
    topics: [
      "Recuperar archivos de la Papelera de reciclaje",
      "Guía paso a paso de TestDisk y PhotoRec",
      "Historial de archivos y versiones anteriores de Windows",
      "Qué NO hacer para evitar la sobrescritura de datos",
    ],
  },
];

export default function AlmacenamientoPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      {/* Migas de pan semánticas */}
      <Breadcrumbs items={[{ label: "Inicio", href: "/" }, { label: "Almacenamiento" }]} />

      {/* Cabecera del Hub */}
      <div className="mt-4 mb-10">
        <div className="inline-flex items-center gap-2 mb-3">
          <Badge variant="teal">Hub Temático V1</Badge>
          <span className="text-xs font-medium text-brand-navy">Especialidad oficial</span>
        </div>
        <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight mb-4">
          Almacenamiento y recuperación de datos
        </h1>
        <p className="text-base sm:text-lg text-brand-navy leading-relaxed max-w-3xl">
          Centro de soluciones para problemas de acceso a unidades externas, memorias extraíbles y pérdida de archivos en Windows. Explicamos cómo diagnosticar el fallo y recuperar tus datos sin recurrir a formateos apresurados ni programas comerciales engañosos.
        </p>
      </div>

      {/* Aviso honesto de estado de laboratorio */}
      <Callout
        type="tip"
        title="Compromiso de validación MyOfixina"
        className="mb-10"
      >
        <p>
          En MyOfixina no publicamos recopilaciones teóricas ni artículos masivos autogenerados. Nuestro compromiso es validar físicamente cada procedimiento en laboratorio con unidades y memorias reales antes de su publicación definitiva. Las guías en estado de borrador se encuentran actualmente en dicho proceso de validación técnica.
        </p>
      </Callout>

      {/* Los cuatro sub-clústeres del Hub */}
      <section aria-labelledby="subclusters-heading" className="space-y-10">
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <h2
            id="subclusters-heading"
            className="font-heading text-xl sm:text-2xl font-bold text-brand-navy tracking-tight"
          >
            Áreas especializadas
          </h2>
          <span className="text-xs font-medium text-brand-navy">4 áreas de cobertura</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {SUB_CLUSTERS.map((cluster) => (
            <div
              key={cluster.id}
              id={cluster.id}
              className="bg-surface rounded-xl border border-border-subtle p-6 flex flex-col justify-between scroll-mt-20 hover:border-brand-teal-dark/50 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <Badge variant="teal" size="sm">
                    {cluster.badge}
                  </Badge>
                  <span className="text-xs font-semibold font-mono text-brand-navy">
                    #{cluster.id}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-brand-navy mb-2">
                  {cluster.title}
                </h3>
                <p className="text-sm text-brand-navy leading-relaxed mb-5">
                  {cluster.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-brand-navy mb-2.5">
                  Problemas en cobertura y validación:
                </h4>
                <ul className="space-y-1.5 text-xs sm:text-sm text-brand-navy">
                  {cluster.topics.map((topic, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-brand-teal-dark font-bold">•</span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Estado del catálogo y primera guía */}
      <section className="mt-14 pt-8 border-t border-border-subtle" aria-labelledby="catalogo-heading">
        <div className="bg-slate-50 rounded-xl border border-border-subtle p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-brand-teal-dark">
                En proceso editorial y verificación
              </span>
              <h3 id="catalogo-heading" className="font-heading font-bold text-lg text-brand-navy mt-1 mb-2">
                Próxima guía en validación: Quitar protección contra escritura en USB
              </h3>
              <p className="text-sm text-brand-navy max-w-2xl leading-relaxed">
                Estamos completando la auditoría de búsqueda y pruebas de comandos con Windows 10 y Windows 11 para publicar la solución definitiva.
              </p>
            </div>
            <div className="shrink-0">
              <Link
                href="/quitar-proteccion-escritura-usb"
                className="inline-flex items-center justify-center px-4 py-2.5 text-xs font-bold bg-white text-brand-navy border border-border-subtle hover:border-brand-teal-dark hover:text-brand-teal-dark rounded-lg transition-colors shadow-2xs"
              >
                Ver borrador de plantilla →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
