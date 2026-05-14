'use client';

/**
 * app/page.tsx
 * Página principal: lista de rutinas con sidebar, búsqueda y CRUD completo.
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Routine, CreateRoutinePayload, MUSCLE_GROUPS } from '@/lib/types';
import Sidebar from '@/components/Sidebar';
import RoutineCard from '@/components/RoutineCard';
import Modal from '@/components/Modal';
import RoutineForm from '@/components/RoutineForm';
import DeleteConfirm from '@/components/DeleteConfirm';
import { IconPlus, IconSearch, IconLoader, IconDumbbell } from '@/components/icons';

// ── Helpers de API ────────────────────────────────────────────

async function apiFetch<T>(
  url: string,
  options?: RequestInit
): Promise<{ data?: T; error?: string; message?: string }> {
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  return res.json();
}

// ── Componente principal ──────────────────────────────────────

export default function HomePage() {
  // Estado de datos
  const [routines, setRoutines]   = useState<Routine[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [fetchError, setFetchError] = useState<string | null>(null);

  // Filtros y búsqueda (client-side sobre los datos en memoria)
  const [searchQuery, setSearchQuery]   = useState('');
  const [activeFilter, setActiveFilter] = useState('');

  // Modal de creación / edición
  const [isFormOpen, setIsFormOpen]       = useState(false);
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);
  const [isSubmitting, setIsSubmitting]   = useState(false);
  const [submitError, setSubmitError]     = useState<string | undefined>();

  // Modal de confirmación de borrado
  const [deletingRoutine, setDeletingRoutine] = useState<Routine | null>(null);
  const [isDeleting, setIsDeleting]           = useState(false);

  // ── Carga inicial ───────────────────────────────────────────
  const fetchRoutines = useCallback(async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const { data, error } = await apiFetch<Routine[]>('/api/routines');
      if (error) throw new Error(error);
      setRoutines(data ?? []);
    } catch (err) {
      setFetchError('No se pudieron cargar las rutinas. Inténtalo de nuevo.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => { fetchRoutines(); }, [fetchRoutines]);

  // ── Filtrado client-side ────────────────────────────────────
  const filteredRoutines = useMemo(() => {
    let list = routines;
    if (activeFilter) {
      list = list.filter((r) => r.muscle_group === activeFilter);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.description.toLowerCase().includes(q)
      );
    }
    return list;
  }, [routines, activeFilter, searchQuery]);

  // Conteos por grupo muscular (sobre el total, sin filtro activo)
  const countByGroup = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const r of routines) {
      counts[r.muscle_group] = (counts[r.muscle_group] ?? 0) + 1;
    }
    return counts;
  }, [routines]);

  // ── Crear rutina ────────────────────────────────────────────
  function openCreate() {
    setEditingRoutine(null);
    setSubmitError(undefined);
    setIsFormOpen(true);
  }

  async function handleCreate(payload: CreateRoutinePayload) {
    setIsSubmitting(true);
    setSubmitError(undefined);
    try {
      const { data, error } = await apiFetch<Routine>('/api/routines', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
      if (error) { setSubmitError(error); return; }
      setRoutines((prev) => [data!, ...prev]);
      setIsFormOpen(false);
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Editar rutina ───────────────────────────────────────────
  function openEdit(routine: Routine) {
    setEditingRoutine(routine);
    setSubmitError(undefined);
    setIsFormOpen(true);
  }

  async function handleUpdate(payload: CreateRoutinePayload) {
    if (!editingRoutine) return;
    setIsSubmitting(true);
    setSubmitError(undefined);
    try {
      const { data, error } = await apiFetch<Routine>(`/api/routines/${editingRoutine.id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
      if (error) { setSubmitError(error); return; }
      setRoutines((prev) => prev.map((r) => (r.id === data!.id ? data! : r)));
      setIsFormOpen(false);
      setEditingRoutine(null);
    } finally {
      setIsSubmitting(false);
    }
  }

  // ── Eliminar rutina ─────────────────────────────────────────
  async function handleDelete() {
    if (!deletingRoutine) return;
    setIsDeleting(true);
    try {
      const { error } = await apiFetch(`/api/routines/${deletingRoutine.id}`, {
        method: 'DELETE',
      });
      if (!error) {
        setRoutines((prev) => prev.filter((r) => r.id !== deletingRoutine.id));
      }
    } finally {
      setIsDeleting(false);
      setDeletingRoutine(null);
    }
  }

  // ── Render ──────────────────────────────────────────────────
  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg-base)]">

      {/* ── Sidebar ─────────────────────────────────────────── */}
      <Sidebar
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        totalCount={routines.length}
        countByGroup={countByGroup}
      />

      {/* ── Main area ───────────────────────────────────────── */}
      <main className="flex flex-col flex-1 min-w-0 overflow-hidden">

        {/* Header */}
        <header className="flex items-center justify-between gap-4 px-8 py-5 border-b border-[var(--border)] shrink-0">
          <div>
            <h1 className="font-display font-800 text-xl text-[var(--text-primary)] tracking-tight">
              {activeFilter ? activeFilter : 'Mis Rutinas'}
            </h1>
            <p className="text-xs text-[var(--text-muted)] mt-0.5">
              {filteredRoutines.length === 0
                ? 'Sin rutinas'
                : `${filteredRoutines.length} rutina${filteredRoutines.length !== 1 ? 's' : ''}`}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {/* Búsqueda */}
            <div className="relative">
              <IconSearch
                size={14}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)]"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar rutinas..."
                className="input-base pl-8 w-52 h-9 text-sm"
              />
            </div>

            {/* Botón nueva rutina */}
            <button
              onClick={openCreate}
              className="flex items-center gap-2 px-4 h-9 rounded-lg bg-[var(--lime)] text-[#0a0a0f]
                font-600 text-sm hover:brightness-110 active:scale-95 transition-all shrink-0"
            >
              <IconPlus size={15} />
              <span>Nueva rutina</span>
            </button>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto px-8 py-6">

          {/* Estado de carga */}
          {isLoading && (
            <div className="flex flex-col items-center justify-center h-64 gap-3 text-[var(--text-muted)]">
              <IconLoader size={24} />
              <p className="text-sm">Cargando rutinas...</p>
            </div>
          )}

          {/* Error de carga */}
          {!isLoading && fetchError && (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
              <p className="text-sm text-red-400">{fetchError}</p>
              <button
                onClick={fetchRoutines}
                className="text-sm text-[var(--lime)] hover:underline"
              >
                Reintentar
              </button>
            </div>
          )}

          {/* Estado vacío */}
          {!isLoading && !fetchError && filteredRoutines.length === 0 && (
            <div className="flex flex-col items-center justify-center h-64 gap-4 text-center">
              <div className="flex items-center justify-center w-16 h-16 rounded-2xl bg-[var(--lime-dim)] border border-[var(--border-accent)]">
                <IconDumbbell size={28} className="text-[var(--lime)]" />
              </div>
              <div>
                <p className="font-display font-700 text-base text-[var(--text-primary)]">
                  {searchQuery || activeFilter ? 'Sin resultados' : 'Aún no tienes rutinas'}
                </p>
                <p className="text-sm text-[var(--text-muted)] mt-1">
                  {searchQuery || activeFilter
                    ? 'Prueba con otro filtro o búsqueda.'
                    : 'Crea tu primera rutina para empezar.'}
                </p>
              </div>
              {!searchQuery && !activeFilter && (
                <button
                  onClick={openCreate}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--lime)] text-[#0a0a0f]
                    font-600 text-sm hover:brightness-110 transition-all"
                >
                  <IconPlus size={15} />
                  Crear primera rutina
                </button>
              )}
            </div>
          )}

          {/* Grid de tarjetas */}
          {!isLoading && !fetchError && filteredRoutines.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {filteredRoutines.map((routine) => (
                <RoutineCard
                  key={routine.id}
                  routine={routine}
                  onEdit={openEdit}
                  onDelete={setDeletingRoutine}
                />
              ))}
            </div>
          )}
        </div>
      </main>

      {/* ── Modal: Crear / Editar ────────────────────────────── */}
      <Modal
        title={editingRoutine ? 'Editar rutina' : 'Nueva rutina'}
        isOpen={isFormOpen}
        onClose={() => { setIsFormOpen(false); setEditingRoutine(null); }}
      >
        <RoutineForm
          routine={editingRoutine ?? undefined}
          onSubmit={editingRoutine ? handleUpdate : handleCreate}
          onCancel={() => { setIsFormOpen(false); setEditingRoutine(null); }}
          isSubmitting={isSubmitting}
          serverError={submitError}
        />
      </Modal>

      {/* ── Modal: Confirmación borrado ──────────────────────── */}
      <Modal
        title="Eliminar rutina"
        isOpen={Boolean(deletingRoutine)}
        onClose={() => setDeletingRoutine(null)}
        maxWidth="max-w-sm"
      >
        <DeleteConfirm
          routine={deletingRoutine}
          onConfirm={handleDelete}
          onCancel={() => setDeletingRoutine(null)}
          isDeleting={isDeleting}
        />
      </Modal>
    </div>
  );
}
