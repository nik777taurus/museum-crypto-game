import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, Variants } from 'framer-motion';
import { Button } from '../components/UI/Button';
import { AnswerOption } from '../components/Game/AnswerOption';
import { ProgressBar } from '../components/UI/ProgressBar';
import { useGameStore } from '../store/useGameStore';
import { fetchQuestionByLevel, postCheckAnswer } from '../api';
import './Gameplay.scss';

type Step = 'situation' | 'question' | 'feedback';

const stepVariants: Variants = {
  initial: { opacity: 0, x: 30 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: -30 },
};

export const Gameplay: React.FC = () => {
  const { levelId } = useParams<{ levelId: string }>();
  const navigate = useNavigate();
  const { submitAnswer, role, currentLevel } = useGameStore();

  const [question, setQuestion] = useState<any>(null);
  const [step, setStep] = useState<Step>('situation');
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (!role) {
      navigate('/role');
      return;
    }

    const level = parseInt(levelId!);

    if (level !== currentLevel) {
      navigate('/map', { replace: true });
      return;
    }

    fetchQuestionByLevel(level, role)
      .then((res) => {
        setQuestion(res.data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Ошибка загрузки вопроса:', err);
        setIsLoading(false);
      });
  }, [levelId, role, currentLevel, navigate]);

  const handleNext = async () => {
    if (!question) return;

    if (step === 'situation') {
      setStep('question');
      return;
    }

    if (step === 'question' && selectedAnswer && !isChecking) {
      setIsChecking(true);
      try {
        const res = await postCheckAnswer(question.id, selectedAnswer);
        setFeedback(res.data);
        setStep('feedback');
      } catch (err) {
        console.error('Ошибка проверки ответа:', err);
      } finally {
        setIsChecking(false);
      }
      return;
    }
  };

  const handleBack = () => {
    if (step === 'situation') {
      navigate('/map');
    } else if (step === 'question') {
      setStep('situation');
    }
  };

  const handleContinue = () => {
    if (!question || !feedback) return;

    const level = parseInt(levelId!);
    submitAnswer(level, question.id, selectedAnswer!, feedback.score);

    if (level >= 10) {
      navigate('/results');
    } else {
      navigate('/map');
    }
  };

  if (isLoading) return <div className="loader">Загрузка...</div>;
  if (!question) return <div className="loader">Вопрос не найден</div>;

  const level = parseInt(levelId!);
  const isNextDisabled = step === 'question' && !selectedAnswer;

  return (
    <div className="gameplay">
      <h2 className="gameplay__title">Уровень {level} из 10</h2>

      <div className="gameplay__progress">
        <ProgressBar current={level} total={10} variant="steps" />
      </div>

      <h3 className="gameplay__subtitle">{question.title}</h3>

      <AnimatePresence mode="wait">
        {step === 'situation' && (
          <motion.div
            key="situation"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="gameplay__step"
          >
            <div className="gameplay__image-container">
              <img src={question.situationImage} alt={question.title} />
            </div>
            <p className="gameplay__situation-text">{question.situation}</p>
          </motion.div>
        )}

        {step === 'question' && (
          <motion.div
            key="question"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className="gameplay__step"
          >
            <div className="gameplay__image-container gameplay__image-container--small">
              <img src={question.questionImage} alt={question.title} />
            </div>
            <p className="gameplay__question-text">{question.question}</p>
            <div className="gameplay__answers">
              {question.answers.map((ans: any, index: number) => (
                <motion.div
                  key={ans.id}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.08 }}
                >
                  <AnswerOption
                    id={ans.id}
                    text={ans.text}
                    isSelected={selectedAnswer === ans.id}
                    onSelect={() => setSelectedAnswer(ans.id)}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {step === 'feedback' && feedback && (
          <motion.div
            key="feedback"
            variants={stepVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ duration: 0.3 }}
            className={`gameplay__feedback gameplay__feedback--${feedback.status}`}
          >
            <motion.img
              src={`/images/robot/robot-${feedback.robotState}.png`}
              alt="Robot"
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                type: 'spring',
                stiffness: 200,
                damping: 15,
              }}
            />
            <h4>
              {feedback.status === 'correct'
                ? 'ВЕРНО'
                : feedback.status === 'partial'
                  ? 'ЧАСТИЧНО ВЕРНО'
                  : 'НЕВЕРНО'}
            </h4>
            <p>{feedback.feedback}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="gameplay__footer">
        {(step === 'situation' || step === 'question') && (
          <>
            <Button variant="outline" onClick={handleBack}>
              ← Назад
            </Button>
            <Button
              variant="primary"
              onClick={handleNext}
              disabled={isNextDisabled || isChecking}
            >
              Дальше →
            </Button>
          </>
        )}

        {step === 'feedback' && (
          <Button
            variant="primary"
            onClick={handleContinue}
            className="gameplay__continue-btn"
          >
            Продолжить
          </Button>
        )}
      </div>
    </div>
  );
};