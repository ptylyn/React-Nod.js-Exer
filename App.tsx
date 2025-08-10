import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from 'react-native';

import Cau1 from './screens/Cau1';
import Cau2 from './screens/Cau2';
import Cau3 from './screens/Cau3';
import Cau4 from './screens/Cau4';
import Cau5 from './screens/Cau5';
import Cau6 from './screens/Cau6';
import Cau7 from './screens/Cau7';
import Cau8 from './screens/Cau8';
import Cau9 from './screens/Cau9';
import Cau10 from './screens/Cau10';

const Stack = createNativeStackNavigator();

const buttonData = [
  { name: 'Cau1', label: '1. Hello World' },
  { name: 'Cau2', label: '2. Handling Button Taps' },
  { name: 'Cau3', label: '3. Custom Button Component' },
  { name: 'Cau4', label: '4. State & Props' },
  { name: 'Cau5', label: '5. Styling with Flexbox' },
  { name: 'Cau6', label: '6. Scrollable Views' },
  { name: 'Cau7', label: '7. Building a Form' },
  { name: 'Cau8', label: '8. FlatList for Long Data' },
  { name: 'Cau9', label: '9. SectionList with Grouped Data' },
  { name: 'Cau10', label: '10. Mini App Challenge' },
];

const HomeScreen = ({ navigation }: any) => {
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <ScrollView contentContainerStyle={styles.scroll}>
        {buttonData.map(({ name, label }) => (
          <TouchableOpacity
            key={name}
            style={styles.button}
            onPress={() => navigation.navigate(name)}
          >
            <Text style={styles.buttonText}>{label}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
    </View>
  );
};

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Menu' }} />
        <Stack.Screen name="Cau1" component={Cau1} />
        <Stack.Screen name="Cau2" component={Cau2} />
        <Stack.Screen name="Cau3" component={Cau3} />
        <Stack.Screen name="Cau4" component={Cau4} />
        <Stack.Screen name="Cau5" component={Cau5} />
        <Stack.Screen name="Cau6" component={Cau6} />
        <Stack.Screen name="Cau7" component={Cau7} />
        <Stack.Screen name="Cau8" component={Cau8} />
        <Stack.Screen name="Cau9" component={Cau9} />
        <Stack.Screen name="Cau10" component={Cau10} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scroll: {
    padding: 20,
    alignItems: 'center',
  },
  button: {
    backgroundColor: 'green',
    paddingVertical: 15,
    paddingHorizontal: 40,
    borderRadius: 10,
    marginVertical: 10,
    width: '100%',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
  },
});
