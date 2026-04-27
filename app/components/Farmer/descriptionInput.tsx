import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput } from 'react-native';
import { s } from 'react-native-size-matters';

export default function DescriptionInput() {
  const [description, setDescription] = useState('');

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Description</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Describe your product..."
          placeholderTextColor="#A0A0A0"
          value={description}
          onChangeText={setDescription}
          multiline={true}          // Allows text wrapping
          numberOfLines={6}         // Suggested initial height
          textAlignVertical="top"   // Fixes Android text alignment
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    padding: s(15),
    backgroundColor: '#fff',
  },
  label: {
    fontSize: s(14),
    fontWeight: 'bold',
    color: '#4A3F52',
    marginBottom: s(8),
    marginLeft: s(5),
  },
  inputContainer: {
    minHeight: s(150),             // Taller box for descriptions
    borderWidth: s(1),
    borderColor: '#E0E0E0',
    borderRadius: s(20),           // Slightly less rounded for a large box
    paddingHorizontal: s(15),
    paddingVertical: s(12),        // Space at top/bottom for multiline text
    backgroundColor: '#FDFDFD',
  },
  input: {
    fontSize: s(15),
    color: '#1A1A1A',
  },
});