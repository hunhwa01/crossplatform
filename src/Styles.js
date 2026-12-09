import { StyleSheet } from 'react-native';

export const viewStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFDF0',
  },


  login: {
    flex: 1,
    padding: 24,
  },

  userInfo: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    padding: 20,
  },

  inputBox: {
    marginBottom: 15,
  },
  input: {
    height: 44,
    padding: 10,
    borderWidth: 1,
    borderColor: '#E5E0D5',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    fontSize: 15,
  },

  loginButton: {
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#C8762E',
    backgroundColor: '#C8762E',
    alignItems: 'center',
    justifyContent: 'center',
  },


  direction: {
    borderWidth: 1,
    borderColor: '#afaeab',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
    padding: 15,
    marginBottom: 15,
  },
  shapeProblem: {
    flex: 1,
    padding: 20,
    marginTop: 50,
  },

  select: {
    borderWidth: 1,
    borderColor: '#afaeab',
    borderRadius: 8,
    padding: 15,
    marginBottom: 15,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
    marginBottom: 6,
  },
  option: {
    width: 100,
    height: 100,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#E5E0D5',
    borderRadius: 8,
    backgroundColor: '#FFFFFF',
  },
  shapeImage: {
    width: 64,
    height: 64,
  },

  circle: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
  },
  circleSelected: {
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 3,
    borderColor: '#C8762E',
    alignItems: 'center',
    justifyContent: 'center',
  },

  move: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#afaeab',
    borderRadius: 8,
    padding: 15,
  },
  button: {
    width: 100,
    height: 44,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#afaeab',
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
});


export const textStyles = StyleSheet.create({
  title: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#6B2E1F',
    textAlign: 'center',
    marginTop: 50,
    marginBottom: 36,
  },
  label: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 6,
  },
  error: {
    fontSize: 13,
    color: '#E53935',
    marginBottom: 10,
  },
  button: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
  loginButton: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  direction: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
  },
});