import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

export type Role = 'study' | 'work';

export interface AnswerRecord {
  level: number;
  questionId: number;
  answerId: string;
  score: number;
}

interface GameState {
  role: Role | null;
  currentLevel: number;
  answers: Record<number, AnswerRecord>;
  sessionId: string;
  startedAt: string;

  setRole: (role: Role) => void;
  submitAnswer: (
    level: number,
    questionId: number,
    answerId: string,
    score: number
  ) => void;
  resetGame: () => void;
}

const generateSessionId = (): string => {
  return (
    Date.now().toString(36) +
    Math.random().toString(36).substring(2, 10)
  );
};

const createInitialState = () => ({
  role: null,
  currentLevel: 1,
  answers: {} as Record<number, AnswerRecord>,
  sessionId: generateSessionId(),
  startedAt: new Date().toISOString(),
});

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...createInitialState(),

      setRole: (role) => set({ role }),

      submitAnswer: (level, questionId, answerId, score) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [level]: { level, questionId, answerId, score },
          },
          currentLevel: level >= 10 ? 10 : level + 1,
        })),

      resetGame: () => set(createInitialState()),
    }),
    {
      name: 'museum-crypto-game',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({
        role: state.role,
        currentLevel: state.currentLevel,
        answers: state.answers,
        sessionId: state.sessionId,
        startedAt: state.startedAt,
      }),
    }
  )
);