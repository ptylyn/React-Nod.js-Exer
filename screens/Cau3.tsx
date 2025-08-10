import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert, GestureResponderEvent } from 'react-native';

// Khai báo type cho props của nút
type MyButtonProps = {
  text: string;
  onPress: (event: GestureResponderEvent) => void;
  style?: object;
};

// Component MyButton
const MyButton = ({ text, onPress, style }: MyButtonProps) => (
  <TouchableOpacity onPress={onPress} style={[styles.button, style]}>
    <Text style={styles.buttonText}>{text}</Text>
  </TouchableOpacity>
);

// Component chính của màn hình Câu 3
const Cau3 = () => {
  const handlePress = () => {
    Alert.alert('Pressed!');
  };

  return (
    <View style={styles.container}>
      <MyButton
        text="Click Here"
        onPress={handlePress}
        style={{ backgroundColor: 'orange' }}
      />
    </View>
  );
};

export default Cau3;

// StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  button: {
    padding: 10,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    color: '#fff',
  },
});
