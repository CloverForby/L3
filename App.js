import React, {useState} from 'react';
import { StyleSheet, ToastAndroid, Text, View, TextInput, Button, Alert, TouchableOpacity } from 'react-native';
import {Picker} from '@react-native-picker/picker';

var usertype="Guest";
var username="placeholder";

export default function App() {
  return (
    <View style={styles.container}>
      <Text>User Type: </Text>
      <Picker onValueChange={(value) => usertype = value}>
        <Picker.Item label='Guest' value='Guest'/>
        <Picker.Item label='Admin' value='Admin'/>
      </Picker>
      <Text>Username: </Text>
      <TextInput onChangeText={(value) => username = value} style={{borderWidth: 1}} />
      <Text>Password: </Text>
      <TextInput style={{borderWidth: 1}} />
      <TouchableOpacity onPress={() => ToastAndroid.show(`Welcome ${usertype} ${username}`,
ToastAndroid.SHORT)}><Text>Log in</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 50
  },
});
