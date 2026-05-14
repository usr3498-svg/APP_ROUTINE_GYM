/**
 * lib/db.ts
 * ─────────────────────────────────────────────────────────────
 * Conexión a SQLite usando el módulo nativo `node:sqlite`
 * disponible en Node.js 22+. No requiere dependencias externas
 * ni compilación de módulos nativos.
 *
 * El fichero `gym.db` se crea automáticamente en la raíz del
 * proyecto la primera vez que se inicia la aplicación.
 * ─────────────────────────────────────────────────────────────
 */

import { DatabaseSync } from 'node:sqlite';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'gym.db');

// Singleton para evitar múltiples conexiones en hot-reload
declare global {
  // eslint-disable-next-line no-var
  var __db: DatabaseSync | undefined;
}

function createConnection(): DatabaseSync {
  const db = new DatabaseSync(DB_PATH);
  db.exec(`PRAGMA journal_mode = WAL`);
  db.exec(`PRAGMA foreign_keys = ON`);
  return db;
}

function initSchema(db: DatabaseSync): void {
  db.exec(/* sql */ `
    CREATE TABLE IF NOT EXISTS routines (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      title        TEXT    NOT NULL CHECK(length(trim(title)) > 0),
      description  TEXT    NOT NULL DEFAULT '',
      muscle_group TEXT    NOT NULL,
      created_at   TEXT    NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%SZ', 'now'))
    );
  `);
}

/** Devuelve la instancia singleton de la base de datos */
export function getDb(): DatabaseSync {
  if (!global.__db) {
    global.__db = createConnection();
    initSchema(global.__db);
    if (process.env.NODE_ENV === 'development') {
      console.log('[DB] Conexión SQLite inicializada →', DB_PATH);
    }
  }
  return global.__db;
}
