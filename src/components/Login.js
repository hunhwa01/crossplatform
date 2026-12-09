
import React, { useState } from 'react';
import { View } from 'react-native';
import { viewStyles } from '../Styles';
import Title from './Title';
import UserInfo from './UserInfo';

const Login = ({ onLogin }) => {
  const [id, setId] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState(false);

  const handleLogin = () => {
    if (id.trim() && pw.trim()) {
      setError(false);
      onLogin();
    } else {
      setError(true);
    }
  };

  return (
    <View style={viewStyles.login}>
      <Title text="로그인" />

      <UserInfo
        id={id}
        pw={pw}
        onChangeId={setId}
        onChangePw={setPw}
        onLogin={handleLogin}
        error={error}
      />
    </View>
  );
};

export default Login;
