import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useGameStore } from '../store/useGameStore';
import { Button } from '../components/UI/Button';
import { CircularProgress } from '../components/UI/CircularProgress';
import { postCalculateResult, saveSession } from '../api';
import { SpeechBubble } from '../components/UI/SpeechBubble';
import './Results.scss';

interface ResultData {
  score: number;
  status: string;
  color: string;
  promocode: string | null;
}

interface ResultConfig {
  title: string;
  description: string;
  robotImage: string;
  robotText: string;
}

const getResultConfig = (score: number): ResultConfig => {
  if (score >= 85) {
    return {
      title: 'Отличный результат!',
      description:
        'Ты отлично разбираешься в цифровой безопасности и можешь быть примером для других!',
      robotImage: '/images/robot/robot-delight.png',
      robotText:
        'Супер! Ты уверенно чувствуешь себя в цифровом мире и вдохновляешь других!',
    };
  }
  if (score >= 60) {
    return {
      title: 'Хороший результат!',
      description:
        'Ты уверенно разбираешься в цифровой безопасности и умеешь принимать правильные решения.',
      robotImage: '/images/robot/robot-glad.png',
      robotText:
        'Отличная работа! Ты на верном пути к безопасной цифровой жизни!',
    };
  }
  if (score >= 40) {
    return {
      title: 'Удовлетворительный результат',
      description:
        'У тебя есть базовые знания, но есть важные зоны, в которых стоит быть внимательнее.',
      robotImage: '/images/robot/robot-pensive.png',
      robotText:
        'Хорошее начало! Немного больше внимания — и ты сможешь защитить себя ещё лучше!',
    };
  }
  return {
    title: 'Пока небезопасно!',
    description:
      'Ты часто допускаешь ошибки в цифровой среде. Но это можно исправить — давай разберёмся вместе!',
    robotImage: '/images/robot/robot-upset.png',
    robotText:
      'Ошибки — это нормально! Главное — учиться и становиться увереннее!',
  };
};

export const Results: React.FC = () => {
  const { answers, sessionId, startedAt, role } = useGameStore();
  const [result, setResult] = useState<ResultData | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    postCalculateResult(answers).then((res) => {
      setResult(res.data);

      if (res.data.promocode) {
        sessionStorage.setItem('promocode', res.data.promocode);
      }
      sessionStorage.setItem('score', String(res.data.score));

      const answersArray = Object.values(answers).map((a) => ({
        questionId: a.questionId,
        answerId: a.answerId,
      }));

      saveSession({
        sessionId,
        role: role || 'study',
        startedAt,
        score: res.data.score,
        answers: answersArray,
      }).catch((err) =>
        console.error('Не удалось сохранить сессию:', err)
      );
    });
  }, [answers]);

  if (!result) return <div className="loader">Подсчет результатов...</div>;

  const config = getResultConfig(result.score);

  return (
    <div
      className="results"
      style={{ '--result-color': result.color } as React.CSSProperties}
    >
      <motion.h1
        className="results__title"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        Твой индекс цифровой безопасности
      </motion.h1>

      <motion.div
        className="results__circle"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' as const }}
      >
        <CircularProgress
          value={result.score}
          color={result.color}
          size={200}
          strokeWidth={12}
        />
      </motion.div>

      <motion.h2
        className="results__status"
        style={{ color: result.color }}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.5 }}
      >
        {config.title}
      </motion.h2>

      <motion.p
        className="results__description"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        {config.description}
      </motion.p>

      <motion.div
        className="results__robot-block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <img
          src={config.robotImage}
          alt="Робот"
          className="results__robot-image"
        />
        <SpeechBubble color={result.color}>
          {config.robotText}
        </SpeechBubble>
      </motion.div>

      <motion.p
        className="results__exhibition"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        Лучше прокачать свои навыки вы можете на выставке Музея криптографии
        «Ключ к доверию. Безопасность в эпоху высоких технологий»
      </motion.p>

      <motion.div
        className="results__footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <Button variant="primary" onClick={() => navigate('/profile')}>
          Продолжить →
        </Button>
      </motion.div>
    </div>
  );
};