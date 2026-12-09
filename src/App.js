
import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';

import { QuizProvider } from './context/QuizContext';

import DateQuiz from './components/DateQuiz';
import Problem2 from './components/Problem2';
import Result from './components/Result';

function MainApp() {
  const [currentScreen, setCurrentScreen] = useState('date');

  return (
    <View style={styles.container}>
      {currentScreen === 'date' && (
        <DateQuiz
          onNext={() => setCurrentScreen('problem2')}
        />
      )}

      {currentScreen === 'problem2' && (
        <Problem2
          onPrevious={() => setCurrentScreen('date')}
          onNext={() => setCurrentScreen('result')}
        />
      )}

      {currentScreen === 'result' && (
        <Result
          onRetry={() => setCurrentScreen('date')}
        />
      )}
    </View>
  );
}

export default function App() {
  return (
    <QuizProvider>
      <MainApp />
    </QuizProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
