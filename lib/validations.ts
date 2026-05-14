/**
 * lib/validations.ts
 * Funciones de validación para los payloads de la API.
 */

import { MUSCLE_GROUPS, CreateRoutinePayload, UpdateRoutinePayload } from './types';

export interface ValidationResult {
  valid: boolean;
  errors: string[];
}

/** Valida el payload de creación de una rutina */
export function validateCreate(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof body !== 'object' || body === null) {
    return { valid: false, errors: ['El cuerpo de la petición debe ser un objeto JSON.'] };
  }

  const { title, description, muscle_group } = body as Record<string, unknown>;

  if (typeof title !== 'string' || title.trim().length === 0) {
    errors.push('El campo "title" es obligatorio y no puede estar vacío.');
  } else if (title.trim().length > 120) {
    errors.push('El campo "title" no puede superar los 120 caracteres.');
  }

  if (description !== undefined && typeof description !== 'string') {
    errors.push('El campo "description" debe ser una cadena de texto.');
  } else if (typeof description === 'string' && description.length > 2000) {
    errors.push('El campo "description" no puede superar los 2000 caracteres.');
  }

  if (!MUSCLE_GROUPS.includes(muscle_group as never)) {
    errors.push(`El campo "muscle_group" debe ser uno de: ${MUSCLE_GROUPS.join(', ')}.`);
  }

  return { valid: errors.length === 0, errors };
}

/** Valida el payload de actualización (campos opcionales) */
export function validateUpdate(body: unknown): ValidationResult {
  const errors: string[] = [];

  if (typeof body !== 'object' || body === null) {
    return { valid: false, errors: ['El cuerpo de la petición debe ser un objeto JSON.'] };
  }

  const { title, description, muscle_group } = body as Record<string, unknown>;

  if (title !== undefined) {
    if (typeof title !== 'string' || title.trim().length === 0) {
      errors.push('El campo "title" no puede estar vacío.');
    } else if (title.trim().length > 120) {
      errors.push('El campo "title" no puede superar los 120 caracteres.');
    }
  }

  if (description !== undefined) {
    if (typeof description !== 'string') {
      errors.push('El campo "description" debe ser una cadena de texto.');
    } else if (description.length > 2000) {
      errors.push('El campo "description" no puede superar los 2000 caracteres.');
    }
  }

  if (muscle_group !== undefined && !MUSCLE_GROUPS.includes(muscle_group as never)) {
    errors.push(`El campo "muscle_group" debe ser uno de: ${MUSCLE_GROUPS.join(', ')}.`);
  }

  return { valid: errors.length === 0, errors };
}
