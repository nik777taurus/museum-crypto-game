import React from 'react';
import './SpeechBubble.scss';

interface SpeechBubbleProps {
  color: string;
  children: React.ReactNode;
}

export const SpeechBubble: React.FC<SpeechBubbleProps> = ({
  color,
  children,
}) => {
  return (
    <div className="speech-bubble">
      <svg
        className="speech-bubble__svg"
        viewBox="0 0 300 100"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="
            M 12 1
            L 288 1
            Q 299 1 299 12
            L 299 88
            Q 299 99 288 99
            L 12 99
            Q 1 99 1 88
            L 1 50
            L -12 40
            L 1 30
            L 1 12
            Q 1 1 12 1
            Z
          "
          fill="rgba(20, 25, 34, 0.6)"
          stroke={color}
          strokeWidth="2"
          vectorEffect="non-scaling-stroke"
          strokeLinejoin="round"
        />
      </svg>
      <div className="speech-bubble__content">{children}</div>
    </div>
  );
};