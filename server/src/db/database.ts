import Database from 'better-sqlite3';
import path from 'path';
import fs from 'fs';

// ===== Создаём папку для БД, если её нет =====
const DB_PATH =
  process.env.DB_PATH || path.join(__dirname, '../../data/stats.db');
const DB_DIR = path.dirname(DB_PATH);

if (!fs.existsSync(DB_DIR)) {
  fs.mkdirSync(DB_DIR, { recursive: true });
  console.log(`[db] Создана папка для БД: ${DB_DIR}`);
}

// ===== Открываем соединение =====
export const db = new Database(DB_PATH);

// Включаем WAL для лучшей производительности при параллельных запросах
db.pragma('journal_mode = WAL');

// ===== Инициализация схемы =====
db.exec(`
  CREATE TABLE IF NOT EXISTS sessions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    session_id TEXT NOT NULL,
    role TEXT NOT NULL,
    started_at DATETIME NOT NULL,
    finished_at DATETIME NOT NULL,
    score INTEGER NOT NULL,
    answers TEXT NOT NULL,
    ip_hash TEXT
  );

  CREATE INDEX IF NOT EXISTS idx_sessions_finished_at ON sessions(finished_at);
  CREATE INDEX IF NOT EXISTS idx_sessions_role ON sessions(role);
`);

export interface SessionRecord {
  session_id: string;
  role: 'study' | 'work';
  started_at: string;
  finished_at: string;
  score: number;
  answers: string;
  ip_hash?: string;
}

export const insertSession = (record: SessionRecord): number => {
  const stmt = db.prepare(`
    INSERT INTO sessions (session_id, role, started_at, finished_at, score, answers, ip_hash)
    VALUES (@session_id, @role, @started_at, @finished_at, @score, @answers, @ip_hash)
  `);
  const info = stmt.run(record);
  return info.lastInsertRowid as number;
};

export const getStats = () => {
  const total = db
    .prepare('SELECT COUNT(*) as count FROM sessions')
    .get() as { count: number };

  const byRole = db
    .prepare('SELECT role, COUNT(*) as count FROM sessions GROUP BY role')
    .all() as Array<{ role: string; count: number }>;

  const byDate = db
    .prepare(
      `SELECT DATE(finished_at) as date, COUNT(*) as count
       FROM sessions
       GROUP BY DATE(finished_at)
       ORDER BY date DESC
       LIMIT 30`
    )
    .all() as Array<{ date: string; count: number }>;

  const avgScore = db
    .prepare('SELECT AVG(score) as avg FROM sessions')
    .get() as { avg: number | null };

  const scoreDistribution = db
    .prepare(
      `SELECT
        SUM(CASE WHEN score >= 85 THEN 1 ELSE 0 END) as excellent,
        SUM(CASE WHEN score >= 60 AND score < 85 THEN 1 ELSE 0 END) as good,
        SUM(CASE WHEN score >= 40 AND score < 60 THEN 1 ELSE 0 END) as satisfactory,
        SUM(CASE WHEN score < 40 THEN 1 ELSE 0 END) as poor
       FROM sessions`
    )
    .get() as {
      excellent: number;
      good: number;
      satisfactory: number;
      poor: number;
    };

  return {
    total: total.count,
    byRole,
    byDate,
    avgScore: avgScore.avg ?? 0,
    scoreDistribution,
  };
};

export const getFrequentErrors = () => {
  const rows = db.prepare('SELECT answers FROM sessions').all() as Array<{
    answers: string;
  }>;

  const counter: Record<string, number> = {};

  rows.forEach((row) => {
    try {
      const answers = JSON.parse(row.answers) as Array<{
        questionId: number;
        answerId: string;
        status: string;
      }>;
      answers.forEach((a) => {
        if (a.status === 'incorrect') {
          const key = `${a.questionId}:${a.answerId}`;
          counter[key] = (counter[key] || 0) + 1;
        }
      });
    } catch {
      // пропускаем битые записи
    }
  });

  return Object.entries(counter)
    .map(([key, count]) => {
      const [questionId, answerId] = key.split(':');
      return { questionId: Number(questionId), answerId, count };
    })
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);
};

export const getRecentSessions = (limit = 50) => {
  return db
    .prepare(
      `SELECT id, session_id, role, started_at, finished_at, score
       FROM sessions
       ORDER BY finished_at DESC
       LIMIT ?`
    )
    .all(limit);
};