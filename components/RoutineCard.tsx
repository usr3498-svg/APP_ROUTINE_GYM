'use client';

/**
 * components/RoutineCard.tsx
 * Tarjeta individual para mostrar una rutina.
 */

import { Routine } from '@/lib/types';
import { IconEdit, IconTrash, IconCalendar } from './icons';

interface RoutineCardProps {
  routine: Routine;
  onEdit: (routine: Routine) => void;
  onDelete: (routine: Routine) => void;
}

// Colores de acento por grupo muscular
const GROUP_COLORS: Record<string, string> = {
  'Pecho':          'bg-blue-500/10 text-blue-300 border-blue-500/20',
  'Espalda':        'bg-purple-500/10 text-purple-300 border-purple-500/20',
  'Hombros':        'bg-indigo-500/10 text-indigo-300 border-indigo-500/20',
  'Bíceps':         'bg-cyan-500/10 text-cyan-300 border-cyan-500/20',
  'Tríceps':        'bg-teal-500/10 text-teal-300 border-teal-500/20',
  'Piernas':        'bg-orange-500/10 text-orange-300 border-orange-500/20',
  'Glúteos':        'bg-pink-500/10 text-pink-300 border-pink-500/20',
  'Core / Abdomen': 'bg-yellow-500/10 text-yellow-300 border-yellow-500/20',
  'Full Body':      'bg-red-500/10 text-red-300 border-red-500/20',
  'Cardio':         'bg-green-500/10 text-green-300 border-green-500/20',
};

const GROUP_DOT: Record<string, string> = {
  'Pecho':          'bg-blue-400',
  'Espalda':        'bg-purple-400',
  'Hombros':        'bg-indigo-400',
  'Bíceps':         'bg-cyan-400',
  'Tríceps':        'bg-teal-400',
  'Piernas':        'bg-orange-400',
  'Glúteos':        'bg-pink-400',
  'Core / Abdomen': 'bg-yellow-400',
  'Full Body':      'bg-red-400',
  'Cardio':         'bg-green-400',
};

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString('es-ES', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export default function RoutineCard({ routine, onEdit, onDelete }: RoutineCardProps) {
  const colorClass = GROUP_COLORS[routine.muscle_group] ?? 'bg-zinc-500/10 text-zinc-300 border-zinc-500/20';
  const dotClass   = GROUP_DOT[routine.muscle_group]   ?? 'bg-zinc-400';

  return (
    <article className="card-base group flex flex-col gap-3 p-5 animate-slide-up">

      {/* Header: badge + acciones */}
      <div className="flex items-start justify-between gap-3">
        <span className={`inline-flex items-center gap-1.5 text-xs font-600 px-2.5 py-1 rounded-full border ${colorClass}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${dotClass}`} />
          {routine.muscle_group}
        </span>

        {/* Botones de acción — visibles en hover */}
        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(routine)}
            title="Editar rutina"
            className="flex items-center justify-center w-7 h-7 rounded-lg text-[var(--text-muted)]
              hover:text-[var(--lime)] hover:bg-[var(--lime-dim)] transition-colors"
          >
            <IconEdit size={14} />
          </button>
          <button
            onClick={() => onDelete(routine)}
            title="Eliminar rutina"
            className="flex items-center justify-center w-7 h-7 rounded-lg text-[var(--text-muted)]
              hover:text-red-400 hover:bg-red-500/10 transition-colors"
          >
            <IconTrash size={14} />
          </button>
        </div>
      </div>

      {/* Título */}
      <h3 className="font-display font-700 text-[15px] leading-snug text-[var(--text-primary)] line-clamp-2">
        {routine.title}
      </h3>

      {/* Descripción */}
      {routine.description ? (
        <p className="text-sm text-[var(--text-secondary)] leading-relaxed line-clamp-3 flex-1">
          {routine.description}
        </p>
      ) : (
        <p className="text-sm text-[var(--text-muted)] italic flex-1">Sin descripción.</p>
      )}

      {/* Footer: fecha */}
      <div className="flex items-center gap-1.5 pt-2 border-t border-[var(--border)]">
        <IconCalendar size={12} className="text-[var(--text-muted)]" />
        <span className="text-xs text-[var(--text-muted)]">{formatDate(routine.created_at)}</span>
      </div>
    </article>
  );
}
