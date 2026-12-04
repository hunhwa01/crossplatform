
import { useEffect } from 'react';
import { useQuiz } from '@/context/QuizContext';
import { router } from 'expo-router';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

const options = ['보기 1', '보기 2', '보기 3', '보기 4'];

export default function Problem2Screen() {
  const {
    answers,
    setAnswer,
    setCorrectAnswer,
  } = useQuiz();

  // 두 번째 문제의 실제 정답 등록
  useEffect(() => {
    setCorrectAnswer('problem2', '보기 2');
  }, [setCorrectAnswer]);

  const selectedAnswer = answers['problem2'] ?? '';

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.progress}>문제 2</Text>

        <Text style={styles.title}>두 번째 문제</Text>

        <Text style={styles.description}>
          다음 보기 중 하나를 선택하세요.
        </Text>

        {options.map((option) => (
          <Pressable
            key={option}
            style={[
              styles.option,
              selectedAnswer === option && styles.selectedOption,
            ]}
            onPress={() => setAnswer('problem2', option)}
          >
            <Text
              style={[
                styles.optionText,
                selectedAnswer === option && styles.selectedOptionText,
              ]}
            >
              {option}
            </Text>
          </Pressable>
        ))}

        <View style={styles.navigation}>
          <Pressable
            style={styles.button}
            onPress={() => router.back()}
          >
            <Text style={styles.buttonText}>이전</Text>
          </Pressable>

          <Pressable
            style={[
              styles.button,
              !selectedAnswer && styles.disabledButton,
            ]}
            disabled={!selectedAnswer}
            onPress={() => router.push('/result')}
          >
            <Text style={styles.buttonText}>다음</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F7FC',
  },
  content: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  progress: {
    fontSize: 16,
    color: '#285B9A',
    fontWeight: 'bold',
    marginBottom: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#285B9A',
    marginBottom: 16,
  },
  description: {
    fontSize: 16,
    color: '#777',
    marginBottom: 24,
  },
  option: {
    padding: 16,
    borderWidth: 1,
    borderColor: '#C9D7E8',
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: '#FFFFFF',
  },
  selectedOption: {
    backgroundColor: '#285B9A',
    borderColor: '#285B9A',
  },
  optionText: {
    fontSize: 16,
    color: '#444',
    textAlign: 'center',
  },
  selectedOptionText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  navigation: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 28,
  },
  button: {
    flex: 1,
    backgroundColor: '#285B9A',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabledButton: {
    backgroundColor: '#AAB8C8',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
