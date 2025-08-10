import React, { useState } from 'react';
import { View, Text, Button } from 'react-native';

export default function Cau4() {
  const [count, setCount] = useState(0); 

  return (
    <View style={{ padding: 40 }}>
      <Text style={{ fontSize: 18, marginBottom: 10 }}>
        You clicked {count} times
      </Text>
      
      <Button title="Click me" onPress={() => setCount(count + 1)} />

      {/* Thêm nút Reset */}
      <View style={{ marginTop: 10 }}>
        <Button title="Reset" onPress={() => setCount(0)} color="red" />
      </View>
    </View>
  );
}
