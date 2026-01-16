import * as SQLite from 'expo-sqlite';
import { AppEvent } from '../domain/types';

let db: SQLite.SQLiteDatabase | null = null;

export const getDB = () => {
  if (!db) {
    db = SQLite.openDatabaseSync('events.db');
  }
  return db;
};

export const initDB = () => {
  const db = getDB();
  db.execSync(`
    CREATE TABLE IF NOT EXISTS events (
      id TEXT PRIMARY KEY NOT NULL,
      type TEXT NOT NULL,
      amount REAL,
      note TEXT,
      createdAt TEXT NOT NULL,
      status TEXT NOT NULL
    );
  `);
};

export const saveEventLocal = (event: AppEvent) => {
  const db = getDB();
  db.runSync(
    `INSERT INTO events (id, type, amount, note, createdAt, status)
     VALUES (?, ?, ?, ?, ?, ?)`,
    [
      event.id,
      event.type,
      event.amount ?? 0,
      event.note,
      event.createdAt,
      event.status
    ]
  );
};

export const getAllEvents = (): AppEvent[] => {
  const db = getDB();
  return db.getAllSync<AppEvent>(
    'SELECT * FROM events ORDER BY createdAt DESC'
  );
};

export const updateEventStatus = (id: string, status: string) => {
  const db = getDB();
  db.runSync(
    'UPDATE events SET status = ? WHERE id = ?',
    [status, id]
  );
};
