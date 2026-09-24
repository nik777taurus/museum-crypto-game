import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, Variants } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { useGameStore, Role } from '../store/useGameStore';
import './RoleSelect.scss';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.15,
      duration: 0.4,
      ease: 'easeOut' as const,
    },
  }),
};

export const RoleSelect: React.FC = () => {
  const navigate = useNavigate();
  const { setRole, resetGame } = useGameStore();
  const [selected, setSelected] = useState<Role | null>(null);

  const handleNext = () => {
    if (!selected) return;
    resetGame();
    setRole(selected);
    navigate('/map');
  };

  return (
    <div className="role-select">
      <motion.header
        className="role-select__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="role-select__title">Чем ты сейчас занимаешься?</h1>
        <p className="role-select__subtitle">
          Это поможет подобрать ситуации, с которыми ты чаще сталкиваешься
        </p>
      </motion.header>

      <div className="role-select__options">
        {(['study', 'work'] as Role[]).map((role, index) => {
          const isActive = selected === role;
          const title = role === 'study' ? 'Учусь' : 'Работаю';
          const image = `/images/roles/role-${role}.png`;

          return (
            <motion.div
              key={role}
              custom={index}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              whileTap={{ scale: 0.97 }}
              className={`role-select__card ${isActive ? 'role-select__card--active' : ''
                }`}
              onClick={() => setSelected(role)}
            >
              <div className="role-select__image-wrapper">
                <img src={image} alt={title} className="role-select__image" />
              </div>
              <span className="role-select__label">{title}</span>
            </motion.div>
          );
        })}
      </div>

      <div className="role-select__footer">
        <Button variant="outline" onClick={() => navigate(-1)}>
          ← Назад
        </Button>
        <Button variant="primary" onClick={handleNext} disabled={!selected}>
          Дальше →
        </Button>
      </div>
    </div>
  );
};