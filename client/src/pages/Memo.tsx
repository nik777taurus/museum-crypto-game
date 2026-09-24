import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { downloadMemoPdf, MemoItem } from '../utils/downloadMemoPdf';
import './Memo.scss';

const memoData: MemoItem[] = [
  {
    title: 'Используй уникальные и сложные пароли',
    icon: '/images/ui/icon-lock.svg',
    description:
      'Пароль должен быть длинным и не содержать личных данных — Y7!rs@45dew',
  },
  {
    title: 'Включай двухфакторную аутентификацию',
    icon: '/images/ui/icon-shield.svg',
    description:
      'Включи 2-ой способ подтверждения входа. Пароль + код в приложении или SMS.',
  },
  {
    title: 'Не переходи по сомнительным ссылкам',
    icon: '/images/ui/icon-link.svg',
    description:
      'Вместо ссылки из сообщения открой сайт самостоятельно.',
  },
  {
    title: 'Проверяй настройки приватности',
    icon: '/images/ui/icon-settings.svg',
    description:
      'Скрой номер телефона и геолокацию от посторонних.',
  },
  {
    title: 'Ограничивай доступ приложений к своим данным',
    icon: '/images/ui/icon-user.svg',
    description:
      'Фонарику не нужен доступ к контактам и микрофону.',
  },
  {
    title: 'Регулярно обновляй устройства и приложения',
    icon: '/images/ui/icon-update.svg',
    description:
      'Включи автоматическое обновление системы и приложений.',
  },
];

export const Memo: React.FC = () => {
  const navigate = useNavigate();
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      await downloadMemoPdf(memoData);
    } catch (err) {
      console.error('Ошибка генерации PDF:', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="memo">
      <div className="memo__header">
        <div className="memo__header-text">
          <h1 className="memo__title">
            Твоя памятка по цифровой безопасности
          </h1>
          <p className="memo__subtitle">
            Сохрани, чтобы важное всегда было под рукой
          </p>
        </div>
        <img
          src="/images/robot/robot-protected.png"
          alt="Робот"
          className="memo__robot"
        />
      </div>

      <div className="memo__list">
        {memoData.map((item, index) => {
          const isOpen = openIndex === index;
          return (
            <div key={index} className="memo__item">
              <div
                className="memo__header-row"
                onClick={() => toggleAccordion(index)}
              >
                <img src={item.icon} alt="" className="memo__icon" />
                <span className="memo__text">{item.title}</span>
                <img
                  src="/images/ui/arrow.svg"
                  alt=""
                  className={`memo__arrow ${isOpen ? 'memo__arrow--open' : ''
                    }`}
                />
              </div>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: 'easeOut' as const }}
                    className="memo__content-wrapper"
                  >
                    <p className="memo__content-text">{item.description}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      <Button
        variant="outline"
        onClick={handleDownload}
        disabled={isDownloading}
      >
        {isDownloading ? 'Готовим PDF...' : 'Скачать памятку ↓'}
      </Button>

      <div className="memo__footer">
        <Button variant="outline" onClick={() => navigate('/profile')}>
          ← Назад
        </Button>
        <Button variant="primary" onClick={() => navigate('/checklist')}>
          Дальше →
        </Button>
      </div>
    </div>
  );
};