import { useQuiz } from '@/context/QuizContext';
import { useEffect, useState } from 'react';
import { router } from 'expo-router';
import {
  ScrollView,
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const shuffle = (items: string[]) =>
  [...items].sort(() => Math.random() - 0.5);

const createQuiz = () => {
  const today = new Date();

  const year = today.getFullYear();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  const yearOptions = shuffle([
    String(year - 2),
    String(year - 1),
    String(year),
    String(year + 1),
    String(year + 2),
  ]);

  const monthOptions = shuffle([
    '1~3월',
    '4~6월',
    '7~9월',
    '10~12월',
  ]);

  const dayOptions = shuffle([
    '1~10일',
    '11~20일',
    '21~31일',
  ]);

  const correctMonth =
    month <= 3 ? '1~3월' :
    month <= 6 ? '4~6월' :
    month <= 9 ? '7~9월' : '10~12월';

  const correctDay =
    day <= 10 ? '1~10일' :
    day <= 20 ? '11~20일' : '21~31일';

  return {
    yearOptions,
    monthOptions,
    dayOptions,
    answers: {
      year: String(year),
      month: correctMonth,
      day: correctDay,
    },
  };
};

export default function HomeScreen() {
  const [quiz] = useState(createQuiz);

  const { answers, setAnswer, setCorrectAnswer, } = useQuiz();

  useEffect(() => {
  setCorrectAnswer('date-year', quiz.answers.year);
  setCorrectAnswer('date-month', quiz.answers.month);
  setCorrectAnswer('date-day', quiz.answers.day);
  }, [quiz, setCorrectAnswer]);

  const selectedYear = answers['date-year'] ?? '';
  const selectedMonth = answers['date-month'] ?? '';
  const selectedDay = answers['date-day'] ?? '';

  const goToNextPage = () => {
    router.push('/problem2');
  };

  const renderOptions = (
    options: string[],
    selected: string,
    onSelect: (value: string) => void,
  ) => (
    <View style={styles.options}>
      {options.map((option) => (
        <Pressable
          key={option}
          style={[
            styles.option,
            selected === option && styles.selectedOption,
          ]}
          onPress={() => onSelect(option)}
        >
          <Text
            style={[
              styles.optionText,
              selected === option && styles.selectedOptionText,
            ]}
          >
            {option}
          </Text>
        </Pressable>
      ))}
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>지남력 훈련(현실감각훈련)</Text>
        <Text style={styles.subtitle}>
          시간과 장소에 관련하여 말씀해 주세요
        </Text>

        <View style={styles.card}>
          <Text style={styles.question}>Q1. 현재 해당 연도를 고르세요.</Text>
          {renderOptions(
            quiz.yearOptions,
            selectedYear,
            (value) => setAnswer('date-year', value),
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.question}>
            Q2. 현재 날짜를 생각하고 해당되는 답을 찾으세요.
          </Text>
          {renderOptions(
            quiz.monthOptions,
            selectedMonth,
            (value) => setAnswer('date-month', value),
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.question}>
            Q3. 현재 날짜를 생각하고 해당되는 답을 찾으세요.
          </Text>
          {renderOptions(
            quiz.dayOptions,
            selectedDay,
            (value) => setAnswer('date-day', value),
          )}
        </View>

        <Pressable
          style={[
            styles.submitButton,
            (!selectedYear || !selectedMonth || !selectedDay) &&
              styles.disabledButton,
          ]}
          disabled={!selectedYear || !selectedMonth || !selectedDay}
          onPress={goToNextPage}
        >
          <Text style={styles.submitText}>다음으로</Text>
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
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 16,
    marginBottom: 18,
    elevation: 2,
  },
  question: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
  },
  options: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  option: {
    borderWidth: 1,
    borderColor: '#C9D7E8',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    minWidth: '45%',
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: '#285B9A',
    borderColor: '#285B9A',
  },
  optionText: {
    color: '#444',
    fontSize: 15,
    fontWeight: '600',
  },
  selectedOptionText: {
    color: '#FFFFFF',
  },
  submitButton: {
    backgroundColor: '#285B9A',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  disabledButton: {
    backgroundColor: '#AAB8C8',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
