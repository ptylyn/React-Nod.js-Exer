import React, { useState } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, SafeAreaView } from 'react-native';

// Custom component cho item
const ListItem = ({ title }: { title: string }) => (
  <View style={styles.item}>
    <Text style={styles.itemText}>{title}</Text>
  </View>
);

// Component chính
const Cau10 = () => {
  const [text, setText] = useState('');
  const [items, setItems] = useState<string[]>([]);

  const addItem = () => {
    if (text.trim()) {
      setItems([...items, text]);
      setText('');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.heading}>Mini App</Text>
      <TextInput
        placeholder="Enter"
        value={text}
        onChangeText={setText}
        style={styles.input}
      />
      <Button title="Add to list" onPress={addItem} />
      <FlatList
        data={items}
        keyExtractor={(item, index) => item + index}
        renderItem={({ item }) => <ListItem title={item} />}
        style={styles.list}
      />
    </SafeAreaView>
  );
};

export default Cau10;

// Styles
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    marginTop: 30,
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    borderBottomWidth: 1,
    marginBottom: 10,
    padding: 8,
  },
  list: {
    marginTop: 20,
  },
  item: {
    backgroundColor: '#d0ebff',
    padding: 10,
    marginVertical: 6,
    borderRadius: 6,
  },
  itemText: {
    fontSize: 16,
  },
});
