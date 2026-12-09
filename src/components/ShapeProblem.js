import React from 'react';
import { View } from 'react-native';
import { viewStyles } from '../Styles';
import Direction from './Direction';
import Select from './Select';
import Move from './Move';

const ShapeProblem = ({ direction, shapes, onToggle, onPrev, onNext }) => {
  return (
    <View style={viewStyles.shapeProblem}>
      <Direction text={direction} />
      <Select shapes={shapes} onToggle={onToggle} />
      <Move onPrev={onPrev} onNext={onNext} />
    </View>
  );
};

export default ShapeProblem;