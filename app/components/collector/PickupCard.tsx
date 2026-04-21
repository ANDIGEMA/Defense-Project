import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { MaterialCommunityIcons, Ionicons } from '@expo/vector-icons';
import { widthPercentageToDP as wp } from 'react-native-responsive-screen';
import Buttons from '../AppButton';

// Step 1: Define what data this card needs to receive
interface PickupCardProps {
  address: string;
  city: string;
  category: string;
  distance: string;
  timeSlot: string;
  earnings: string;
  weight: string;
  onAccept: () => void;
}

// Step 2: Pass these props into your function
export default function PickupCard({
  address,
  city,
  category,
  distance,
  timeSlot,
  earnings,
  weight,
  onAccept,
}: PickupCardProps) {
  return (
    <View style={styles.cardContainer}>
      {/* Header: Location and Type */}
      <View style={styles.row}>
        <View>
          <Text style={styles.addressTitle}>{address}</Text>
          <Text style={styles.cityText}>{city}</Text>
        </View>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>{category}</Text>
        </View>
      </View>

      {/* Info Row: Distance and Time */}
      <View style={[styles.row, { marginTop: 10 }]}>
        <View style={styles.infoItem}>
          <Ionicons name="location-outline" size={18} color="#666" />
          <Text style={styles.infoText}>{distance}</Text>
        </View>
        <View style={styles.infoItem}>
          <Ionicons name="time-outline" size={18} color="#666" />
          <Text style={styles.infoText}>{timeSlot}</Text>
        </View>
      </View>

      {/* Stats Row: Earnings and Weight */}
      <View style={styles.statsContainer}>
        <View>
          <Text style={styles.label}>Your Earnings</Text>
          <Text style={styles.earningsValue}>{earnings}</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.label}>Est. Weight</Text>
          <Text style={styles.weightValue}>{weight}</Text>
        </View>
      </View>

      {/* Action Button using your custom component */}
      <Buttons
        title="Accept Pickup"
        onPress={onAccept} // Using the reusable function
        backgroundColor="#009A49"
        borderColor="#009A49"
        borderWidth={0}
        borderRadius={30}
        textColor="white"
        style={styles.acceptButton}
        textStyle={styles.buttonText}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    backgroundColor: '#F8F9FA',
    borderRadius: 20,
    padding: 15,
    width: wp(90),
    alignSelf: 'center',
    borderWidth: 1,
    borderColor: '#EEE',
    marginBottom: 15, // Added to separate cards in a list
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  addressTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  cityText: {
    fontSize: 12,
    color: '#666',
    marginTop: 5,
  },
  badge: {
    backgroundColor: '#D1E7DD',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  badgeText: {
    color: '#0F5132',
    fontWeight: '500',
    fontSize: 12,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  infoText: {
    color: '#666',
    fontSize: 10,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: 'rgba(0,0,0,0.03)',
    padding: 15,
    borderRadius: 15,
    marginVertical: 20,
  },
  label: {
    color: '#888',
    fontSize: 12,
    marginBottom: 4,
  },
  earningsValue: {
    color: '#009A49',
    fontSize: 12,
    fontWeight: 'bold',
  },
  weightValue: {
    color: '#1A1A1A',
    fontSize: 12,
    fontWeight: 'bold',
  },
  acceptButton: {
    width: '100%',
    height: 45,
    justifyContent: 'center',
  },
  buttonText: {
    fontSize: 14,
    fontWeight: '600',
  },
});