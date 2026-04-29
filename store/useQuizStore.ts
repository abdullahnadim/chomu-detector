import { create } from 'zustand';

export type Option = { text: string; weight: number; };
export type Question = { id: string; text: string; options: Option[]; };

const VIRAL_QUESTIONS: Question[] = [
  {
    id: "q1",
    text: "Do you text your ex after midnight?",
    options: [
      { text: "Always, I love pain 🤡", weight: 20 },
      { text: "Only when a sad song plays 🥴", weight: 10 },
      { text: "Who? I have amnesia 😎", weight: 0 },
    ],
  },
  {
    id: "q2",
    text: "You are holding an angle in Valorant. You whiff entirely. What's your excuse?",
    options: [
      { text: "My mouse slipped! 🖱️", weight: 15 },
      { text: "Lag. Always the ping. 📶", weight: 20 },
      { text: "I just accept that I am bad 🗿", weight: 0 },
    ],
  },
  {
    id: "q3",
    text: "Your phone is at 1%. You...",
    options: [
      { text: "Panic and run like my life depends on it 🏃‍♂️", weight: 15 },
      { text: "Let it die. Peace at last 🧘‍♂️", weight: 0 },
      { text: "Try to squeeze in one last reel 📱", weight: 20 },
    ],
  }
];

interface QuizState {
  questions: Question[];
  currentIndex: number;
  totalScore: number;
  maxPossibleScore: number;
  isFinished: boolean;
  answerQuestion: (weight: number) => void;
  resetQuiz: () => void;
}

export const useQuizStore = create<QuizState>((set) => {
  const maxPossibleScore = VIRAL_QUESTIONS.reduce(
    (max, q) => max + Math.max(...q.options.map((o) => o.weight)), 0
  );

  return {
    questions: VIRAL_QUESTIONS, currentIndex: 0, totalScore: 0,
    maxPossibleScore, isFinished: false,
    answerQuestion: (weight: number) =>
      set((state) => {
        const nextIndex = state.currentIndex + 1;
        const isFinished = nextIndex >= state.questions.length;
        return {
          totalScore: state.totalScore + weight,
          currentIndex: isFinished ? state.currentIndex : nextIndex,
          isFinished,
        };
      }),
    resetQuiz: () => set({ currentIndex: 0, totalScore: 0, isFinished: false }),
  };
});