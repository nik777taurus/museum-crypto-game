import React from 'react';
import { motion } from 'framer-motion';
import './ProgressBar.scss';

interface ProgressBarProps {
  current: number;
  total?: number;
  variant?: 'steps' | 'linear';
  showLabel?: boolean;
  labelPrefix?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  current,
  total = 10,
  variant = 'steps',
  showLabel = true,
  labelPrefix = '',
}) => {
  if (variant === 'linear') {
    const segments = Array.from({ length: total }, (_, i) => i);

    return (
      <div className="progress-bar progress-bar--linear">
        {showLabel && (
          <div className="progress-bar__label">
            <span>{labelPrefix}</span>
            <span className="progress-bar__count">
              {current} из {total}
            </span>
          </div>
        )}

        <div className="progress-bar__segments">
          {segments.map((index) => {
            const filled = index < current;
            return (
              <div key={index} className="progress-bar__segment">
                <motion.div
                  className="progress-bar__segment-fill"
                  initial={false}
                  animate={{
                    scaleX: filled ? 1 : 0,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: 'easeOut' as const,
                  }}
                  style={{ transformOrigin: 'left center' }}
                />
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const steps = Array.from({ length: total }, (_, i) => i + 1);

  const VISIBLE = 5;
  const half = Math.floor(VISIBLE / 2);
  let start = current - half;
  if (start < 1) start = 1;
  if (start + VISIBLE - 1 > total) start = total - VISIBLE + 1;
  const visibleSteps = steps.slice(start - 1, start - 1 + VISIBLE);

  return (
    <div className="progress-bar progress-bar--steps">
      <div className="progress-bar__steps">
        {visibleSteps.map((step, index) => {
          const isActive = step === current;
          const isPassed = step < current;
          const isLast = index === visibleSteps.length - 1;
          return (
            <React.Fragment key={step}>
              <motion.div
                className={`progress-bar__step ${isActive ? 'progress-bar__step--active' : ''
                  } ${isPassed ? 'progress-bar__step--passed' : ''}`}
                initial={false}
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {step}
              </motion.div>
              {!isLast && (
                <div
                  className={`progress-bar__line ${isPassed ? 'progress-bar__line--passed' : ''
                    }`}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};