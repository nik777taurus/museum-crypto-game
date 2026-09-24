import { Request, Response } from 'express';
import { questionsData, Role } from '../data/questions';

/**
 * Возвращает список вопросов, отфильтрованных по роли.
 * Если роль не передана, возвращает вопросы только с role: 'any'.
 */
export const getQuestions = (req: Request, res: Response) => {
  const role = req.query.role as Role | undefined;

  const filtered = questionsData.filter(
    (q) => q.role === 'any' || q.role === role
  );

  res.json(filtered);
};

/**
 * Возвращает конкретный вопрос по level и role.
 * URL: /questions/:level?role=study
 */
export const getQuestionByLevel = (req: Request, res: Response) => {
  const level = Number(req.params.level);
  const role = req.query.role as Role | undefined;

  const question = questionsData.find(
    (q) => q.level === level && (q.role === 'any' || q.role === role)
  );

  if (!question) {
    return res.status(404).json({ error: 'Question not found' });
  }

  res.json(question);
};

/**
 * Возвращает конкретный вопрос по id (для внутреннего использования).
 */
export const getQuestionById = (req: Request, res: Response) => {
  const question = questionsData.find((q) => q.id === Number(req.params.id));
  if (!question) return res.status(404).json({ error: 'Question not found' });
  res.json(question);
};

/**
 * Проверка ответа. questionId передаётся с клиента.
 */
export const checkAnswer = (req: Request, res: Response) => {
  const { questionId, answerId } = req.body;

  const question = questionsData.find((q) => q.id === questionId);
  if (!question) return res.status(404).json({ error: 'Question not found' });

  const answer = question.answers.find((a) => a.id === answerId);
  if (!answer) return res.status(400).json({ error: 'Answer not found' });

  res.json({
    score: answer.score,
    status: answer.status,
    feedback: answer.feedback,
    robotState:
      answer.status === 'correct'
        ? 'happy'
        : answer.status === 'partial'
          ? 'thinking'
          : 'sad',
  });
};

/**
 * Подсчёт итогового результата.
 * Считаем максимум по УНИКАЛЬНЫМ уровням × 10 баллов.
 */
export const calculateResult = (req: Request, res: Response) => {
  const { answers } = req.body;

  let totalScore = 0;
  answers.forEach((ans: any) => {
    const q = questionsData.find((q) => q.id === ans.questionId);
    const a = q?.answers.find((a) => a.id === ans.answerId);
    if (a) totalScore += a.score;
  });

  const passedLevels = new Set<number>();
  answers.forEach((ans: any) => {
    const q = questionsData.find((q) => q.id === ans.questionId);
    if (q) passedLevels.add(q.level);
  });

  const maxScore = passedLevels.size * 10;
  const percentage =
    maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  let status = '';
  let color = '';
  if (percentage >= 85) {
    status = 'Отличный результат';
    color = '#00FF00';
  } else if (percentage >= 60) {
    status = 'Хороший результат';
    color = '#00D1FF';
  } else if (percentage >= 40) {
    status = 'Удовлетворительный результат';
    color = '#FFA500';
  } else {
    status = 'Пока небезопасно!';
    color = '#FF0000';
  }

  // Промокод только для тех, кто прошёл больше 50%
  const promocode = percentage > 50 ? 'SAFE 2026' : null;

  res.json({ score: percentage, status, color, promocode });
};

/**
 * Формирование профиля: сильные стороны и зоны риска.
 * Учитывает ответы пользователя и объединяет дубликаты.
 */
export const getProfile = (req: Request, res: Response) => {
  const { answers } = req.body;

  const strengthsMap = new Map<
    string,
    { id: string; text: string; iconId: string }
  >();
  const risksMap = new Map<
    string,
    { id: string; text: string; iconId: string }
  >();

  answers.forEach((ans: any, index: number) => {
    const question = questionsData.find((q) => q.id === ans.questionId);
    const answer = question?.answers.find((a) => a.id === ans.answerId);
    if (!question || !answer) return;

    const iconId = question.iconId;

    if (answer.status === 'correct' && answer.strengthText) {
      strengthsMap.set(answer.strengthText, {
        id: `s${index}`,
        text: answer.strengthText,
        iconId,
      });
    } else if (answer.riskText) {
      risksMap.set(answer.riskText, {
        id: `r${index}`,
        text: answer.riskText,
        iconId,
      });
    }
  });

  res.json({
    strengths: Array.from(strengthsMap.values()),
    risks: Array.from(risksMap.values()),
  });
};