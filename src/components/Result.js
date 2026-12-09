
import React from 'react';

import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { useQuiz } from '../context/QuizContext';

export default function Result({ onRetry }) {
  const {
    answers,
    correctAnswers,
    resetAnswers,
  } = useQuiz();

  const questions = [
    {
      id: 'date-year',
      title: 'Q1. 현재 연도는?',
    },
    {
      id: 'date-month',
      title: 'Q2. 현재 월은?',
    },
    {
      id: 'date-day',
      title: 'Q3. 현재 일은?',
    },
    {
      id: 'animal',
      title: 'Q4. 동물 찾기',
    },
    {
      id: 'shape1',
      title: 'Q5. 도형 찾기 1',
    },
    {
      id: 'shape2',
      title: 'Q6. 도형 찾기 2',
    },
  ];

  const correctCount = questions.filter(
    (question) =>
      answers[question.id] === correctAnswers[question.id] &&
      correctAnswers[question.id] !== undefined
  ).length;

  const score = Math.round(
    (correctCount / questions.length) * 100
  );

  const formatAnswer = (id, value) => {
    if (value === undefined) {
      return '미응답';
    }

    if (typeof value === 'boolean') {
      if (id === 'animal') {
        return value ? '동물 4개를 정확히 입력함' : '동물 입력이 정답과 다름';
      }

      return value ? '모든 도형을 정확히 선택함' : '도형 선택이 정답과 다름';
    }

    return String(value);
  };

  const handleRetry = () => {
    resetAnswers();
    onRetry();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>채점 결과</Text>

        <Text style={styles.subtitle}>
          모든 문제의 결과를 확인해 보세요.
        </Text>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>나의 점수</Text>

          <Text style={styles.score}>{score}점</Text>

          <Text style={styles.count}>
            총 {questions.length}문제 중 {correctCount}문제 정답
          </Text>
        </View>

        {questions.map((question) => {
          const userAnswer = answers[question.id];
          const correctAnswer = correctAnswers[question.id];

          const isAnswered =
            userAnswer !== undefined &&
            correctAnswer !== undefined;

          const isCorrect =
            isAnswered && userAnswer === correctAnswer;

          return (
            <View key={question.id} style={styles.resultCard}>
              <View style={styles.questionHeader}>
                <Text style={styles.questionTitle}>
                  {question.title}
                </Text>

                <Text
                  style={[
                    styles.status,
                    isCorrect ? styles.correct : styles.incorrect,
                  ]}
                >
                  {isCorrect ? '정답' : '오답'}
                </Text>
              </View>

              <Text style={styles.answer}>
                나의 답: {formatAnswer(question.id, userAnswer)}
              </Text>

              <Text style={styles.correctAnswer}>
                정답: {formatAnswer(question.id, correctAnswer)}
              </Text>
            </View>
          );
        })}

        <Pressable
          style={styles.retryButton}
          onPress={handleRetry}
        >
          <Text style={styles.retryText}>다시 시작하기</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#285B9A',
    marginTop: 20,
  },
  subtitle: {
    fontSize: 15,
    color: '#777',
    marginTop: 8,
    marginBottom: 24,
  },
  scoreCard: {
    backgroundColor: '#285B9A',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 22,
  },
  scoreLabel: {
    color: '#FFFFFF',
    fontSize: 16,
  },
  score: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
    marginVertical: 8,
  },
  count: {
    color: '#E6F4FE',
    fontSize: 15,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
    elevation: 2,
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  questionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
  status: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  correct: {
    color: '#219653',
  },
  incorrect: {
    color: '#E04F5F',
  },
  answer: {
    fontSize: 15,
    color: '#555',
    marginBottom: 8,
  },
  correctAnswer: {
    fontSize: 15,
    color: '#285B9A',
    fontWeight: 'bold',
  },
  retryButton: {
    backgroundColor: '#285B9A',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 10,
  },
  retryText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
