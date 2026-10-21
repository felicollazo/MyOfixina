export type QuestionId =
  | "so"
  | "tipo_equipo"
  | "antiguedad"
  | "procesador"
  | "ram"
  | "almacenamiento"
  | "espacio_disco"
  | "grafica"
  | "uso_principal"
  | "sintoma"
  | "tiempo_arranque"
  | "mantenimiento";

export interface RecognitionOption {
  id: string;
  label: string;
  isUnknown?: boolean;
}

export interface RecognitionQuestion {
  id: QuestionId;
  number: number;
  title: string;
  options: RecognitionOption[];
}

export type UserAnswers = Partial<Record<QuestionId, string>>;

export interface RecommendationItem {
  accion: string;
  dificultad: "fácil" | "media" | "avanzada";
  mejora_esperada: string;
}

export interface PendingDataItem {
  dato: string;
  como_averiguarlo: string;
}

export interface DiagnosticResult {
  puntuaciones: {
    hardware: number;
    software: number;
    mantenimiento: number;
    potencial_mejora: number;
  };
  puntuacion_global: number;
  resumen: string;
  puntos_fuertes: string[];
  puntos_debiles: string[];
  recomendaciones: RecommendationItem[];
  datos_pendientes: PendingDataItem[];
  mensaje_final: string;
}
