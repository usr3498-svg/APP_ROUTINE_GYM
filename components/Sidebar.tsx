'use client';

/**
 * components/Sidebar.tsx
 * Sidebar de navegación lateral con filtros por grupo muscular.
 */

import { MUSCLE_GROUPS, MuscleGroup } from '@/lib/types';
import { IconDumbbell } from './icons';

interface SidebarProps {
  /** Filtro de grupo muscular activo ('' = todos) */
  activeFilter: string;
  /** Callback al cambiar el filtro */
  onFilterChange: (group: string) => void;
  /** Total de rutinas */
  totalCount: number;
  /** Conteos por grupo muscular */
  countByGroup: Record<string, number>;
}

// Emojis decorativos por grupo
const GROUP_EMOJI: Record<string, string> = {
  'Pecho':         '💪',
  'Espalda':       '🔙',
  'Hombros':       '🏋️',
  'Bíceps':        '💪',
  'Tríceps':       '🤙',
  'Piernas':       '🦵',
  'Glúteos':       '🍑',
  'Core / Abdomen':'⚡',
  'Full Body':     '🔥',
  'Cardio':        '🏃',
};

export default function Sidebar({
  activeFilter,
  onFilterChange,
  totalCount,
  countByGroup,
}: SidebarProps) {
  return (
    <aside className="flex flex-col h-full w-64 shrink-0 bg-[var(--bg-card)] border-r border-[var(--border)] px-4 py-6 overflow-y-auto">

      {/* Logo / App name */}
      <div className="flex items-center gap-2.5 mb-8 px-2">
        <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--lime-dim)] border border-[var(--border-accent)]">
          <IconDumbbell size={16} className="text-[var(--lime)]" />
        </div>
        <span className="font-display font-700 text-[15px] tracking-tight text-[var(--text-primary)]">
          GymFlow
        </span>
      </div>

      {/* Sección: Todas las rutinas */}
      <p className="text-[11px] font-600 uppercase tracking-widest text-[var(--text-muted)] mb-2 px-2">
        Vista general
      </p>

      <button
        onClick={() => onFilterChange('')}
        className={`flex items-center justify-between w-full px-2.5 py-2 rounded-lg text-sm font-500 transition-all mb-4
          ${activeFilter === ''
            ? 'bg-[var(--lime-dim)] text-[var(--lime)] border border-[var(--border-accent)]'
            : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]'
          }`}
      >
        <span>Todas las rutinas</span>
        <span className={`text-xs rounded-full px-1.5 py-0.5 font-600
          ${activeFilter === ''
            ? 'bg-[var(--lime)] text-[#0a0a0f]'
            : 'bg-[var(--bg-raised)] text-[var(--text-muted)]'
          }`}>
          {totalCount}
        </span>
      </button>

      {/* Sección: Grupos musculares */}
      <p className="text-[11px] font-600 uppercase tracking-widest text-[var(--text-muted)] mb-2 px-2">
        Grupos musculares
      </p>

      <nav className="flex flex-col gap-0.5">
        {MUSCLE_GROUPS.map((group) => {
          const count = countByGroup[group] ?? 0;
          const isActive = activeFilter === group;

          return (
            <button
              key={group}
              onClick={() => onFilterChange(group)}
              className={`flex items-center justify-between w-full px-2.5 py-1.5 rounded-lg text-sm transition-all
                ${isActive
                  ? 'bg-[var(--lime-dim)] text-[var(--lime)] border border-[var(--border-accent)] font-500'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)]'
                }`}
            >
              <span className="flex items-center gap-2">
                <span className="text-base leading-none">{GROUP_EMOJI[group]}</span>
                <span className="truncate">{group}</span>
              </span>
              {count > 0 && (
                <span className={`text-xs rounded-full px-1.5 py-0.5 font-600 shrink-0 ml-1
                  ${isActive
                    ? 'bg-[var(--lime)] text-[#0a0a0f]'
                    : 'bg-[var(--bg-raised)] text-[var(--text-muted)]'
                  }`}>
                  {count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-6 border-t border-[var(--border)] px-2">
        <p className="text-[11px] text-[var(--text-muted)]">
          GymFlow v1.0 · SQLite + Next.js
        </p>
      </div>
    </aside>
  );
}
