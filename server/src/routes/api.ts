import { Router } from 'express';
import {
  getQuestions,
  getQuestionByLevel,
  getQuestionById,
  checkAnswer,
  calculateResult,
  getProfile,
} from '../controllers/gameController';

const router = Router();

// Список вопросов (с фильтром по роли: ?role=study|work)
router.get('/questions', getQuestions);

// Вопрос по уровню (с фильтром по роли: /questions/6?role=study)
router.get('/questions/:level', getQuestionByLevel);

// Вопрос по id (внутренний)
router.get('/question-by-id/:id', getQuestionById);

// Проверка ответа
router.post('/check-answer', checkAnswer);

// Подсчёт результата
router.post('/calculate-result', calculateResult);

// Профиль
router.post('/profile', getProfile);

export default router;