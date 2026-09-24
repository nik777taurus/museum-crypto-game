import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { useGameStore } from '../store/useGameStore';
import './LevelMap.scss';

interface LevelItem {
  id: number;
  title: string;
  image: string;
}

const levels: LevelItem[] = [
  { id: 1, title: 'Уровень 1', image: '/images/levels/level-1.png' },
  { id: 2, title: 'Уровень 2', image: '/images/levels/level-2.png' },
  { id: 3, title: 'Уровень 3', image: '/images/levels/level-3.png' },
  { id: 4, title: 'Уровень 4', image: '/images/levels/level-4.png' },
  { id: 5, title: 'Уровень 5', image: '/images/levels/level-5.png' },
  { id: 6, title: 'Уровень 6', image: '/images/levels/level-6.png' },
  { id: 7, title: 'Уровень 7', image: '/images/levels/level-7.png' },
  { id: 8, title: 'Уровень 8', image: '/images/levels/level-8.png' },
  { id: 9, title: 'Уровень 9', image: '/images/levels/level-9.png' },
  { id: 10, title: 'Уровень 10', image: '/images/levels/level-10.png' },
];

const tileVariants: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      delay: i * 0.04,
      duration: 0.3,
      ease: 'easeOut' as const,
    },
  }),
};

export const LevelMap: React.FC = () => {
  const navigate = useNavigate();
  const { currentLevel, answers, role } = useGameStore();

  useEffect(() => {
    if (!role) navigate('/role');
  }, [role, navigate]);

  const hasProgress = Object.keys(answers).length > 0;

  const isCompleted = (levelId: number): boolean =>
    answers[levelId] !== undefined;

  const isCurrent = (levelId: number): boolean =>
    levelId === currentLevel && !isCompleted(levelId);

  const isLocked = (levelId: number): boolean =>
    levelId !== currentLevel && !isCompleted(levelId);

  const handleLevelClick = (levelId: number) => {
    if (levelId === currentLevel && !isCompleted(levelId)) {
      navigate(`/level/${levelId}`);
    }
  };

  const handleStart = () => {
    navigate(`/level/${currentLevel}`);
  };

  return (
    <div className="level-map">
      <header className="level-map__header">
        <h1 className="level-map__title">Уровни</h1>
        {role && (
          <p className="level-map__role">
            Ветка: {role === 'study' ? 'Учусь' : 'Работаю'}
          </p>
        )}
      </header>

      <div className="level-map__grid">
        {levels.map((level, index) => {
          const completed = isCompleted(level.id);
          const current = isCurrent(level.id);
          const locked = isLocked(level.id);

          return (
            <motion.div
              key={level.id}
              custom={index}
              variants={tileVariants}
              initial="hidden"
              animate="visible"
              whileTap={current ? { scale: 0.94 } : undefined}
              className={`level-map__item ${completed ? 'level-map__item--completed' : ''
                } ${current ? 'level-map__item--current' : ''} ${locked ? 'level-map__item--locked' : ''
                }`}
              onClick={() => handleLevelClick(level.id)}
            >
              <div className="level-map__image-wrapper">
                <img
                  src={level.image}
                  alt={level.title}
                  className="level-map__image"
                />
                {completed && <div className="level-map__check">✓</div>}
                {locked && <div className="level-map__lock">🔒</div>}
              </div>
              <span className="level-map__label">{level.title}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="level-map__footer">
        <Button variant="primary" onClick={handleStart}>
          {hasProgress ? 'Продолжить' : 'Начать путь'}
        </Button>
        <Button variant="outline" onClick={() => navigate('/role')}>
          ← Назад
        </Button>
      </div>
    </div>
  );
};