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

  setRole: (role: Role) => void;
  submitAnswer: (
    level: number,
    questionId: number,
    answerId: string,
    score: number
  ) => void;
  resetGame: () => void;
}

const initialState = {
  role: null,
  currentLevel: 1,
  answers: {} as Record<number, AnswerRecord>,
};

export const useGameStore = create<GameState>()(
  persist(
    (set) => ({
      ...initialState,

      setRole: (role) => set({ role }),

      submitAnswer: (level, questionId, answerId, score) =>
        set((state) => ({
          answers: {
            ...state.answers,
            [level]: { level, questionId, answerId, score },
          },
          currentLevel: level >= 10 ? 10 : level + 1,
        })),

      resetGame: () => set(initialState),
    }),
    {
      name: 'museum-crypto-game',
      storage: createJSONStorage(() => localStorage),
      version: 1,
      partialize: (state) => ({
        role: state.role,
        currentLevel: state.currentLevel,
        answers: state.answers,
      }),
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          return initialState;
        }
        return persistedState as GameState;
      },
    }
  )
);