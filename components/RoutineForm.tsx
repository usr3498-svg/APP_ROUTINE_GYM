'use client';

/**
 * components/RoutineForm.tsx
 * Formulario compartido para crear y editar rutinas.
 */

import { useState, useEffect } from 'react';
import { Routine, MUSCLE_GROUPS, MuscleGroup, CreateRoutinePayload } from '@/lib/types';
import { IconLoader, IconChevronDown } from './icons';

interface RoutineFormProps {
  /** Si se pasa una rutina, el formulario es de edición */
  routine?: Routine;
  onSubmit: (payload: CreateRoutinePayload) => Promise<void>;
  onCancel: () => void;
  isSubmitting: boolean;
  /** Error del servidor */
  serverError?: string;
}

export default function RoutineForm({
  routine,
  onSubmit,
  onCancel,
  isSubmitting,
  serverError,
}: RoutineFormProps) {
  const isEdit = Boolean(routine);

  // Estado del formulario
  const [title, setTitle] = useState(routine?.title ?? '');
  const [description, setDescription] = useState(routine?.description ?? '');
  const [muscleGroup, setMuscleGroup] = useState<MuscleGroup>(
    routine?.muscle_group ?? MUSCLE_GROUPS[0]
  );

  // Errores de validación client-side
  const [errors, setErrors] = useState<{ title?: string; muscleGroup?: string }>({});

  // Sincronizar cuando cambia la rutina (modo edición)
  useEffect(() => {
    setTitle(routine?.title ?? '');
    setDescription(routine?.description ?? '');
    setMuscleGroup(routine?.muscle_group ?? MUSCLE_GROUPS[0]);
    setErrors({});
  }, [routine]);

  function validate(): boolean {
    const newErrors: typeof errors = {};
    if (!title.trim()) {
      newErrors.title = 'El título es obligatorio.';
    } else if (title.trim().length > 120) {
      newErrors.title = 'Máximo 120 caracteres.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    await onSubmit({ title: title.trim(), description: description.trim(), muscle_group: muscleGroup });
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">

      {/* Error del servidor */}
      {serverError && (
        <div className="text-sm text-red-400 bg-red-500/10 border border-red-500/20 rounded-lg px-3.5 py-2.5">
          {serverError}
        </div>
      )}

      {/* Título */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-600 text-[var(--text-secondary)] uppercase tracking-wide">
          Título <span className="text-red-400">*</span>
        </label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Ej: Empuje — Pecho y Tríceps"
          maxLength={120}
          className="input-base"
          disabled={isSubmitting}
          autoFocus
        />
        {errors.title && (
          <p className="text-xs text-red-400">{errors.title}</p>
        )}
      </div>

      {/* Grupo muscular */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-600 text-[var(--text-secondary)] uppercase tracking-wide">
          Grupo muscular <span className="text-red-400">*</span>
        </label>
        <div className="relative">
          <select
            value={muscleGroup}
            onChange={(e) => setMuscleGroup(e.target.value as MuscleGroup)}
            className="input-base appearance-none pr-9 cursor-pointer"
            disabled={isSubmitting}
          >
            {MUSCLE_GROUPS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
          <IconChevronDown
            size={15}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none"
          />
        </div>
      </div>

      {/* Descripción */}
      <div className="flex flex-col gap-1.5">
        <label className="text-xs font-600 text-[var(--text-secondary)] uppercase tracking-wide">
          Descripción
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Describe los ejercicios, series, repeticiones o notas importantes..."
          rows={5}
          maxLength={2000}
          className="input-base resize-none leading-relaxed"
          disabled={isSubmitting}
        />
        <p className="text-xs text-[var(--text-muted)] text-right">
          {description.length}/2000
        </p>
      </div>

      {/* Acciones */}
      <div className="flex gap-3 pt-1">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="flex-1 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm font-500 text-[var(--text-secondary)]
            hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
            bg-[var(--lime)] text-[#0a0a0f] font-600 text-sm
            hover:brightness-110 active:scale-95 transition-all
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <IconLoader size={15} />
              <span>Guardando...</span>
            </>
          ) : (
            <span>{isEdit ? 'Guardar cambios' : 'Crear rutina'}</span>
          )}
        </button>
      </div>
    </form>
  );
}
