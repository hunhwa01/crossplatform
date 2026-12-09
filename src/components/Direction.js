import React from 'react';
import { View, Text } from 'react-native';
import { viewStyles, textStyles } from '../Styles';

const Direction = ({ text }) => {
  return (
    <View style={viewStyles.direction}>
      <Text style={textStyles.direction}>{text}</Text>
    </View>
  );
};

export default Direction;