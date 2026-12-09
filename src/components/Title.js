import React from 'react';
import { Text } from 'react-native';
import { textStyles } from '../Styles';

const Title = ({ text }) => {
  return <Text style={textStyles.title}>{text}</Text>;
};

export default Title;