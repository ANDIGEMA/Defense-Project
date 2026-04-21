import React from 'react';
import { StyleSheet, Text, View, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface TransactionCardProps {
  title: string;
  location: string;
  amount: string;
  date: string;
  status: string;
  containerStyle?: ViewStyle;
  // New props for dynamic colors
  statusColor?: string;           // For the icon and the text
  statusBackgroundColor?: string; // For the circle and the badge background
}

export default function HistoryCard({
  title,
  location,
  amount,
  date,
  status,
  containerStyle,
  statusColor = '#1DB954',           // Default green
  statusBackgroundColor = '#E8F8EF', // Default light green
}: TransactionCardProps) {
  return (
    <View style={[styles.card, containerStyle]}>
      {/* Left Section */}
      <View style={styles.leftSection}>
        {/* Dynamic Background for Circle */}
        <View style={[styles.iconCircle, { backgroundColor: statusBackgroundColor }]}>
          <Ionicons name="checkmark-circle-outline" size={24} color={statusColor} />
        </View>
        
        {/* Dynamic Background for Badge */}
        <View style={[styles.statusBadge, { backgroundColor: statusBackgroundColor }]}>
          {/* Dynamic Text Color */}
          <Text style={[styles.statusText, { color: statusColor }]}>{status}</Text>
        </View>
      </View>

      {/* Middle Section */}
      <View style={styles.middleSection}>
        <Text style={styles.titleText}>{title}</Text>
        <View style={styles.locationRow}>
          <Ionicons name="location-outline" size={14} color="#7F8C8D" />
          <Text style={styles.locationText}>{location}</Text>
        </View>
      </View>

      {/* Right Section */}
      <View style={styles.rightSection}>
        <Text style={styles.amountText}>{amount}</Text>
        <Text style={styles.dateText}>{date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
    marginHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  leftSection: {
    alignItems: 'center',
    marginRight: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 10,
    fontWeight: 'bold',
  },
  middleSection: {
    flex: 1,
    justifyContent: 'center',
  },
  titleText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#2C3E50',
    marginBottom: 4,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationText: {
    fontSize: 12,
    color: '#7F8C8D',
    marginLeft: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  amountText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#2C3E50',
    marginBottom: 4,
  },
  dateText: {
    fontSize: 12,
    color: '#BDC3C7',
  },
});