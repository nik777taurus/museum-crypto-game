import { Request, Response } from 'express';
import crypto from 'crypto';
import { questionsData } from '../data/questions';
import { insertSession, getStats, getFrequentErrors, getRecentSessions } from '../db/database';

const IP_SALT = process.env.IP_SALT || 'museum-crypto-2026';

const hashIp = (ip: string): string => {
  return crypto.createHash('sha256').update(ip + IP_SALT).digest('hex').slice(0, 16);
};

/**
 * POST /api/sessions
 * Сохраняет результат прохождения в БД.
 * Тело: { sessionId, role, startedAt, score, answers: [{ questionId, answerId }] }
 */
export const saveSession = (req: Request, res: Response) => {
  const { sessionId, role, startedAt, score, answers } = req.body;

  if (!sessionId || !role || !score === undefined || !Array.isArray(answers)) {
    return res.status(400).json({ error: 'Invalid request body' });
  }

  // Обогащаем ответы статусами (correct / partial / incorrect)
  const enrichedAnswers = answers.map((a: { questionId: number; answerId: string }) => {
    const question = questionsData.find((q) => q.id === a.questionId);
    const answer = question?.answers.find((ans) => ans.id === a.answerId);
    return {
      questionId: a.questionId,
      answerId: a.answerId,
      status: answer?.status || 'unknown',
    };
  });

  // Хеш IP — обезличенный идентификатор для оценки уникальности
  const rawIp = (req.headers['x-forwarded-for'] as string) || req.socket.remoteAddress || '';
  const ip = rawIp.split(',')[0].trim();

  try {
    const id = insertSession({
      session_id: sessionId,
      role,
      started_at: startedAt,
      finished_at: new Date().toISOString(),
      score,
      answers: JSON.stringify(enrichedAnswers),
      ip_hash: hashIp(ip),
    });
    res.json({ success: true, id });
  } catch (err) {
    console.error('Error saving session:', err);
    res.status(500).json({ error: 'Failed to save session' });
  }
};

/**
 * GET /api/stats
 * Сводная статистика для админки.
 */
export const getStatistics = (req: Request, res: Response) => {
  try {
    const stats = getStats();
    const errors = getFrequentErrors();
    const recent = getRecentSessions(50);

    res.json({
      total: stats.total,
      byRole: stats.byRole,
      byDate: stats.byDate,
      avgScore: Math.round(stats.avgScore),
      scoreDistribution: stats.scoreDistribution,
      frequentErrors: errors,
      recentSessions: recent,
    });
  } catch (err) {
    console.error('Error fetching stats:', err);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};