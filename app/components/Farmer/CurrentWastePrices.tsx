import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { colors, sizes } from '../../config/constants';
import { s } from 'react-native-size-matters';

export default function CurrentWastePrices() {
  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Current Waste Prices</Text>
      
      <View style={styles.container}>
        {/* Left Column */}
        <View style={styles.column}>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Organic</Text>
            <Text style={styles.value}>50 FCFA/kg</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Compost</Text>
            <Text style={styles.value}>75 FCFA/kg</Text>
          </View>
        </View>

        {/* Right Column */}
        <View style={styles.column}>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Agricultural</Text>
            <Text style={styles.value}>40 FCFA/kg</Text>
          </View>
          <View style={styles.priceRow}>
            <Text style={styles.label}>Crop Residue</Text>
            <Text style={styles.value}>35 FCFA/kg</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: s(10),
    marginHorizontal: s(10),
  },
  sectionTitle: {
    fontSize: s(13), // Reduced from sizes.smallSmall
    fontWeight: 'bold',
    color: '#1A1A1A',
    marginBottom: s(8),
  },
  container: {
    flexDirection: 'row',
    backgroundColor: colors.tertiary, 
    borderRadius: s(25),
    paddingVertical: s(15),
    paddingHorizontal: s(15),
    justifyContent: 'space-between',
  },
  column: {
    width: '48%',
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'flex-start', // Brings label and value closer together
    gap: 5,                       // Controls the specific distance between label and value
    alignItems: 'center',
    marginVertical: s(4),
  },
  label: {
    fontSize: 10,                 // Reduced font size
    color: '#666',
  },
  value: {
    fontSize: s(10),                 // Reduced font size
    fontWeight: '700',
    color: '#333',
  },
});