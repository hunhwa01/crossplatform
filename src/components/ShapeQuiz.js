
import React, { useState, useEffect } from 'react';
import { useQuiz } from '../context/QuizContext';
import { images } from '../images';
import ShapeProblem from './ShapeProblem';

const direction1 =
  '조건에 맞는 도형을 모두 찾아 선택해 주세요. (중복 선택 가능)';

const direction2 =
  '조건에 맞는 도형을 모두 찾아 선택해 주세요. (중복 선택 가능)';

const shapes1 = [
  { id: '1', image: images.star, answer: false },
  { id: '2', image: images.circle, answer: false },
  { id: '3', image: images.doubleCircle, answer: true },
  { id: '4', image: images.radioSquare, answer: false },
  { id: '5', image: images.arrowUp, answer: false },
  { id: '6', image: images.arrowUpEmpty, answer: false },
  { id: '7', image: images.arrowRight, answer: true },
  { id: '8', image: images.radioCircle, answer: false },
  { id: '9', image: images.radioSquare, answer: false },
];

const shapes2 = [
  { id: '1', image: images.arrowEastSouth, answer: false },
  { id: '2', image: images.square, answer: false },
  { id: '3', image: images.arrowRightEmpty, answer: false },
  { id: '4', image: images.doubleCircle, answer: false },
  { id: '5', image: images.arrowEastNorth, answer: true },
  { id: '6', image: images.arrowRight, answer: false },
  { id: '7', image: images.radioCircle, answer: false },
  { id: '8', image: images.arrowEastNorth, answer: true },
  { id: '9', image: images.starHalf, answer: true },
];

// 도형 위치 무작위 배치
const mix = (shapes) => {
  const shuffled = [...shapes].sort(() => Math.random() - 0.5);

  return shuffled.map((item, index) => ({
    ...item,
    position: index,
    completed: false,
  }));
};

// 정답 여부 확인
const isCorrect = (shapes) => {
  return shapes.every(
    (item) => item.answer === item.completed
  );
};

// 도형 선택 상태 변경
const toggle = (shapes, id) => {
  return shapes.map((item) =>
    item.id === id
      ? { ...item, completed: !item.completed }
      : item
  );
};

const ShapeQuiz = ({ onPrev, onComplete }) => {
  const [currentProblem, setCurrentProblem] = useState(1);

  const [problem1, setProblem1] = useState(() => mix(shapes1));
  const [problem2, setProblem2] = useState(() => mix(shapes2));

  const {
    setAnswer,
    setCorrectAnswer,
  } = useQuiz();

  useEffect(() => {
    setCorrectAnswer('shape1', true);
    setCorrectAnswer('shape2', true);

    setAnswer('shape1', false);
    setAnswer('shape2', false);
  }, []);

  const toggleShape1 = (id) => {
    const updated = toggle(problem1, id);

    setProblem1(updated);
    setAnswer('shape1', isCorrect(updated));
  };

  const toggleShape2 = (id) => {
    const updated = toggle(problem2, id);

    setProblem2(updated);
    setAnswer('shape2', isCorrect(updated));
  };

  const handlePrevious = () => {
    if (currentProblem === 2) {
      setCurrentProblem(1);
    } else {
      onPrev();
    }
  };

  const handleNext = () => {
    if (currentProblem === 1) {
      setCurrentProblem(2);
    } else {
      onComplete();
    }
  };

  return (
    <>
      {currentProblem === 1 && (
        <ShapeProblem
          direction={direction1}
          shapes={problem1}
          onToggle={toggleShape1}
          onPrev={handlePrevious}
          onNext={handleNext}
        />
      )}

      {currentProblem === 2 && (
        <ShapeProblem
          direction={direction2}
          shapes={problem2}
          onToggle={toggleShape2}
          onPrev={handlePrevious}
          onNext={handleNext}
        />
      )}
    </>
  );
};

export default ShapeQuiz;
