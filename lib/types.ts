// ============================================================
// TIPOS COMPARTIDOS DE LA APLICACIÓN
// ============================================================

/** Grupos musculares disponibles */
export const MUSCLE_GROUPS = [
  'Pecho',
  'Espalda',
  'Hombros',
  'Bíceps',
  'Tríceps',
  'Piernas',
  'Glúteos',
  'Core / Abdomen',
  'Full Body',
  'Cardio',
] as const;

export type MuscleGroup = (typeof MUSCLE_GROUPS)[number];

/** Modelo principal de Rutina */
export interface Routine {
  id: number;
  title: string;
  description: string;
  muscle_group: MuscleGroup;
  created_at: string; // ISO 8601
}

/** Payload para crear una rutina (sin id ni fecha) */
export interface CreateRoutinePayload {
  title: string;
  description: string;
  muscle_group: MuscleGroup;
}

/** Payload para actualizar (todos los campos editables son opcionales) */
export interface UpdateRoutinePayload {
  title?: string;
  description?: string;
  muscle_group?: MuscleGroup;
}

/** Respuesta estándar de la API */
export interface ApiResponse<T = unknown> {
  data?: T;
  error?: string;
  message?: string;
}
