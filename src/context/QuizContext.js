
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
  const [results, setResults] = useState({});

  const setAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  const setCorrectAnswer = useCallback((questionId, answer) => {
    setCorrectAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  const setResult = useCallback((questionId, isCorrect) => {
    setResults((prev) => ({
      ...prev,
      [questionId]: isCorrect,
    }));
  }, []);

  const resetAnswers = () => {
    setAnswers({});
    setCorrectAnswers({});
    setResults({});
  };

  return (
    <QuizContext.Provider
      value={{
        answers,
        correctAnswers,
        results,
        setAnswer,
        setCorrectAnswer,
        setResult,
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
