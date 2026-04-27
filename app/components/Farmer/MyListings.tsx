import React, { useState, useEffect } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { FarmerStackParamList } from '../../types/route';
import ListingsList, { Listing } from './ListingsList';

type NavProp = NativeStackNavigationProp<FarmerStackParamList>;

export default function MyListings() {
  const navigation = useNavigation<NavProp>();

  const [listings, setListings] = useState<Listing[]>([
    {
      id: '1',
      title: 'Organic Compost',
      weight: '50kg bag',
      price: 2500,
      soldCount: 12,
    },
  ]);

  useEffect(() => {
    const fetchListings = async () => {
      try {
        const response = await fetch(
          'https://your-api-url.com/farmer/listings'
        );
        const data = await response.json();
        setListings(data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchListings();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.sectionTitle}>My Listings</Text>

        <TouchableOpacity
          onPress={() => navigation.navigate('seeAllListing')}
        >
          <Text style={styles.seeAll}>see all</Text>
        </TouchableOpacity>
      </View>

      {/* 🔥 REUSABLE COMPONENT */}
      <ListingsList data={listings} />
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
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
  },

  seeAll: {
    fontSize: 14,
    color: '#007A3D',
    fontWeight: '500',
  },
});