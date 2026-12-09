
import React, { useState, useEffect } from 'react';
import { Alert } from 'react-native';
import styled from 'styled-components/native';
import Header from './Header';
import Board from './Board';
import Answer from './Answer';
import { useQuiz } from '../context/QuizContext';

const ANIMALS = [
  '사자',
  '호랑이',
  '기린',
  '토끼',
  '강아지',
  '고양이',
  '코끼리',
  '펭귄',
];

const OTHERS = [
  '개나리',
  '사과',
  '철쭉',
  '코스모스',
  '키위',
  '장미',
  '바나나',
  '민들레',
];

const Quiz = styled.SafeAreaView`
  flex: 1;
  background-color: #ffffff;
  padding: 15px;
`;

const makeQuiz = () => {
  const mixedAnimals = [...ANIMALS].sort(() => Math.random() - 0.5);
  const pickedAnimals = mixedAnimals.slice(0, 4);

  const mixedOthers = [...OTHERS].sort(() => Math.random() - 0.5);
  const pickedOthers = mixedOthers.slice(0, 4);

  const totalList = [...pickedAnimals, ...pickedOthers];
  const shuffledList = totalList.sort(() => Math.random() - 0.5);

  return shuffledList.map((word, index) => ({
    id: index,
    text: word,
    isAnimal: ANIMALS.includes(word),
  }));
};

const AnimalQuiz = ({ onPrev, onNext }) => {
  const [words, setWords] = useState(makeQuiz);
  const [inputText, setInputText] = useState('');

  const { setAnswer, setCorrectAnswer } = useQuiz();

  useEffect(() => {
    setCorrectAnswer('animal', true);
    setAnswer('animal', false);
  }, []);

  const _handleChangeText = (text) => {
    setInputText(text);

    const answerAnimals = words
      .filter((item) => item.isAnimal)
      .map((item) => item.text);

    const userAnswers = text
      .split(/[\s,]+/)
      .filter((word) => word !== '');

    const uniqueAnswers = Array.from(new Set(userAnswers));

    const isCorrect =
      uniqueAnswers.length === 4 &&
      uniqueAnswers.every((word) => answerAnimals.includes(word)) &&
      answerAnimals.every((word) => uniqueAnswers.includes(word));

    setAnswer('animal', isCorrect);
  };

  const _handlePrev = () => {
    if (onPrev) {
      onPrev();
    } else {
      Alert.alert('화면 이동', '이전 문제 화면으로 이동합니다.');
    }
  };

  const _handleNext = () => {
    if (onNext) {
      onNext();
    } else {
      Alert.alert('화면 이동', '다음 문제 화면으로 이동합니다.');
    }
  };

  const _handleRestart = () => {
    setWords(makeQuiz());
    setInputText('');
    setAnswer('animal', false);
  };

  return (
    <Quiz>
      <Header />
      <Board words={words} />
      <Answer
        inputText={inputText}
        onChangeText={_handleChangeText}
        onPrev={_handlePrev}
        onNext={_handleNext}
        onRestart={_handleRestart}
      />
    </Quiz>
  );
};

export default AnimalQuiz;
