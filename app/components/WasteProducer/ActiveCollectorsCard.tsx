import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { Feather } from '@expo/vector-icons'; // Ensure you have expo-icons installed
import { sizes } from '../../config/constants';

export default function ActiveCollectorsCard() {
  // 1. Initialize state for dynamic numbers from backend
  const [collectorData, setCollectorData] = useState({
    count: 3, // Matches your upload: "3 collectors available"
    radius: 5, // Matches your upload: "Within 5km radius"
  });

  // 2. Fetch logic for backend integration
  const fetchNearbyCollectors = async () => {
    try {
      // Replace with your actual API endpoint
      const response = await fetch('https://your-api-url.com/collectors/nearby');
      const data = await response.json();
      
      setCollectorData({
        count: data.count,
        radius: data.radius,
      });
    } catch (error) {
      console.error("Error fetching nearby collectors:", error);
    }
  };

  useEffect(() => {
    fetchNearbyCollectors();
  }, []);

  return (
    <View style={styles.wrapper}>
      <Text style={styles.sectionTitle}>Active Collectors Near You</Text>
      
      <View style={styles.container}>
        <View style={styles.iconCircle}>
          <Feather name="map-pin" size={18} color="#008c48" />
        </View>

        <View style={styles.textContainer}>
          <Text style={styles.mainText}>
            {collectorData.count} collectors available
          </Text>
          <Text style={styles.subText}>
            Within {collectorData.radius}km radius
          </Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    marginVertical: 5,
  },
  sectionTitle: {
    fontSize: sizes.smallSmall,
    fontWeight: 'bold',
    color: '#2E2E3A', // Muted dark blue/grey title
    marginBottom: 10,
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F2', // Very light greyish-green background
    borderRadius: 25,
    paddingVertical: 15,
    paddingHorizontal: 20,
    width: '100%',
  },
  iconCircle: {
    width: 30,
    height: 30,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#008c48', // Primary green border
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  textContainer: {
    flex: 1,
  },
  mainText: {
    fontSize: sizes.smallSmall,
    fontWeight: '600',
    color: '#333',
  },
  subText: {
    fontSize: sizes.small,
    color: '#888', // Muted grey for the radius
    marginTop: 2,
  },
});