import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { ProfileIcon, ProfileIconId } from '../components/UI/ProfileIcon';
import { useGameStore } from '../store/useGameStore';
import { postProfile } from '../api';
import { ProfileBadgeIcon } from '../components/UI/ProfileBadgeIcon';
import './Profile.scss';

interface ProfileItem {
  id: string;
  text: string;
  iconId: ProfileIconId;
}

export const Profile: React.FC = () => {
  const navigate = useNavigate();
  const { answers } = useGameStore();

  const [strengths, setStrengths] = useState<ProfileItem[]>([]);
  const [risks, setRisks] = useState<ProfileItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    postProfile(answers)
      .then((res) => {
        setStrengths(res.data.strengths);
        setRisks(res.data.risks);
      })
      .catch((err) => console.error('Ошибка загрузки профиля:', err))
      .finally(() => setIsLoading(false));
  }, [answers]);

  if (isLoading) return <div className="loader">Формируем профиль...</div>;

  return (
    <div className="profile">
      <motion.header
        className="profile__header"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="profile__title">Твой профиль цифровой безопасности</h1>
      </motion.header>

      <div className="profile__content">
        <motion.section
          className="profile__section profile__section--strengths"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {/* Сильные стороны */}
          <div className="profile__section-header">
            <ProfileBadgeIcon
              iconId="strengths"
              size={34}
              className="profile__badge"
            />
            <h2 className="profile__section-title">Сильные стороны:</h2>
          </div>
          <ul className="profile__list">
            {strengths.map((item) => (
              <li
                key={item.id}
                className="profile__item profile__item--green"
              >
                <ProfileIcon
                  iconId={item.iconId}
                  size={20}
                  className="profile__icon"
                />
                <span className="profile__text">{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          className="profile__section profile__section--risks"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.5 }}
        >
          {/* Зоны риска */}
          <div className="profile__section-header">
            <ProfileBadgeIcon
              iconId="risks"
              size={34}
              className="profile__badge"
            />
            <h2 className="profile__section-title">Зоны риска:</h2>
          </div>
          <ul className="profile__list">
            {risks.map((item) => (
              <li key={item.id} className="profile__item profile__item--red">
                <ProfileIcon
                  iconId={item.iconId}
                  size={20}
                  className="profile__icon"
                />
                <span className="profile__text">{item.text}</span>
              </li>
            ))}
          </ul>
        </motion.section>
      </div>

      <div className="profile__footer">
        <Button variant="outline" onClick={() => navigate(-1)}>
          ← Назад
        </Button>
        <Button variant="primary" onClick={() => navigate('/memo')}>
          Дальше →
        </Button>
      </div>
    </div>
  );
};