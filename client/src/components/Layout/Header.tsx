import React from 'react';
import './Header.scss';

interface HeaderProps {
  variant?: 'default' | 'compact';
}

export const Header: React.FC<HeaderProps> = ({ variant = 'default' }) => {
  return (
    <header className={`app-header app-header--${variant}`}>
      <img
        src="/images/logos/museum-iks-logo.svg"
        alt="Музей криптографии | ИКС"
        className="app-header__logo"
      />
      <img
        src="/images/logos/bastion-logo.svg"
        alt="Бастион"
        className="app-header__logo app-header__logo--bastion"
      />
    </header>
  );
};