import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { viewStyles, textStyles } from '../Styles';

const Input = ({ label, placeholder, value, onChangeText }) => {
  return (
    <View style={viewStyles.inputBox}>
      <Text style={textStyles.label}>{label}</Text>
      <TextInput
        style={viewStyles.input}
        placeholder={placeholder}
        value={value}
        onChangeText={onChangeText}
      />
    </View>
  );
};

export default Input;