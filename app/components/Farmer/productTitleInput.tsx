import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput } from 'react-native';
import { s } from 'react-native-size-matters';

export default function ProductTitleInput() {
  const [title, setTitle] = useState('');

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Product Title</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="e.g., Organic Compost"
          placeholderTextColor="#A0A0A0"
          value={title}
          onChangeText={setTitle}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: 15,
    backgroundColor: '#fff',
  },
  label: {
    fontSize: s(14),
    fontWeight: 'bold',
    color: '#4A3F52', // Muted purple/dark grey from the image
    marginBottom: 8,
    marginLeft: 5,
  },
  inputContainer: {
    height: 50,
    borderWidth: 1,
    borderColor: '#E0E0E0', // Light grey border
    borderRadius: 25,       // High border radius for the pill shape
    paddingHorizontal: 20,
    justifyContent: 'center',
    backgroundColor: '#FDFDFD',
  },
  input: {
    fontSize: 15,
    color: '#1A1A1A',
  },
});