import React from 'react';
import { Text, View, Button, Alert, TouchableOpacity} from 'react-native';

export default function Cau2() {
  return (
    <View style={{ padding: 40}}>
        <Button title='Press Me' onPress={() => Alert.alert("Hello!")} />
    </View>
  );
}

<TouchableOpacity onPress={() => Alert.alert("Hello!")}>
    <Text style={{ padding: 10, backgroundColor: 'lightblue' }}>Custom Button</Text>
</TouchableOpacity>