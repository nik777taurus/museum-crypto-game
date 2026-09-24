import React from 'react';
import './AnswerOption.scss';

interface AnswerOptionProps {
  id: string;
  text: string;
  isSelected: boolean;
  onSelect: () => void;
  disabled?: boolean;
}

export const AnswerOption: React.FC<AnswerOptionProps> = ({ id, text, isSelected, onSelect, disabled }) => {
  return (
    <div
      className={`answer-option ${isSelected ? 'answer-option--selected' : ''} ${disabled ? 'answer-option--disabled' : ''}`}
      onClick={!disabled ? onSelect : undefined}
    >
      <div className="answer-option__letter">{id}</div>
      <div className="answer-option__text">{text}</div>
    </div>
  );
};