import { Text, TextInput, Button, View, Alert } from 'react-native';
import React, { useState } from 'react';

export default () => {
  const [name, setName] = useState('');

  const handleSubmit = () => {
    Alert.alert('Your name is:', name);
  };

  return (
    <View style={{ padding: 20 }}>
      <Text>What is your name?</Text>
      <TextInput
        value={name}
        onChangeText={setName}
        style={{ borderBottomWidth: 1, marginBottom: 10 }}
        placeholder="Enter name"
      />
      <Button title="Submit" onPress={handleSubmit} />
    </View>
  );
};
