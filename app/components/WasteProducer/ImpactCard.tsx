import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function UserImpactCard() {
  // 1. Initialize state with the values from your upload
  const [impactData, setImpactData] = useState({
    wasteRecycled: 45,
    ecoPoints: 732,
  });

  // 2. Fetch logic
  const fetchImpactStats = async () => {
    try {
      // Replace with your actual endpoint
      const response = await fetch('https://your-api-url.com/user/impact');
      const data = await response.json();
      
      setImpactData({
        wasteRecycled: data.wasteRecycled,
        ecoPoints: data.ecoPoints,
      });
    } catch (error) {
      console.error("Error fetching impact data:", error);
    }
  };

  useEffect(() => {
    fetchImpactStats();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.sectionTitle}>Your Impact</Text>
      
      <View style={styles.row}>
        {/* Left Card: Waste Recycled */}
        <View style={[styles.card, styles.greenCard]}>
          <Text style={styles.bigText}>{impactData.wasteRecycled} Kg</Text>
          <Text style={styles.smallText}>waste recycled</Text>
        </View>

        {/* Right Card: EcoPoints */}
        <View style={[styles.card, styles.mintCard]}>
          <Text style={styles.bigTextDark}>{impactData.ecoPoints}</Text>
          <Text style={styles.smallTextDark}>EcoPoints</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#1A1A1A',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  card: {
    width: '46%',
    borderRadius: 20,
    padding: 20,
    height: 90,
    justifyContent: 'center',
  },
  greenCard: {
    backgroundColor: '#007A33', // Deep green from image
  },
  mintCard: {
    backgroundColor: '#A8D5BA', // Mint green from image
  },
  bigText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  smallText: {
    fontSize: 12,
    color: '#DDEEDD',
    marginTop: 4,
  },
  bigTextDark: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#004D40', // Dark teal/green
  },
  smallTextDark: {
    fontSize: 12,
    color: '#00695C',
    marginTop: 4,
  },
});