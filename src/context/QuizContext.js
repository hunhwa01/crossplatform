
import {
  createContext,
  useContext,
  useState,
  useCallback,
} from 'react';

const QuizContext = createContext(null);

export function QuizProvider({ children }) {
  const [answers, setAnswers] = useState({});
  const [correctAnswers, setCorrectAnswers] = useState({});

  const setAnswer = useCallback((questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const setCorrectAnswer = useCallback((questionId, answer) => {
    setCorrectAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const resetAnswers = useCallback(() => {
    setAnswers({});
    setCorrectAnswers({});
  }, []);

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
