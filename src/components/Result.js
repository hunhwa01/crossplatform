
import { useQuiz } from '../context/QuizContext';

import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

export default function Result({ onRetry }) {
  const {
    answers,
    correctAnswers,
    results,
    resetAnswers,
  } = useQuiz();

  const questions = [
    {
      id: 'date-year',
      title: 'Q1. 현재 해당 연도는?',
      type: 'date',
    },
    {
      id: 'date-month',
      title: 'Q2. 현재 해당 월은?',
      type: 'date',
    },
    {
      id: 'date-day',
      title: 'Q3. 현재 해당 일은?',
      type: 'date',
    },
    {
      id: 'animal',
      title: 'Q4. 동물 문제',
      type: 'result',
    },
    {
      id: 'shape1',
      title: 'Q5. 도형 문제 1',
      type: 'result',
    },
    {
      id: 'shape2',
      title: 'Q6. 도형 문제 2',
      type: 'result',
    },
  ];

  const isQuestionCorrect = (question) => {
    if (question.type === 'result') {
      return results[question.id] === true;
    }

    return (
      answers[question.id] === correctAnswers[question.id] &&
      correctAnswers[question.id] !== undefined
    );
  };

  const completedQuestions = questions.filter((question) => {
    if (question.type === 'result') {
      return results[question.id] !== undefined;
    }

    return correctAnswers[question.id] !== undefined;
  });

  const correctCount = completedQuestions.filter(
    (question) => isQuestionCorrect(question)
  ).length;

  const score =
    completedQuestions.length === 0
      ? 0
      : Math.round(
          (correctCount / completedQuestions.length) * 100
        );

  const handleRetry = () => {
    resetAnswers();
    onRetry();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>채점 결과</Text>

        <Text style={styles.subtitle}>
          모든 문제의 결과를 확인해 보세요!
        </Text>

        <View style={styles.scoreCard}>
          <Text style={styles.scoreLabel}>나의 점수</Text>

          <Text style={styles.score}>{score}점</Text>

          <Text style={styles.count}>
            총 {completedQuestions.length}문제 중 {correctCount}문제 정답
          </Text>
        </View>

        {questions.map((question) => {
          const isCorrect = isQuestionCorrect(question);

          const hasResult =
            question.type === 'result'
              ? results[question.id] !== undefined
              : correctAnswers[question.id] !== undefined;

          const selected =
            question.type === 'date'
              ? answers[question.id] || '미응답'
              : '팀원 문제';

          const correct =
            question.type === 'date'
              ? correctAnswers[question.id] || '정답 없음'
              : '팀원 채점 결과';

          return (
            <View key={question.id} style={styles.resultCard}>
              <View style={styles.questionHeader}>
                <Text style={styles.questionTitle}>
                  {question.title}
                </Text>

                <Text
                  style={[
                    styles.status,
                    !hasResult
                      ? styles.pending
                      : isCorrect
                        ? styles.correct
                        : styles.incorrect,
                  ]}
                >
                  {!hasResult
                    ? '결과 미전달'
                    : isCorrect
                      ? '정답'
                      : '오답'}
                </Text>
              </View>

              {question.type === 'date' ? (
                <>
                  <Text style={styles.answer}>
                    내가 선택한 답: {selected}
                  </Text>

                  <Text style={styles.correctAnswer}>
                    정답: {correct}
                  </Text>
                </>
              ) : (
                <Text style={styles.answer}>
                  채점 결과:{' '}
                  {!hasResult
                    ? '아직 전달되지 않음'
                    : isCorrect
                      ? '정답'
                      : '오답'}
                </Text>
              )}
            </View>
          );
        })}

        <Pressable
          style={styles.retryButton}
          onPress={handleRetry}
        >
          <Text style={styles.retryText}>다시 풀기</Text>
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
  pending: {
    color: '#999999',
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