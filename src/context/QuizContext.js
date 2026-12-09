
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

  // 사용자가 선택한 답안 저장
  const setAnswer = (questionId, answer) => {
    setAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  };

  // 각 문제의 실제 정답 저장
  const setCorrectAnswer = useCallback((questionId, answer) => {
    setCorrectAnswers((prev) => ({
      ...prev,
      [questionId]: answer,
    }));
  }, []);

  // 답안과 정답 초기화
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
