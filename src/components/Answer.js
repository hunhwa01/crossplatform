
import React from 'react';
import styled from 'styled-components/native';

const AnswerContainer = styled.View`
  width: 100%;
  border-width: 1px;
  border-color: #000000;
  padding: 10px;
`;

const Input = styled.TextInput`
  width: 100%;
  height: 45px;
  border-width: 1px;
  border-color: #000000;
  padding-horizontal: 10px;
  font-size: 16px;
  margin-bottom: 10px;
`;

const ButtonRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
`;

const NavGroup = styled.View`
  flex-direction: row;
`;

const Button = styled.TouchableOpacity`
  border-width: 1px;
  border-color: #000000;
  padding: 8px 16px;
  margin-right: 8px;
  background-color: ${(props) =>
    props.disabled ? '#cccccc' : '#f2f2f2'};
`;

const RestartButton = styled.TouchableOpacity`
  border-width: 1px;
  border-color: #000000;
  padding: 8px 16px;
  background-color: #e2efda;
`;

const ButtonText = styled.Text`
  font-size: 15px;
  font-weight: bold;
  color: #000000;
`;

const Answer = ({
  inputText,
  onChangeText,
  onPrev,
  onNext,
  onRestart,
}) => {
  const isInputEmpty = inputText.trim().length === 0;

  return (
    <AnswerContainer>
      <Input
        placeholder="동물 4개를 입력하세요. (예: 사자 호랑이 기린 토끼)"
        value={inputText}
        onChangeText={onChangeText}
      />

      <ButtonRow>
        <NavGroup>
          <Button onPress={onPrev}>
            <ButtonText>이전</ButtonText>
          </Button>

          <Button
            onPress={onNext}
            disabled={isInputEmpty}
          >
            <ButtonText>다음</ButtonText>
          </Button>
        </NavGroup>

        <RestartButton onPress={onRestart}>
          <ButtonText>다시 시작</ButtonText>
        </RestartButton>
      </ButtonRow>
    </AnswerContainer>
  );
};

export default Answer;
