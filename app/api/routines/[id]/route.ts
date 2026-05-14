/**
 * app/api/routines/[id]/route.ts
 * GET · PUT · DELETE por ID
 */

import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { validateUpdate } from '@/lib/validations';
import { Routine, UpdateRoutinePayload } from '@/lib/types';

interface Params { params: { id: string } }

function parseId(id: string): number | null {
  const n = parseInt(id, 10);
  return isNaN(n) || n <= 0 ? null : n;
}

export async function GET(_req: NextRequest, { params }: Params) {
  const id = parseId(params.id);
  if (!id) return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  try {
    const routine = getDb()
      .prepare(`SELECT * FROM routines WHERE id = ?`)
      .get(id) as unknown as Routine | undefined;
    if (!routine) return NextResponse.json({ error: 'Rutina no encontrada.' }, { status: 404 });
    return NextResponse.json({ data: routine });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Error interno.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest, { params }: Params) {
  const id = parseId(params.id);
  if (!id) return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  try {
    const body = await request.json();
    const { valid, errors } = validateUpdate(body);
    if (!valid) return NextResponse.json({ error: errors.join(' ') }, { status: 400 });

    const db = getDb();
    if (!db.prepare(`SELECT id FROM routines WHERE id = ?`).get(id))
      return NextResponse.json({ error: 'Rutina no encontrada.' }, { status: 404 });

    const { title, description, muscle_group } = body as UpdateRoutinePayload;
    const setParts: string[] = [];
    if (title !== undefined)        setParts.push(`title = '${(title as string).trim().replace(/'/g, "''")}'`);
    if (description !== undefined)  setParts.push(`description = '${(description as string).trim().replace(/'/g, "''")}'`);
    if (muscle_group !== undefined) setParts.push(`muscle_group = '${(muscle_group as string).replace(/'/g, "''")}'`);

    if (setParts.length === 0)
      return NextResponse.json({ error: 'Sin campos que actualizar.' }, { status: 400 });

    db.exec(`UPDATE routines SET ${setParts.join(', ')} WHERE id = ${id}`);
    const updated = db.prepare(`SELECT * FROM routines WHERE id = ?`).get(id) as unknown as Routine;

    return NextResponse.json({ data: updated, message: 'Rutina actualizada.' });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Error interno.' }, { status: 500 });
  }
}

export async function DELETE(_req: NextRequest, { params }: Params) {
  const id = parseId(params.id);
  if (!id) return NextResponse.json({ error: 'ID inválido.' }, { status: 400 });
  try {
    const db = getDb();
    if (!db.prepare(`SELECT id FROM routines WHERE id = ?`).get(id))
      return NextResponse.json({ error: 'Rutina no encontrada.' }, { status: 404 });
    db.prepare(`DELETE FROM routines WHERE id = ?`).run(id);
    return NextResponse.json({ message: 'Rutina eliminada.' });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: 'Error interno.' }, { status: 500 });
  }
}
