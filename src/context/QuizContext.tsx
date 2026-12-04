import {
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react';

type QuizContextType = {
  answers: Record<string, string>;
  correctAnswers: Record<string, string>;
  setAnswer: (questionId: string, answer: string) => void;
  setCorrectAnswer: (questionId: string, answer: string) => void;
  resetAnswers: () => void;
};

const QuizContext = createContext<QuizContextType | null>(null);

export function QuizProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [correctAnswers, setCorrectAnswers] = useState<Record<string, string>>({});

  const setAnswer = (questionId: string, answer: string) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const setCorrectAnswer = useCallback(
    (questionId: string, answer: string) => {
      setCorrectAnswers((prev) => ({
          ...prev,
          [questionId]: answer,
      }));
    },
    [],
  );

  const resetAnswers = () => {
    setAnswers({});
    setCorrectAnswers({});
  };

  return (
    <QuizContext.Provider
      value={{
        answers,
        correctAnswers,
        setAnswer,
        setCorrectAnswer,
        resetAnswers,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

export function useQuiz() {
  const context = useContext(QuizContext);

  if (!context) {
    throw new Error('useQuiz는 QuizProvider 안에서 사용해야 합니다.');
  }

  return context;
}
