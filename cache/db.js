export const DB_NAME = "remio-app.db";

export const initDatabase = async (db) => {
  await db.execAsync(`
    PRAGMA journal_mode = WAL;  -- ← almost always good idea

    CREATE TABLE IF NOT EXISTS cuentas (
      id          TEXT PRIMARY KEY NOT NULL,   -- we'll use uuid string
      nombre      TEXT NOT NULL,
      fecha       TEXT NOT NULL                  -- ISO string 2026-01-19T...
    );

    CREATE TABLE IF NOT EXISTS invitados (
      id          TEXT PRIMARY KEY NOT NULL,
      id_cuenta   TEXT NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
      nombre      TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS productos (
      id          TEXT PRIMARY KEY NOT NULL,
      id_cuenta   TEXT NOT NULL REFERENCES cuentas(id) ON DELETE CASCADE,
      nombre      TEXT NOT NULL,
      precio      REAL NOT NULL DEFAULT 0
    );

    CREATE TABLE IF NOT EXISTS consumos (
      id          TEXT PRIMARY KEY NOT NULL,
      id_producto TEXT NOT NULL REFERENCES productos(id) ON DELETE CASCADE,
      id_invitado TEXT NOT NULL REFERENCES invitados(id) ON DELETE CASCADE,
      cantidad    INTEGER NOT NULL DEFAULT 0
    );

    CREATE INDEX IF NOT EXISTS idx_consumos_producto ON consumos(id_producto);
    CREATE INDEX IF NOT EXISTS idx_consumos_invitado ON consumos(id_invitado);
  `);
};