import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/UI/Button';
import './StartScreen.scss';

export const StartScreen: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="start-screen">
      <motion.header
        className="start-screen__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <img
          src="/images/logos/museum-iks-logo.svg"
          alt="Музей криптографии | ИКС"
          className="start-screen__logo"
        />
        <img
          src="/images/logos/bastion-logo.svg"
          alt="Бастион"
          className="start-screen__logo start-screen__logo--bastion"
        />
      </motion.header>

      <div className="start-screen__content">
        <motion.h1
          className="start-screen__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          ИНТЕРАКТИВНАЯ ИГРА
        </motion.h1>
        <motion.h2
          className="start-screen__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          МАРШРУТ ЦИФРОВОГО ДНЯ
        </motion.h2>
        <motion.p
          className="start-screen__desc"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          Посвящена выставке
          <br />
          <strong>КЛЮЧ К ДОВЕРИЮ</strong>
        </motion.p>

        <motion.div
          className="start-screen__robot"
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.6, duration: 0.6, ease: 'easeOut' }}
        >
          <motion.img
            src="/images/robot/robot-start.png"
            alt="Робот"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>

      <motion.div
        className="start-screen__footer"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <Button variant="primary" onClick={() => navigate('/role')}>
          Начать игру
        </Button>
        <Button variant="outline" onClick={() => navigate('/rules')}>
          Как играть
        </Button>
      </motion.div>
    </div>
  );
};