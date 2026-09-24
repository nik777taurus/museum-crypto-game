import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { ProgressBar } from '../components/UI/ProgressBar';
import { pluralize } from '../utils/pluralize';
import './Checklist.scss';

interface ChecklistItem {
  id: string;
  text: string;
}

const checklistData: ChecklistItem[] = [
  { id: 'c1', text: 'У меня уникальные пароли для разных сервисов' },
  { id: 'c2', text: 'Использую двухфакторную аутентификацию' },
  { id: 'c3', text: 'Проверяю отправителя писем и ссылок' },
  { id: 'c4', text: 'Настроил(а) приватность в соцсетях' },
  { id: 'c5', text: 'Регулярно обновляю устройства и приложения' },
  { id: 'c6', text: 'Использую антивирус' },
  { id: 'c7', text: 'Проверяю разрешения приложений' },
  { id: 'c8', text: 'Делаю резервные копии данных' },
];

const STORAGE_KEY = 'museum-crypto-checklist';

export const Checklist: React.FC = () => {
  const navigate = useNavigate();

  const [checked, setChecked] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checked));
    } catch {
    }
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const checkedCount = Object.values(checked).filter(Boolean).length;
  const remaining = checklistData.length - checkedCount;
  const remainingWord = pluralize(remaining, 'пункт', 'пункта', 'пунктов');

  return (
    <div className="checklist">
      <div className="checklist__header">
        <div className="checklist__header-text">
          <h1 className="checklist__title">Чек-лист цифровой безопасности</h1>
          <p className="checklist__subtitle">
            Отметь что уже сделаешь и используй как план на будущее
          </p>
        </div>
        <img
          src="/images/check-list/check-list.png"
          alt=""
          className="checklist__header-image"
        />
      </div>

      <div className="checklist__progress-block">
        <ProgressBar
          current={checkedCount}
          total={checklistData.length}
          variant="linear"
          labelPrefix="Твой прогресс"
        />

        <ul className="checklist__list">
          {checklistData.map((item) => {
            const isChecked = !!checked[item.id];
            return (
              <li
                key={item.id}
                className={`checklist__item ${isChecked ? 'checklist__item--checked' : ''
                  }`}
                onClick={() => toggle(item.id)}
              >
                <div className="checklist__checkbox">
                  {isChecked && <span className="checklist__checkmark">✓</span>}
                </div>
                <span className="checklist__text">{item.text}</span>
              </li>
            );
          })}
        </ul>
      </div>

      <motion.div
        className="checklist__hint"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        <img
          src="/images/robot/robot-hint.png"
          alt="Робот"
          className="checklist__hint-image"
        />
        <p className="checklist__hint-text">
          {remaining === 0
            ? 'Отлично! Все 8 пунктов выполнены — ты на высоте!'
            : `Еще ${remaining} ${remainingWord} стоит улучшить!`}
          <br />
          Пройди их на выставке «Ключ к доверию. Безопасность в эпоху высоких
          технологий»
        </p>
      </motion.div>

      <div className="checklist__footer">
        <Button variant="outline" onClick={() => navigate('/memo')}>
          ← Назад
        </Button>
        <Button variant="primary" onClick={() => navigate('/final')}>
          Дальше →
        </Button>
      </div>
    </div>
  );
};