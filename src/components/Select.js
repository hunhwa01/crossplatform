import React from 'react';
import { View } from 'react-native';
import { viewStyles } from '../Styles';
import Option from './Option';

const rows = [
  { id: 'row1', positions: [0, 1, 2] },
  { id: 'row2', positions: [3, 4, 5] },
  { id: 'row3', positions: [6, 7, 8] },
];

const Select = ({ shapes, onToggle }) => {
  return (
    <View style={viewStyles.select}>
      {rows.map(row => (
        <View key={row.id} style={viewStyles.row}>
          {row.positions.map(position =>
            shapes.map(
              item =>
                item.position === position && (
                  <Option key={item.id} item={item} onPress={onToggle} />
                )
            )
          )}
        </View>
      ))}
    </View>
  );
};

export default Select;