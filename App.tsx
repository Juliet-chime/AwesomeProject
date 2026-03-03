/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { NewAppScreen } from '@react-native/new-app-screen';
import { Alert, Button, Keyboard, KeyboardAvoidingView, Platform, StyleSheet, Text, TextInput, TouchableWithoutFeedback, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import HeaderText from './components/common/HeaderText';
import { useState } from 'react';
import { styles } from './style';

function App() {
  const [val, setVal] = useState('')
  const handleTextPress = () => {
    console.log('hello')
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView>
        <Text>Hi Everyone,</Text>
        <Text>I just created my first react native</Text>
        <HeaderText title='My header component' onPress={handleTextPress} />
        <TextInput 
        // value={val} 
        style={styles.inputStyle} 
        // onChangeText={val => (Alert.alert(val, 'test', [
        //   {
        //     text: "Cancel",
        //     onPress: () => console.log("Cancel Pressed"),
        //     style: "cancel" // iOS only
        //   },
        //   { text: "OK", onPress: () => console.log("OK Pressed") }
        // ]))} 
        />
         <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      style={styles.container}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <View style={styles.inner}>
          <Text style={styles.header}>Header</Text>
          <TextInput placeholder="Username" style={styles.textInput} />
          <View style={styles.btnContainer}>
            <Button title="Submit" onPress={() => null} />
          </View>
        </View>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}


export default App;
