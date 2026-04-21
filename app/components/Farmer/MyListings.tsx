import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity, FlatList } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function MyListings() {
  // 1. State for backend data
  const [listings, setListings] = useState([
    {
      id: '1',
      title: 'Organic Compost',
      weight: '50kg bag',
      price: 2500,
      soldCount: 12,
    }
  ]);

  // 2. Fetch logic
  const fetchListings = async () => {
    try {
      const response = await fetch('https://your-api-url.com/farmer/listings');
      const data = await response.json();
      setListings(data);
    } catch (error) {
      console.error("Error fetching listings:", error);
    }
  };

  useEffect(() => {
    fetchListings();
  }, []);

  const renderItem = ({ item }: { item: typeof listings[0] }) => (
    <View style={styles.card}>
      <View style={styles.leftSection}>
        <View style={styles.iconContainer}>
          <Feather name="box" size={20} color="#007A3D" />
        </View>
        <View style={styles.textDetails}>
          <Text style={styles.listingTitle}>{item.title}</Text>
          <Text style={styles.listingSub}>{item.weight}</Text>
        </View>
      </View>

      <View style={styles.rightSection}>
        <Text style={styles.priceText}>{item.price} FCFA</Text>
        <Text style={styles.soldText}>{item.soldCount} sold</Text>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>My Listings</Text>
        <TouchableOpacity>
          <Text style={styles.seeAll}>see all</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={listings}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        scrollEnabled={false} // Since this sits inside a parent ScrollView
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1A1A1A',
  },
  seeAll: {
    fontSize: 14,
    color: '#007A3D',
    fontWeight: '500',
  },
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8FBF9', // Light green-tinted background
    padding: 14,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    marginBottom: 10,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconContainer: {
    width: 35,
    height: 35,
    borderRadius: 12,
    backgroundColor: '#D1E9DB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  textDetails: {
    marginLeft: 12,
  },
  listingTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333',
  },
  listingSub: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
  rightSection: {
    alignItems: 'flex-end',
  },
  priceText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#007A3D',
  },
  soldText: {
    fontSize: 12,
    color: '#888',
    marginTop: 2,
  },
});