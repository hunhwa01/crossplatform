import React from 'react';
import { View } from 'react-native';
import { viewStyles } from '../Styles';
import MyButton from './MyButton';

const Move = ({ onPrev, onNext }) => {
  return (
    <View style={viewStyles.move}>
      <MyButton title="이전" onPress={onPrev} />
      <MyButton title="다음" onPress={onNext} />
    </View>
  );
};

export default Move;