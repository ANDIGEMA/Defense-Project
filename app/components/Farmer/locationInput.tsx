import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { s } from 'react-native-size-matters';

export default function LocationInput() {
  const [location, setLocation] = useState('');

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Location</Text>
      
      <View style={styles.inputContainer}>
        {/* Location Icon */}
        <MaterialCommunityIcons 
          name="map-marker-outline" 
          size={19} 
          color="#8E8E8E" 
          style={styles.icon} 
        />
        
        <TextInput
          style={styles.input}
          placeholder="e.g., Douala, Cameroon"
          placeholderTextColor="#A0A0A0"
          value={location}
          onChangeText={setLocation}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    paddingTop: s(10),
    paddingHorizontal: s(20),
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
    flexDirection: 'row', // Align icon and text horizontally
    alignItems: 'center',
    height: s(50),
    borderWidth: s(1),
    borderColor: '#E0E0E0',
    borderRadius: s(25),
    paddingHorizontal: s(15),
    backgroundColor: '#FDFDFD',
  },
  icon: {
    marginRight: s(4),
  },
  input: {
    flex: s(1), // Ensures text input takes up remaining space
    fontSize: s(14),
    color: '#1A1A1A',
  },
});