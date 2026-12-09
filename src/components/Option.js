import React from 'react';
import { Pressable, View, Image } from 'react-native';
import { viewStyles } from '../Styles';

const Option = ({ item, onPress }) => {
  const _onPress = () => {
    onPress(item.id);
  };

  return (
    <Pressable style={viewStyles.option} onPress={_onPress}>
      <View style={(item.completed && viewStyles.circleSelected) || viewStyles.circle}>
        <Image source={item.image} style={viewStyles.shapeImage} />
      </View>
    </Pressable>
  );
};

export default Option;