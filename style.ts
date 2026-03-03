import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
    inputStyle:{ borderWidth: 1, borderColor: 'red', borderStyle: 'dotted', borderRadius: '4', padding: 10 },
      container: {
    flex: 1,
  },
  inner: {
    padding: 24,
    flex: 1,
    justifyContent: 'space-around',
  },
  header: {
    fontSize: 36,
    marginBottom: 48,
  },
  textInput: {
    height: 40,
    borderColor: '#000000',
    borderBottomWidth: 1,
    marginBottom: 36,
  },
  btnContainer: {
    backgroundColor: 'white',
    marginTop: 12,
  },
})