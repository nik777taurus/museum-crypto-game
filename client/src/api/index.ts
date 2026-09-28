import axios from 'axios';
import type { AnswerRecord } from '../store/useGameStore';

export type Role = 'study' | 'work';

export const api = axios.create({
  baseURL: '/api',
});

export const fetchQuestionByLevel = (level: number, role: Role) =>
  api.get(`/questions/${level}`, { params: { role } });

export const postCheckAnswer = (questionId: number, answerId: string) =>
  api.post('/check-answer', { questionId, answerId });

const answersToPayload = (answers: Record<number, AnswerRecord>) =>
  Object.values(answers).map((rec) => ({
    questionId: rec.questionId,
    answerId: rec.answerId,
  }));

export const postCalculateResult = (answers: Record<number, AnswerRecord>) =>
  api.post('/calculate-result', { answers: answersToPayload(answers) });

export const postProfile = (answers: Record<number, AnswerRecord>) =>
  api.post('/profile', { answers: answersToPayload(answers) });

// ===== Статистика =====
export interface SaveSessionPayload {
  sessionId: string;
  role: Role;
  startedAt: string;
  score: number;
  answers: Array<{ questionId: number; answerId: string }>;
}

export const saveSession = (payload: SaveSessionPayload) =>
  api.post('/sessions', payload);

export const fetchStats = () => api.get('/stats');