import React from 'react';
import { TouchableOpacity, Text } from 'react-native';
import { viewStyles, textStyles } from '../Styles';

const MyButton = ({ title, onPress, login }) => {
  return (
    <TouchableOpacity
      style={(login && viewStyles.loginButton) || viewStyles.button}
      onPress={onPress}
    >
      <Text style={(login && textStyles.loginButton) || textStyles.button}>
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default MyButton;