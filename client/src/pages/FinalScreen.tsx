import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { useGameStore } from '../store/useGameStore';
import './FinalScreen.scss';

interface FinalConfig {
  title: string;
  color: string;
  robotImage: string;
}

const getFinalConfig = (score: number): FinalConfig => {
  if (score >= 85) {
    return {
      title: 'Отличный результат!',
      color: '#00FF00',
      robotImage: '/images/robot/robot-trophy.png',
    };
  }
  if (score >= 60) {
    return {
      title: 'Хороший результат!',
      color: '#00D1FF',
      robotImage: '/images/robot/robot-positive.png',
    };
  }
  if (score >= 40) {
    return {
      title: 'Средний результат!',
      color: '#FFA500',
      robotImage: '/images/robot/robot-analyzing.png',
    };
  }
  return {
    title: 'Низкий результат!',
    color: '#FF0000',
    robotImage: '/images/robot/robot-negative.png',
  };
};

const DEFAULT_PROMOCODE = 'SAFE 2026';

export const FinalScreen: React.FC = () => {
  const navigate = useNavigate();
  const { resetGame } = useGameStore();

  const [promocode, setPromocode] = useState<string>('');
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState(false);
  const [config, setConfig] = useState<FinalConfig>(getFinalConfig(0));

  useEffect(() => {
    const savedScore = sessionStorage.getItem('score');
    const savedCode = sessionStorage.getItem('promocode');

    if (savedScore) {
      const num = parseInt(savedScore, 10);
      setScore(num);
      setConfig(getFinalConfig(num));
      setIsCompleted(true);

      if (savedCode && savedCode.trim().length > 0) {
        setPromocode(savedCode);
      } else {
        setPromocode(DEFAULT_PROMOCODE);
      }
    }
  }, []);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(promocode);
    } catch {
      // fallback
    }
  };

  const shareText = `Мой индекс цифровой безопасности: ${score} из 100! Проверь свой:`;
  const shareUrl = window.location.origin;

  const handleShare = (network: 'tg' | 'vk' | 'wa') => {
    const encodedText = encodeURIComponent(shareText);
    const encodedUrl = encodeURIComponent(shareUrl);
    let link = '';

    if (network === 'tg') {
      link = `https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`;
    } else if (network === 'vk') {
      link = `https://vk.com/share.php?url=${encodedUrl}&title=${encodedText}`;
    } else if (network === 'wa') {
      link = `https://wa.me/?text=${encodedText}%20${encodedUrl}`;
    }

    window.open(link, '_blank', 'noopener,noreferrer');
  };

  const handleRestart = () => {
    resetGame();
    sessionStorage.removeItem('promocode');
    sessionStorage.removeItem('score');
    navigate('/');
  };

  // ============================================================
  // Сценарий 1: игра не пройдена — показываем заглушку
  // ============================================================
  if (!isCompleted) {
    return (
      <div className="final-screen final-screen--locked">
        <motion.div
          className="final-screen__locked-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="/images/robot/robot-help.png"
            alt="Робот"
            className="final-screen__locked-robot"
          />
          <h1 className="final-screen__locked-title">
            Промокод пока недоступен
          </h1>
          <p className="final-screen__locked-text">
            Пройди игру до конца, чтобы получить промокод на выставку Музея
            криптографии «Ключ к доверию. Безопасность в эпоху высоких
            технологий»
          </p>
          <Button variant="primary" onClick={() => navigate('/')}>
            Начать игру
          </Button>
        </motion.div>
      </div>
    );
  }

  // ============================================================
  // Сценарий 2: игра пройдена — полный экран с промокодом
  // ============================================================
  return (
    <div className="final-screen">
      <motion.header
        className="final-screen__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1
          className="final-screen__title"
          style={{ color: config.color }}
        >
          {config.title}
        </h1>
        <p className="final-screen__subtitle">
          Теперь ты знаешь больше о цифровой безопасности и можешь применять
          эти знания в жизни
        </p>
      </motion.header>

      <motion.div
        className="final-screen__robot"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.5, ease: 'easeOut' as const }}
      >
        <img src={config.robotImage} alt={config.title} />
      </motion.div>

      <motion.div
        className="final-screen__result"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.5 }}
        style={{ borderColor: config.color }}
      >
        <span className="final-screen__result-label">Твой результат</span>
        <span className="final-screen__result-score">
          <span
            className="final-screen__result-value"
            style={{ color: config.color }}
          >
            {score}
          </span>
          <span className="final-screen__result-connector">из</span>
          <span
            className="final-screen__result-value"
            style={{ color: config.color }}
          >
            100
          </span>
        </span>
      </motion.div>

      <motion.div
        className="final-screen__promo"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.5 }}
      >
        <div className="final-screen__promo-header">
          <img
            src="/images/ui/icon-ticket.svg"
            alt=""
            className="final-screen__promo-icon"
          />
          <span className="final-screen__promo-label">
            Твой промокод на выставку Музея криптографии
          </span>
        </div>
        <p className="final-screen__promo-text">
          «Ключ к доверию. Безопасность в эпоху высоких технологий»
        </p>
        <div className="final-screen__promo-code">
          <span>{promocode}</span>
          <button
            className="final-screen__copy-btn"
            onClick={handleCopy}
            aria-label="Скопировать промокод"
          >
            <img
              src="/images/ui/icon-copy.svg"
              alt=""
              className="final-screen__copy-icon"
            />
          </button>
        </div>
      </motion.div>

      <motion.div
        className="final-screen__share"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <p className="final-screen__share-text">
          Поделись своим результатом в соцсетях — пусть друзья тоже проверят
          свои знания!
        </p>
        <div className="final-screen__socials">
          <button
            className="final-screen__social final-screen__social--tg"
            onClick={() => handleShare('tg')}
            aria-label="Поделиться в Telegram"
          >
            <img src="/images/ui/icon-tg.svg" alt="Telegram" />
          </button>
          <button
            className="final-screen__social final-screen__social--vk"
            onClick={() => handleShare('vk')}
            aria-label="Поделиться в VK"
          >
            <img src="/images/ui/icon-vk.svg" alt="VK" />
          </button>
          <button
            className="final-screen__social final-screen__social--wa"
            onClick={() => handleShare('wa')}
            aria-label="Поделиться в WhatsApp"
          >
            <img src="/images/ui/icon-wa.svg" alt="WhatsApp" />
          </button>
        </div>
      </motion.div>

      <motion.div
        className="final-screen__footer"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
      >
        <Button variant="primary" onClick={handleRestart}>
          Пройти игру заново
        </Button>
      </motion.div>
    </div>
  );
};