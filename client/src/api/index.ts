import axios from 'axios';
import type { AnswerRecord } from '../store/useGameStore';

export type Role = 'study' | 'work';

export const api = axios.create({
  baseURL: 'http://localhost:5000/api',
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