import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { s } from 'react-native-size-matters';

export default function PriceCalculator() {
  const [weight, setWeight] = useState('15');
  const pricePerKg = 40; 
  const estimatedPrice = (parseFloat(weight) || 0) * pricePerKg;

  // Function to increase weight
  const increment = () => {
    const current = parseFloat(weight) || 0;
    setWeight(String(current + 1));
  };

  // Function to decrease weight (prevents negative numbers)
  const decrement = () => {
    const current = parseFloat(weight) || 0;
    if (current > 0) {
      setWeight(String(current - 1));
    }
  };

  return (
    <View style={styles.wrapper}>
      <Text style={styles.label}>Weight (kg)</Text>
      
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={weight}
          onChangeText={(val) => setWeight(val)}
          placeholder="0"
        />
        
        <View style={styles.arrows}>
          <TouchableOpacity onPress={increment} hitSlop={{top: 10, bottom: 5, left: 10, right: 10}}>
            <MaterialCommunityIcons name="chevron-up" size={20} color="#8E8E8E" />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={decrement} hitSlop={{top: 5, bottom: 10, left: 10, right: 10}}>
            <MaterialCommunityIcons name="chevron-down" size={20} color="#8E8E8E" />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.priceCard}>
        <View style={styles.priceRow}>
          <Text style={styles.cardTitle}>Estimated Price</Text>
          <Text style={styles.priceValue}>{estimatedPrice.toLocaleString()} FCFA</Text>
        </View>
        <Text style={styles.feeText}>5% platform fee will be deducted on sale</Text>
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
    fontWeight: '600',
    color: '#4A3F52',
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#4A3F52',
    borderRadius: 25,
    paddingHorizontal: 20,
    height: 50,
    marginBottom: 20,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: '#1A1A1A',
  },
  arrows: {
    justifyContent: 'center',
    alignItems: 'center',
    gap: -2, // Pulls arrows closer together
  },
  priceCard: {
    backgroundColor: '#C5E0D4',
    borderRadius: 20,
    padding: 20,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  cardTitle: {
    fontSize: 12,
    color: '#5D8B6D',
    fontWeight: '500',
  },
  priceValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#2D6A4F',
  },
  feeText: {
    fontSize: 10,
    color: '#5D8B6D',
    opacity: 0.8,
  },
});