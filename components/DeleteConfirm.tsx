'use client';

/**
 * components/DeleteConfirm.tsx
 * Diálogo de confirmación antes de eliminar una rutina.
 */

import { Routine } from '@/lib/types';
import { IconTrash, IconLoader } from './icons';

interface DeleteConfirmProps {
  routine: Routine | null;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  isDeleting: boolean;
}

export default function DeleteConfirm({
  routine,
  onConfirm,
  onCancel,
  isDeleting,
}: DeleteConfirmProps) {
  if (!routine) return null;

  return (
    <div className="flex flex-col gap-5">
      {/* Icono de advertencia */}
      <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-red-500/10 border border-red-500/20 mx-auto">
        <IconTrash size={22} className="text-red-400" />
      </div>

      {/* Mensaje */}
      <div className="text-center">
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
          ¿Estás seguro de que quieres eliminar{' '}
          <span className="font-600 text-[var(--text-primary)]">"{routine.title}"</span>?
          <br />
          Esta acción no se puede deshacer.
        </p>
      </div>

      {/* Botones */}
      <div className="flex gap-3">
        <button
          onClick={onCancel}
          disabled={isDeleting}
          className="flex-1 px-4 py-2.5 rounded-lg border border-[var(--border)] text-sm font-500
            text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]
            transition-colors disabled:opacity-50"
        >
          Cancelar
        </button>
        <button
          onClick={onConfirm}
          disabled={isDeleting}
          className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg
            bg-red-500 text-white font-600 text-sm
            hover:bg-red-400 active:scale-95 transition-all
            disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isDeleting ? (
            <>
              <IconLoader size={15} />
              <span>Eliminando...</span>
            </>
          ) : (
            <>
              <IconTrash size={14} />
              <span>Eliminar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
