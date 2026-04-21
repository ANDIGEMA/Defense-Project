import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text } from 'react-native';

export default function FarmerImpactCard() {
  // 1. Initialize state with the updated keys for Total Sales and Listings
  const [impactData, setImpactData] = useState({
    amount: 0,
    activeListings: 0,
  });

  // 2. Fetch logic
  const fetchImpactStats = async () => {
    try {
      // Replace with your actual endpoint
      const response = await fetch('https://your-api-url.com/user/impact');
      const data = await response.json();
      
      setImpactData({
        amount: data.amount,
        activeListings: data.activeListings,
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
        {/* Left Card: Total Sales */}
        <View style={[styles.card, styles.greenCard]}>
          <Text style={styles.bigText}>{impactData.amount} FCFA</Text>
          <Text style={styles.smallText}>Total Sales</Text>
        </View>

        {/* Right Card: Active Listings */}
        <View style={[styles.card, styles.mintCard]}>
          <Text style={styles.bigTextDark}>{impactData.activeListings}</Text>
          <Text style={styles.smallTextDark}>Active Listings</Text>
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
    fontSize: 14,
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
    backgroundColor: '#007A33', // Deep green
  },
  mintCard: {
    backgroundColor: '#A8D5BA', // Mint green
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