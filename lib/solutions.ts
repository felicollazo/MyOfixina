export interface SolutionStep {
  stepNumber: number;
  title: string;
  description?: string;
  instructions: string[];
  shortcut?: string;
  commandSnippet?: string;
  callout?: {
    type: "tip" | "warning" | "danger";
    title: string;
    content: string;
  };
}

export interface RelatedSolutionItem {
  slug: string;
  title: string;
  categoryLabel: string;
  description: string;
}

export interface TechnicalSource {
  name: string;
  note?: string;
}

export interface Solution {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  category: "usb" | "sd" | "disco" | "recuperacion";
  categoryLabel: string;
  categoryHref: string;
  difficulty: "Fácil" | "Media" | "Avanzada";
  estimatedTime: string;
  testedOn: string;
  updatedAt: string;
  briefContext: string;
  quickAnswer: {
    whatHappens: string;
    whatToDo: string;
    note?: string;
  };
  initialWarning?: {
    type: "tip" | "warning" | "danger";
    title: string;
    content: string;
  };
  steps: SolutionStep[];
  finalVerification: {
    title: string;
    description: string;
    checklist?: string[];
  };
  relatedSolutions: RelatedSolutionItem[];
  sources: TechnicalSource[];
  isDraft?: boolean;
}

/**
 * Catálogo de soluciones del MVP.
 * NOTA DE FASE 5: No contiene contenido editorial masivo.
 * Incluye únicamente la estructura para el candidato prioritario identificado en la auditoría
 * para permitir la validación de la plantilla universal antes de la redacción definitiva.
 */
export const SOLUTIONS_REGISTRY: Record<string, Solution> = {
  "quitar-proteccion-escritura-usb": {
    slug: "quitar-proteccion-escritura-usb",
    title: "Cómo quitar la protección contra escritura de una memoria USB en Windows",
    metaTitle: "Quitar protección contra escritura en USB paso a paso",
    metaDescription:
      "Guía técnica para desbloquear una memoria USB protegida contra escritura en Windows 10 y 11 mediante comandos nativos seguros sin perder tus datos.",
    category: "usb",
    categoryLabel: "Memorias USB",
    categoryHref: "/almacenamiento#usb",
    difficulty: "Fácil",
    estimatedTime: "5 minutos",
    testedOn: "Windows 11 y Windows 10 (validación en banco de pruebas)",
    updatedAt: "2026-10-15",
    briefContext:
      "Cuando una memoria USB muestra el mensaje de que está protegida contra escritura, Windows bloquea la creación, modificación o borrado de archivos. Antes de intentar formatearla a la fuerza o darla por perdida, existen comprobaciones físicas, directivas de sistema y comandos nativos para retirar el atributo de solo lectura de forma segura.",
    quickAnswer: {
      whatHappens:
        "La memoria tiene activo el atributo de 'solo lectura' en el sistema de archivos, el interruptor físico está activado o el dispositivo ha entrado en modo de protección debido a un fallo de controladora, degradación de memoria u otro problema físico.",
      whatToDo:
        "Si la memoria todavía permite leer archivos, copia inmediatamente tus datos a tu ordenador. Luego verifica que el pendrive no tenga pestaña física de bloqueo y retira el atributo de solo lectura ejecutando 'diskpart'.",
      note: "Prioridad de datos: mientras puedas leer archivos, cópialos a un lugar seguro. No intentes formatear ni inicializar la unidad en este estado.",
    },
    initialWarning: {
      type: "warning",
      title: "Prioridad absoluta: preserva tus datos antes de continuar",
      content:
        "Si la memoria USB todavía permite acceder y abrir tus archivos, copia inmediatamente todo el contenido a tu ordenador o a otra unidad antes de ejecutar cualquier comando. La regla de MyOfixina es: preservar los datos accesibles primero, diagnosticar después y probar únicamente soluciones reversibles. No intentes formatear, borrar particiones ni inicializar el disco.",
    },
    steps: [
      {
        stepNumber: 1,
        title: "Comprueba el interruptor físico (Lock) de la unidad",
        description:
          "Algunos pendrives y la mayoría de adaptadores de tarjeta SD cuentan con una pequeña pestaña lateral de protección.",
        instructions: [
          "Inspecciona los laterales del pendrive o del adaptador SD.",
          "Si tiene una pequeña pestaña deslizante marcada como 'LOCK', asegúrate de que esté en la posición desbloqueada.",
          "Vuelve a conectar la unidad a un puerto USB directo del equipo.",
        ],
      },
      {
        stepNumber: 2,
        title: "Abre la consola de comandos (CMD) como Administrador",
        description:
          "Se requieren privilegios administrativos para modificar atributos de volumen a bajo nivel.",
        shortcut: "Win + X",
        instructions: [
          "Presiona el atajo Win + X o haz clic derecho sobre el botón Inicio de Windows.",
          "Selecciona 'Terminal (Administrador)' o 'Símbolo del sistema (Administrador)'.",
          "Confirma la solicitud del Control de cuentas de usuario pulsando 'Sí'.",
        ],
      },
      {
        stepNumber: 3,
        title: "Retira el atributo de solo lectura con Diskpart",
        description:
          "Utilizamos la utilidad nativa de gestión de particiones de Windows para retirar de forma reversible el atributo de solo lectura.",
        commandSnippet: "diskpart",
        instructions: [
          "Escribe 'diskpart' y pulsa Enter para iniciar la utilidad de discos.",
          "Escribe 'list disk' y pulsa Enter para mostrar todas las unidades conectadas.",
          "Identifica tu memoria USB comprobando minuciosamente su capacidad (ej. 14 GB, 29 GB, 58 GB) y número asignado.",
          "Escribe 'select disk X' (sustituyendo X únicamente por el número exacto de tu memoria USB).",
          "Ejecuta el comando reversible: attributes disk clear readonly",
          "Escribe 'exit' y pulsa Enter para cerrar Diskpart una vez completado.",
        ],
        callout: {
          type: "danger",
          title: "Seguridad crítica: selección de disco y comandos no permitidos",
          content:
            "Comprueba con total seguridad que el número 'X' corresponde a tu memoria USB comparando su tamaño; nunca selecciones un disco por intuición ni elijas tu disco de sistema. Si tienes la menor duda sobre cuál es el dispositivo, detén el procedimiento inmediatamente. Asimismo, este procedimiento NO requiere ni admite comandos destructivos como 'clean', 'format', 'delete', borrado de particiones o inicializaciones de disco: no ejecutes ninguno de ellos, ya que destruirían tus datos.",
        },
      },
    ],
    finalVerification: {
      title: "Comprobación del resultado y diagnóstico de fallos persistentes",
      description:
        "Una vez completado el comando en Diskpart, comprueba si la unidad permite volver a escribir y ten en cuenta las siguientes pautas:",
      checklist: [
        "Abre el Explorador de archivos y accede a la memoria USB.",
        "Haz clic derecho en un espacio vacío y selecciona 'Nuevo > Documento de texto' (o copia un archivo pequeño a la memoria).",
        "Si el archivo se crea y puedes renombrarlo o borrarlo, la unidad ha sido desbloqueada con éxito.",
        "Si 'attributes disk clear readonly' no retira el bloqueo, si la memoria vuelve a marcarse como solo lectura tras desconectarla y reconectarla, o si persisten los errores de escritura, esto no significa necesariamente un único fallo concreto: puede deberse a un problema físico del hardware, un fallo de la controladora interna, degradación de la memoria o un mecanismo de protección interna del propio dispositivo para evitar la pérdida total. En este caso, si tus datos son aún legibles, mantenlos a salvo y no fuerces formateos ni herramientas destructivas.",
      ],
    },
    relatedSolutions: [
      {
        slug: "usb-no-aparece",
        title: "Qué hacer cuando un USB no aparece en el Explorador de archivos",
        categoryLabel: "Memorias USB",
        description:
          "Cómo asignar una letra de unidad o activar el volumen desde el Administrador de discos.",
      },
      {
        slug: "recuperar-archivos-papelera",
        title: "Recuperar archivos borrados de una memoria USB en Windows",
        categoryLabel: "Recuperación de datos",
        description:
          "Métodos para rescatar archivos cuando la papelera de reciclaje no los conserva.",
      },
    ],
    sources: [
      {
        name: "Microsoft Learn: attributes disk",
        note: "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/attributes-disk",
      },
      {
        name: "Microsoft Learn: chkdsk",
        note: "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/chkdsk",
      },
      {
        name: "Microsoft Learn: diskpart",
        note: "https://learn.microsoft.com/es-es/windows-server/administration/windows-commands/diskpart",
      },
    ],
    isDraft: true,
  },
};

export function getSolutionBySlug(slug: string): Solution | undefined {
  return SOLUTIONS_REGISTRY[slug];
}

export function getAllSolutionSlugs(): string[] {
  return Object.keys(SOLUTIONS_REGISTRY);
}
