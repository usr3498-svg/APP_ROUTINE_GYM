/**
 * app/api/routines/route.ts
 * GET  → Lista todas las rutinas
 * POST → Crea una nueva rutina
 */

import { NextRequest, NextResponse } from 'next/server';
import { getDb } from '@/lib/db';
import { validateCreate } from '@/lib/validations';
import { Routine, CreateRoutinePayload } from '@/lib/types';

export async function GET(request: NextRequest) {
  try {
    const db = getDb();
    const { searchParams } = new URL(request.url);
    const search      = searchParams.get('search')?.trim() ?? '';
    const muscleGroup = searchParams.get('muscle_group')?.trim() ?? '';

    const conditions: string[] = [];
    const params: string[] = [];

    if (search) {
      conditions.push(`(title LIKE ? OR description LIKE ?)`);
      params.push(`%${search}%`, `%${search}%`);
    }
    if (muscleGroup) {
      conditions.push(`muscle_group = ?`);
      params.push(muscleGroup);
    }

    const where = conditions.length > 0 ? ` WHERE ${conditions.join(' AND ')}` : '';
    const query = `SELECT * FROM routines${where} ORDER BY created_at DESC`;

    const stmt = db.prepare(query);
    const routines = (params.length > 0 ? stmt.all(...params) : stmt.all()) as unknown as Routine[];

    return NextResponse.json({ data: routines }, { status: 200 });
  } catch (error) {
    console.error('[GET /api/routines]', error);
    return NextResponse.json({ error: 'Error interno al obtener las rutinas.' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { valid, errors } = validateCreate(body);
    if (!valid) return NextResponse.json({ error: errors.join(' ') }, { status: 400 });

    const { title, description = '', muscle_group } = body as CreateRoutinePayload;
    const db = getDb();

    const result = db.prepare(
      `INSERT INTO routines (title, description, muscle_group) VALUES (?, ?, ?)`
    ).run(title.trim(), description.trim(), muscle_group);

    const created = db.prepare(`SELECT * FROM routines WHERE id = ?`)
      .get(result.lastInsertRowid) as unknown as Routine;

    return NextResponse.json({ data: created, message: 'Rutina creada con éxito.' }, { status: 201 });
  } catch (error) {
    console.error('[POST /api/routines]', error);
    return NextResponse.json({ error: 'Error interno al crear la rutina.' }, { status: 500 });
  }
}
