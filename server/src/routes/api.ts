import { Router } from 'express';
import {
  getQuestions,
  getQuestionByLevel,
  getQuestionById,
  checkAnswer,
  calculateResult,
  getProfile,
} from '../controllers/gameController';
import { saveSession, getStatistics } from '../controllers/statsController';

const router = Router();

// ===== Игровые =====
router.get('/questions', getQuestions);
router.get('/questions/:level', getQuestionByLevel);
router.get('/question-by-id/:id', getQuestionById);
router.post('/check-answer', checkAnswer);
router.post('/calculate-result', calculateResult);
router.post('/profile', getProfile);

// ===== Статистика =====
router.post('/sessions', saveSession);
router.get('/stats', getStatistics);

export default router;