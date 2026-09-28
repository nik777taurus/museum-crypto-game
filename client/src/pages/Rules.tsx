import React, { useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { useGameStore } from '../store/useGameStore';
import './Rules.scss';

interface RuleCard {
  id: number;
  title: string;
  description: string;
  icon: string;
}

const ruleCards: RuleCard[] = [
  {
    id: 1,
    title: 'Читай ситуацию',
    description:
      'Это может быть сообщение, письмо, ссылка или необычная просьба',
    icon: '/images/ui/icon-questions.svg',
  },
  {
    id: 2,
    title: 'Выбирай ответ',
    description:
      'Выбери вариант, который кажется наиболее безопасным',
    icon: '/images/ui/icon-pointer.svg',
  },
  {
    id: 3,
    title: 'Получай баллы',
    description:
      'За каждый ответ ты получишь баллы. Максимум — 100.',
    icon: '/images/ui/icon-diagram.svg',
  },
  {
    id: 4,
    title: 'Узнай свой результат',
    description:
      'В конце ты увидишь свой индекс цифровой безопасности и персональные рекомендации',
    icon: '/images/ui/icon-shield-check.svg',
  },
];

export const Rules: React.FC = () => {
  const navigate = useNavigate();
  const { role } = useGameStore();
  const sliderRef = useRef<HTMLDivElement>(null);

  const handleStart = () => {
    if (!role) {
      navigate('/role');
    } else {
      navigate('/map');
    }
  };

  return (
    <div className="rules">
      <motion.header
        className="rules__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="rules__title">Как играть?</h1>
        <p className="rules__subtitle">
          Перед тобой 10 ситуаций из повседневной цифровой жизни. Твоя
          задача — выбрать наиболее безопасный вариант ответа.
        </p>
      </motion.header>

      <motion.div
        className="rules__slider"
        ref={sliderRef}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
      >
        {ruleCards.map((card, index) => (
          <motion.div
            key={card.id}
            className="rules__card"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
          >
            <div className="rules__card-number">{card.id}</div>
            <img
              src={card.icon}
              alt=""
              className="rules__card-icon"
            />
            <h3 className="rules__card-title">{card.title}</h3>
            <p className="rules__card-description">{card.description}</p>
          </motion.div>
        ))}
      </motion.div>

      <motion.div
        className="rules__bonus"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7, duration: 0.5 }}
      >
        <div className="rules__bonus-icon-wrapper">
          <img
            src="/images/ui/icon-present.svg"
            alt=""
            className="rules__bonus-icon"
          />
        </div>
        <div className="rules__bonus-text">
          <h3 className="rules__bonus-title">Тебя ждёт бонус!</h3>
          <p className="rules__bonus-description">
            После прохождения получишь чек-лист с советами и узнаешь больше о
            выставке Музея криптографии «Ключ к доверию. Безопасность в эпоху
            высоких технологий»
          </p>
        </div>
      </motion.div>

      <motion.div
        className="rules__robot-block"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.9, duration: 0.5 }}
      >
        <div className="rules__robot-bubble">
          <p className="rules__robot-text">
            Прокачай навыки и защищай себя в сети каждый день!
          </p>
        </div>
        <img
          src="/images/robot/robot-help.png"
          alt="Робот"
          className="rules__robot-image"
        />
      </motion.div>

      <motion.div
        className="rules__footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.5 }}
      >
        <Button variant="primary" onClick={handleStart}>
          Начать игру
        </Button>
      </motion.div>
    </div>
  );
};