
import React, { useState } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';

import { QuizProvider } from './context/QuizContext';

import Login from './components/Login';
import DateQuiz from './components/DateQuiz';
import AnimalQuiz from './components/AnimalQuiz';
import ShapeQuiz from './components/ShapeQuiz';
import Result from './components/Result';

function MainApp() {
  const [currentScreen, setCurrentScreen] = useState('login');

  const startQuiz = () => {
    setCurrentScreen('date');
  };

  const retryQuiz = () => {
    setCurrentScreen('login');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {currentScreen === 'login' && (
        <Login onLogin={startQuiz} />
      )}

      {currentScreen === 'date' && (
        <DateQuiz
          onNext={() => setCurrentScreen('animal')}
        />
      )}

      {currentScreen === 'animal' && (
        <AnimalQuiz
          onPrev={() => setCurrentScreen('date')}
          onNext={() => setCurrentScreen('shape')}
        />
      )}

      {currentScreen === 'shape' && (
        <ShapeQuiz
          onPrev={() => setCurrentScreen('animal')}
          onComplete={() => setCurrentScreen('result')}
        />
      )}

      {currentScreen === 'result' && (
        <Result onRetry={retryQuiz} />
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
