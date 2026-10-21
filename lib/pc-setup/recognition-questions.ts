import { RecognitionQuestion } from "@/types/pc-recognition";

export const RECOGNITION_QUESTIONS: RecognitionQuestion[] = [
  {
    id: "so",
    number: 1,
    title: "¿Qué sistema operativo usas?",
    options: [
      { id: "win11", label: "Windows 11" },
      { id: "win10", label: "Windows 10" },
      { id: "win8_ant", label: "Windows 8.1 o anterior" },
      { id: "macos", label: "macOS" },
      { id: "linux", label: "Linux" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "tipo_equipo",
    number: 2,
    title: "¿Qué tipo de equipo es?",
    options: [
      { id: "portatil", label: "Portátil" },
      { id: "torre", label: "Ordenador de sobremesa (torre)" },
      { id: "todo_en_uno", label: "Todo en uno (pantalla con el PC integrado)" },
      { id: "mini_pc", label: "Mini PC" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "antiguedad",
    number: 3,
    title: "¿Cuánto tiempo tiene tu ordenador?",
    options: [
      { id: "menos_2", label: "Menos de 2 años" },
      { id: "entre_2_4", label: "Entre 2 y 4 años" },
      { id: "entre_4_7", label: "Entre 4 y 7 años" },
      { id: "mas_7", label: "Más de 7 años" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "procesador",
    number: 4,
    title: "¿Qué procesador tiene?",
    options: [
      {
        id: "basico",
        label: "Básico (Intel Celeron/Pentium/Core i3, AMD Athlon/Ryzen 3)",
      },
      {
        id: "medio",
        label: "Gama media (Intel Core i5, AMD Ryzen 5)",
      },
      {
        id: "alto",
        label: "Gama alta (Intel Core i7/i9, AMD Ryzen 7/9)",
      },
      {
        id: "apple_silicon",
        label: "Apple Silicon (M1, M2, M3…)",
      },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "ram",
    number: 5,
    title: "¿Cuánta memoria RAM tiene?",
    options: [
      { id: "ram_4_menos", label: "4 GB o menos" },
      { id: "ram_8", label: "8 GB" },
      { id: "ram_16", label: "16 GB" },
      { id: "ram_32_mas", label: "32 GB o más" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "almacenamiento",
    number: 6,
    title: "¿Qué tipo de almacenamiento tiene?",
    options: [
      { id: "hdd", label: "Disco duro mecánico (HDD)" },
      { id: "ssd_sata", label: "SSD SATA" },
      { id: "ssd_nvme", label: "SSD NVMe/M.2" },
      { id: "ssd_hdd_combo", label: "Combinación de SSD + HDD" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "espacio_disco",
    number: 7,
    title: "¿Cuánto espacio libre queda en el disco principal?",
    options: [
      { id: "menos_10", label: "Menos del 10 %" },
      { id: "entre_10_25", label: "Entre el 10 % y el 25 %" },
      { id: "mas_25", label: "Más del 25 %" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "grafica",
    number: 8,
    title: "¿Qué tarjeta gráfica tiene?",
    options: [
      { id: "integrada", label: "Integrada (la del procesador)" },
      {
        id: "dedicada_entrada",
        label: "Dedicada de gama de entrada (GTX 1650, RX 6400…)",
      },
      {
        id: "dedicada_alta",
        label: "Dedicada de gama media o alta (RTX 3060 o superior, RX 6700 o superior…)",
      },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "uso_principal",
    number: 9,
    title: "¿Para qué usas principalmente el ordenador?",
    options: [
      { id: "ofimatica", label: "Navegar, ofimática y vídeos" },
      {
        id: "estudios_teletrabajo",
        label: "Estudios o teletrabajo (videollamadas, muchas pestañas y programas a la vez)",
      },
      {
        id: "edicion_diseno",
        label: "Edición de foto/vídeo, diseño o programación",
      },
      { id: "videojuegos", label: "Videojuegos" },
      { id: "mixto", label: "Uso mixto (un poco de todo)" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "sintoma",
    number: 10,
    title: "¿Cuál es el síntoma que más notas?",
    options: [
      {
        id: "arranque_lento",
        label: "Tarda mucho en arrancar o abrir programas",
      },
      {
        id: "se_traba_multitarea",
        label: "Se traba cuando tengo varias cosas abiertas",
      },
      {
        id: "calor_ruido",
        label: "Se calienta mucho o el ventilador suena fuerte",
      },
      {
        id: "navegador_lento",
        label: "El navegador va lento o se cuelga",
      },
      {
        id: "sin_problemas",
        label: "No noto problemas, solo quiero mejorarlo",
      },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "tiempo_arranque",
    number: 11,
    title: "¿Cuánto tarda en estar listo desde que lo enciendes?",
    options: [
      { id: "menos_30s", label: "Menos de 30 segundos" },
      { id: "entre_30_60s", label: "Entre 30 y 60 segundos" },
      { id: "entre_1_3m", label: "Entre 1 y 3 minutos" },
      { id: "mas_3m", label: "Más de 3 minutos" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
  {
    id: "mantenimiento",
    number: 12,
    title:
      "¿Cuándo fue la última vez que le hiciste mantenimiento (formateo, limpieza de programas o limpieza física del polvo)?",
    options: [
      { id: "menos_6m", label: "Hace menos de 6 meses" },
      { id: "entre_6m_2a", label: "Hace entre 6 meses y 2 años" },
      { id: "mas_2a", label: "Hace más de 2 años" },
      { id: "nunca", label: "Nunca" },
      { id: "desconocido", label: "No lo sé", isUnknown: true },
    ],
  },
];
