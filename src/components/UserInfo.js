import React from 'react';
import { View, Text } from 'react-native';
import { viewStyles, textStyles } from '../Styles';
import Input from './Input';
import MyButton from './MyButton';

const UserInfo = ({ id, pw, onChangeId, onChangePw, onLogin, error }) => {
  return (
    <View style={viewStyles.userInfo}>
      <Input
        label="아이디"
        placeholder="아이디를 입력하세요"
        value={id}
        onChangeText={onChangeId}
      />

      <Input
        label="비밀번호"
        placeholder="비밀번호를 입력하세요"
        value={pw}
        onChangeText={onChangePw}
      />

      {error && <Text style={textStyles.error}>아이디와 비밀번호를 모두 입력하세요.</Text>}

      <MyButton title="로그인" onPress={onLogin} login={true} />
    </View>
  );
};

export default UserInfo;