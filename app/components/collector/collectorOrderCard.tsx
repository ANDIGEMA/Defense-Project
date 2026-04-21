import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons, Feather } from '@expo/vector-icons';

export default function CollectorOrderCard() {
  return (
    <View style={styles.cardContainer}>
      {/* Header Row: Address and Status Badge */}
      <View style={styles.headerRow}>
        <View style={styles.addressContainer}>
          <Text style={styles.addressText}>Bonapriso, Rue 1042</Text>
          <Text style={styles.detailsText}>Plastic Waste • 15 kg</Text>
        </View>
        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>In Progress</Text>
        </View>
      </View>

      {/* Distance and Time Row */}
      <View style={styles.metaRow}>
        <Feather name="navigation" size={16} color="#8E8E8E" />
        <Text style={styles.metaText}> 2.5 km • ~8 min</Text>
      </View>

      {/* Action Buttons Row */}
      <View style={styles.buttonRow}>
        <TouchableOpacity style={styles.callButton} activeOpacity={0.7}>
          <MaterialCommunityIcons name="phone-outline" size={18} color="#2D6A4F" />
          <Text style={styles.callButtonText}>Call Customer</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.arrivedButton} activeOpacity={0.8}>
          <Text style={styles.arrivedButtonText}>Arrived</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#F9F9F9',
    borderRadius: 24,
    padding: 15,
    marginHorizontal: 13,
    borderWidth: 1,
    borderColor: '#EFEFEF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addressContainer: {
    flex: 1,
  },
  addressText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2D1F3D', // Dark muted purple
  },
  detailsText: {
    fontSize: 11,
    color: '#777',
    marginTop: 4,
  },
  statusBadge: {
    backgroundColor: '#FFEBB7', // Pale yellow
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    color: '#8B6E2F',
    fontWeight: '600',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 20,
  },
  metaText: {
    fontSize: 12,
    color: '#8E8E8E',
    marginLeft: 4,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
  },
  callButton: {
    flex: 1,
    flexDirection: 'row',
    height: 50,
    borderRadius: 25,
    borderWidth: 1.5,
    borderColor: '#2D6A4F', // Green border
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  callButtonText: {
    color: '#2D6A4F',
    fontWeight: '600',
    fontSize: 12,
  },
  arrivedButton: {
    flex: 1,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#2D6A4F', // Solid green
    justifyContent: 'center',
    alignItems: 'center',
  },
  arrivedButtonText: {
    color: '#FFF',
    fontWeight: '600',
    fontSize: 12,
  },
});